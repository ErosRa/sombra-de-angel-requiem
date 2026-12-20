// Arranque: lo que se ejecuta al cargar la página (precarga de imágenes, escuchas de toques, lecturas del navegador) y la función init().
// Se carga el último, después de todos los archivos de src/js/.
Object.keys(EN).forEach(function(n){[].concat(EN[n].i,EN[n].a).forEach(function(u){new Image().src=u})});
(function(){var i=new Image();i.src=DAREN.b})();
[ORIN.w,ORIN.b,ORIN.m].forEach(function(u){var i=new Image();i.src=u});
["pointerdown","mousedown","click"].forEach(function(t){document.addEventListener(t,function(e){if(!HFB||!e.isTrusted||!e.target||!e.target.closest)return; /* clics hechos por el propio juego (menú → pestaña) pasan */if(document.querySelector(".ovl")||e.target.closest("#splash"))return;var pt=e.clientX!=null&&document.elementFromPoint(e.clientX,e.clientY); /* con ratón el mapa captura el puntero y el clic llega al mapa, no a la etapa */
for(var i=0;i<HFE.length;i++)if(HFE[i]&&(HFE[i].contains(e.target)||pt&&HFE[i].contains(pt)))return;e.stopPropagation();if(t==="click"&&e.cancelable)e.preventDefault()},true)});
document.addEventListener("click",function(e){if(!HUM)return;var b=e.target.closest&&e.target.closest("#gtabs button,#subtabs button");if(!b)return;if(b.dataset.g===sumGroup()||b.dataset.p==="sum")return;e.stopPropagation();e.preventDefault()},true);
FW.imgs=FW.f.concat(FW.m).map(function(u){var i=new Image();i.src=u;return i});
try{var z0=parseFloat(localStorage.getItem("cc-trz"));if(z0>=TRZMIN&&z0<=TRZMAX)trZ=z0}catch(e){}
(function(){var m=$("map");
 function u(){mapUser=Date.now()}
 m.addEventListener("touchstart",u,{passive:true});m.addEventListener("wheel",u,{passive:true});
 m.addEventListener("pointerdown",function(e){u();if(e.pointerType!=="mouse")return;mapDrag={x:e.clientX,s:m.scrollLeft};m.classList.add("drag");m.setPointerCapture(e.pointerId)});
 m.addEventListener("pointermove",function(e){if(!mapDrag)return;u();m.scrollLeft=mapDrag.s-(e.clientX-mapDrag.x)});
 var moved=0;m.addEventListener("pointerdown",function(e){moved=0;m._x=e.clientX;m._y=e.clientY});
 m.addEventListener("pointermove",function(e){if(Math.abs(e.clientX-m._x)+Math.abs(e.clientY-m._y)>8)moved=1});
 m.addEventListener("click",function(e){if(moved)return;var el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest&&el.closest(".mn");if(!c)return;var n=+c.dataset.n;if(RSEL){if(n>pxCp()){log(n>pxBest()?"Esa etapa aún no la has superado.":"Solo puedes poner en el bucle etapas anteriores al último punto de control (etapa "+pxTxt(pxCp())+").");return}var ix=RSEL.indexOf(n);if(ix<0)RSEL.push(n);else RSEL.splice(ix,1);render();return}if(n===pxNow())return;
  if(n>pxCp()&&!canGo(n)){log(n>pxNext(pxBest())?"Esa etapa aún no la has alcanzado.":"Solo puedes viajar a etapas anteriores al último punto de control (etapa "+pxTxt(pxCp())+").");return}
  rtOff();travel(n);gdone("map")});
 function up(){mapDrag=null;m.classList.remove("drag")}
 m.addEventListener("pointerup",up);m.addEventListener("pointercancel",up);
})();
try{clSync=JSON.parse(localStorage.getItem(SYNK)||"null")}catch(e){}
try{var chv=localStorage.getItem("cc-chw");chwO=chv==null?null:chv==="1"}catch(e){}
window.CCtitulo={entrar:function(p){if(!SB)return false;save();SB.auth.signInWithOAuth({provider:p,options:{redirectTo:location.origin+location.pathname}});return true},sesion:function(){return CU?clName():""},codigo:svCode,leer:function(c){var o=svParse(c);return o?{stage:o.stage}:null},cargar:function(c){var o=svParse(c);if(!o)return false;S=o;save();try{sessionStorage.setItem("ccSkip","1")}catch(e){}location.reload();return true},nueva:resetAll};
function init(){
 if(ARNREP){load();rpInit();return} /* repetición de la Arena dentro de un marco (arena_rep.js) */
 load();if(RFMSG)ST0(function(){arenaNote(RFMSG,"lim");RFMSG=""},2500);if(GIFTMSG)ST0(function(){popup(GIFTMSG);GIFTMSG=""},3000);S.gift=1;giftStart();clH=clHash(clStr());clT=S.t;buildShop();initNpc();initTut();aboutInit();buildFarm();initInv();$("tprev").onclick=function(){rtOff();var n=pxPrev(pxNow()),c=pxCp();
  if(pxNow()>c&&c>=100){n=pxNow()>pxNext(c)?pxNext(c):c;var pc=n===c;askConfirm(pc?"¿Volver al punto de control?":"¿Volver al inicio del tramo?","¡Cuidado! Volverás a la etapa "+pxTxt(n)+(pc?" (el último punto de control)":" (la primera después del punto de control, así no tienes que avanzar)")+" y perderás el avance de este tramo. ¿Seguro?","Sí, volver",function(){log(pc?"Vuelves al punto de control: etapa "+pxTxt(n)+".":"Vuelves al inicio del tramo: etapa "+pxTxt(n)+".");travel(n)});return}
  travel(n)};$("tnext").onclick=function(){rtOff();travel(pxNext(pxNow()))};$("stage").addEventListener("click",function(e){if(e.target.closest(".pw"))powShow()});$("tspd").onclick=function(){if(!fastOk()){log(INC?"En una incursión, la velocidad x2 se abre cuando la superas entera por primera vez.":"La velocidad x2 solo está en etapas libres (anteriores al último punto de control).");return}S.fast=!S.fast;render()};$("tloop").onclick=function(){if(RSEL)return;if(!canLoop()&&pxCp()>=100){loopAsk();return}if(!canLoop()){log("No puedes repetir esta etapa hasta superar el punto de control de la etapa "+nxc()+".");return}if(S.loop){if(S.lpR)rtOff();else S.loop=false;render();return}loopAsk()};$("rsok").onclick=rsDone;$("rsno").onclick=function(){RSEL=null;log("Elección del bucle cancelada.");render()};
 var away=Math.min((Date.now()-S.t)/1000,8*3600);
 initHP();spawn();fightRestore();
 afk(away);
 $("gtabs").addEventListener("click",function(e){var b=e.target.closest("button[data-g]");if(!b)return;var g=GROUPS.filter(function(x){return x[0]===b.dataset.g})[0],vs=g[3].filter(function(p){var t=tabEl(p);return t&&!t.hidden}),p=lastIn[g[0]],un=vs.filter(function(x){return !tabEl(x).classList.contains("lk")});if(un.length)vs=un;if(vs.indexOf(p)<0)p=vs[0];var gc=gcur();if(gc&&vs.indexOf(gc[0])>-1)p=gc[0];if(p)goPanel(p)});$("subtabs").addEventListener("click",function(e){var b=e.target.closest("button[data-p]");if(b)goPanel(b.dataset.p)});
 $("p-stats").addEventListener("click",stClick);$("p-sk").addEventListener("change",auChange);$("p-sk").addEventListener("click",skClick,false);$("p-sk").addEventListener("click",function(e){if(trMoved&&e.target.closest("#trv")){e.stopPropagation();e.preventDefault();trMoved=false}},true);$("p-sk").addEventListener("input",function(e){if(e.target.id==="trzr"){var v=$("trv");if(v){var rc=v.getBoundingClientRect();trZoomAt(e.target.value/100,rc.left+rc.width/2,rc.top+rc.height/2)}}});$("p-sk").addEventListener("pointerdown",trDown);window.addEventListener("pointermove",trMove);window.addEventListener("pointerup",trUp);window.addEventListener("pointercancel",trUp);$("p-sk").addEventListener("wheel",trWheel,{passive:false});$("p-mg").addEventListener("click",mgClick);$("p-craft").addEventListener("click",function(e){var t=e.target.closest("button[data-ct]"),u=e.target.closest("button[data-cs]"),b=e.target.closest("button[data-c]"),o=e.target.closest("button[data-co]"),f=e.target.closest("button[data-ci]"),gf=e.target.closest("button[data-go]"),sf=e.target.closest("button[data-sf]"),rf=e.target.closest("button[data-rf]"),hp=e.target.closest("button[data-ch]");if(hp){crHelp=!crHelp;crKey="";render()}else if(rf){if(!rf.disabled)refine(rf.dataset.rf,+rf.dataset.n)}else if(sf){if(!sf.disabled)sealFuse(false)}else if(gf){goPanel(gf.dataset.go)}else if(o){crOpen=crOpen===o.dataset.co?"":o.dataset.co;crKey="";render()}else if(f){crInfo=crInfo===f.dataset.ci?"":f.dataset.ci;crKey="";render()}else if(t){crCat=t.dataset.ct;crSub="";crKey="";render()}else if(u){crSub=u.dataset.cs;crKey="";render()}else if(b&&!b.disabled)craft(b.dataset.c)});ST(skCheck,900);
 $("tabs").addEventListener("click",function(e){var b=e.target.closest(".tab");if(!b)return;
  if(b.classList.contains("lk")){lockMsg(b.dataset.p);return}
  if(b.dataset.p==="npc")S.npcSeen=1;if(b.dataset.p==="pet")S.petNew=0;if(b.dataset.p==="sk"){S.skSeen=trTotal();dirty=true}if(b.dataset.p==="mkt"){mkMsg="";frPush();mkRender();mkLoad()}if(b.dataset.p==="chat"){chErr="";chUI();chLoad()}if(b.dataset.p==="rank"){rkMsg="";rkUI();rkLoad()}if(b.dataset.p==="arena")arnLoad();if(b.dataset.p==="fri"){if(frP)frMsg="";else frTried=0;frUI();frLoad()}
  document.querySelectorAll("#tabs .tab").forEach(function(x){x.setAttribute("aria-selected",x===b)});
  document.querySelectorAll(".panel").forEach(function(p){p.hidden=p.id!=="p-"+b.dataset.p});gdone(b.dataset.p);fitArena();chwShow();if(b.dataset.p==="chat"){chUnread=0;chwBadge()}render()});window.addEventListener("resize",fitArena);

 $("p-inc").addEventListener("click",function(e){var b=e.target.closest("button[data-inc]");if(b&&!b.disabled)incStart(b.dataset.inc,+b.dataset.d);var k=e.target.closest("button[data-isk]");if(k)incSkip(k.dataset.isk,+k.dataset.d)});$("tinca").onclick=function(){askConfirm("¿Abandonar la incursión?","Se acaba esta incursión y la entrada de hoy se pierde. Te quedas con lo ganado hasta ahora.","Abandonar",function(){if(INC)incEnd(false,true)})};
 $("arena").addEventListener("pointerdown",critTap);
 $("arena").addEventListener("click",function(e){var t=e.target.closest&&e.target.closest(".sb[data-tr]");if(t){trCard(t.dataset.tr,t);return}var f=e.target.closest&&e.target.closest(".foe");if(!f||f.classList.contains("ghost"))return;var i=f.id==="foe"?0:+f.id.slice(3);if(cmdFor!==null&&cmdStep===5)pickEnemy(i);else if(EL.length>1&&!tutPause&&cmdFor===null&&performance.now()-tapEat>700)preyTap(i)}); /* tocar un enemigo: elegir objetivo de una habilidad o, si no, marcarlo/desmarcarlo como PRESA */
 document.addEventListener("click",function(e){var c=$("trc");if(c&&!c.contains(e.target)&&!(e.target.closest&&e.target.closest(".sb[data-tr]")))c.remove()},true); /* la tarjeta de rasgo se cierra pulsando fuera */
 var tm=$("team");tm.addEventListener("pointerdown",partyDown);tm.addEventListener("pointermove",partyMove);tm.addEventListener("pointerup",partyUp);tm.addEventListener("pointercancel",partyUp);tm.addEventListener("contextmenu",function(e){e.preventDefault()});
 $("dollbar").addEventListener("click",function(){invDollOff=!invDollOff;invKey="";renderInv()});$("petl").addEventListener("click",function(e){var pr=e.target.closest(".pet.row");if(pr&&S.petUp[pr.dataset.k]){delete S.petUp[pr.dataset.k];petKeyR="";dirty=true}var g=e.target.closest("[data-pg]");if(g){petLockOpen=!petLockOpen;petKeyR="";return render()}var b=e.target.closest("[data-pe]");if(b)return petEquip(b.dataset.pe);b=e.target.closest("[data-pi]");if(b)petInfo(b.dataset.pi)});
 document.addEventListener("click",function(e){var b=e.target.closest(".ovl [data-pe]");if(b)petEquip(b.dataset.pe)}); /* botón Equipar/Quitar de la ventana de detalle (petInfo) */
 /* Pestaña Pruebas (2026-12-04): ya NO se abre con 7 toques en el título (el repo es público, cualquiera lo veía; antes: S.dev). Solo sale en localhost o si tu cuenta de la nube está en la tabla `staff` (devOk). */
 $("sc").onclick=function(){if(S.cry>=3){S.cry-=3;S.tutSum=1;doPull(1)}};
 $("team").addEventListener("click",partyClick);$("cmd").addEventListener("click",cmdClick);
 /* Pulsar FUERA del menú de habilidades/objetos lo cierra (2026-12-04, pedido del usuario; antes solo con la ✕). En fase de captura para mirar el toque antes de que el menú se repinte. Tocar una carta del equipo no cierra: la gestiona partyClick. */
 document.addEventListener("click",function(e){if(cmdFor===null)return;var t=e.target;if(t.closest&&(t.closest("#cmd")||t.closest("#team")||(cmdStep===5&&t.closest(".foe"))))return;closeCmd()},true);
 /* Tarjetas flotantes de la Mochila (equipar/quitar pieza, `#eqd.pop`) y del árbol de Habilidades (desbloquear nodo, `.skc`): también se cierran pulsando fuera (2026-12-04, pedido del usuario). Se dejan fuera los toques sobre la propia tarjeta, las piezas/huecos (cambian la selección) y, en el árbol, los botones y los nodos; tras arrastrar el árbol (`trMoved`) no cuenta. */
 document.addEventListener("click",function(e){var t=e.target;if(!t.closest)return;
  if(invSel&&(invSel.k==="bag"||invSel.k==="slot")&&!t.closest("#eqd,#eqg,#bgq")){invSel=null;renderInv();return}
  if(skNode!=="c"&&!trMoved&&!t.closest(".skc,#p-sk button,[data-n],[data-au]")){skNode="c";skKey="";render()}},true);
 $("auto").onclick=function(){if(!autoOk()){autoLockPop();return}S.auto=!S.auto;render()};
 $("svx").onclick=svExport;$("svi").onclick=svImport;clInit();
 $("ti").onclick=function(){Object.keys(ITEMS).forEach(function(k){S.items[k]=(S.items[k]||0)+5});log("+5 de cada objeto (prueba).");render()};
 $("ty").onclick=function(){team().forEach(function(id){if(alive(id))YB[id]=1});log("Barras amarillas llenas (prueba).");render()};
 $("tp").onclick=function(){team().forEach(function(id){if(alive(id))PSN[id]=true});log("Equipo envenenado (prueba).");render()};
 $("farmi").onclick=farmShow;
 $("tpe").onclick=function(){PKEYS.forEach(function(k){var o=S.pets[k]||(S.pets[k]={n:0,lv:1,xp:0});if(o.n<PETS[k].s[0])o.n=PETS[k].s[0]});if(!petEqd())S.petEq=PKEYS[0];S.petNew=1;initHP();log("🐾 Todas las mascotas desbloqueadas (prueba).");render()};
 $("tf").onclick=function(){JOBK.forEach(function(j){S.farm[j].store=fcap(j)});log("Almacenes de farmeo llenos (prueba).");render()};
 function tlvTxt(){return EQC.filter(function(id){return S.own[id]}).map(function(id){return shn(id)+" Nv "+(S.own[id].lv||1)}).join(" · ")}
 /* PRUEBAS · EQUIPO (2026-12-02): antes «+1 de cada pieza» llenaba la Mochila con TODO el juego; ahora sets completos por rareza (nivel mín o máx de la rareza, `RLV`) o una pieza suelta elegida. */
 var TRN=["⬜ Blanco","🟩 Verde","🟦 Azul","🟪 Morado","🟧 Legendario"];
 function tsetKeys(r){var ks=[];["casco","peto","piernas","botas","guantes","anillo","anillo","colgante","pendientes","arma","arma"].forEach(function(ty,i){var st=i===10,best=null;Object.keys(EQ).forEach(function(k){if(EQ[k][3]!==r||EQ[k][1]!==ty||!!WSTAFF[k]!==st)return;if(!best||EQ[k][4]>EQ[best][4])best=k});if(best)ks.push(best)});return ks}
 function tsetGive(r,mx){var ks=tsetKeys(r),l=RLV[r][mx?1:0];ks.forEach(function(k){S.bag.push(rollPiece(k,l))});log("🛡️ Set "+TRN[r].slice(3).toLowerCase()+" al nivel "+l+" ("+ks.length+" piezas) en la Mochila (prueba).");invKey="";S.tutEq=S.tutEq||0;save();render()}
 $("tsets").innerHTML=[1,2,3,4].map(function(r){return'<div class="sumrow"><button class="btn" data-ts="'+r+'" data-mx="0">'+TRN[r]+' · set completo Nv '+RLV[r][0]+'</button><button class="btn" data-ts="'+r+'" data-mx="1">'+TRN[r]+' · set completo Nv '+RLV[r][1]+'</button></div>'}).join("");
 $("tsets").addEventListener("click",function(e){var b=e.target.closest("button[data-ts]");if(b)tsetGive(+b.dataset.ts,b.dataset.mx==="1")});
 $("tpp").innerHTML=[0,1,2,3,4].map(function(r){return'<optgroup label="'+TRN[r]+'">'+Object.keys(EQ).filter(function(k){return EQ[k][3]===r}).map(function(k){return'<option value="'+k+'">'+EQ[k][2]+" "+EQ[k][0]+' (Nv '+EQ[k][4]+')</option>'}).join("")+'</optgroup>'}).join("");
 $("tpg").onclick=function(){var k=$("tpp").value,r=EQ[k][3],mx=$("tpl").value==="1",l=RLV[r][mx?1:0];S.bag.push(rollPiece(k,l));log("🛡️ "+EQ[k][0]+" Nv "+l+" en la Mochila (prueba).");invKey="";save();render()};
 $("tpc").onclick=function(){S.bag=[];Object.keys(S.eq).forEach(function(s){delete S.eq[s]});Object.keys(S.eqc||{}).forEach(function(c){S.eqc[c]={}});log("🗑️ Mochila y equipo vaciados (prueba).");invKey="";initHP();save();render()};
 [["tlu",1],["tld",-1]].forEach(function(b){$(b[0]).onclick=function(){Object.keys(S.own).forEach(function(id){var o=S.own[id];o.lv=Math.max(1,Math.min(LVMAX,(o.lv||1)+b[1]));o.xp=0});dirty=true;initHP();save();skKey="";mgKey="";log((b[1]>0?"+1":"−1")+" nivel a cada personaje (prueba): "+tlvTxt()+".");render()}});
 
 [].forEach.call(document.querySelectorAll(".gk"),function(b){b.onclick=function(){var k=b.dataset.gk;S.tutGem=S.tutGem===1?2:S.tutGem;if(k==="gem"){S.gs={};if(!S.gems.length)S.gems.push({u:++S.gnu,m:"reflejos"});S.tutGem=1;S.unl.mg=1;gemSeen=gemScr=false;skKey=invKey=mgKey="";log("Tutorial de la primera gema: se quitan las gemas equipadas (prueba).")}S.gq=[k];dirty=true;render()}});
 $("tua").onclick=function(){Object.keys(LKT).forEach(function(p){S.unl[LKT[p][0]]=1});S.tutBag=2;dirty=true;invKey="";log("Todos los menús desbloqueados (prueba).");render()};
 $("tul").onclick=function(){goPanel("battle");S.unl={};S.tutBag=0;bagAsked=false;dirty=true;invKey="";log("Menús bloqueados (prueba).");render()};
 /* Pruebas: materiales por grupos (MAT[k][3] = rareza), esquirlas y gemas. «Dame de todo» (tall) los junta con objetos, ryo y cristales. */
 function tGive(f,n){MATK.forEach(function(k){if(f(k))S.mats[k]=(S.mats[k]||0)+n});dirty=true;invKey="";crKey="";skKey="";mgKey=""}
 var TG={tmf:["+50 de madera y mineral",function(){tGive(function(k){return k==="wood"||k==="ore"},50)}],
  tm:["+50 de cada material de enemigos",function(){tGive(function(k){return k!=="wood"&&k!=="ore"&&k!=="esquirla"&&MAT[k][3]<3},50)}],
  tmr:["+5 de cada material raro",function(){tGive(function(k){return MAT[k][3]>=3},5)}],
  tsh:["+50 esquirlas arcanas",function(){tGive(function(k){return k==="esquirla"},50)}],
  tgm:["+1 gema y 1 receta de cada magia",function(){Object.keys(MG).forEach(function(m){if(MG[m].q)return;S.gems.push({u:++S.gnu,m:m});S.rec[m]=(S.rec[m]||0)+1});dirty=true;invKey="";skKey="";mgKey=""}],
  tfz:["Fusión: +3 Cura, 3 esencias y la Gema del olvido lista para Daren",function(){for(var i=0;i<3;i++)S.gems.push({u:++S.gnu,m:"cura"});S.mats.esencia_fusion=(S.mats.esencia_fusion||0)+3;S.mats.gema_olvido=1;S.fus=2;dirty=true;invKey="";skKey="";mgKey=""}]};
 Object.keys(TG).forEach(function(b){$(b).onclick=function(){TG[b][1]();save();log(TG[b][0]+" (prueba).");render()}});
 $("tall").onclick=function(){Object.keys(TG).forEach(function(b){TG[b][1]()});Object.keys(ITEMS).forEach(function(k){S.items[k]=(S.items[k]||0)+5});S.gil+=10000;S.cry+=10;save();log("🎁 Materiales, esquirlas, gemas, objetos, ryo y cristales (prueba).");render()};
 $("tge").onclick=function(){DEVG=DEVG.length>=2?[]:DEVG.concat([Math.max(1,S.stage-5*(DEVG.length+1))]);spawn();tHP=tstats().hp;log("Enemigos en pantalla: "+(1+DEVG.length)+" (prueba).");render()};
 $("tk").onclick=function(){var ids=team();if(ids.length){AH[ids[0]]=0;delete CQ[ids[0]];log(CH[ids[0]][0]+" ha caído (prueba).");render()}};
 if(!VAL_ON)$("tv").hidden=true;
 $("tv").onclick=function(){S.stage=Math.min(LASTST,S.stage+((5-S.stage%15)+15)%15);spawn();tHP=tstats().hp;log("Te acercas a Valerius.");render()};$("lv").onclick=function(){
 if(S.own[24]){delete S.own[24];S.team=S.team.filter(function(i){return i!==24});log("Valerius bloqueado (prueba).")}
 else{S.own[24]={n:1};addComp(24);banner(24)}
 dirty=true;arenaKey="";fitTeam();render()};
$("ln").onclick=function(){
  if(S.own[26]){delete S.own[26];S.team=S.team.filter(function(i){return i!==26});log(CH[26][0]+" bloqueado (prueba).")}
  else{S.own[26]={n:1};fixTeam();banner(26)}
  dirty=true;arenaKey="";fitTeam();render()};
  $("ly").onclick=function(){
  if(S.own[25]){delete S.own[25];S.team=S.team.filter(function(i){return i!==25});buffUntil=0;log("Lyra bloqueada (prueba).")}
  else{S.own[25]={n:1};addComp(25);giveStaff();banner(25)}
  dirty=true;arenaKey="";fitTeam();render()};
  function goStage(n){S.stage=Math.min(LASTST,Math.max(1,n));S.sub=0;spawn();tHP=tstats().hp;log("Saltas a la etapa "+S.stage+" (prueba).");render()}
  $("gset").onclick=function(){var v=$("gon").value.trim(),n=Math.floor(+v);if(v===""||!isFinite(n)||n<0)return;S.gil=Math.min(n,Number.MAX_SAFE_INTEGER);log("Ryo fijado a "+fmt(S.gil)+" (prueba).");save();render()};$("gon").onkeydown=function(e){if(e.key==="Enter")$("gset").onclick()};$("tg").onclick=function(){S.gil+=10000;log("+10.000 ryo (prueba).");render()};$("tinr").onclick=function(){S.inc.n=0;S.inc.mx=0;S.inc.d=incDay();log("Entradas de incursión renovadas (prueba).");incKey="";render()};$("tpm").onclick=function(){S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+10;log("+10 piedras de mejora (prueba).");render()};$("tc").onclick=function(){S.cry+=10;log("+10 cristales (prueba).");render()};
  (function(){var h="";for(var i=1;i<=FLMAX;i++)h+="<option value=\""+i+"\">Nivel de oficio "+i+"</option>";$("tfl").innerHTML=h})();
  $("tfg").onclick=function(){var j=$("tfj").value,n=+$("tfl").value;var f=fLv(26,j);f.lv=n;f.xp=0;dirty=true;save();log(JOBS[j].n+": nivel de oficio "+n+" para "+CH[26][0]+" (prueba).");render()};
  var TPRI={26:["a","c","pc","v","h","d"],24:["a","h","d","pc","c","v"],25:["a","h","d","v","pc","c"]}; /* prioridad de estadísticas del botón «Rellenar el árbol» (2026-12-02) */
  function tAuto(){Object.keys(S.own).forEach(function(k){var id=+k;if(!TRG[id])return;S.tr[id]=[];S.tq[id]=[];var N=TRG[id].N,ks=Object.keys(N).filter(function(n){return N[n].kind==="k"}),ch=1,p,c;while(ch){ch=0;var best=null,bc=1e9;ks.forEach(function(n){if(trHas(id,n))return;p=trPath(id,n);if(!p)return;c=0;p.forEach(function(m){c+=N[m].cost});if(c<=trPts(id)&&c<bc){bc=c;best=n}});if(best){trBuy(id,[best]);ch=1}}
   var pr=TPRI[id]||["a","h","d","pc","c","v"];ch=1;while(ch&&trPts(id)>0){ch=0;for(var q=0;q<pr.length&&!ch;q++){var bp=null;Object.keys(N).forEach(function(n){if(N[n].kind!=="s"||N[n].st!==pr[q]||trHas(id,n))return;var pp=trPath(id,n);if(pp&&pp.length<=trPts(id)&&(!bp||pp.length<bp.length))bp=pp});if(bp){bp.forEach(function(n){S.tr[id].push(n)});ch=1}}}});dirty=true;skKey="";mgKey="";initHP();save();log("Árbol de habilidades de todos rellenado según el nivel (prueba).");render()}
  $("tska").onclick=tAuto;
  function tstat(){if($("p-test").hidden)return;$("tst").innerHTML="📍 Etapa <b>"+S.stage+"</b> (mejor "+S.best+") · 💰 "+S.gil+" · 💎 "+S.cry+" · 🎒 "+S.bag.length+" piezas<br>"+tlvTxt()}
  setInterval(tstat,400);tstat();
  $("sm10").onclick=function(){goStage(S.stage-10)};$("sp10").onclick=function(){goStage(S.stage+10)};$("sgo").onclick=function(){var n=parseInt($("sn").value,10);if(n>0)goStage(n)};$("sn").onkeydown=function(e){if(e.key==="Enter")$("sgo").onclick()};$("sbest").onclick=function(){goStage(S.best||1)};
  [["tlmax",LVMAX],["tl1",1]].forEach(function(b){$(b[0]).onclick=function(){Object.keys(S.own).forEach(function(id){S.own[id].lv=b[1];S.own[id].xp=0});dirty=true;initHP();skKey="";mgKey="";save();log("Nivel de todos: "+b[1]+" (prueba).");tstat();render()}});
  $("sm").onclick=function(){goStage(S.stage-1)};$("sp").onclick=function(){goStage(S.stage+1)};$("s1st").onclick=function(){goStage(1)};$("s31").onclick=function(){goStage(31)};
  $("reset").onclick=function(){askConfirm("¿Borrar la partida?","Perderás todos tus personajes, objetos, mejoras, cristales y el progreso de etapas. Empezarás desde cero y no se puede deshacer."+(CU?" Como has entrado en la nube, en un minuto también se sustituirá la copia de la nube.":""),"Sí, borrar todo",resetAll)};
 if($("hren"))$("hren").onclick=function(){askName(false)};
 emoStart();
 render();healTick();if(!S.hero)askName(true);else ST0(cardTut,1500);
 var last=Date.now();
 setInterval(function(){var n=Date.now(),gap=(n-last)/1000,dt=Math.min(gap,5);last=n;try{if(gap>30||AFKT){ /* AUSENCIA: con la pestaña oculta el navegador solo despierta el juego cada rato; se SUMA todo y se cobra UNA vez al volver (2026-12-01: antes salía una ventana por cada despertar y se apilaban hasta dejar la pantalla negra) */
  AFKT+=gap>30?gap-5:gap;if(!document.hidden){var aw=AFKT;AFKT=0;afk(aw)}}else{tick(dt);farmTick()}fightSave()}catch(e){console.error(e)}if(!document.hidden)render()},100);setInterval(function(){try{farmAnim()}catch(e){console.error(e)}},40);setInterval(save,15000);window.addEventListener("beforeunload",function(){save();fightSave(1)});window.addEventListener("pagehide",function(){save();fightSave(1)});
}
init();
