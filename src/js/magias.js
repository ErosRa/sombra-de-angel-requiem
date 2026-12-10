// Magias y gemas, hielo, ataques de la Bestia y turno del enemigo. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* ===== MAGIAS Y GEMAS (2026-11-29) =====
 Al picar mineral hay una probabilidad (FRP) de sacar una «esquirla arcana»; con GEMN esquirlas se forma sola una GEMA DE MAGIA al azar (S.gems = [{u,m}], m = clave de MG). Cada personaje tiene 2 huecos de gema (S.gs[id] = [u,u]); se equipan en la pestaña Magias. Las magias de las gemas equipadas salen en el menú de combate («✨ Magia») y se usan como una habilidad (cola CQ, gastan la barra amarilla).
 REFLEJOS: los aliados vivos pueden hacer ESQUIVA PERFECTA en el siguiente ataque del enemigo: aro AZUL sobre el aliado atacado; si tocas la arena justo al impactar, no recibe daño. */
var MG={cura:{n:"Cura",ic:"💚",d:"Cura al aliado con menos vida un 45 % de su vida máxima (un poco más que una poción)."},escudo:{n:"Escudo de luz",ic:"🛡️",d:"Todo el equipo recibe un 30% menos de daño durante 20 segundos."},relampago:{n:"Relámpago",ic:"🌩️",d:"Un rayo cae sobre el enemigo y le hace mucho daño, ignorando su defensa."},hielo:{n:"Hielo",ic:"❄️",d:"El enemigo se ralentiza: tarda el doble en atacar durante 12 segundos."},foco:{n:"Foco",ic:"🎯",d:"Durante 3 turnos de cada personaje, el crítico sale el 80% de las veces y pega mucho más fuerte."},reflejos:{n:"Reflejos",ic:"🔵",r:1,d:"Los aliados podrán esquivar por completo los 3 siguientes ataques del enemigo: toca la arena justo cuando el aro azul se cierre."},prisa:{n:"Prisa",ic:"⚡",r:1,d:"Los aliados cargan la barra amarilla el doble de rápido durante 30 segundos."}},MGCURA=.45,FRP=.1,FRLV=8,GEMN=25,RFL={},HT={},SHL={},FOT={},SHM=.7,SH_T=20,RLM=6,ICEM=.5,ICE_T=12,FOC_N=3,FOC_P=80,FOC_CD=100,MGRARE=.15,HASTE=2,HASTE_T=30,RFLN=3,DG={win:null,lock:0};
/* detalle numérico en cada descripción (sale de las constantes) */
MG.relampago.d="Un rayo cae sobre el enemigo: daño = "+RLM+"× tu ataque, ignorando su defensa. No falla.";
MG.hielo.d="No hace daño. El enemigo tarda el doble en atacar durante "+ICE_T+" segundos.";
MG.foco.d="No hace daño por sí sola. Durante "+FOC_N+" turnos de cada personaje, el crítico sale el "+FOC_P+"% de las veces y su daño crítico sube +"+FOC_CD+"%.";
function gemByU(u){return S.gems.filter(function(g){return g.u===u})[0]}
function gemOwner(u){for(var k in S.gs){if((S.gs[k]||[]).indexOf(u)>-1)return+k}return null}
function gemsOf(id){return((S.gs&&S.gs[id])||[]).map(gemByU).filter(Boolean)}
function magics(id){var o={},l=[];gemsOf(id).forEach(function(g){if(!o[g.m]){o[g.m]=1;l.push(g.m)}});return l}
/* FUNDIR ACERO → SELLO (2026-12-01, idea del usuario): SFUSE (30) Acero del Clan = 1 Sello del Clan, sin depender del jefe. Botón en la Mochila (ficha del acero: fundir 1 o todo lo posible) y en el Taller (receta abierta a la que le falta sello). */
var SFUSE=30;
function sealFuse(all){var k=Math.floor((S.mats.acero_clan||0)/SFUSE),n=all?k:Math.min(1,k);if(n<1)return;S.mats.acero_clan-=n*SFUSE;S.mats.sello_clan=(S.mats.sello_clan||0)+n;dirty=true;crKey="";invKey="";save();log("📜 Fundes "+n*SFUSE+" de Acero del Clan y obtienes "+n+" Sello"+(n>1?"s":"")+" del Clan.");render()}
function gemFuse(){ /* FUSIÓN MANUAL (Mochila): GEMN esquirlas → una gema de magia al azar */
 if((S.mats.esquirla||0)<GEMN)return;S.mats.esquirla-=GEMN;
 var ra=Math.random()<MGRARE,ks=Object.keys(MG).filter(function(k){return !MG[k].q&&!!MG[k].r===ra}),m=ks[Math.floor(Math.random()*ks.length)]; /* las raras salen con menos probabilidad (MGRARE) */ S.gems.push({u:++S.gnu,m:m});dirty=true;skKey="";mgKey="";invKey="";save();
 log("💠 Fusionas "+GEMN+" esquirlas y obtienes la gema de "+MG[m].n+".");gemWin(m);gemTutStart();render()}
/* TUTORIAL DE LA PRIMERA GEMA (S.tutGem: 0 pendiente, 1 guiando, 2 hecho): al fundir la primera, guía a Personajes → Magias, ventana explicada y cartel sobre «Equipar» (tapHint). Solo termina al equipar una gema (gemEquip). */
var gemSeen=false,gemScr=false;
function gemTutStart(){if(S.tutGem||S.gems.some(function(g){return gemOwner(g.u)!==null}))return;S.tutGem=1;S.unl.mg=1;gemSeen=gemScr=false;S.gq=(Array.isArray(S.gq)?S.gq:[]).filter(function(k){return k!=="gem"});S.gq.unshift("gem");dirty=true;save()}
function gemTutEnd(){if(S.tutGem!==1)return;S.tutGem=2;S.gq=(S.gq||[]).filter(function(k){return k!=="gem"});dirty=true;log("💠 ¡Gema equipada! En combate: toca la carta del personaje → ✨ Magia.")}
/* TUTORIAL DEL ACERO DEL CLAN (2026-12-02, pedido del usuario): la primera vez que cae Acero del Clan, la Mochila se ilumina (guide("acero")) y al entrar explica cómo fundirlo en Sellos. */
function aceroShow(){popup('<h2>🔩 ¡Tu primer Acero del Clan!</h2><p>Lo sueltan los enemigos del Clan Musaäshi. Se usa para fabricar equipo del Clan en el <b>Taller</b>.</p><h3>Fundir: Acero → Sello</h3><p>Algunas recetas piden <b>📜 Sellos del Clan</b>, que normalmente solo sueltan los jefes. Pero puedes <b>fundir</b> tú mismo: <b>'+SFUSE+' de Acero del Clan = 1 Sello</b>.</p><ul><li><b>En la Mochila:</b> toca el Acero del Clan (apartado 🧱 Materiales → Del Clan) y pulsa «📜 Fundir '+SFUSE+' → 1 Sello del Clan» (o «Fundir todo» si tienes mucho).</li><li><b>En el Taller:</b> si a una receta solo le falta el Sello y tienes acero de sobra, sale ahí mismo el botón para fundirlo.</li></ul><p class="dim">Ojo: el acero que fundes ya no sirve para recetas, así que mira antes cuánto te pide cada pieza.</p>')}
/* TUTORIAL DEL MERCADO (2026-12-04, pedido del usuario): al superar al jefe de la etapa 30 el Mercado se abre y, cuando se han terminado los demás tutoriales guiados de esa etapa (cola `S.gq` vacía, Taller/NPCs ya abiertos), el grupo «Mercado» se ilumina (`guide("mkt")`, flag `S.tutMkt`) y al entrar explica cómo comprar, vender y cobrar. También se puede repetir desde Más → Tutorial. */
function mktShow(go){popup('<h2>🏪 ¡El Mercado!</h2><p>Aquí compras y vendes con otros jugadores. Necesitas entrar con tu cuenta (<b>Más → Partida</b>) y tener un apodo (<b>Social → Amigos</b>).</p><ul><li><b>Comprar:</b> toca un anuncio y pulsa «Comprar». Puedes filtrar por tipo y buscar por nombre.</li><li><b>Vender:</b> la pestaña «Vender» es tu Mochila: toca una pieza, material, objeto o gema y pon el precio que quieras (no hay topes). Lo que llevas puesto no sale.</li><li><b>Comisión:</b> al vender, el mercado se queda el <b>10 %</b>. Si pides 1000, cobras 900.</li><li><b>Cobrar:</b> cuando alguien te compre, tu ryo queda «por cobrar» y la pestaña brilla: entra y pulsa «Cobrar».</li><li><b>Regalos:</b> puedes dirigir un anuncio solo a un amigo; con precio 0 es un regalo.</li><li><b>Mis anuncios:</b> ahí ves lo que tienes a la venta y lo retiras con un toque.</li></ul><p class="dim">Los cristales y los personajes no se pueden vender.</p>',go?"mkt":null)}
function gemShow(){gemSeen=true;popup('<h2>💠 ¡Tu primera gema de magia!</h2><p>Para usar su magia hay que <b>equiparla</b> en un personaje:</p><p>1. Con ◀ ▶ elige a quién dársela.<br>2. Pulsa <b>«Equipar»</b> en la gema (estás en <b>Personajes → Magias</b>).</p><p class="dim">Después, en combate, toca la carta de ese personaje y elige <b>✨ Magia</b>. Gasta la barra amarilla, como una habilidad.</p>')}
function gemWin(m){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win" style="text-align:center"><h2>💠 ¡Has obtenido '+MG[m].n+'!</h2><div style="font-size:64px;margin:6px 0">'+MG[m].ic+'</div><p><b style="color:var(--gold)">Gema de '+MG[m].n+'</b>'+(MG[m].r?' <b style="color:#b48cff">· Rara</b>':' <span class="dim">· Común</span>')+'</p><p class="dim">'+MG[m].d+'</p><p class="dim">Equípala en <b>Personajes → Magias</b>.</p><div class="sumrow" style="justify-content:center"><button class="btn">¡Genial!</button></div></div>';
 o.addEventListener("click",function(e){if(e.target.closest("button"))o.remove()});document.body.appendChild(o)}
