// Tarjetas del equipo, pestañas Estadísticas, Habilidades y Magias, modo automático y red. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* Carta de personaje (también la usa el tutorial `cardTut`). */
function pcardH(id){return '<div class="pc'+(id===26?" hero":" comp")+'" data-id="'+id+'" style="--c:var(--r'+CH[id][2]+')">'+(id===26?'<div class="hbadge">★ Protagonista</div>':'<button class="swp" data-sw="'+id+'" aria-label="Cambiar acompañante" title="Cambiar acompañante">🔄</button>')+'<div class="e">'+art(id)+(KOI[id]?'<img class="kox k'+id+'" alt="" src="'+KOI[id]+'">':'')+'</div><div class="plv"></div><div class="pn">'+CH[id][0].split(" ")[0]+'</div><div class="pbar"><i class="php"></i></div><div class="pt"></div><div class="ybar"><i></i></div><div class="tbar"><i></i></div><div class="xbar"><i></i></div><div class="pxt"></div><div class="pst"></div></div>'}
function buildParty(){
 var ids=team(),away=!!S.own[26]&&ids.indexOf(26)<0,key=ids.join(",")+"|"+(away?1:0);if(key===partyKey)return;partyKey=key;
 var h="",cs=ids.filter(function(i){return i!==26}),i;
 var pcard=pcardH;
 if(S.own[26])h+=away?'<div class="pc hero away dim" role="button"><div class="hbadge">★ Protagonista</div><div class="e">⛏️</div>'+CH[26][0]+'<br>Farmeando<br><small>👆 Toca para traerlo</small></div>':pcard(26);
 for(i=0;i<2;i++)h+=cs[i]!==undefined?pcard(cs[i]):'<div class="pc comp empty dim"><div class="e">➕</div>Acompañante</div>';
 $("team").innerHTML=h;
}
function updParty(){
 initHP();
 [].forEach.call($("team").querySelectorAll(".pc[data-id]"),function(c){
  var id=+c.dataset.id,m=mhp(id),hp=Math.max(0,AH[id]||0),y=Math.min(ybMax(id),YB[id]||0),q=CQ[id];
  var wasKo=c._k;c._k=hp<=0;c.classList.toggle("ko",hp<=0);if(hp<=0&&wasKo===false)(function(i){if(i)A(i,[{translate:"0 -20px",transform:"scale(1.03,1.14)",opacity:0},{translate:"0 0",transform:"scale(1.07,.9)",opacity:1,offset:.5},{translate:"0 0",transform:"none",opacity:1}],520)})(c.querySelector(".kox"));c.classList.toggle("rdy",y>=1&&hp>0&&!q);c.classList.toggle("qd",!!q);
  c.querySelector(".php").style.width=(hp/m*100)+"%";
  c.querySelector(".pt").textContent="PV "+fmt(hp)+" / "+fmt(m);
  c.querySelector(".ybar i").style.width=(y/ybMax(id)*100)+"%";c.querySelector(".ybar").style.setProperty("--n",Math.round(ybMax(id)*2));
  c.querySelector(".tbar i").style.width=Math.min(100,(TGA[id]||0)*100)+"%";
  var o=S.own[id],lv=o.lv||1,mx=lvMax(o);c.querySelector(".plv").textContent=lv>=mx&&mx>=LVMAX?"Nv MAX":"Nv "+lv+"/"+mx;c.querySelector(".xbar i").style.width=(lv>=mx?100:Math.min(100,(o.xp||0)/xpNeed(lv)*100))+"%";var pxe=c.querySelector(".pxt");if(pxe)pxe.textContent=lv>=mx?(mx>=LVMAX?"EXP al máximo":"EXP en el tope"):"EXP "+fmt(Math.floor(o.xp||0))+" / "+fmt(xpNeed(lv));
  c.querySelector(".pst").textContent=hp<=0?"Caído":q?("En espera: "+(q.t==="skill"?skName(id,q.s):q.t==="magic"?MG[q.m].n:ITEMS[q.i].n)+(qReady(id,q)?"":" (al cargar)")):(STN[id]>0?"💫 Aturdido ("+STN[id]+")":PSN[id]?"☠ Veneno":(y>=1?"¡Listo! Toca para actuar":"Toca para preparar"));
 });
 allyEls().forEach(function(x){var k=!alive(+x.dataset.id),was=x._k;x._k=k;x.classList.toggle("ko",k);if(k&&was===false)koFall(x)});
 if(cmdFor!==null&&(!alive(cmdFor)||CQ[cmdFor]))closeCmd();
if(cmdFor!==null){updStrip();tenseFx()}
 $("etg").style.width=Math.max(0,Math.min(100,EL[0].tg*100))+"%";
 $("auto").innerHTML=autoOk()?"Auto habilidades: "+(S.auto?"SÍ":"NO"):LKI("Auto habilidades ");
 var bl=team().filter(function(i){return BF[i]>0}).map(function(i){return CH[i][0]+" "+BF[i]}).join(", ");bl=bl?"Bendición celestial +30% ataque (turnos: "+bl+")":"";
 var ps=team().filter(function(i){return PSN[i]}).map(function(i){return CH[i][0]}).join(", ");
updBadges();
 $("thpt").textContent=team().length?(bl+(bl&&ps?" · ":"")+(ps?"Envenenado: "+ps:"")):"Sin equipo: invoca personajes";
}
/* Iconos de estado (buffs/debuffs) sobre la cabeza: [icono, clase g=ventaja d=desventaja, turnos o "" si no tiene límite, texto]. Para añadir un estado nuevo, una línea en stOf (aliados) o foeSt (enemigos). */
function stOf(id){var l=[];if(DTH[id]>0)l.push(["💀","d",DTH[id],"El poder de la oscuridad: morirás en "+DTH[id]+" turno"+(DTH[id]>1?"s":"")+" tuyo"+(DTH[id]>1?"s":"")+". La Panacea no lo quita y no se puede revivir"]);if(id===25&&(PROV>0||PVA))l.push([ic("st_taunt"),"g pv",PROV+(PVA?1:0),"Provocar: los próximos ataques del enemigo van contra ella y recibe un 30 % menos de daño"]);if(LYH>0&&id!==25||LYH>1&&id===25)l.push([ic("lyheal")||"💖","g",Math.min(LYH,LYHT),"Luz sanadora: la cura de Lyra y las pociones curan más durante "+Math.min(LYH,LYHT)+" turno"+(LYH>1?"s":"")+" de Lyra"]);if(HT[id]>0)l.push([ic("haste"),"g",Math.ceil(HT[id]),"Prisa: la barra amarilla carga el doble de rápido"]);if(RFL[id])l.push([ic("reflect")||"🔵","g",RFL[id],"Reflejos: puedes esquivar los próximos ataques del enemigo"]);if(BF[id]>0)l.push([ic("bless"),"g",BF[id],"Bendición celestial: +30% de ataque"]);if(SHL[id]>0)l.push([ic("st_shield"),"g",Math.ceil(SHL[id]),"Escudo de luz: recibes un 30% menos de daño"]);if(FOT[id]>0&&(id===24||id===26))l.push([ic("focus"),"g",FOT[id],"Foco: "+FOC_P+"% de crítico y +"+FOC_CD+"% de daño crítico durante "+FOT[id]+" turnos de este personaje"]);if(PSN[id])l.push([ic("st_poison"),"d","",PSN[id]>1?"Veneno fuerte (serpiente): pega un 50 % más. Antídoto o Panacea lo curan":"Veneno"]);if(WEB[id]>0)l.push([ic("t_web")||"🕸️","d",WEB[id],"Enredado: su barra de turno carga a la mitad durante "+WEB[id]+" turno"+(WEB[id]>1?"s":"")+" suyo"+(WEB[id]>1?"s":"")+". La Panacea lo cura"]);if(STN[id]>0)l.push([ic("st_stun"),"d",STN[id],"Aturdido: no puede atacar durante "+STN[id]+" turno"+(STN[id]>1?"s":"")+" suyo"+(STN[id]>1?"s":"")+" (sus barras siguen cargando). La Panacea lo cura"]);return l}
function foeSt(e){var l=e.FB.map(function(b){return [ic("st_bleed"),"d",b.t,"Sangrado: "+fmt(b.d)+" de daño por turno y heridas graves (-30 % de curación)"]});if(e.FP>0)l.push([ic("st_poison"),"d",e.FP,"Veneno: 3% de la vida máxima por turno y -10% de ataque"]);if(e.BRK>0)l.push([ic("defbreak")||"💢","d",e.BRK,"Defensa rota: la defensa del enemigo baja un 75 %"]);if(e.ICE>0)l.push([ic("ice"),"d",Math.ceil(e.ICE),"Hielo: el enemigo ataca el doble de lento"]);return l}
/* Fila ÚNICA de iconos de un enemigo (2026-12-05): rasgo (borde naranja, tocable), Coraza, presa y sus estados. Antes: rasgos en `.etrs` (arriba a la derecha) y estados en `.sbs` solo del objetivo. */
function foeRow(e){var t=trOf(e.f),l=[];if(t)l.push([TRI[t][0],"etr","",TRI[t][1],t]);if(t!=="coraza"&&cz(e)<1)l.push([TRI.coraza[0],"cz","","Protegido por la Coraza",""+"coraza"]);if(isErk(e))l.push([TRI.erik[0],"etr",e.msk?"":"✓",TRI.erik[1]+(e.msk?"":" (rota)"),"erik"]);if(isSerp(e))l.push([TRI.serpa[0],"etr",e.mu?"✓":"",TRI.serpa[1]+(e.mu?" (ya mudó)":""),"serpa"]);if(e===PREY&&EL.length>1)l.push([ic("mark")||"📌","pr","","Presa: tus ataques van a él"]);return l.concat(foeSt(e))}
function putBadges(el,l){
 var h=l.map(function(b){return '<span class="sb '+b[1]+'"'+(b[4]?' data-tr="'+b[4]+'"':"")+' title="'+b[3]+'">'+b[0]+(b[2]!==""?'<i>'+b[2]+'</i>':"")+'</span>'}).join(""),c=el.querySelector(":scope>.sbs");
 if(!c){if(!h)return;c=document.createElement("div");c.className="sbs";el.appendChild(c)}
 if(c.dataset.h!==h){c.dataset.h=h;c.innerHTML=h}
}
function updBadges(){allyEls().forEach(function(el){var id=+el.dataset.id;putBadges(el,alive(id)?stOf(id):[]);el.classList.toggle("shl",alive(id)&&SHL[id]>0)});var n=EL.length,i,e,el,lv,c,bi,bs,w,k,sz,base,mb,en,ra,rc,re,ar=$("arena");
 for(i=0;i<3;i++){el=i<n?slotEl(i):$("foe"+i);if(!el)continue;e=EL[i];lv=!!(e&&e.hp>0&&!vict);putBadges(el,lv?foeRow(e):[]);el.classList.toggle("iced",lv&&e.ICE>0);
  c=el.querySelector(":scope>.sbs");if(!c)continue;
  k=c.children.length;w=el.offsetWidth;if(w>0&&k){sz=Math.max(16,Math.min(22,Math.floor((w-3*(k-1))/k)));c.style.setProperty("--isz",sz+"px")} /* los iconos se encogen (mín. 16 px) para no pasar del ancho del enemigo */
  bi=el.firstChild;bs=bi&&bi.dataset&&bi.dataset.sp?EN[bi.dataset.sp]:null;base=n>1?8:2;mb=bs&&bs.by?base-bs.by*bi.offsetHeight:base;mb=Math.min(mb,el.offsetTop-c.offsetHeight-12);c.style.marginBottom=mb!==base?mb+"px":"";
  en=el.querySelector(".ename");if(en){en.style.marginTop="";if(k){ra=ar.getBoundingClientRect();rc=c.getBoundingClientRect();re=en.getBoundingClientRect();if(re.bottom>rc.top-1)en.style.marginTop=-Math.max(0,Math.min(re.bottom-rc.top+1,re.top-ra.top-2))+"px"}}} /* el cartel de nombre sube por encima de la fila de iconos (sin salirse de la arena) */
 icyEdge()} /* enemigos muy altos (oso, 2026-12-03): si los iconos no caben encima de la cabeza (se salían por arriba de la arena y se cortaban), bajan lo justo para quedar dentro */
