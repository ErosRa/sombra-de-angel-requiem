// Ausencia (AFK) y sin conexión. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var AFK_SLOW=.5;
/* AFK (equilibrio 2026-11-29, copia en tools/equilibrio/afkfn.js): estima la duración REAL de un combate (turnos, animaciones y defensa del enemigo; el ×1,35 +3 s lo ajusta al combate de verdad) y la divide por AFK_SLOW (= la mitad de rápido que jugando).
 w = 0..1 = si tu equipo aguanta: vida del equipo frente al daño que recibe mientras mata al enemigo (con la cura de la sanadora). Por debajo de 0,6 no hay victorias; desde 1,2, todas. Antes contaba victorias contra jefes que de verdad se ganaban el 4 % de las veces. */
function afkRate(){var f=foeOf(S.stage,S.sub),q=grpEq(S.stage,S.sub),tm=team(),dps=0,hp=0,heal=0,red=0,fd=foeDefAt(f,f.lv);
 tm.forEach(function(id){var s=st(id),turn=300/s.vel;hp+=s.hp;red+=dred(s.def,f.lv)/tm.length;
  if(s.heal){var tot=0;tm.forEach(function(j){tot+=s.atk*LYK*(1+s.sa/100)});heal+=tot*hmul()/(turn+2.35)}
  else dps+=s.atk*3*(1-dred(fd,S.own[id].lv||1))/(turn+(id===26?1.33:.76))+(id===24?s.atk*ULTM/CMDT[24]:0)});
 var T=eMaxOf(f)*q.h/Math.max(1e-9,dps)+4,ed=eAtkOf(f)*q.a*3*(1-red)/(300/foeVelOf(f)+.56),sv=ed<=heal?99:hp/((ed-heal)*(T-4));
 return{t:(T*1.35+3)/AFK_SLOW,w:Math.max(0,Math.min(1,(sv-.6)/.6))}}
/* Resumen al volver del AFK: foto del estado antes y después; si cambió algo sale una ventana con ryo, victorias, experiencia, materiales, misiones… */
function afkSnap(){var o={pets:JSON.parse(JSON.stringify(S.pets||{})),bag:S.bag.length,gil:S.gil,kills:S.kills,cry:S.cry,mats:JSON.parse(JSON.stringify(S.mats)),lv:{},xp:{},fm:{},q:{},qn:{},items:JSON.parse(JSON.stringify(S.items))};
 Object.keys(S.own).forEach(function(id){o.lv[id]=S.own[id].lv||1;o.xp[id]=S.own[id].xp||0});
 JOBK.forEach(function(j){o.fm[j]=S.farm[j].store});QS.forEach(function(q){o.q[q.id]=qs(q).st;o.qn[q.id]=qs(q).n||0});return o}
