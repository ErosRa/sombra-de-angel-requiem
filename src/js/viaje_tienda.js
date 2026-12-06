// Bucle por trayecto, viaje entre etapas, límites diarios y tienda. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
function cp(){return S.best>30?Math.floor(S.best/5)*5:S.best>=10?Math.floor(S.best/10)*10:S.best>=5?5:0}
function nxc(){return S.best<5?5:(S.best>=30&&S.best<35)?35:(Math.floor(S.best/10)+1)*10}
function canGo(n){return n>=1&&n<=LASTST&&n<=S.best+1&&(n<=cp()||(n===S.best+1&&(S.stage>=S.best||S.best<=cp()))||n===cp()+1)} /* a la etapa nueva solo desde la anterior: tras caer no se puede saltar directo al jefe */
function canLoop(){return S.stage<=cp()}
/* BUCLE POR TRAYECTO (2026-12-03, pedido del usuario): S.route = etapas sueltas elegidas en el mapa (solo anteriores o iguales al último punto de control), S.lpR=1 = el bucle es un trayecto. Al ganar se pasa a la siguiente etapa elegida y tras la última se vuelve a la primera, sin parar. */
function rtOn(){return !INC&&S.loop&&S.lpR&&S.route.length>0&&canLoop()}
function rtNext(n){var r=S.route,i;for(i=0;i<r.length;i++)if(r[i]>n)return r[i];return r[0]}
var RSEL=null; /* etapas marcadas mientras eliges el trayecto en el mapa (null = no eligiendo) */
function rsUpd(){var b=$("rsbar");if(!b)return;b.hidden=!RSEL||!!INC;if(!RSEL)return;var l=RSEL.slice().sort(function(a,c){return a-c});$("rstx").innerHTML="🗺️ Toca en el mapa las etapas del bucle (sueltas, solo hasta la 🚩 "+cp()+").<br>"+(l.length?"Elegidas: <b>"+l.join(", ")+"</b>":"<span class='dim'>Ninguna todavía.</span>")}
function rsDone(){var l=RSEL.slice().sort(function(a,c){return a-c});if(!l.length){log("Toca al menos una etapa del mapa.");return}RSEL=null;
 if(l.length===1){S.lpR=0;S.loop=true;if(S.stage!==l[0])travel(l[0]);log("Repites la etapa "+l[0]+".")}
 else{S.route=l;S.lpR=1;S.loop=true;if(l.indexOf(S.stage)<0)travel(l[0]);log("Bucle por trayecto: etapas "+l.join(", ")+". Al ganar la última vuelve a empezar. Tócalo otra vez para pararlo.")}
 dirty=true;render()}
/* Al tocar «Repetir etapa» apagado: tarjeta con las opciones (solo esta etapa · repetir el trayecto anterior · escoger etapas). Desde un tramo sin superar solo deja escoger etapas (avisa de que se pierde el avance). */
function loopAsk(){var fr=canLoop(),tt=lpOn(),o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>🔁 Repetir en bucle</h2>'+(fr?"":'<p class="dim">Estás en un tramo sin superar: al empezar el bucle volverás atrás y perderás el avance de este tramo.</p>')+(tt?'<p>Puedes repetir etapas en bucle, sin parar: para farmear experiencia, oro y materiales.</p><div class="lpo"><button class="btn tuth ht" data-l="3">🗺️ Escoger etapas en el mapa</button></div></div>':'')+(tt?'<div hidden>':'')+'<div class="lpo">'+(fr?'<button class="btn" data-l="1">🔁 Solo esta etapa ('+S.stage+')</button>':"")+(S.route.length>1?'<button class="btn" data-l="2">▶ Mi trayecto anterior: '+S.route.join(", ")+'</button>':"")+'<button class="btn" data-l="3">🗺️ Escoger etapas en el mapa</button><button class="btn" data-l="0">Cancelar</button></div>'+(tt?'</div>':'')+'</div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b&&e.target!==o)return;if(tt&&(!b||b.dataset.l!=="3"))return;o.remove();var v=b?b.dataset.l:"0";
  if(v==="1"){S.lpR=0;S.loop=true}else if(v==="2"){S.lpR=1;S.loop=true;if(S.route.indexOf(S.stage)<0)travel(S.route[0])}else if(v==="3"){RSEL=tt?[]:fr&&!S.route.length?[S.stage]:S.route.slice();$("map").scrollIntoView({block:"center",behavior:"smooth"})}
  dirty=true;render()});document.body.appendChild(o)}