/* ---- Pestaña Estadísticas: desglose de ataque y vida de cada personaje (misma fórmula que st()) ---- */
var stSel=26,stKey="",stOpen={},skOpen={},ROLN={B:"Equilibrado",T:"Tanque",D:"Dañador",H:"Sanador"};
function stBreak(id){
 var o=S.own[id],c=CH[id],m=lvM(o.lv||1),f=RF[c[3]],b=RB[c[2]],q=eqBonus(id),pb=petBonus(),ps=petSub(),tr=trBonus(id),out={};
 [["a",0],["h",1]].forEach(function(z){var k=z[0],base=b[z[1]]*f[z[1]],A1=base*m,pf=k==="a"?ps.a:ps.h,eq=A1*q[k]+(k==="a"?q.fa:q.fh),sub=A1+eq+pf+tr[k];
  out[k]={base:base,lv:base*(m-1),eq:eq,eqp:q[k],tree:tr[k],pet:pf,pas:sub*pb[k],pasp:pb[k],tot:sub*(1+pb[k])}});
 var s=st(id),qq=eqBonus(id),d0=RDEF[c[3]]+c[2]*1.5;
 var d1=dBase(id)+qq.d+tr.d,v1=Math.max(VMIN,Math.min(VMAX,vBase(id)+qq.v+tr.v));
 out.d={base:d0,lv:dBase(id)-d0,eq:qq.d,tree:tr.d,pas:s.def-d1,pasp:pb.d,tot:s.def};
 out.v={base:vBase(id),lv:0,eq:qq.v,tree:tr.v,pas:s.vel-v1,pasp:pb.v,tot:s.vel};
 out.sa={base:0,lv:0,eq:qq.sa,tree:0,tot:s.sa};
 out.c={base:CD0,lv:0,eq:qq.c,tree:tr.c,tot:s.cd};
 out.p={base:PC0,lv:0,eq:qq.pc,tree:tr.pc,pas:s.cr-PC0-qq.pc-tr.pc,tot:s.cr};
 return out;
}
function stBlock(ic,name,d,suf,txt){suf=suf||"";
 var seg=[["Base","#6f7fd8",d.base],["Nivel","#4aa8ff",d.lv],["Equipo","#38d27a",d.eq],["Mascotas (subestadística)","#ff9a4a",d.pet],["Mascota equipada (pasiva)","#b070ff",d.pas],["Árbol de habilidades","#e0c040",d.tree]],
  tot=d.tot||1,pc=function(x){return Math.round(x*1000)/10};
 var op=stOpen[name],h='<div class="stb"><div class="sth dsc'+(op?" open":"")+'" data-tg="'+name+'"><span>'+ic+' '+name+'</span><b>'+fmt(d.tot)+suf+'</b></div><div class="stbar">'+seg.map(function(x){return x[2]>0?'<i style="width:'+(x[2]/tot*100)+'%;background:'+x[1]+'" title="'+x[0]+'"></i>':""}).join("")+'</div>'+(op?'<div class="stl">':"");
 if(op)seg.forEach(function(x,i){if(!(x[2]>0))return;var ex=i===2&&d.eqp?" <small>(+"+pc(d.eqp)+"%)</small>":i===4&&d.pasp?" <small>(+"+pc(d.pasp)+"%)</small>":"";
  h+='<div><span class="dot" style="background:'+x[1]+'"></span>'+x[0]+ex+'<b>'+(i===0?"":x[2]<0?"":"+")+fmt(x[2])+suf+'</b></div>'});
 return h+(op?'</div>'+(txt?'<div class="dim" style="margin-top:4px">'+txt+'</div>':""):"")+'</div>';
}
function ybBlock(id){ /* barra amarilla: va por tiempo (CMDT), no por velocidad */
 var n="Barra amarilla",op=stOpen[n],t=CMDT[id]||24,cs=Math.round(ybMax(id)*2),tr=cs-2,sg=(t/2).toFixed(0);
 var h='<div class="stb"><div class="sth dsc'+(op?" open":"")+'" data-tg="'+n+'"><span>'+ic("ybar")+' '+n+'</span><b>'+sg+' s/casilla</b></div>';
 if(!op)return h+'</div>';
 h+='<div class="stl"><div>Casillas<b>'+cs+(tr>0?' <small>(+'+tr+' del árbol)</small>':"")+'</b></div><div>Llenarla entera<b>'+fmt(t/2*cs)+' s</b></div></div>';
 return h+'<div class="dim" style="margin-top:4px">Se llena con el <b>tiempo</b>, no con la velocidad. Cada personaje tiene su ritmo fijo.'
  +' La magia «Prisa» la acelera mientras dura.</div></div>'}