function afkHours(t){t=Math.round(t/60);var h=Math.floor(t/60),m=t%60;return(h?h+" h":"")+(h&&m?" ":"")+(m||!h?m+" min":"")}
function afk(away){
 var full=Math.min(away,8*3600);if(full<=30)return;
 var b=afkSnap(),msg=afkCore(away);farmTick();
 var a=afkSnap(),ln=[],g=a.gil-b.gil,k=a.kills-b.kills,mt=[],xl=[],i;
 if(k>0)ln.push("<li>⚔️ <b>"+fmt(k)+"</b> victorias</li>");
 if(g>0)ln.push("<li>💰 <b>+"+fmt(g)+"</b> ryo</li>");
 if(a.cry>b.cry)ln.push("<li>🔮 <b>+"+(a.cry-b.cry)+"</b> cristales</li>");
 Object.keys(S.own).forEach(function(id){var l0=b.lv[id],l1=a.lv[id];if(l0===undefined)return;var t=a.xp[id]-b.xp[id],l;for(l=l0;l<l1;l++)t+=xpNeed(l);if(t>0||l1>l0){var o1=S.own[id],cap=l1>=lvMax(o1),pc0=Math.min(100,b.xp[id]/xpNeed(l0)*100),pc1=cap?100:Math.min(100,a.xp[id]/xpNeed(l1)*100),up=l1>l0; /* barra de experiencia (2026-11-30): morado fuerte = lo que tenías; morado flojo = lo que has subido; si subes de nivel, la 1.ª barra se llena hasta el máximo y sale una 2.ª con el trozo del nivel nuevo */
  xl.push('<li class="xrow"><div><b>'+esc(CH[id][0])+'</b> <span class="dim">Nv '+l0+(up?' → ':'')+(up?'<b>'+l1+'</b>':'')+(cap&&up?' (tope)':'')+'</span>'+(up?' <span class="xup">+'+(l1-l0)+'</span>':'')+'</div><div class="afkx"><i class="a0" style="width:'+pc0+'%"></i><i class="a1" style="left:'+pc0+'%;width:'+((up?100:pc1)-pc0)+'%"></i></div>'+(up&&!cap?'<div class="afkx"><i class="a1" style="width:'+pc1+'%"></i></div>':'')+'</li>')}});
 Object.keys(a.mats).forEach(function(m){var d=(a.mats[m]||0)-(b.mats[m]||0);if(d>0&&MAT[m])mt.push(MAT[m][1]+" "+MAT[m][0]+" ×"+d)});
 var pl=[]; /* MASCOTAS EN EL RESUMEN (2026-12-04, pedido del usuario): estrellas nuevas, mascota nueva y niveles ganados mientras estabas fuera (antes solo salía en el registro) */
 PKEYS.forEach(function(k){var a0=S.pets[k],b0=b.pets[k]||{n:0,lv:1,xp:0};if(!a0||!PETS[k])return;var s0=petStars(k,b0.n),s1=petStars(k,a0.n),l0=b0.lv||1,l1=a0.lv||1,t=[];
  if(s1>s0)t.push(s0?'★'+s0+' → <b>★'+s1+'</b>':'<b>¡Nueva mascota!</b> ★'+s1);
  if(a0.n>b0.n){var nx=PETS[k].s[s1];t.push(fmt(b0.n)+' → <b>'+fmt(a0.n)+'</b> victorias <b>(+'+fmt(a0.n-b0.n)+')</b>'+(nx?' · '+(s1?'★'+(s1+1):'1.ª ★')+' a las '+fmt(nx):''))} /* progreso hacia la siguiente estrella aunque no la hayas conseguido (2026-12-04, pedido del usuario) */
  if(l1>l0)t.push('Nv '+l0+' → <b>'+l1+'</b>'+([10,20,30].some(function(v){return l0<v&&l1>=v})?' · ¡nueva subestadística!':''));
  if(t.length)pl.push('<li>🐾 <b>'+PETS[k].n+'</b> <span class="dim">'+t.join(' · ')+'</span></li>')});
 if(a.bag>b.bag)mt.push("🎁 Piezas de equipo ×"+(a.bag-b.bag)+" <span class='dim'>(en la Mochila)</span>");
 JOBK.forEach(function(j){var d=a.fm[j]-b.fm[j];if(d>0)mt.push((j==="wood"?"🪵 Madera":"⛏️ Mineral")+" ×"+d+" <span class='dim'>(en el almacén de Farmeo)</span>")});
 var qd=QS.filter(function(q){return b.q[q.id]!==undefined&&b.q[q.id]<2&&a.q[q.id]>=2}).map(function(q){return "<li>✅ Misión completada: <b>"+esc(q.n)+"</b></li>"});
 /* Misiones de derrotar enemigos que siguen en marcha: cuánto se ha avanzado mientras estabas fuera (2026-11-30) */
 QS.forEach(function(q){if(q.goal&&a.q[q.id]===1&&b.q[q.id]===1&&(a.qn[q.id]-b.qn[q.id])>0)qd.push("<li>📜 Misión en marcha: <b>"+esc(q.n)+"</b> · <b>"+a.qn[q.id]+" / "+q.goal+"</b> <span class='dim'>(+"+(a.qn[q.id]-b.qn[q.id])+" mientras estabas fuera)</span></li>")});
 if(!ln.length&&!xl.length&&!pl.length&&!mt.length&&!qd.length&&!msg)return;
 ST0(function(){[].forEach.call(document.querySelectorAll(".ovl.afkov"),function(x){x.remove()}); /* nunca dos resúmenes apilados */
  var o=document.createElement("div");o.className="ovl afkov";
  o.innerHTML='<div class="win long"><h2>💤 Mientras estabas fuera</h2><p class="dim" style="text-align:center">Has estado fuera <b>'+afkHours(away)+'</b>'+(away>8*3600?" (se cuentan 8 h como máximo)":"")+'.</p>'+(msg?'<p>'+msg+'</p>':"")+(ln.length?'<ul>'+ln.join("")+'</ul>':"")+(xl.length?'<h3>Experiencia</h3><ul>'+xl.join("")+'</ul>':"")+(pl.length?'<h3>Mascotas</h3><ul>'+pl.join("")+'</ul>':"")+(mt.length?'<h3>Materiales</h3><ul><li>'+mt.join("</li><li>")+'</li></ul>':"")+(qd.length?'<h3>Misiones</h3><ul>'+qd.join("")+'</ul>':"")+'<p><button class="btn">'+(msg?"Entendido":"¡Genial!")+'</button></p></div>';
  o.addEventListener("click",function(e){if(e.target.closest("button"))o.remove()});document.body.appendChild(o)},1200)}