function rtOff(){if(S.lpR){S.lpR=0;S.loop=false;log("Bucle por trayecto desactivado.")}}
/* AUTO HABILIDADES BLOQUEADO LA PRIMERA VEZ (2026-12-01, idea del usuario): solo funciona en etapas ya superadas alguna vez (aunque no llegues al punto de control) y en incursiones ya superadas enteras. No se borra la preferencia `S.auto`. */
function autoOk(){return INC?fastOk():S.stage<=S.best}
function autoLockTxt(){return INC?"La primera vez que haces una incursión, las habilidades se lanzan <b>a mano</b>. El modo automático se abre cuando la superas entera.":"La primera vez que juegas una etapa, las habilidades se lanzan <b>a mano</b>. El modo automático se abre en las etapas que ya has superado."}
function autoLockPop(){popup('<h2>🔒 Habilidades a mano</h2><p>'+autoLockTxt()+'</p><p>Toca la carta de un personaje, entra en <b>«Habilidades»</b> y elige una. Puedes hacerlo antes de que se llene la barra amarilla: se usará sola en cuanto esté lista.</p>')}
function LKI(t){return t+'<img class="ic" alt="" src="'+IC.lock+'">'} /* botones bloqueados con el candado nuevo puesto directamente (2026-12-02), sin esperar al cambio automático de emojis */
var FRW=0; /* aviso al llegar a la etapa sin superar (2026-12-02, pedido del usuario): si el modo automático estaba en SÍ, el combate se PAUSA con una ventana «Continuar» (una vez por llegada: se rearma al estar en una etapa ya superada). Distinto del aviso de `tutAuto`, que no pausa. */
function frontWarn(){if(INC||!S.auto)return;if(S.stage<=S.best){FRW=0;return}if(FRW)return;FRW=1;frontShow()}
function frontShow(){if(document.querySelector(".ovl")){ST(frontShow,1500);return}tutPause=true;var o=document.createElement("div");o.className="ovl";o.innerHTML='<div class="win"><h2>⚔ ¡Has llegado a tu etapa '+S.stage+'!</h2><p>Aquí <b>no puedes usar habilidades automáticas</b>: es una etapa que aún no has superado y las habilidades se lanzan <b>a mano</b>.</p><p class="dim">Toca la carta de un personaje → «Habilidades» y elige una cuando su barra amarilla esté llena. El combate está en pausa hasta que continúes.</p><p><button class="btn">Continuar</button></p></div>';o.addEventListener("click",function(e){if(e.target.closest("button")){o.remove();tutPause=false}});document.body.appendChild(o)}
function travel(n){if(INC){log("En una incursión no se puede viajar.");return}n=Math.max(1,Math.min(S.best+1,LASTST,n));if(n!==S.stage){if(!canGo(n)){log("No puedes volver a esa etapa hasta superar el punto de control de la etapa "+nxc()+".");render();return}var back=n<S.stage,zc=zoneIx(n)!==zoneIx(S.stage)&&S.best>=zoneStart(1);S.stage=n;
  /* Hacia atrás: combate nuevo con todos vivos y a tope. Hacia delante: se mantiene la vida y los caídos reviven con el 30 %. */
  team().forEach(function(id){var m=mhp(id);if(back){AH[id]=m;delete PSN[id];delete STN[id];delete WEB[id]}else if((AH[id]||0)<=0)AH[id]=Math.ceil(m*.3)});
  if(back){BF={};HT={};SHL={};FOT={};TE().ICE=0;team().forEach(function(id){delete CQ[id]})}
  spawn();log("Viajas a la etapa "+n+(back?": tu equipo se recupera por completo.":"."));if(zc){var cpb=chestP();S.chW=0;if(cpb&&Math.random()<cpb)chestEvent()}}render()}
var SHOPB={potion:50,antidote:80,panacea:160,ultra:220,phoenix:1500,elixir:600} /* 2026-11-29: precio según lo raro que es el botín (pluma 1 % → 1500, antes 300) */,SHOPO=["potion","ultra","antidote","panacea","elixir","phoenix"];
/* LÍMITES DIARIOS DE OBJETOS (2026-12-01, pedido del usuario): de cada objeto de combate se pueden CONSEGUIR como botín `ITLIM[k][0]` al día y COMPRAR a Daren `ITLIM[k][1]` al día (a Daren «se le acaban» las existencias). Se renuevan a medianoche (mismo reloj anti-trampa que las incursiones, `incDay`). Estado: `S.itd={d:día,g:{k:botín de hoy},b:{k:compras de hoy}}`. Los objetos no caen en el AFK ni en incursiones. */
var ITLIM={potion:[30,20],antidote:[16,12],panacea:[10,8],ultra:[10,6],elixir:[6,4],phoenix:[4,2]};
function itDay(){var d=incDay(),o=S.itd;if(!o||o.d!==d)o=S.itd={d:d,g:{},b:{}};return o}
function itDropLeft(k){return Math.max(0,ITLIM[k][0]-(itDay().g[k]||0))}
function itBuyLeft(k){return Math.max(0,ITLIM[k][1]-(itDay().b[k]||0))}
function price(k){return Math.ceil(SHOPB[k]*Math.pow(1.08,Math.max(S.stage,S.best)-1))} /* por la etapa más lejana: viajar a la etapa 1 ya no abarata */
function buildShop(){
 var u=$("shopl");u.innerHTML="";
 SHOPO.forEach(function(k){
  var d=document.createElement("div");d.className="up";
  d.innerHTML='<div><div style="color:var(--gold)">'+ITEMS[k].n+' <span class="dim" data-own="'+k+'"></span></div><div class="dim">'+ITEMS[k].d+'</div></div><div class="sumrow"><button class="btn" data-buy="'+k+'" data-q="1"></button><button class="btn" data-buy="'+k+'" data-q="5"></button></div>';
  u.appendChild(d);
 });
 var sh=$("shops");if(sh){sh.addEventListener("click",sellClick);sh.addEventListener("input",sellInput);sh.addEventListener("change",function(e){var i=e.target.closest("input[data-sin]");if(i)sellRowUpd(i.closest("[data-sm]"),true)})}
 u.addEventListener("click",function(e){
  var b=e.target.closest("button[data-buy]");if(!b||b.disabled)return;
  var k=b.dataset.buy,q=+b.dataset.q,c=price(k)*q;
  if(itBuyLeft(k)<q){log("A Daren se le han acabado las existencias de "+ITEMS[k].n+" por hoy. Vuelve mañana.");render();return}
  if(S.gil>=c&&(S.items[k]||0)+q<=99){S.gil-=c;S.items[k]=(S.items[k]||0)+q;var itb=itDay();itb.b[k]=(itb.b[k]||0)+q;dirty=true;log("Compras "+ITEMS[k].n+" ×"+q+" por "+fmt(c)+" oro.");render()}
 });
}