function stSec(n){return '<h3 class="skl dsp'+(stOpen[n]?" open":"")+'" data-tg="'+n+'">'+n+'</h3>'}
function renderStats(){
 var pn=$("p-stats");if(pn.hidden)return;
 var ids=skIds();if(!ids.length)return;if(ids.indexOf(stSel)<0)stSel=ids[0];
 var id=stSel,o=S.own[id],key=JSON.stringify([id,o,S.eq,S.pets,S.petEq,CH[26][0],BF[id]||0,ids,S.stage,S.kills,stOpen]);if(key===stKey)return;stKey=key;
 var c=CH[id],B=stBreak(id),fl=foeOf(S.stage,S.sub),h='<div class="sumrow skhd"><button class="btn" data-a="prev"'+(ids.length<2?" disabled":"")+'>◀</button><div class="skn">'+esc(c[0])+'</div><button class="btn" data-a="next"'+(ids.length<2?" disabled":"")+'>▶</button></div>';
 h+='<div class="stp" style="--c:var(--r'+c[2]+')"><div class="stf">'+art(id,"p")+'</div><div class="sti"><div class="stn">'+esc(c[0])+'</div><div>Nivel <b>'+(o.lv||1)+'</b><u class="lvcap" data-lvcap="1">/'+lvMax()+' ⓘ</u>'+'</div><div class="dim">'+RN[c[2]]+' · '+ROLN[c[3]]+'</div><div class="dim">'+(id===26?"Protagonista":"Copias: "+(o.n||1))+'</div></div></div>';
 var xlv=o.lv||1,xmx=lvMax(o),xnd=xpNeed(xlv),xnow=Math.floor(o.xp||0);
 h+='<div class="stx"><b>⭐ Experiencia</b>'+(xlv>=xmx?'<div class="dim">'+(xmx>=LVMAX?"Nivel máximo.":"Está en el tope de nivel que permite tu etapa.")+'</div>':'<div class="xbar xlg"><i style="width:'+Math.min(100,xnow/xnd*100)+'%"></i></div><div><b>'+fmt(xnow)+' / '+fmt(xnd)+'</b> <span class="dim">('+Math.floor(Math.min(100,xnow/xnd*100))+' %) · te faltan <b>'+fmt(xnd-xnow)+'</b> para el nivel '+(xlv+1)+'</span></div>')+'</div>';
 h+=stBlock(ic("atk"),"Ataque",B.a,"",id===25?"Lyra no pega: su <b>curación escala con su ataque</b>. Cada cura recupera <b>"+fmt(B.a.tot*LYK*(1+B.sa.tot/100))+"</b> de vida a cada aliado (ataque × "+LYK.toString().replace(".",",")+" × sanación).":undefined)+stBlock(ic("hp"),"Vida (PV)",B.h);
 h+=stBlock(ic("def"),"Defensa",B.d,"","Quita un <b>"+Math.round(allyRed(id)*100)+" %</b> del daño de un enemigo de la etapa actual (Nv "+fl.lv+"). No frena sangrado ni veneno.");
 h+=stBlock(ic("speed"),"Velocidad",B.v,"","Su barra de turno tarda <b>"+(300/B.v.tot).toFixed(2)+" s</b> en llenarse (100 = 3 s; más es más rápido).");
 h+=ybBlock(id);
 if(id===25)h+=stBlock(ic("heal")||"💗","Sanación",B.sa,"%","Aumenta un <b>"+Math.round(B.sa.tot)+" %</b> lo que cura (se multiplica con su ataque). Sale de anillos, colgantes, pendientes, guantes y bastones (al azar).");
 if(id===24||id===26)h+=stBlock(ic("crit"),"Prob. de crítico",B.p,"%","Cada ataque normal tiene un <b>"+Math.round(B.p.tot)+" %</b> de que aparezca el aro del crítico. Si lo aciertas, el golpe hace más daño; si lo fallas, nada.");
 if(id===24||id===26)h+=stBlock(ic("critdmg"),"Daño crítico",B.c,"%","Un crítico hace x<b>"+(1+B.c.tot/100).toFixed(2)+"</b> de daño.");
 if(BF[id]>0)h+='<div class="stx">✨ Bendición activa (+30 % ataque, '+BF[id]+' turnos): en combate el ataque es <b>'+fmt(B.a.tot*1.3)+'</b></div>';
 {var eqm=EQM(id),eqs=Object.keys(eqm).map(function(k){var p=eqm[k],e=p&&EQ[p.t];return e?'<div>'+e[2]+' '+e[0]+' <b>'+eqStat(p)+'</b></div>':""}).join("");h+=stSec("Equipo puesto")+(stOpen["Equipo puesto"]?'<div class="stx">'+(eqs||'<span class="dim">Sin equipo. Fabrica piezas en el Taller.</span>')+'</div>':"")}
 var pk=PKEYS.filter(function(k){return S.pets[k]&&petStars(k,S.pets[k].n)>0}),pe=petEqd();
 h+=stSec("Mascotas")+(stOpen["Mascotas"]?'<div class="stx">'+(pk.length?pk.map(function(k){var ss=petSubTxt(k),eqd=k===pe;return '<div class="pr">🐾 '+PETS[k].n+' <small>Nv '+(S.pets[k].lv||1)+'</small>'+(eqd?' <small>(equipada)</small>':"")+'<b>'+(ss?ss:"")+(eqd?(ss?" · ":"")+"pasiva "+petTxt(k,petStars(k,S.pets[k].n)):"")+'</b></div>'}).join(""):'<span class="dim">Aún no tienes mascotas.</span>')+'</div>':"");
 h+=stSec("General")+(stOpen["General"]?'<div class="stx">⚔️ Victorias: <b>'+fmt(S.kills)+'</b></div>':"");
 $("stbody").innerHTML=h;
}
function lvCapShow(){var mx=lvMax(),n=(S.best||0)+1;if(mx>=LVMAX)return popup("<h2>🔒 Tope: Nv "+mx+"</h2><p>Es el nivel máximo del juego.</p>",null,null,1);
 while(lvOfStage(n)<=mx&&n<400)n++;popup("<h2>🔒 Tope: Nv "+mx+"</h2><p>Sube al superar etapas.</p><p>Siguiente tope: <b>Nv "+(mx+1)+"</b> al superar la etapa <b>"+n+"</b>.</p>",null,null,1)}