/* AFK con bucle por trayecto (2026-12-03): las victorias se reparten entre las etapas elegidas (una vuelta = la suma de sus tiempos); si el equipo no aguanta la MÁS difícil (menor `w`), no hay victorias. Cada etapa da su ryo, materiales, experiencia y mascotas. */
function afkRoute(away){
 var st0=S.stage,sb0=S.sub,T=0,w=1,g=0,k=0,mt={};S.route.forEach(function(n){pxSet(n);var r=afkRate();T+=r.t;w=Math.min(w,r.w)});
 if(w<=0){S.stage=st0;S.sub=sb0;var m2="Tu equipo no pudo con alguna etapa de tu trayecto: sin conexión no consiguió victorias. Antes de salir, quita del bucle las etapas que le cuesten.";log(m2);return m2}
 var kc=away/T*w,b=Math.floor(kc),rm=kc-b;
 S.route.forEach(function(n){var ki=b+(Math.random()<rm?1:0);if(ki<1)return;pxSet(n);g+=Math.ceil(ki*rew()*grpR(S.stage,S.sub));k+=ki;S.kills+=ki;qCount(ki);petKillG(ki);giveXp(ki*grpR(S.stage,S.sub),true);var o=matBulk(ki);Object.keys(o).forEach(function(m){mt[m]=(mt[m]||0)+o[m]})});
 S.stage=st0;S.sub=sb0;if(k<1)return "";S.gil+=g;
 log("Mientras no estabas (bucle de "+S.route.length+" etapas): +"+fmt(g)+" ryo y "+fmt(k)+" victorias."+(Object.keys(mt).length?" Materiales: "+matTxt(mt)+".":""));return ""
}
function afkCore(away){
 away=Math.min(away,8*3600);if(away<=30||!team().length||INC)return "";
 if(pxNow()>pxCp()){var m1="Estabas en un tramo sin superar el punto de control: sin conexión solo se avanza repitiendo una etapa anterior al último punto de control (◀ y «Repetir etapa»).";log(m1);return m1}
 if(rtOn())return afkRoute(away);
 var r=afkRate(),k=Math.floor(away/r.t*r.w);
 if(r.w<=0){var m2="Tu equipo no pudo con esta etapa: sin conexión no consiguió victorias. Antes de salir, déjalo en una etapa que gane con soltura.";log(m2);return m2}
 if(k<1)return "";
 var g=Math.ceil(k*rew()*grpR(S.stage,S.sub));S.gil+=g;S.kills+=k;qCount(k);petKillG(k);giveXp(k*grpR(S.stage,S.sub),true);
 PZN=0;var mt=matBulk(k),pz=PZN;log("Mientras no estabas: +"+fmt(g)+" ryo y "+fmt(k)+" victorias."+(Object.keys(mt).length?" Materiales: "+matTxt(mt)+".":"")+(pz?" Piezas de equipo: "+pz+".":""));
}