function gemEquip(id,u){var a=S.gs[id]=(S.gs[id]||[0,0]).slice(0,2);while(a.length<2)a.push(0);if(gemOwner(u)!==null)return;var i=a.indexOf(0);if(i<0){log("No quedan huecos libres: quita una gema primero.");return}a[i]=u;S.gs[id]=a;gemTutEnd();dirty=true;skKey="";mgKey="";save();render()}
function gemUnequip(id,i){var a=S.gs[id];if(!a||!a[i])return;a[i]=0;if(CQ[id]&&CQ[id].t==="magic"&&magics(id).indexOf(CQ[id].m)<0)delete CQ[id];dirty=true;skKey="";mgKey="";save();render()}
/* GESTO AL LANZAR UNA MAGIA (2026-12-01): antes de que salga el efecto, el que lanza CARGA unos 550 ms en su sitio: aura, anillos que se cierran en los pies y motas de luz del color de la magia, y su DIBUJO de lanzar (`MGP[id]`, de Gemini: [0] concentrándose, [1] soltando; Kuro con sellos de manos, Lyra con el bastón y la palma abierta, Valerius con la espada clavada). El dibujo se coloca encima del de reposo (que se oculta) igualando alto del personaje y posición de la cabeza (`MGI`). OJO (2026-12-02): la arena está ESCALADA con `transform` (en PC ~1,35), así que lo medido con `getBoundingClientRect` hay que dividirlo por esa escala (`sc`) antes de ponerlo en px dentro de la arena; antes no se dividía y en PC el dibujo de lanzar salía ~35 % más grande (Lyra «se hacía enorme» al usar objetos y magias). Luego un destello y sale el efecto de siempre (`castMagicFx`). Sin gesto si la pestaña está oculta (modo rápido). Antes: Kuro levantaba la espada (`LN.atk[2]`, parecía un ataque) y Valerius y Lyra solo tenían aura. */
var MGCOL={cura:"#7be0a0",escudo:"#ffe58a",relampago:"#cfe6ff",hielo:"#8fd8ff",foco:"#ffc83a",prisa:"#fff05a",reflejos:"#5aa8ff"},MGPRE=550;
function castMagic(id,m,done,tg){gesture(id,MGCOL[m]||"#ffe58a",MGPRE,function(){castMagicFx(id,m,done,tg)})}
/* gesture(id,col,ms,go): el personaje hace su gesto (aura + dibujo de lanzar) durante `ms` ms y luego llama a `go`. Lo usan las magias (MGPRE) y los objetos (más corto). El dibujo de lanzar solo se muestra cuando YA ha cargado (si no, el personaje se quedaba invisible un instante: arreglado el 2026-12-01; las poses también se precargan en `MGIM`). */
/* imgSet(urls,cb): una <img class="vx"> por dibujo (ocultas); llama a cb(lista) cuando TODAS están decodificadas. Así el personaje solo esconde su dibujo de reposo cuando las poses nuevas se pueden pintar al instante y cambiar de pose es solo mostrar/ocultar (nunca cambiar `src`, que dejaba un hueco en blanco y el personaje «desaparecía» un instante: arreglado el 2026-12-01, 2.ª vez). Si no cargan en 600 ms, no se llama a cb y el personaje se queda en reposo. */
function imgSet(urls,cb){
 var n=0,fin=false,list=urls.map(function(u){var i=document.createElement("img");i.className="vx";i.alt="";i.style.imageRendering="auto";i.style.visibility="hidden";i.src=u;return i});
 function ok(){if(++n===list.length&&!fin){fin=true;cb(list)}}
 list.forEach(function(i){if(i.decode)i.decode().then(ok,ok);else if(i.complete)ok();else{i.onload=i.onerror=ok}});
 return list}
function gesture(id,col,ms,go){
 var el=elOf(id);if(hdn()||!el){go();return}
 var z=zf(el),c=C(el),fy=c.y+el.offsetHeight/2-3,vp=el.querySelector(".vp"),P=MGP[id],I=MGI[id],ims=null,gone=false,cur=0;
 if(P&&I&&vp){var R=vp.getBoundingClientRect(),E=el.getBoundingClientRect(),sc=R.height/(vp.offsetHeight||R.height),hpx=vp.offsetHeight*I.cf;
  ims=imgSet(P.map(function(f){return f.u}),function(l){
   if(gone||!el.isConnected||!vp.isConnected)return;
   l.forEach(function(im,k){var f=P[k],w=f.w/f.h*hpx;im.style.height=hpx+"px";im.style.width=w+"px";im.style.left=((R.left+I.hx*R.width-E.left)/sc-f.ax/100*w)+"px";im.style.bottom=((E.bottom-R.bottom)/sc)+"px";el.appendChild(im)});
   l[cur].style.visibility="";vp.style.visibility="hidden";
   l.forEach(function(im){A(im,[{filter:"drop-shadow(0 0 2px "+col+")"},{filter:"drop-shadow(0 0 14px "+col+") brightness(1.3)"}],ms,{fill:"forwards",easing:"ease-in"})})});
  ST(function(){cur=1;if(ims&&ims[0].isConnected&&ims[1].isConnected){ims[0].style.visibility="hidden";ims[1].style.visibility=""}},ms*.55)}
 else A(el,[{filter:"none"},{filter:"drop-shadow(0 0 12px "+col+") brightness(1.3)"}],ms,{easing:"ease-in"});
 skAura(c.x,c.y,120*z,170*z,col,ms+160,.75);
 [0,.35].forEach(function(f){ST(function(){skRing(c.x,fy,z*1.2,col,ms*.7,true)},ms*f)});
 skDrops(c.x,fy,col,Math.round(ms/60),"ember",z);
 ST(function(){skRing(c.x,fy,z*1.6,col,520,false);sparks(c.x,fy-20*z,10,col);buzz(12);go()},ms);
 ST(function(){gone=true;if(ims)ims.forEach(function(im){im.remove()});if(vp)vp.style.visibility=""},ms+450)}