function stClick(e){if(e.target.closest("[data-lvcap]"))return lvCapShow();var t=e.target.closest("[data-tg]");if(t){var n=t.dataset.tg;stOpen[n]=!stOpen[n];stKey="";render();return}var b=e.target.closest("button[data-a]");if(!b||b.disabled)return;var ids=skIds(),i=ids.indexOf(stSel);stSel=ids[(i+(b.dataset.a==="prev"?ids.length-1:1))%ids.length];stKey="";render()}
/* ---- Pestaña Habilidades ---- */
var trScrG="",skSel=26,skKey="",mgSel=26,mgKey="",skAsked=false;
/* MODO AUTOMÁTICO POR PERSONAJE (2026-12-01, pedido del usuario): S.au[id]={m:"smart"|"mine",r:[{c:condición,s:habilidad}]}. "smart" = el juego decide; "mine" = se miran las reglas de arriba abajo y manda la primera que se cumpla y se pueda usar; si ninguna, se guarda la barra. s: "" = la primera habilidad, "prov" = Provocar, "hold" = guardar la barra. */
var AUMAX=5,AUC={always:"Siempre",ally25:"Un compañero con menos del 25 % de vida",ally50:"Un compañero con menos del 50 % de vida",ally75:"Un compañero con menos del 75 % de vida",melt:"Él mismo con menos del 50 % de vida",megt:"Él mismo con más del 50 % de vida",flt25:"Enemigo con menos del 25 % de vida",flt50:"Enemigo con menos del 50 % de vida",flt75:"Enemigo con menos del 75 % de vida",fgt25:"Enemigo con más del 25 % de vida",fgt50:"Enemigo con más del 50 % de vida",fgt75:"Enemigo con más del 75 % de vida",boss:"El enemigo es un jefe",full:"Su barra está llena",psn:"Un compañero está envenenado",stn:"Un compañero está aturdido o atrapado",down:"Un compañero ha caído",alone:"Solo queda un compañero vivo",nosh:"No hay Escudo de luz puesto",nopv:"No hay Provocar activo",nolh:"No hay Luz sanadora activa",manyf:"Hay 2 o más enemigos",lastf:"Solo queda un enemigo",nofp:"El enemigo no está envenenado"};
function auCfg(id){var a=S.au&&S.au[id];return a&&Array.isArray(a.r)?a:{m:"smart",r:id===25?[{c:"ally50",s:"prov"},{c:"always",s:""}]:[{c:"always",s:""}]}}
function auEdit(id){S.au=S.au||{};return S.au[id]=JSON.parse(JSON.stringify(auCfg(id)))}
function allyUnder(id,p){return team().some(function(i){return i!==id&&alive(i)&&AH[i]<mhp(i)*p})}
function auCond(id,c){var me=AH[id]/mhp(id),f=TE().hp/eMax(),F=curFoe(),n=+c.replace(/\D/g,"")/100;
 var ids=team(),al=ids.filter(alive),nf=EL.filter(function(e){return e.hp>0}).length;
 if(c==="full")return(YB[id]||0)>=ybMax(id);if(c==="psn")return al.some(function(i){return PSN[i]});if(c==="stn")return al.some(function(i){return STN[i]>0||WEB[i]>0});
 if(c==="down")return ids.some(function(i){return!alive(i)});if(c==="alone")return al.length===1;if(c==="nosh")return!al.some(function(i){return SHL[i]>0});
 if(c==="nopv")return!(PROV>0);if(c==="nolh")return!(LYH>0);if(c==="manyf")return nf>1;if(c==="lastf")return nf===1;if(c==="nofp")return!(TE().FP>1);
 if(c==="always")return true;if(c==="boss")return!!(F.b||F.v);if(c==="melt")return me<.5;if(c==="megt")return me>.5;
 if(c.indexOf("ally")===0)return allyUnder(id,n);if(c.indexOf("flt")===0)return f<n;if(c.indexOf("fgt")===0)return f>n;return false}
/* Kuro: kKey(s) = habilidad que se lanzaría con la orden `s` ("" = la elige el juego: jefe → veneno, Sombras, sangrado; enemigo normal → sangrado, Sombras, veneno; salta la que no sirve ahora, p. ej. veneno ya puesto) */
function kKey(s){var l=kuroSk();if(s&&l.indexOf(s)>-1)return s;var f=curFoe(),o=(f.b||f.v)?["venom","shadow","bleed"]:["bleed","shadow","venom"],i;o=o.filter(function(k){return l.indexOf(k)>-1});for(i=0;i<o.length;i++)if(!(o[i]==="venom"&&TE().FP>1))return o[i];return o[0]||null}
function auCan(id,s){if(id===25)s=lKey(s)||s;if(s==="rev")return revCan(id)&&ybMax(id)>=1.5;if(s==="prov")return provOk(id)&&PROV<=0&&!lyraSolo();if(s==="heal")return lhOk(id)&&LYH<=0;if(id===24){var vk=vKey(s);return vk!==null&&!(vk==="cross"&&TE().BRK>0)&&(vk!=="quake"||(quakeOk(id)&&ybMax(id)>=1.5))}var sk=skl(id);if(!sk)return false;
 if(id===25)return!lyraSolo()&&!team().every(function(i){return !alive(i)||BF[i]>1});if(id===26){var k=kKey(s);return k!==null&&!(k==="venom"&&TE().FP>1)}return true}
/* qué lanza el automático en este turno: "" / "prov", o null = nada */
function auPick(id){var a=auCfg(id),i,r;
 if(a.m!=="mine")return iaSkill(id);
 for(i=0;i<a.r.length;i++){r=a.r[i];if(!auCond(id,r.c))continue;if(r.s==="hold")return null;if(auCan(id,r.s))return r.s}
 return null}
function auName(id,s){return s==="hold"?"Guardar la barra":(!s)?"La que elija el juego":skName(id,s)}
/* Apartado «Automático» de Personajes → Habilidades */
function autoBlock(id){
 var h='<h3 class="skl dsp'+(skOpen.auto?" open":"")+'" data-tg="auto">🤖 Automático</h3>';if(!skOpen.auto)return h;h+='<div class="stx aub">';
 if(!skl(id))return h+'<div class="dim">Se podrá configurar cuando tenga una habilidad.</div></div>';
 var a=auCfg(id),mine=a.m==="mine";
 h+='<div class="aum"><button class="btn'+(mine?"":" on")+'" data-au="smart">Inteligente</button><button class="btn'+(mine?" on":"")+'" data-au="mine">Mis prioridades</button></div>';
 if(!mine)h+='<div class="dim">'+(id===25?(provOk(id)?"Lyra provoca si un compañero baja de media vida y ella está por encima; si no, lanza la Bendición cuando se acaba.":"Lanza la Bendición cuando se acaba."):"Piensa según la pelea: ahorra barra si el enemigo está casi vencido, cambia de habilidad según el enemigo y protege a los que están en apuros.")+'</div>';
 else{h+='<div class="dim">Se miran de arriba abajo: se lanza la primera que se cumpla.</div>';
  var sks=[""].concat(eqSk(id),["hold"]);
  a.r.forEach(function(r,i){h+='<div class="aur"><div class="aurh"><b>'+(i+1)+'.º</b><button class="btn" data-au="up" data-i="'+i+'" aria-label="Subir"'+(i?"":" disabled")+'>▲</button><button class="btn" data-au="down" data-i="'+i+'" aria-label="Bajar"'+(i<a.r.length-1?"":" disabled")+'>▼</button><button class="btn" data-au="del" data-i="'+i+'" aria-label="Quitar">✕</button></div>'+
   '<label>Si…<select data-ausel="c" data-i="'+i+'">'+Object.keys(AUC).map(function(c){return '<option value="'+c+'"'+(c===r.c?" selected":"")+'>'+AUC[c]+'</option>'}).join("")+'</select></label>'+
   '<label>Lanza<select data-ausel="s" data-i="'+i+'">'+sks.map(function(s){return '<option value="'+s+'"'+(s===r.s?" selected":"")+'>'+auName(id,s)+'</option>'}).join("")+'</select></label></div>'});
  h+=(a.r.length<AUMAX?'<button class="btn" data-au="add">+ Añadir regla</button>':"")+'<div class="dim">Si no se cumple ninguna, guarda la barra.</div>'}
 return h+'<div class="dim">El automático solo funciona en etapas e incursiones ya superadas.</div></div>'}
function auClick(b){var id=skSel,k=b.dataset.au,i=+b.dataset.i,a=auEdit(id),t;
 if(k==="smart"||k==="mine")a.m=k;else if(k==="add"&&a.r.length<AUMAX)a.r.push({c:"always",s:""});else if(k==="del")a.r.splice(i,1);
 else{var j=k==="up"?i-1:i+1;if(a.r[i]&&a.r[j]){t=a.r[i];a.r[i]=a.r[j];a.r[j]=t}}
 dirty=true;save();skKey="";mgKey="";render()}
function auChange(e){if(auiChange(e)||aumChange(e))return;var s=e.target.closest("select[data-ausel]");if(!s)return;var a=auEdit(skSel),r=a.r[+s.dataset.i];if(!r)return;r[s.dataset.ausel]=s.value;dirty=true;save();skKey="";mgKey="";render()}
function skPending(){return !!S.own[26]&&(S.own[26].lv||1)>=5&&!kuroLearned().length}
function skIds(){return Object.keys(S.own).map(Number).sort(function(a,b){return a===26?-1:b===26?1:a-b})}
var skNode="c"; /* nodo seleccionado de la red (ver `treeHtml`) */
/* ===== RED DE HABILIDADES DE KURO (interfaz) ===== el mapa se desplaza con el dedo; los nodos pegados a uno desbloqueado brillan si te llegan los puntos */
var trW=1280,trSL=null,trST=0,trZ=.75,TRZMIN=.2,TRZMAX=1.5,trP={},trDrag=null,trPinch=null,trMoved=false;
/* ZOOM DEL MAPA (2026-12-01, pedido del usuario): barra con − / + / «Ver todo», rueda del ratón y pellizco con dos dedos; se arrastra con el dedo o el ratón. `.trw` mide W×zoom (para que el scroll cuadre) y `.trc` se escala con transform. El zoom se recuerda en localStorage. */
function trApply(z){
 z=Math.max(TRZMIN,Math.min(TRZMAX,z));trZ=z;var W=trW,w=$("trw"),c=w&&w.firstChild,r=$("trzr");
 if(w){w.style.width=W*z+"px";w.style.height=W*z+"px";c.style.transform="scale("+z+")"}if(r)r.value=Math.round(z*100);
 var l=$("trzl");if(l)l.textContent=Math.round(z*100)+" %";try{localStorage.setItem("cc-trz",z)}catch(e){}}