/* HIELO (2026-12-04, 2.ª versión; el usuario no quedó convencido de la 1.ª: suelo muy amplio y falso, efecto pegado al enemigo que se movía feo cuando atacaba, y cristales vectoriales planos que desentonan con el arte): la escarcha ya NO va sobre el enemigo ni en el suelo, sino en el BORDE DERECHO DE LA ARENA (donde está el enemigo), fija, y no se mueve con sus ataques. Al lanzar: una ola de frío entra desde el borde, nieve y destellos. Mientras dura: `#icefr` (ver `icyEdge`, style.css). Pendiente: imágenes propias de cristales de hielo (Gemini; ver docs/combate/efectos.md) para sustituir el degradado. */
var FXIM=Object.keys(FXI).map(function(k){var i=new Image();i.src=FXI[k];return i}); /* precarga */
function icyEdge(){var a=$("arena");if(!a)return;var e=$("icefr");
 if(TE().ICE>0&&!vict){if(e&&e.classList.contains("out"))e.classList.remove("out");
  if(!e){e=document.createElement("div");e.id="icefr";var I=function(k,c,d){return '<img class="'+c+'" src="'+FXI[k]+'" alt="" style="animation-delay:'+d+'s">'};
   e.innerHTML='<div class="icg"></div>'+I("corner","icc",.1)+I("ice2","ic2",.28)+I("ice3","ic3",.2)+I("ice1","ic1",0)+'<img class="tw" src="'+FXI.glint+'" alt="" style="right:9%;bottom:44%;animation-delay:.2s"><img class="tw" src="'+FXI.glint+'" alt="" style="right:30%;bottom:36%;animation-delay:1.1s"><img class="tw" src="'+FXI.glint+'" alt="" style="right:3%;bottom:68%;animation-delay:1.8s">';a.appendChild(e)}}
 else if(e&&!e.classList.contains("out")){e.classList.add("out");ST(function(){if(e.classList.contains("out"))e.remove()},500)}}
function iceFx(){
 var fo=TF(),ar=$("arena");if(!fo||!fo.isConnected||!ar)return;
 var f=C(fo),W=ar.offsetWidth,H=ar.offsetHeight,fw=Math.max(80,fo.offsetWidth),col="#bfe8ff",i;
 /* ola de frío desde el borde derecho */
 fxGo(fxEl("icewave",W,0,"width:"+W*.5+"px;height:"+H+"px"),[{transform:"translateX(0)",opacity:0},{transform:"translateX(-35%)",opacity:1,offset:.35},{transform:"translateX(-45%)",opacity:.85,offset:.7},{transform:"translateX(-30%)",opacity:0}],1500);
 skRing(f.x,f.y,fw/34*1.3,col,800);
 /* nieve que cae en la zona del enemigo */
 for(i=0;i<26;i++)(function(i){ST(function(){
  var sx=W*.55+Math.random()*W*.45,sy=-6,sz=2+Math.random()*3.5,dx=(Math.random()-.5)*40;
  fxGo(fxEl("icesn",sx,sy,"width:"+sz*4+"px;height:"+sz*4+"px;background-image:url("+(Math.random()<.5?FXI.flake:FXI.flake2)+")"),[{transform:"translate(0,0)",opacity:0},{transform:"translate("+dx*.4+"px,"+H*.2+"px)",opacity:1,offset:.15},{transform:"translate("+dx+"px,"+H*.95+"px)",opacity:0}],1100+Math.random()*700)},Math.random()*700)})(i);
 /* congelación del enemigo: parpadeo blanco-azulado */
 A(fo,[{filter:"none"},{filter:"brightness(1.9) saturate(.2) drop-shadow(0 0 16px #9fe0ff)",offset:.25},{filter:"drop-shadow(0 0 8px #9fe0ff)",offset:.6},{filter:"none"}],900);
 ST(function(){buzz([20,20,40])},300);
 /* destellos en estrella por el lado del enemigo */
 for(i=0;i<9;i++)(function(i){ST(function(){var gx=W*.5+Math.random()*W*.5,gy=H*.15+Math.random()*H*.7,gs=10+Math.random()*12;
  fxGo(fxEl("glint",gx,gy,"width:"+gs*1.6+"px;height:"+gs*1.6+"px;background-image:url("+FXI.glint+")"),[{transform:"scale(0) rotate(0)",opacity:0},{transform:"scale(1) rotate(45deg)",opacity:1,offset:.4},{transform:"scale(0) rotate(90deg)",opacity:0}],650)},400+i*90)})(i)}