function trZoomAt(z,cx,cy){
 var v=$("trv");if(!v)return;z=Math.max(TRZMIN,Math.min(TRZMAX,z));var rc=v.getBoundingClientRect(),px=cx-rc.left+v.scrollLeft,py=cy-rc.top+v.scrollTop,k=z/trZ;
 trApply(z);v.scrollLeft=px*k-(cx-rc.left);v.scrollTop=py*k-(cy-rc.top);trSL=v.scrollLeft;trST=v.scrollTop}
function trZoomC(z){var v=$("trv");if(!v)return;var rc=v.getBoundingClientRect();trZoomAt(z,rc.left+rc.width/2,rc.top+rc.height/2)}
function trFit(){var v=$("trv");if(!v)return;trApply(Math.min(v.clientWidth,v.clientHeight)/trW);v.scrollLeft=0;v.scrollTop=0;trSL=0;trST=0}
function trDown(e){var v=e.target.closest&&e.target.closest("#trv");if(!v)return;trP[e.pointerId]={x:e.clientX,y:e.clientY};var ids=Object.keys(trP);
 if(ids.length===1){trDrag={sl:v.scrollLeft,st:v.scrollTop,x:e.clientX,y:e.clientY};trMoved=false}
 else if(ids.length===2){var a=trP[ids[0]],b=trP[ids[1]];trPinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,z:trZ};trDrag=null;trMoved=true}}
function trMove(e){if(!trP[e.pointerId])return;trP[e.pointerId]={x:e.clientX,y:e.clientY};var v=$("trv");if(!v)return;var ids=Object.keys(trP);
 if(ids.length>=2&&trPinch){var a=trP[ids[0]],b=trP[ids[1]];trZoomAt(trPinch.z*(Math.hypot(a.x-b.x,a.y-b.y)||1)/trPinch.d,(a.x+b.x)/2,(a.y+b.y)/2)}
 else if(trDrag){var dx=e.clientX-trDrag.x,dy=e.clientY-trDrag.y;if(Math.abs(dx)+Math.abs(dy)>6)trMoved=true;if(trMoved){v.scrollLeft=trDrag.sl-dx;v.scrollTop=trDrag.st-dy;trSL=v.scrollLeft;trST=v.scrollTop}}}
function trUp(e){if(!trP[e.pointerId])return;delete trP[e.pointerId];var ids=Object.keys(trP),v=$("trv");
 if(ids.length<2)trPinch=null;if(!ids.length)trDrag=null;else if(ids.length===1&&v){var p=trP[ids[0]];trDrag={sl:v.scrollLeft,st:v.scrollTop,x:p.x,y:p.y}}}
function trWheel(e){if(!e.target.closest("#trv"))return;e.preventDefault();trZoomAt(trZ*(e.deltaY<0?1.12:1/1.12),e.clientX,e.clientY)}
function treeHtml(id){
 var g=TRG[id],W=2*g.cx,pts=trPts(id),h='<div class="trp"><span>⭐ Puntos: <b>'+pts+'</b> <span class="dim">('+TRPL+' por nivel · gastados '+trSpent(id)+')</span></span><button class="btn" data-a="treset"'+(trL(id).length?"":" disabled")+'>↺ Restablecer</button></div>';
 if(S.trNew&&id===26)h+='<div class="skc"><div class="dim">🔄 <b>El árbol ha cambiado:</b> ahora es más grande, ganas '+TRPL+' puntos por nivel y solo puedes llevar '+TREQ+' habilidades equipadas. Se te han devuelto los puntos; he vuelto a desbloquear lo que tenías si te llegaban.</div><button class="btn" data-a="trok">Entendido</button></div>';
 trW=W;var eqs=eqSk(id),lrn=trLearned(id);
 var bo=trBonus(id),bl=["a","h","d","pc","c","v"].filter(function(s){return bo[s]>0}).map(function(s){return '<span class="trb">'+TRSTAT[s][1]+' +'+trN(Math.round(bo[s]*10)/10)+' '+TRSTAT[s][0]+'</span>'});if(bo.seg)bl.push('<span class="trb">'+ic("barnode")+' +'+bo.seg+' segmento'+(bo.seg>1?"s":"")+' de barra amarilla</span>');
 var trsH='<div class="trs"><b>✨ Poder del árbol</b><div>'+(bl.length?bl.join(""):'<span class="dim">Todavía nada: desbloquea nodos pequeños para ganar estadísticas.</span>')+'</div><div class="dim">Habilidades despertadas: '+(lrn.length?lrn.map(function(k){return skInfo(id,k).ic+' '+skInfo(id,k).n}).join(" · "):"ninguna todavía")+'</div></div>';
 h+='<div class="tre"><span>🎯 Equipadas <b>'+eqs.length+'/'+TREQ+'</b> <button class="dsp pill'+(skOpen.uso?" open":"")+'" data-tg="uso">ℹ️ Cómo se usa</button></span>'+[0,1,2,3].map(function(i){var k=eqs[i];return k?'<button class="tqs on" data-a="tqc" data-k="'+k+'" aria-label="Quitar '+skInfo(id,k).n+'" style="border-color:'+skInfo(id,k).col+'"><span>'+skInfo(id,k).ic+'</span><small>'+skInfo(id,k).n+'</small></button>':(lrn.length>eqs.length?'<button class="tqs free" data-a="tpk" aria-label="Elegir una habilidad"><span>＋</span><small>elegir</small></button>':'<button class="tqs" disabled><span>·</span><small>vacío</small></button>')}).join("")+'</div>'+(skOpen.uso?'<div class="stx" style="font-size:15px">Toca un hueco libre (＋) para elegir una de tus habilidades desbloqueadas; toca una equipada para quitarla. Las habilidades que desbloqueas se equipan solas si hay hueco.<br>Arrastra para moverte; pellizca, usa la rueda del ratón o la barra para acercar y alejar. Toca un nodo para ver qué da.</div>':"")+autoBlock(id)+auiBlock()+aumBlock();
 var cut=h.length;h+='<div class="trz"><button class="btn" data-a="tzm" aria-label="Alejar">−</button><input type="range" id="trzr" min="25" max="150" value="'+Math.round(trZ*100)+'" aria-label="Zoom"><button class="btn" data-a="tzp" aria-label="Acercar">+</button><span class="dim" id="trzl">'+Math.round(trZ*100)+' %</span><button class="btn" data-a="tzf">Ver todo</button></div><div class="trv" id="trv"><div class="trw" id="trw" style="width:'+W*trZ+'px;height:'+W*trZ+'px"><div class="trc" style="width:'+W+'px;height:'+W+'px;transform:scale('+trZ+')"><svg viewBox="0 0 '+W+' '+W+'">'+g.E.map(function(e){var A1=g.N[e[0]],B1=g.N[e[1]],on=(e[0]==="c"||trHas(id,e[0]))&&(e[1]==="c"||trHas(id,e[1]));return '<line class="'+(on?"on":"")+'" x1="'+A1.x+'" y1="'+A1.y+'" x2="'+B1.x+'" y2="'+B1.y+'"/>'}).join("")+'</svg>';
 Object.keys(g.N).forEach(function(k){var N=g.N[k],on=k==="c"||trHas(id,k),can=trCan(id,k),near=!on&&trAvail(id,k)&&!can&&!trNeed(id,k),sk=N.kind==="k",ic=sk?skInfo(id,N.sk).ic:N.ic;
  h+='<button class="tn2 '+N.kind+(N.big?" fd":"")+(sk&&eqs.indexOf(N.sk)>-1?" eqd":"")+(on?" on":can?" can":near?" near":"")+(k===skNode?" sel":"")+'" style="left:'+N.x+'px;top:'+N.y+'px" data-n="'+k+'" aria-label="'+(sk?skInfo(id,N.sk).n:N.t)+'"><span>'+ic+'</span>'+(N.cost>1?'<small>'+N.cost+'</small>':'')+'</button>'});
 h+='</div></div></div>';
 var tail=h;h=""; /* la tarjeta de info sale FLOTANDO sobre la red (2026-12-02; antes: debajo de la red, había que bajar) */
  var N=g.N[skNode]||g.N.c,on=N.id==="c"||trHas(id,N.id),sk=N.kind==="k",hk=sk?skInfo(id,N.sk):null;
 h+='<div class="skc'+(on?" on":"")+'"><div class="skt"><span class="ski"'+(hk?' style="border-color:'+hk.col+'"':"")+'>'+(hk?hk.ic:N.ic)+'</span><b>'+(hk?hk.n:N.t)+'</b></div><div class="dim">'+(hk?hk.d:N.d)+'</div><div class="sko">'+(N.id==="c"?"":N.kind==="z"?"Habilidad · próximamente":sk?"Habilidad · cuesta "+N.cost+" puntos":N.kind==="b"?"Cuesta "+N.cost+" puntos":"")+'</div>';
 if(N.kind==="z")h+='<div class="sko">🔒 Todavía no se puede desbloquear.</div>';
 else if(N.id!=="c"){if(on)h+='<div class="sko">✔ Desbloqueado</div>'+(sk?(eqs.indexOf(N.sk)>-1?'<button class="btn" data-a="tqs" data-k="'+N.sk+'">Quitar de las equipadas</button>':eqs.length<TREQ?'<button class="btn" data-a="tqe" data-k="'+N.sk+'">Equipar ('+eqs.length+'/'+TREQ+')</button>':'<div class="sko">Ya llevas '+TREQ+' equipadas: quita una (toca su hueco de arriba) para equipar esta.</div>'):"");else if(trCan(id,N.id))h+='<button class="btn" data-a="tunl" data-k="'+N.id+'">Desbloquear ('+N.cost+' '+(N.cost>1?"puntos":"punto")+')</button>';else if(trAvail(id,N.id)&&trNeed(id,N.id))h+='<div class="sko">🔒 '+trNeed(id,N.id)+'</div>';else if(trAvail(id,N.id))h+='<div class="sko">Te faltan '+(N.cost-pts)+' punto'+(N.cost-pts>1?"s":"")+'.</div>';else{var pp=trPath(id,N.id);if(!pp||!pp.length)h+='<div class="sko">Bloqueado: no hay camino hasta este nodo.</div>';else if(trNeed(id,N.id))h+='<div class="sko">🔒 '+trNeed(id,N.id)+'</div>';else{var pc=trCost(id,pp);h+='<div class="sko">Está lejos: para llegar hay que desbloquear antes '+(pp.length-1)+' nodo'+(pp.length>2?"s":"")+' del camino. En total '+pc+' punto'+(pc>1?"s":"")+'.</div>'+(pts>=pc?'<button class="btn" data-a="tgo" data-k="'+N.id+'">Desbloquear el camino ('+pc+' puntos)</button>':'<div class="sko">⚠ No llegas hasta aquí: te faltan '+(pc-pts)+' puntos.</div>'+(pts>0?'<button class="btn" data-a="tgo" data-k="'+N.id+'">Acercarme todo lo posible ('+pts+' '+(pts>1?"puntos":"punto")+')</button>':''))}}}
 return tail.replace('<div class="trv" id="trv">','<div class="trh"><div class="trv" id="trv">')+(skNode!=="c"?h.replace('<div class="skt">','<button class="tcl" data-a="tclose" aria-label="Cerrar">✕</button><div class="skt">')+'<div class="skmr" aria-hidden="true">▼ Desliza para ver más ▼</div></div>':"")+'</div>'+trsH}
/* El apartado de gemas está en gris y bloqueado hasta tener la primera gema (2026-11-30): esquirlas → fusionarlas → tutorial → gema → tutorial de magias. Sin pistas de dónde salen las esquirlas (es un secreto). */
function gemUnl(){return S.gems.length>0||S.tutGem>=1}
function gemBlock(id){
 if(!gemUnl())return '<h3 class="skl">💠 Gemas de magia 🔒</h3><div class="stx glk"><div class="dim">Bloqueado: todavía no has conseguido ninguna gema de magia.</div><div class="gslots gblk"><button class="gslot" disabled><span class="gic">'+ic("gem_empty")+'</span><b>Hueco vacío</b></button><button class="gslot" disabled><span class="gic">'+ic("gem_empty")+'</span><b>Hueco vacío</b></button></div></div>';
 var a=(S.gs[id]||[0,0]).slice(0,2),h='<h3 class="skl">💠 Gemas de magia</h3><div class="stx"><div class="dsp'+(skOpen.mguso?" open":"")+'" data-tg="mguso">ℹ️ Cómo funcionan las gemas</div>'+(skOpen.mguso?'<div class="dim">Cada gema da una magia que sale en el menú de combate (✨ Magia) de este personaje. Tiene 2 huecos. Para conseguir gemas, funde '+GEMN+' esquirlas arcanas en la Mochila.</div>':"")+'<div class="gslots gblk">';
 [0,1].forEach(function(i){var g=gemByU(a[i]);h+='<button class="gslot'+(g?" on":"")+'" data-gs="'+i+'">'+(g?'<span class="gic">'+MG[g.m].ic+'</span><b>'+gName(g)+'</b><small>Toca para quitar</small>':'<span class="gic">'+ic("gem_empty")+'</span><b>Hueco vacío</b>')+'</button>'});
 h+='</div><div class="gblk" style="margin-top:8px"><b>Gemas disponibles</b></div>';
 var free=S.gems.filter(function(g){return gemOwner(g.u)===null}),used=S.gems.filter(function(g){var o=gemOwner(g.u);return o!==null&&o!==id});
 h+=free.length?free.map(function(g){var go=skOpen["g"+g.u];return '<div class="gem"><span class="dsc'+(go?" open":"")+'" data-tg="g'+g.u+'" style="flex:1">'+MG[g.m].ic+' <b style="color:var(--r'+gRar(g)+')">Gema de '+gName(g)+'</b>'+(go?'<small class="dim">'+MG[g.m].d+(gLv(g)?' Nivel '+FG_TAG[gLv(g)]+': '+fgFx(g.m,gLv(g))+'.':'')+'</small>':"")+'</span><button class="btn" data-ge="'+g.u+'">Equipar</button></div>'}).join(""):'<div class="dim">No tienes gemas libres.</div>';
 if(used.length)h+='<div class="dim" style="margin-top:4px">'+used.map(function(g){return MG[g.m].ic+' '+gName(g)+' (en '+esc(CH[gemOwner(g.u)][0])+')'}).join(" · ")+'</div>';
 h+=fgBlock();h+='<div class="dim gblk" style="margin-top:6px">🔷 Esquirlas arcanas: <b>'+(S.mats.esquirla||0)+' / '+GEMN+'</b> (se funden en la Mochila)</div></div>';
 return h}