function castMagicFx(id,m,done,tg){
 var el=elOf(id),lv=mgLv(id,m);
 if(m==="cura"){ /* CURA (2026-12-04): magia normal (1 segmento); cura MGCURA de la vida máxima al aliado ELEGIDO (como las pociones; si ya no sirve, el vivo con menos vida en proporción; puede ser el propio lanzador) */
  var cl=team().filter(alive).sort(function(a,b){return AH[a]/mhp(a)-AH[b]/mhp(b)}),ct=(tg!==undefined&&alive(tg)&&S.own[tg])?tg:cl.length?cl[0]:id,cg=Math.max(0,Math.min(mhp(ct),AH[ct]+mhp(ct)*FG_CURA[lv]*hmul()*lhPot())-AH[ct]);
  AH[ct]+=cg;log(CH[id][0]+" lanza Cura sobre "+CH[ct][0]+": +"+fmt(cg)+" de vida.");
  var cte=elOf(ct);if(hdn()||!el||!cte){done();return}
  actFx(el,900);var cc=C(el),ctp=C(cte);mk("skill",(ic("cure")||"💚")+" Cura",{x:Math.max(70,cc.x),y:cc.y-85},"#7be0a0",1400);
  ST(function(){mk("dmg g","+"+fmt(cg),{x:ctp.x,y:ctp.y-40},null,900);plusFx(ctp.x,ctp.y-30,26);plusFx(ctp.x-20,ctp.y-10,18);mk("ring","",{x:ctp.x,y:ctp.y+10},"#7be0a0",700);skAura(ctp.x,ctp.y-30,150,170,"#aef5c8",900,.7);A(cte,[{filter:"none"},{filter:"drop-shadow(0 0 12px #7be0a0) brightness(1.4)"},{filter:"none"}],800);render()},450);
  ST(done,1000);return}
 if(m==="reflejos"){
  team().forEach(function(i){if(alive(i))RFL[i]=FG_RFL[lv]});log(CH[id][0]+" lanza Reflejos: los "+FG_RFL[lv]+" siguientes ataques del enemigo se pueden esquivar.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c=C(el);mk("skill",(ic("reflect")||"🔵")+" Reflejos",{x:Math.max(70,c.x),y:c.y-85},"#5aa8ff",1400);
  allyEls().forEach(function(x){var p=C(x);mk("ring","",{x:p.x,y:p.y+10},"#5aa8ff",600);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px #5aa8ff) brightness(1.3)"},{filter:"none"}],800)});
  render();ST(done,1000);return}
 if(m==="prisa"){
  team().forEach(function(i){if(alive(i))HT[i]=FG_HAS[lv]});log(CH[id][0]+" lanza Prisa: la barra amarilla carga el doble de rápido durante "+FG_HAS[lv]+" s.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c=C(el);mk("skill","⚡ Prisa",{x:Math.max(70,c.x),y:c.y-85},"#ffd84a",1400);
  allyEls().forEach(function(x){var p=C(x);mk("ring","",{x:p.x,y:p.y+10},"#ffd84a",600);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px #ffd84a) brightness(1.35)"},{filter:"none"}],800)});
  render();ST(done,1000);return}
 if(m==="escudo"){
  SHMV=FG_SHM[lv];team().forEach(function(i){if(alive(i))SHL[i]=FG_SHT[lv]});log(CH[id][0]+" lanza Escudo de luz: el equipo recibe un "+Math.round((1-SHMV)*100)+"% menos de daño durante "+FG_SHT[lv]+" s.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c=C(el);mk("skill","🛡️ Escudo de luz",{x:Math.max(70,c.x),y:c.y-85},"#ffe58a",1400);
  allyEls().forEach(function(x){var p=C(x);mk("ring","",{x:p.x,y:p.y+10},"#ffe58a",700);skAura(p.x,p.y-30,150,170,"#fff0a8",900,.7);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px #ffe58a) brightness(1.3)"},{filter:"none"}],800)});
  render();ST(done,1000);return}
 if(m==="foco"){
  team().forEach(function(i){if(alive(i))FOT[i]=FG_FOC[lv]+(i===id?1:0)});log(CH[id][0]+" lanza Foco: durante "+FG_FOC[lv]+" turnos de cada personaje, el crítico sale el "+FOC_P+"% de las veces y pega mucho más fuerte.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c2=C(el);mk("skill","🎯 Foco",{x:Math.max(70,c2.x),y:c2.y-85},"#ffd84a",1400);
  allyEls().forEach(function(x){var p=C(x);if(+x.dataset.id===25)return;mk("ring","",{x:p.x,y:p.y+10},"#ffd84a",600);skRing(p.x,p.y+34,1.6,"#ffd84a",700);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px #ffd84a) brightness(1.3)"},{filter:"none"}],800)});
  render();ST(done,1000);return}
 if(m==="hielo"){
  TE().ICE=FG_ICE[lv];log(CH[id][0]+" lanza Hielo: el enemigo ataca el doble de lento durante "+FG_ICE[lv]+" s.");
  if(hdn()||!el){done();return}
  actFx(el,900);var c3=C(el);mk("skill","❄️ Hielo",{x:Math.max(70,c3.x),y:c3.y-85},"#8fd8ff",1400);
  ST(iceFx,380);
  render();ST(done,1300);return}
 if(m==="relampago"){
  var dm=st(id).atk*bm(id)*FG_RLM[lv];log(CH[id][0]+" lanza Relámpago.");
  if(hdn()||!el){dealFoe(dm);done();return}
  actFx(el,1000);var c4=C(el);mk("skill","🌩️ Relámpago",{x:Math.max(70,c4.x),y:c4.y-85},"#bfe6ff",1400);skAura(c4.x,c4.y-20,140,150,"#9ccfff",700,.7);
  ST(function(){bolt()},520);
  ST(function(){var f=C(TF());dealFoe(dm);mk("dmg big","-"+fmt(dm),{x:f.x,y:Math.max(40,f.y-70)},null,1100);foeHurt();foeKnock(26);sparks(f.x,f.y,14,"#bfe6ff");skRing(f.x,f.y+30,2.2,"#bfe6ff",600);buzz([60,30,70]);render()},640);
  ST(done,1200);return}
 done()}
/* Rayo: un zigzag que baja del cielo hasta el enemigo, con un fogonazo de pantalla. */
function bolt(){
 var f=C(TF()),W=$("arena").offsetWidth,H=$("arena").offsetHeight,x=f.x,y=f.y+10,pts=[[x+(Math.random()*20-10),0]],n=7,k;
 for(k=1;k<n;k++)pts.push([x+(Math.random()*54-27)*(1-k/n),y*k/n]);pts.push([x,y]);
 var d=pts.map(function(p,i){return(i?"L":"M")+p[0].toFixed(0)+" "+p[1].toFixed(0)}).join(" ");
 var e=fxEl("bolt",0,0,"");e.innerHTML='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><path d="'+d+'" fill="none" stroke="#7ac0ff" stroke-width="12" stroke-linejoin="round" opacity=".55"/><path d="'+d+'" fill="none" stroke="#f2faff" stroke-width="5" stroke-linejoin="round"/></svg>';
 fxGo(e,[{opacity:0},{opacity:1,offset:.12},{opacity:.25,offset:.3},{opacity:1,offset:.45},{opacity:.2,offset:.7},{opacity:.9,offset:.8},{opacity:0}],520);
 var fl=fxEl("flash",0,0,"");fxGo(fl,[{opacity:0},{opacity:.6,offset:.1},{opacity:0,offset:.35},{opacity:.35,offset:.5},{opacity:0}],520)}
/* Esquiva perfecta: aro azul sobre el aliado atacado, se cierra justo al impactar */
function dodgeArm(el,delay){
 var w={t:performance.now()+delay/SPD,used:false,ok:false};DG.win=w;
 var p=C(el),r=document.createElement("div");r.className="crcue dgcue";r.style.left=p.x+"px";r.style.top=p.y+"px";r.style.animationDuration=delay+"ms";$("fx").appendChild(r);syncAnim();
 ST(function(){r.remove()},delay+240);ST(function(){if(DG.win===w)DG.win=null},delay+700);
}
function dodgeFx(el){
 var p=C(el);A(el,[{transform:"none"},{transform:"translateX(-36px) skewX(-8deg)",offset:.3},{transform:"translateX(-36px) skewX(-8deg)",offset:.6},{transform:"none"}],520);
 mk("fxp","¡Esquiva perfecta!",{x:Math.min(Math.max(p.x,90),$("arena").clientWidth-90),y:p.y-70},"#5aa8ff",1200);mk("burst","✦",p,"#5aa8ff",600);mk("ring","",{x:p.x,y:p.y+10},"#5aa8ff",500);buzz([30,20,30]);
}
function dodgeTap(){
 var n=performance.now(),w=DG.win;if(!w||w.used||n<DG.lock)return;
 if(n>=w.t-260&&n<=w.t+170){w.ok=true;w.used=true;return}
 DG.lock=n+1000;var f=C(TF());mk("fxp","Fallo",{x:f.x,y:f.y-30},"#9aa7ff",600);
}
function rflDown(){Object.keys(RFL).forEach(function(k){if(--RFL[k]<=0)delete RFL[k]})} /* Reflejos dura los RFLN siguientes ataques del enemigo */
/* SEGUNDO ATAQUE DE LA BESTIA «Caída del cielo» (2026-11-30): en ÁREA (todo el equipo). La primera vez al bajar al 50 % de vida y otra al 25 % (`TE().slam` = 0/1/2, se reinicia en spawn). Se agacha, abre las alas, SALE volando de la arena; una sombra crece sobre el equipo con marcas rojas de aviso; cae con onda de choque, golpea a todos (60 % del golpe normal, SLAMK) y aturde a uno al azar (su barra de turno retrocede). Reutiliza los dibujos bestia2_a0..a5. */
var SLAMK=.6;
function slamGo(cb){
 var g=gen,foe=$("foe"),wi=foe.firstChild,wa=EN.bestia.a,T=3000,al=allyEls().filter(function(x){return alive(+x.dataset.id)}),i,n=al.length,mx=0,my=0;
 function ok(){return g===gen&&!vict&&!lose}
 function pose(j,t){ST(function(){if(g===gen&&wi)wi.src=wa[j]},t)}
 for(i=0;i<n;i++){var c=C(al[i]);mx+=c.x;my+=c.y}mx/=n;my/=n;var gy=my+34;
 foe.classList.add("act");wi.dataset.atk=1;wi.src=wa[0];
 var jt=[],jn=14,ji;for(ji=0;ji<=jn;ji++){var ja=ji%jn===0&&ji?0:1+3*ji/jn;jt.push({transform:"translate("+((ji%2?-1:1)*ja).toFixed(1)+"px,"+((ji%3-1)*ja*.5).toFixed(1)+"px)"})}
 A(wi,jt,640,{easing:"linear"}); /* carga: agachado temblando */
 pose(1,640);pose(3,1000);pose(3,1900);pose(4,2090);pose(5,2420);
 A(foe,[{transform:"none",offset:0},{transform:"none",offset:.2,easing:"ease-in"},{transform:"translate(-30px,-720px) scale(1.1)",offset:.38},{transform:"translate(-30px,-720px) scale(1.1)",offset:.66,easing:"ease-in"},{transform:"translate(-60px,0) scale(1.1)",offset:.72},{transform:"translate(-60px,0) scale(1.1)",offset:.8,easing:"ease-out"},{transform:"none",offset:1}],T,{easing:"linear"}); /* sube (sale de la arena), espera y cae */
 ST(function(){if(!ok())return;
  mk("fxp","⚠ ¡Cuidado!",{x:mx,y:gy-110},"#ff6a5a",1100);buzz([40,40,40]);
  var sh=fxEl("slsh",mx,gy,"width:"+(Math.max(160,n*95)+120)+"px;height:70px");
  fxGo(sh,[{transform:"scale(.15)",opacity:.1},{transform:"scale(1)",opacity:.8,offset:.85},{transform:"scale(1.05)",opacity:.9}],1060);
  al.forEach(function(el){var p=C(el),mk2=fxEl("slmk",p.x,p.y+34,"width:90px;height:34px");fxGo(mk2,[{transform:"scale(1.4)",opacity:0},{transform:"scale(.9)",opacity:1,offset:.35},{transform:"scale(1.15)",opacity:.6,offset:.65},{transform:"scale(.9)",opacity:1}],1060)})},1000);
 ST(function(){if(!ok())return;
  var fx0=C(foe).x,i2,q;
  al.forEach(function(el){var id=+el.dataset.id;if(!alive(id))return;var p=C(el);dealAlly(id,eAtk()*3*(1-allyRed(id))*SLAMK);mk("ring","",{x:p.x,y:p.y+10},"#ff5a5a",560);mk("burst","✦",p,"#ff7a5a",620)});
  A($("arena"),[{translate:"0 0"},{translate:"-14px 8px"},{translate:"14px -8px"},{translate:"-11px 5px"},{translate:"8px -3px"},{translate:"-3px 1px"},{translate:"0 0"}],480);buzz([90,40,140]);
  mk("ring","",{x:fx0,y:gy},"#ffb070",700);
  for(q=0;q<=9;q++)(function(q){ST(function(){[-1,1].forEach(function(d){var xx=fx0+d*q*55;if(xx>0&&xx<560){dustAt(xx,gy,3,1.4);if(q%2===0)skDrops(xx,gy,"#7a5532",5,"blood")}})},q*45)})(q);
  if(g===gen&&team().some(alive)){var vv=al.filter(function(el){return alive(+el.dataset.id)});if(vv.length){var sv=vv[Math.floor(Math.random()*vv.length)],sid=+sv.dataset.id,sp=C(sv);STN[sid]=3;render();mk("fxp","💫 Aturdido",{x:sp.x,y:sp.y-70},"#ffe27a",1200)}}
 },2160);
 ST(function(){if(g===gen){delete wi.dataset.atk;foe.classList.remove("act")}cb()},T);
}
function fitDx(esp,wi,vic){var d=esp.dx!==undefined?esp.dx:110;if(!esp.fit||!wi)return d; /* EN[x].fit (px de solape): el salto/embestida NO se pasa del aliado: como mucho llega hasta el centro del aliado menos `fit` (antes el lobo alfa, grande y en la arena estrecha del móvil, se salía por el borde izquierdo y quedaba cortado), nunca menos de 30 px */
 var fr=wi.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),k=(ar.width/$("arena").offsetWidth)||1,fl=(fr.left-ar.left)/k;return Math.max(30,Math.min(d,fl-C(vic).x+esp.fit))}
function howlFx(foe,esp,g){var wi=foe.firstChild,ms=esp.howl,i;wi.dataset.atk=1;wi.src=esp.i[0];
 A(wi,[{transform:"scale(1)",transformOrigin:"50% 100%"},{transform:"scale(1.04,1.1)",transformOrigin:"50% 100%",offset:.25},{transform:"scale(1.04,1.1)",transformOrigin:"50% 100%",offset:.8},{transform:"scale(1)",transformOrigin:"50% 100%"}],ms);
 function mouth(){var ir=wi.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1;return{x:(ir.left-ar.left+esp.hx*ir.width/esp.w)/kk,y:(ir.top-ar.top+esp.hy*ir.height/esp.h)/kk}}
 for(i=0;i<3;i++)ST(function(){if(g!==gen)return;var m=mouth();mk("ring","",m,esp.howlc||"#b27aff",640);mk("ring","",m,"#ff6a8a",460)},120+i*230);
 ST(function(){if(g!==gen)return;var c=C(foe);skAura(c.x,c.y,230,150,esp.howlc||"#b27aff",ms-100,.7);A($("arena"),[{translate:"0 0"},{translate:"-3px 1px"},{translate:"3px -1px"},{translate:"-3px 0"},{translate:"2px 1px"},{translate:"0 0"}],560,{easing:"linear"});buzz([25,25,25])},100)}
function enemyTurn(ei){
 ei=ei||0;EL[ei].tg=0;TI=ei;if(foeDots())return;
 if(TE().BRK>0)TE().BRK--;PVA=PROV>0&&alive(25)&&team().indexOf(25)>-1;if(PVA){PROV--;if(!hdn()){var pf=C(slotEl(ei));mk("fxp","❗ ¡Provocado!",{x:pf.x,y:Math.max(55,pf.y-85)},"#ff5a4a",900)}} /* Provocar: este turno va contra Lyra */
 var al=allyEls().filter(function(x){return alive(+x.dataset.id)});
 if(!al.length){wipe();return}
 busy=true;ACTOR="e";var g=gen,foe=slotEl(ei);spdUpd();
 function done(){if(g===gen){busy=false;PVA=false;spdUpd()}}
 if(carTurn(ei,done))return; /* Disfraz del Carnicero: aún no ataca */
 if(erkDark(ei,done))return; /* Erik: El poder de la oscuridad (1 vez, tras romperse la máscara) */
 serpCons(); /* Constricción de la Serpiente alfa: cada 4.º ataque deja Aturdido al aliado */
 var vic=(PVA&&al.filter(function(x){return +x.dataset.id===25})[0])||(trOf(TE().f)==='caza'&&(EL.length>1||Math.random()<HUNT1)?al.slice().sort(function(a,b){return AH[+a.dataset.id]/mhp(+a.dataset.id)-AH[+b.dataset.id]/mhp(+b.dataset.id)})[0]:al[Math.floor(Math.random()*al.length)]),vid=+vic.dataset.id,d=eAtk()*3*(1-allyRed(vid));if(TE().sur){TE().sur=false;if(!hdn()){var sq=C(slotEl(ei));mk("fxp","🗡️ ¡Por sorpresa!",{x:sq.x,y:Math.max(55,sq.y-85)},"#ffd0a0",1000)}} /* Provocar (PVA) manda sobre Cazador (el lobo muerde al aliado con menos vida) */
 var ek=erkPlan(vic,al);if(ek.vic){vic=ek.vic;vid=+vic.dataset.id;d=eAtk()*3*(1-allyRed(vid))}d*=ek.m;var sg=Math.random()<petBonus().s; /* Erik: Lanza / Tajo en X; sg = Sigilo del Shinobi: el ataque falla */
 if(carMach()){var dn0=done,two=0;done=function(){if(two||g!==gen||vict||lose||!alive(vid)){dn0();return}two=1;EL[ei].x2=1;if(hdn()){dealAlly(vid,d,true);done();return}if(dg){dodgeArm(vic,700+EM[1]);ST(go,700)}else go()}} /* Machetazo: 2.º golpe seguido */
 if(hdn()){if(sg){rflDown();done();return}var b1=AH[vid]||0;dealAlly(vid,d,true);maybePoison(vid);erkHit(vid);trHit(vid,b1-(AH[vid]||0));petCounter(EL[ei],b1-(AH[vid]||0));rflDown();done();return}
 if(foe.dataset.v&&!TE().ult&&TE().hp/eMax()<=.3){eUltGo(done);return}
 var bw=foe.firstChild&&foe.firstChild.dataset&&foe.firstChild.dataset.sp==="bestia"&&!foe.dataset.v;
 if(bw){var rr=TE().hp/eMax(),nd=TE().slam<1&&rr<=.5?1:TE().slam<2&&rr<=.25?(TE().slam?2:1):0;if(nd){TE().slam=nd;slamGo(done);return}} /* Caída del cielo: 1.ª vez al 50 % de vida y 2.ª al 25 % */
 var isV=foe.dataset.v&&foe.firstChild&&foe.firstChild.tagName==="IMG";
 var dg=!!RFL[vid]&&!hdn();
 var EM=emoT();
 function go(){
 if(g!==gen||vict||lose)return;
 foe.classList.add("act");
 var wi=foe.firstChild,esp=!isV&&wi&&wi.dataset&&wi.dataset.sp?EN[wi.dataset.sp]:null,dur=esp&&esp.dur||EM[0]; /* EN[x].dur/.hit/.dx (opcionales): duración del ataque, ms del golpe y avance en px (por defecto 450/250/110; la Bestia, 6 poses, es más larga) */
 if(esp&&esp.chg){var jt=[],jn=Math.round(esp.chg/45),ji; /* EN[x].chg (ms, opcional): CARGA antes de atacar: se queda en la 1.ª pose (agachado) TEMBLANDO, cada vez más fuerte; luego ataca */
  for(ji=0;ji<=jn;ji++){var ja=ji%jn===0&&ji?0:1+3*ji/jn;jt.push({transform:"translate("+((ji%2?-1:1)*ja*(1+(ji%3)*.4)).toFixed(1)+"px,"+((ji%3-1)*ja*.5).toFixed(1)+"px)"})}
  A(wi,jt,esp.chg,{easing:"linear"})}
 if(esp&&esp.scr){var sj=[],sn=Math.round(esp.scr/90),si; /* EN[x].scr (ms): ESCARBA el suelo antes de embestir (jabalí): la imagen da golpecitos hacia abajo y salta tierra delante de las patas */
  for(si=0;si<=sn;si++)sj.push({transform:"translate("+(si%2?-2:0)+"px,"+(si%2?-3:0)+"px) rotate("+(si%2?-1.5:0)+"deg)"});
  A(wi,sj,esp.scr,{easing:"linear"});
  if(esp.scq)A($("arena"),[{translate:"0 0"},{translate:"-1.5px 1px"},{translate:"1.5px -1px"},{translate:"-1px 0"},{translate:"1px 1px"},{translate:"0 0"}],esp.scr/2,{iterations:2,easing:"linear"}); /* EN[x].scq: la arena TIEMBLA mientras escarba (jabalí alfa) */
  for(si=0;si<esp.scr-100;si+=120)ST(function(){if(g!==gen)return;var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,sx=(fr.left-ar.left+fr.width*.16)/kk,sy=(fr.bottom-ar.top)/kk-14;dustAt(sx,sy,2,.8);skDrops(sx,sy,"#7a5532",4,"blood")},si+60)}
 if(esp&&esp.roar){ST(function(){var ir=wi.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,hx=(ir.left-ar.left+esp.roar.x*ir.width/esp.w)/kk,hy=(ir.top-ar.top+esp.roar.y*ir.height/esp.h)/kk,i; /* EN[x].roar={at,x,y}: RUGIDO: 3 ondas que salen de la boca (x,y en px del lienzo), pulso del pecho y temblor suave de la arena */
   for(i=0;i<3;i++)ST(function(){mk("ring","",{x:hx,y:hy},"#ffe2b0",560)},i*180); /* anillos redondos que se expanden desde la boca (ondas del rugido) */
   A(wi,[{transform:"scale(1)",transformOrigin:"50% 100%"},{transform:"scale(1.05)",transformOrigin:"50% 100%",offset:.3},{transform:"scale(1)",transformOrigin:"50% 100%",offset:.55},{transform:"scale(1.04)",transformOrigin:"50% 100%",offset:.8},{transform:"scale(1)",transformOrigin:"50% 100%"}],600,{easing:"ease-in-out"});
   A($("arena"),[{translate:"0 0"},{translate:"-2px 1px"},{translate:"2px -1px"},{translate:"-2px 0"},{translate:"2px 1px"},{translate:"0 0"}],520,{easing:"linear"});buzz([20,20,20])},esp.roar.at)}
 if(esp){var wa=esp.a;wi.dataset.atk=1;(EM[3]||esp.t||[0,90,220,360]).forEach(function(t,j){ST(function(){wi.src=wa[esp.ord?esp.ord[j]:j]},t)});ST(function(){delete wi.dataset.atk},dur)}
 if(isV)A(foe,[{transform:"none"},{transform:"translateX(-110px) scale(1.1)",offset:.27},{transform:"translateX(-110px) scale(1.1)",offset:.78},{transform:"none"}],720);
 else if(esp&&esp.hit){var DXF=fitDx(esp,wi,vic),dxs="translateX(-"+(DXF)+"px) scale(1.1)"; /* con EN[x].hit: se queda quieto preparándose y solo avanza justo antes del golpe */
  var H=esp.hit/dur,dxn=DXF;
  if(esp.hop){var bk=esp.bk||14,crq="translate("+bk+"px,0) scale(1,.94)",lnd="translate(-"+dxn+"px,0) scale(1.06)"; /* EN[x].hop (px): SALTO en arco: retrocede un saltito y se encoge (bk), salta (altura hop), cae sobre el aliado en el golpe; con .silk deja un HILO DE SEDA hasta el aliado y al caer levanta polvo */
   A(foe,[{transform:"none"},{transform:crq,offset:H*.32},{transform:crq,offset:H*.5},{transform:"translate(-"+dxn*.5+"px,-"+esp.hop+"px) scale(1.04)",offset:H*.78},{transform:lnd,offset:H},{transform:lnd,offset:Math.min(.95,H+.12)},{transform:"none"}],dur);
   ST(function(){var p0=C(foe),p1=C(vic),ddx=p1.x-p0.x,ddy=p1.y-p0.y,dist=Math.hypot(ddx,ddy),rt="rotate("+Math.atan2(ddy,ddx)*180/Math.PI+"deg)";
    if(esp.silk){var sk=fxEl("silk",p0.x,p0.y,"width:"+dist+"px");fxGo(sk,[{transform:rt+" scaleX(0)",opacity:.9},{transform:rt+" scaleX(1)",opacity:.9,offset:.4},{transform:rt+" scaleX(1)",opacity:.6,offset:.7},{transform:rt+" scaleX(1)",opacity:0}],esp.hit*.5+520)}},esp.hit*.5);
   ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x,(fr.bottom-ar.top)/kk-14,8,1.3);if(esp.splat)skDrops(cc.x,(fr.bottom-ar.top)/kk-14,esp.splat,9,"blood")},esp.hit); /* EN[x].splat (color): SALPICADURA de gotas al caer (limo) */
   if(esp.dust0)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x+10,(fr.bottom-ar.top)/kk-14,6,1.1)},esp.hit*.5); /* EN[x].dust0: polvo también al ARRANCAR el salto */
   if(esp.trl)ST(function(){trail(foe,0,esp.hit*.5,esp.trl,12)},esp.hit*.5)}
  else if(esp.steps){var stn=esp.steps,st0=esp.hit-380,sdx=DXF,kf=[{transform:"none",offset:0},{transform:"none",offset:st0/dur}],ski; /* EN[x].steps (nº de pasos): TAJO EN TRES PASOS TORPES (recluta musaäshi, 2026-12-05): se queda quieto TEMBLANDO (`chg`), avanza a pasitos tropezones (cada uno con su nube de polvo), descarga el tajo con todo el cuerpo (arco `arc` + ASTILLAS `splint` + mucho polvo) y vuelve doblado, arrastrando la espada */
   for(ski=1;ski<=stn;ski++){var tk=st0+110*ski;kf.push({transform:"translate("+(-sdx*(ski-.5)/stn).toFixed(1)+"px,-5px) rotate(-2deg)",offset:(tk-70)/dur},{transform:"translate("+(-sdx*ski/stn).toFixed(1)+"px,0) rotate(1deg)",offset:tk/dur});
    (function(tk){ST(function(){if(g!==gen)return;var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x+8,(fr.bottom-ar.top)/kk-14,8,1.7)},tk)})(tk)}
   kf.push({transform:"translate("+(-sdx-6)+"px,2px) rotate(-6deg) scale(1.04)",offset:esp.hit/dur},{transform:"translate("+(-sdx-4)+"px,2px) rotate(-3deg)",offset:Math.min(.9,(esp.hit+260)/dur)},{transform:"none",offset:1});
   A(foe,kf,dur);
   ST(function(){if(g!==gen)return;var pv=C(vic),gy=pv.y+vic.offsetHeight/2-3;mk("slash","",{x:pv.x,y:pv.y-6},esp.arc||"#f4e7c8",400);dustAt(pv.x,gy,16,2.1);splintFx(pv.x+4,pv.y+10,esp.splint?28:0)},esp.hit)}
  else if(esp.dive){var dvu=esp.dive,rs=esp.rise||450,hv=esp.hov||750,dxd=DXF,up="translate(14px,-"+dvu+"px)"; /* EN[x].dive (px): PICADO (murciélago): sube y se echa atrás (rise ms), se queda en el aire soltando ONDAS SONORAS (.sonic = color) hasta hov ms, y baja en diagonal hasta el aliado en el golpe (hit) con estela (trl) y líneas de velocidad */
   var upr=esp.tilt?up+" rotate(-14deg)":up,dnr="translate(-"+dxd+"px,0) scale(1.1)"+(esp.tilt?" rotate(10deg)":""); /* EN[x].tilt: gira al subir y pica inclinado (murciélago alfa) */
   A(foe,[{transform:"none",easing:"ease-out"},{transform:upr,offset:rs/dur},{transform:upr,offset:hv/dur,easing:"ease-in"},{transform:dnr,offset:H},{transform:dnr,offset:Math.min(.95,(esp.hit+120)/dur)},{transform:"none"}],dur);
   if(esp.drain)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,x1=(fr.left-ar.left+fr.width*.3)/kk,y1=(fr.top-ar.top+fr.height*.4)/kk,p1=C(vic),i; /* EN[x].drain (color): CHUPASANGRE: al morder, gotas de sangre vuelan del aliado al murciélago y este brilla */
    for(i=0;i<7;i++)(function(i){ST(function(){var dr=fxEl("skd",p1.x,p1.y-10,"width:"+(6+i%3*3)+"px;height:"+(6+i%3*3)+"px;background:radial-gradient(circle,#ffd0d0 0,"+esp.drain+" 60%,"+esp.drain+"00 100%)");
     fxGo(dr,[{transform:"translate(0,0)",opacity:1},{transform:"translate("+(x1-p1.x)*.5+"px,"+((y1-p1.y)*.5-26-i*4)+"px)",opacity:1,offset:.5},{transform:"translate("+(x1-p1.x)+"px,"+(y1-p1.y)+"px)",opacity:.1}],520)},i*45)})(i);
    A(foe.firstChild,[{filter:"brightness(1)"},{filter:"brightness(2.2) saturate(1.6)"},{filter:"brightness(1)"}],600)},esp.hit+90);
   var sn=esp.sonn||3;if(esp.sonic)for(var so=0;so<sn;so++)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1;mk("ring","",{x:(fr.left-ar.left+fr.width*.24)/kk,y:(fr.top-ar.top+fr.height*.3)/kk},esp.sonic,650)},rs+so*(Math.max(150,hv-rs-300)/Math.max(2,sn-1)));
   ST(function(){var p0=C(foe),p1=C(vic),an=180-Math.atan2(p1.y-p0.y,p0.x-p1.x)*180/Math.PI,i;buzz(10);if(esp.trl)trail(foe,0,esp.hit-hv,esp.trl,12);
    for(i=0;i<6;i++){var ln=fxEl("spd",p0.x+14+i*5,p0.y-22+i*9,"width:"+(48+Math.random()*50)+"px;transform:rotate("+(an+(i%2?3:-3))+"deg);background:linear-gradient(90deg,rgba(190,150,255,0),rgba(215,190,255,.95))");fxGo(ln,[{opacity:.9},{opacity:0}],esp.hit-hv+120)}},hv)}
  else if(esp.vnsh){var vp=esp.hit-120,vq=C(foe),vv=C(vic),vtx=Math.max(60,Math.min(vq.x-vv.x+($("arena").clientWidth>=480?70:55),vq.x-56)),vbk=esp.hit+330; /* EN[x].vnsh: DESAPARECE en humo (pose de humo), APARECE EN LA ESPALDA del aliado (dibujo girado, mirando hacia él) para el tajo, se gira de nuevo y vuelve */
   A(foe,[{transform:"none"},{transform:"none",offset:vp/dur},{transform:"translateX(-"+vtx+"px)",offset:(vp+1)/dur},{transform:"translateX(-"+vtx+"px)",offset:vbk/dur},{transform:"none"}],dur,{easing:"linear"});
   A(wi,[{scale:"1 1"},{scale:"1 1",offset:vp/dur},{scale:"-1 1",offset:(vp+1)/dur},{scale:"-1 1",offset:vbk/dur},{scale:"1 1"}],dur,{easing:"linear"}); /* dibujo girado mientras está a la espalda del aliado */
   ST(function(){if(g!==gen)return;var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x,(fr.bottom-ar.top)/kk-14,7,1.2)},60);
   ST(function(){if(g!==gen)return;var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x,(fr.bottom-ar.top)/kk-14,8,1.3);trail(foe,0,160,"#e8eef8",-16)},vp+10);ST(function(){if(g!==gen)return;var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x,(fr.bottom-ar.top)/kk-14,6,1.1)},vbk)}
  else if(esp.coil){var cdx=DXF,cs=!!TE().cons,stay=esp.hit+300+(cs?esp.coil:0),og2="50% 100%",nr=cs?4:2; /* EN[x].coil (ms extra de la Constricción): ENROSCARSE Y APRETAR (Serpiente alfa): la cola barre el suelo (polvo), se desliza hasta el aliado, lo rodea con aros violetas que se cierran y lo suelta; en la Constricción aprieta más tiempo y con más aros */
   if(cs)dur+=esp.coil;
   A(foe,[{transform:"none",transformOrigin:og2},{transform:"translateX(12px) scale(1.04,.93) rotate(2deg)",transformOrigin:og2,offset:260/dur},{transform:"translateX(8px) scale(1.04,.93)",transformOrigin:og2,offset:380/dur,easing:"cubic-bezier(.3,.8,.3,1)"},{transform:"translateX(-"+cdx+"px) scale(1.08,1.02)",transformOrigin:og2,offset:esp.hit/dur},{transform:"translateX(-"+cdx+"px) scale(1.08,1.02)",transformOrigin:og2,offset:stay/dur},{transform:"none",transformOrigin:og2}],dur);
   [120,300].forEach(function(t,ci){ST(function(){if(g!==gen)return;var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1;dustAt((fr.right-ar.left)/kk-30,(fr.bottom-ar.top)/kk-14,6,1.3-ci*.2)},t)}); /* barrido de cola */
   if(esp.trl)ST(function(){trail(foe,0,esp.hit-380,esp.trl,12)},380);
   ST(function(){if(g!==gen)return;var pv=C(vic),i;for(i=0;i<nr;i++)(function(i){ST(function(){if(g!==gen)return;var r=fxEl("skd",pv.x,pv.y+6,"width:"+(96-i%2*10)+"px;height:"+(60-i%2*6)+"px;background:none;border:3px solid "+(esp.powc||"#b070ff")+";border-radius:50%");
     fxGo(r,[{transform:"scale(1.9)",opacity:.2},{transform:"scale(1)",opacity:.95,offset:.55},{transform:"scale(.62)",opacity:.9}],cs?520:380)},i*(cs?150:130))})(i);
    A(vic,[{scale:"1 1"},{scale:"1.1 .86",offset:.25},{scale:"1.05 .93",offset:.7},{scale:"1 1"}],cs?esp.coil+500:480,{easing:"ease-out"});if(cs)buzz([30,40,30,40,60])},esp.hit-120)}
  else if(esp.sq){var sqo=esp.sqt||540,rel=esp.rel||700,dxq=DXF,og="50% 100%"; /* EN[x].sq (px de la escala, p. ej. .88): SE ENCOGE como un muelle (hasta sqt ms), se SUELTA de golpe (rel ms) y muerde; con .spit lanza GOTAS desde la boca al aliado y con .trl deja estela (serpiente) */
   A(foe,[{transform:"none",transformOrigin:og},{transform:"none",transformOrigin:og,offset:Math.max(0,sqo-480)/dur,easing:"ease-in"},{transform:"scale(1.05,"+esp.sq+")",transformOrigin:og,offset:sqo/dur,easing:"cubic-bezier(.2,.9,.3,1)"},{transform:"translateX(-"+dxq+"px) scale(1.08,1.02)",transformOrigin:og,offset:rel/dur},{transform:"translateX(-"+dxq+"px) scale(1.08,1.02)",transformOrigin:og,offset:Math.min(.95,(esp.hit+200)/dur)},{transform:"none",transformOrigin:og}],dur);
   if(esp.trl)ST(function(){trail(foe,0,esp.hit-sqo,esp.trl,12)},sqo);
   if(esp.spit)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,x0=(fr.left-ar.left+fr.width*.45)/kk,y0=(fr.top-ar.top+fr.height*.4)/kk,p1=C(vic),i;
    for(i=0;i<5;i++)(function(i){ST(function(){var dr=fxEl("skd",x0,y0,"width:"+(7+i%3*3)+"px;height:"+(7+i%3*3)+"px;background:radial-gradient(circle,#d8ffd8 0,"+esp.spit+" 60%,"+esp.spit+"00 100%)");
     var ddx=p1.x-x0+(i-2)*6,ddy=p1.y-y0-10;fxGo(dr,[{transform:"translate(0,0)",opacity:1},{transform:"translate("+ddx*.5+"px,"+(ddy*.5-22)+"px)",opacity:1,offset:.5},{transform:"translate("+ddx+"px,"+ddy+"px)",opacity:.2}],esp.hit-rel+120)},i*35)})(i)},rel-60)}
  else{A(foe,[{transform:"none"},{transform:"none",offset:Math.max(0,esp.hit-300)/dur},{transform:dxs,offset:H},{transform:dxs,offset:Math.min(.95,(esp.hit+150)/dur)},{transform:"none"}],dur);
   if(esp.dust0)ST(function(){var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1;dustAt((fr.left-ar.left+fr.width*.6)/kk,(fr.bottom-ar.top)/kk-14,Math.round(6*esp.dust0),1.1*Math.sqrt(esp.dust0))},Math.max(0,esp.hit-300)); /* polvo al arrancar la embestida */
   if(esp.trl)ST(function(){trail(foe,0,300,esp.trl,12)},Math.max(0,esp.hit-300))}}
 else if(emoAtk(foe,vic,g,dur)){}
 else{ /* ENEMIGOS SIN DIBUJOS DE ATAQUE (limo, llamarada, fantasma, jefes provisionales; 2026-12-01, pedido del usuario): embestida sencilla — se echa un poco atrás, se lanza HASTA el aliado atacado, golpea con un giro y vuelve — para que se vea quién ataca. Antes: `translateX(-nullpx)` (no se movía nada, porque `DXF` solo existe con dibujos de ataque). */
  var gp0=C(foe),gp1=C(vic),gdx=Math.max(50,Math.min(300,gp0.x-gp1.x-40)),gl="translate(-"+gdx+"px,0) scale(1.1) rotate(-5deg)",gk="translate(10px,0) scale(1.06,.9)";
  A(foe,[{transform:"none"},{transform:gk,offset:.2},{transform:gl,offset:.5,easing:"cubic-bezier(.2,.9,.3,1)"},{transform:"translate(-"+gdx+"px,0) scale(1.05) rotate(3deg)",offset:.62},{transform:"none"}],dur);
  ST(function(){if(g!==gen)return;var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,cc=C(foe);dustAt(cc.x,(fr.bottom-ar.top)/kk-14,5,1)},180)}
 if(isV){var fi=foe.firstChild;fi.src=VIMG.atk;ST(function(){fi.src=VIMG.atk2},180);ST(function(){fi.src=VIMG.idle},560);valSlash(foe,fi,true)}
 ST(function(){if(sg){sigFx(vic);rflDown()}else if(dg&&DG.win&&DG.win.ok){dodgeFx(vic)}else{var b0=AH[vid]||0;dealAlly(vid,d);maybePoison(vid);erkHit(vid);if(g===gen){trHit(vid,b0-(AH[vid]||0));petCounter(EL[ei],b0-(AH[vid]||0))}if(esp&&esp.pow){var pw=C(vic),pk=esp.pow,pc=esp.powc||"#ff5a5a",ps=function(a,b){return(a*pk).toFixed(1)+"px "+(b*pk).toFixed(1)+"px"};
   A($("arena"),[{translate:"0 0"},{translate:ps(-9,5)},{translate:ps(9,-5)},{translate:ps(-7,3)},{translate:ps(5,-2)},{translate:ps(-2,1)},{translate:"0 0"}],380);mk("ring","",{x:pw.x,y:pw.y+10},pc,520);mk("burst","✦",pw,esp.powc||"#ff7a5a",620);buzz(pk>=1?[70,30,100]:[30,20,40]);
   if(esp.drops)skDrops(pw.x,pw.y,esp.drops,11,"bub");
   if(esp.claw)clawFx(pw.x,pw.y,esp.claw);
   if(esp.push)A(vic,[{translate:"0 0"},{translate:esp.push+"px 0",offset:.3},{translate:"0 0"}],420,{easing:"ease-out"}); /* EN[x].push (px): el golpe EMPUJA al aliado hacia atrás (jabalí) */
   if(esp.wave){var fr2=foe.getBoundingClientRect(),ar2=$("arena").getBoundingClientRect(),k2=(ar2.width/$("arena").offsetWidth)||1,gy=(fr2.bottom-ar2.top)/k2-14,fx0=C(foe).x,nw=7; /* EN[x].wave: ONDA DE POLVO Y TIERRA por el suelo desde el enemigo hasta el aliado, con trocitos de tierra que saltan */
    for(var wi2=0;wi2<=nw;wi2++)(function(q){ST(function(){var xx=fx0+(pw.x-fx0)*q/nw;dustAt(xx,gy,3,1.25);if(q%2===0)skDrops(xx,gy,"#7a5532",5,"blood")},q*55)})(wi2)}}}rflDown()},isV?330:(esp&&esp.hit||EM[1])); /* EN[x].pow: el golpe es más potente (sacudida fuerte de la arena, anillo y destello rojos, vibración); no cambia el daño */
 ST(function(){foe.classList.remove("act");done()},isV?780:dur+110);
 }
 var hsp=!isV&&foe.firstChild&&foe.firstChild.dataset&&foe.firstChild.dataset.sp?EN[foe.firstChild.dataset.sp]:null,HW=hsp&&hsp.howl||0;
 function go0(){if(!HW){go();return}howlFx(foe,hsp,g);ST(function(){if(g!==gen||vict||lose){delete foe.firstChild.dataset.atk;return}go()},HW)} /* EN[x].howl (ms): AULLIDO antes de atacar (lobo alfa): ondas desde la boca, aura y temblor */
 if(dg){var W=700,fsp=hsp;dodgeArm(vic,W+HW+(isV?330:(fsp&&fsp.hit||EM[1])));ST(go0,W)}else go0(); /* el aro de esquiva se cierra en el momento del golpe de ESE enemigo (EN[x].hit) */
}