function renderSk(){
 if($("p-sk").hidden)return;
 var ids=skIds();if(!ids.length)return;if(ids.indexOf(skSel)<0){skSel=ids[0];skNode="c"}
 var id=skSel,lv=S.own[id].lv||1,key=id+"|"+lv+"|"+JSON.stringify(S.tr)+"|"+ids.join(",")+"|"+CH[26][0]+"|"+skNode+"|"+JSON.stringify([S.au,S.aui,S.aum,S.aiw,S.items,S.tq,S.trNew,skOpen]);if(key===skKey)return;skKey=key;
 var tv=$("trv");if(tv){trSL=tv.scrollLeft;trST=tv.scrollTop}
 var h='<div class="sumrow skhd"><button class="btn" data-a="prev"'+(ids.length<2?" disabled":"")+'>◀</button><div class="skn">'+CH[id][0]+'<small> · Nv '+lv+'</small></div><button class="btn" data-a="next"'+(ids.length<2?" disabled":"")+'>▶</button></div>';
 h+=treeHtml(id);
 $("skbody").innerHTML=h;skMore();
 if(TRG[id]){var t2=$("trv");if(t2){if(trSL===null){t2.scrollLeft=trW/2*trZ-t2.clientWidth/2;t2.scrollTop=trW/2*trZ-t2.clientHeight/2}else{t2.scrollLeft=trSL;t2.scrollTop=trST}}}
}
function skMore(){var c=document.querySelector(".trh>.skc"),m=c&&c.querySelector(".skmr");if(m)m.style.visibility=c.scrollHeight>c.clientHeight+4&&c.scrollTop+c.clientHeight<c.scrollHeight-6?"visible":"hidden"} /* aviso «Desliza para ver más» en la tarjeta del nodo cuando hay más contenido abajo (el botón de desbloquear puede quedar fuera de la vista) */
document.addEventListener("scroll",function(e){if(e.target.classList&&e.target.classList.contains("skc"))skMore()},true);
/* PESTAÑA «MAGIAS» (2026-12-01, pedido del usuario): las gemas de magia tienen su propia pestaña en Personajes (antes eran un apartado al final de Habilidades, difícil de encontrar). Mismo selector ◀ ▶ de personaje; `gemBlock(id)` pinta huecos y gemas. Más adelante: fusionar gemas para subir de nivel, etc. */
function renderMg(){
 if($("p-mg").hidden)return;
 var ids=skIds();if(!ids.length)return;if(ids.indexOf(mgSel)<0)mgSel=ids[0];
 var id=mgSel,key=id+"|"+ids.join(",")+"|"+CH[26][0]+"|"+JSON.stringify([S.gems,S.gs,S.mats.esquirla||0,S.tutGem||0,skOpen]);if(key===mgKey)return;mgKey=key;
 var h='<div class="sumrow skhd"><button class="btn" data-a="prev"'+(ids.length<2?" disabled":"")+'>◀</button><div class="skn">'+CH[id][0]+'<small> · Nv '+(S.own[id].lv||1)+'</small></div><button class="btn" data-a="next"'+(ids.length<2?" disabled":"")+'>▶</button></div>';
 $("mgbody").innerHTML=h+gemBlock(id)}
function tgClick(e){var t=e.target.closest("[data-tg]");if(!t)return false;var n=t.dataset.tg;skOpen[n]=!skOpen[n];skKey="";mgKey="";render();return true}
function mgClick(e){if(tgClick(e))return;
 var gb=e.target.closest("button[data-gs]"),ge=e.target.closest("button[data-ge]"),fz=e.target.closest("button[data-fz]");if(fz){fzOpen(fz.dataset.fz);return}if(gb){gemUnequip(mgSel,+gb.dataset.gs);return}if(ge){gemEquip(mgSel,+ge.dataset.ge);return}
 var b=e.target.closest("button[data-a]");if(!b||b.disabled)return;var ids=skIds(),i=ids.indexOf(mgSel);
 if(b.dataset.a==="prev")mgSel=ids[(i+ids.length-1)%ids.length];else if(b.dataset.a==="next")mgSel=ids[(i+1)%ids.length];
 mgKey="";render()}
function skClick(e){if(tgClick(e))return;
 var aw=e.target.closest("button[data-aw]");if(aw){iaClick(aw);return}var am=e.target.closest("button[data-am]");if(am){aumClick(am);return}var ai=e.target.closest("button[data-ai]");if(ai){auiClick(ai);return}var au=e.target.closest("button[data-au]");if(au){if(!au.disabled)auClick(au);return}
 var nb=e.target.closest("button[data-n]");if(nb){skNode=nb.dataset.n;skKey="";mgKey="";render();return}
 var b=e.target.closest("button[data-a]");if(!b||b.disabled)return;var a=b.dataset.a,ids=skIds(),i=ids.indexOf(skSel);
 if(a==="prev"){skSel=ids[(i+ids.length-1)%ids.length];skNode="c";trSL=null}
 else if(a==="next"){skSel=ids[(i+1)%ids.length];skNode="c";trSL=null}
 else if(a==="tzm"){trZoomC(trZ/1.25);return}
 else if(a==="tzp"){trZoomC(trZ*1.25);return}
 else if(a==="tzf"){trFit();return}
 else if(a==="tclose"){skNode="c";skKey="";render();return}
 else if(a==="tunl"){trUnlock(skSel,b.dataset.k);return}
 else if(a==="tgo"){trGo(skSel,b.dataset.k);return}
 else if(a==="tqe"){trEquip(skSel,b.dataset.k);return}
 else if(a==="tqs"){trUnequip(skSel,b.dataset.k);return}
 else if(a==="tqc"){skAskDel(skSel,b.dataset.k);return}
 else if(a==="tpk"){skPick(skSel);return}
 else if(a==="trok"){S.trNew=0;dirty=true;save();skKey=""}
 else if(a==="treset"){askConfirm("¿Restablecer el árbol?","Se quitan TODOS los nodos desbloqueados y recuperas todos los puntos para repartirlos otra vez. Es gratis.","Sí, restablecer",function(){trReset(skSel)});return}
 skKey="";mgKey="";render();
}
