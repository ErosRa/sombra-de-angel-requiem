// Experiencia, curar con objeto, golpe crítico, mover el equipo y emojis. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var CR={lock:0,win:null,last:null},curAtk=26,drag=null,dragEnd=0;
function xpNeed(l){return Math.round(kLv(l)*xpWin(l))}
function addXp(id,x,quiet){
 var o=S.own[id];if(!o)return;var lv=o.lv||1,mx=lvMax(o);
 if(lv>=mx){o.xp=Math.min(xpNeed(lv)-1,(o.xp||0)+x);return}
 o.xp=(o.xp||0)+x;
 while(lv<mx&&o.xp>=xpNeed(lv)){
  o.xp-=xpNeed(lv);var old=mhp(id);o.lv=++lv;var nw=mhp(id);if(alive(id))AH[id]=(AH[id]||0)+(nw-old);
  if(!quiet)log(CH[id][0]+" sube a nivel "+lv+".");dirty=true;if(id===26&&lv>=5)ST(skCheck,600);
  var el=!quiet&&!hdn()&&elOf(id);if(el){var p=C(el);mk("fxp","¡Nivel "+lv+"!",{x:p.x,y:p.y-80},"#b49aff",1400)}
 }
 if(lv>=mx)o.xp=Math.min(o.xp,xpNeed(lv)-1);
}
function xpFor(id,Le,mult){var d=Le-(S.own[id].lv||1);return xpWin(Le)*mult*(d>=0?Math.min(1.5,1+.1*d):Math.max(.05,1+.15*d))}
function giveXp(k,quiet){var f=curFoe(),m=(f.b||f.v)?3:1;team().forEach(function(id){var t=xpFor(id,f.lv,m)*(k||1)*(1+petBonus().x);addXp(id,Math.round(t),quiet)});petXp(f,m,k||1)}
/* TUTORIAL GUIADO DE CURAR CON UN OBJETO (2026-12-04, pedido del usuario): cuando ya se vio el tutorial de la carta Y el del crítico (y no hay ventanas abiertas), el protagonista recibe un golpe (se le deja a ~35 % de vida), se le asegura 1 poción y el combate se PARA hasta que el jugador haga todo el camino tocando: su carta → «Objeto» → Poción → él mismo (cada paso se resalta con `.tuth` y el cartel `#tutc` lo explica). Al elegir el objetivo se reanuda el combate y, cuando se gasta la poción, queda hecho (`S.tutHeal`=2). Si el protagonista cae o se gana el combate antes de usarla, se cancela y vuelve a empezar en el siguiente combate. HTUT: 0 = inactivo, 1 = guiando (no se guarda). Solo para partidas nuevas (`load()` lo da por hecho si ya hay etapa superada). Repetible desde Más → Tutoriales. */
var HTUT=0,HTUTN=0,HTT=0,HMODE="h",HUSED=0,HID=26,HUM=0,HLK="",HUKP=0; /* HMODE: "h" = curar con poción (protagonista), "s" = lanzar la habilidad del PRIMER COMPAÑERO (HID = su id; 2026-12-04, mismo motor). HUM = invocación forzada en curso. Estados guardados: `S.tutHeal` 0/2, `S.tutCs` 0/2 (habilidad del compañero), `S.tutSk` 0/1/3 (desbloquear la de Kuro en el árbol; guía en `tapHint`) */
function healClear(){[].forEach.call(document.querySelectorAll(".tuth.ht"),function(e){e.classList.remove("tuth","ht")})}
function healEnd(ok){var m=HMODE;HTUT=0;healClear();tutPause=false;var tc=$("tutc");if(ok){if(m==="s")S.tutCs=2;else S.tutHeal=2;dirty=true;tc.innerHTML=m==="s"?"¡Muy bien! Usa las habilidades así cuando la barra amarilla esté llena.":"¡Muy bien! Así se curan tus personajes en combate: carta → Objeto → poción → a quién.";tc.hidden=false;ST(function(){tc.hidden=true},3500);log(m==="s"?"✦ ¡Has lanzado tu primera habilidad!":"🧪 ¡Has aprendido a curar con un objeto!")}else tc.hidden=true;render()}
function healHit(id,pct){var m=mhp(id),to=Math.min(AH[id],Math.max(1,Math.round(m*pct))),loss=Math.round(AH[id]-to),el=elOf(id);AH[id]=to;if(el){hurtAlly(el);var pp=C(el);mk("dmg r","-"+fmt(loss),{x:pp.x,y:pp.y-40},null,900)}}
function healStep(){
 if(!HTUT)return;
 if(lose||vict||!alive(HID)||team().indexOf(HID)<0){healEnd(false);return}
 if(HMODE==="s"?HUSED:(S.items.potion||0)<HTUTN){healEnd(true);return}
 if(hdn())return;
 var s=HMODE==="s",tc=$("tutc"),hl=null,msg="",nm=CH[HID][0].split(" ")[0],sn=s&&eqSk(HID)[0]?skInfo(HID,eqSk(HID)[0]).n:"";
 if(CQ[HID]){if(tutPause){tutPause=false;TGA[HID]=Math.max(TGA[HID]||0,.95);YB[HID]=Math.max(YB[HID]||0,ybMax(HID))}msg=s?"✔ ¡Muy bien! "+nm+" lanzará la habilidad en cuanto le toque su turno.":"✔ ¡Muy bien! "+nm+" usará la poción en cuanto le toque su turno."}
 else if(cmdFor===HID){tutPause=true;
  if(cmdStep===0){hl=s?'#cmd button[data-a="skills"]':'#cmd button[data-a="items"]';msg=s?"👆 Toca «Habilidades».":"👆 Toca «Objeto»."}
  else if(cmdStep===1&&!s){hl='#cmd button[data-k="potion"]';msg="👆 Elige la Poción."}
  else if(cmdStep===2&&!s){hl='#cmd button[data-a="tg"][data-t="'+HID+'"]';msg="👆 Toca a "+nm+" para darle la poción a él."}
  else if(cmdStep===4&&s){hl='#cmd button[data-a="skill"]:not([disabled])';msg="👆 Elige «"+sn+"»."}
  else{hl='#cmd button[data-a="back"]';msg=s?"👆 Pulsa «« Volver» y elige «Habilidades».":"👆 Pulsa «« Volver» y elige «Objeto»."}}
 else{tutPause=true;if(cmdFor!==null)closeCmd();hl='#team .pc[data-id="'+HID+'"]';msg=s?"👆 Toca la carta de "+nm+" para lanzar su habilidad.":"¡"+nm+" ha recibido un golpe! 👆 Toca su carta para darle una orden."}
 healClear();if(hl){var e=document.querySelector(hl);if(e){e.classList.add("tuth","ht");if(HLK!==hl){HLK=hl;var rr=e.getBoundingClientRect(),over=rr.bottom-(window.innerHeight-80);if(over>0)window.scrollBy(0,Math.min(over,Math.max(0,rr.top-10)))}}} /* si el botón queda tapado por la barra de abajo, se sube la pantalla lo justo (se hace una vez por paso) */
 if(tc.innerHTML!==msg)tc.innerHTML=msg;tc.hidden=false}
function bleedNode(){var N=TRG[26].N,k=Object.keys(N).filter(function(x){return N[x].kind==="k"&&N[x].sk==="bleed"})[0];return k||null}
/* INVOCACIÓN FORZADA (2026-12-04, pedido del usuario): al acabar el tutorial de la poción, si aún no hay compañero, el combate se para (`tutPause`) y solo se pueden usar las pestañas que llevan a Invocar (se bloquean las demás en `HUM`); la guía `sum` ilumina el camino y el botón «Invocar» (`.tuth`). Al invocar, el combate sigue y se ilumina Batalla (`GD.skc`) para el tutorial de la habilidad del compañero. */
/* PANTALLA EN BLANCO Y NEGRO (2026-12-04, pedido del usuario): durante los tutoriales guiados y forzados (`HTUT`, `HUM`) una capa `#hfx` (fixed, `backdrop-filter:grayscale`) cubre TODA la pantalla menos un «agujero» alrededor de lo que hay que tocar (`.ht`, el cartel `#tutc`, los botones de menú que brillan y `#sc`): lo demás se ve gris y no recibe toques (el `clip-path` también recorta los toques). Se oculta si hay una ventana `.ovl` abierta o no hay nada que señalar (así nunca se queda bloqueada la pantalla). */
var HFX=null,HFXR=0;
function fgOn(){return Array.isArray(S.gq)&&S.gq[0]==="map"&&!!gcur()&&!hdn()} /* solo se fuerza estando en Batalla (2026-12-04, queja del usuario: tras la guía del Farmeo la pantalla quedaba gris y no dejaba probar el farmeo; antes se forzaba en cualquier pestaña) */ /* guía de la barra de etapas, FORZADA (2026-12-04) */
function lpOn(){return S.tutLp===1&&!INC&&canLoop()} /* tutorial forzado del bucle (activo solo en una etapa libre) */
function ukOn(){return (S.tutSk!==3&&(S.tutSk===1||(!!gcur()&&gcur()[0]==="sk"&&skPending())))||fgOn()||lpOn()||eqOn()||arOn()} /* tutorial forzado de desbloquear la primera habilidad de Kuro (2026-12-04) */
var HFB=false,HFE=[]; /* HFB = hay tutorial forzado en pantalla; HFE = lo único que se puede tocar (2026-12-04: la capa gris ya no bloquea ella, ver el bloqueo de abajo) */
function hfxUpdate(){
 var els=[],uk=ukOn(),on=(HTUT||HUM||uk)&&!document.querySelector(".ovl");
 if(on){els=[].slice.call(document.querySelectorAll(".ht"));if(HUM||(uk&&!fgOn()&&!lpOn()))[].forEach.call(document.querySelectorAll("#gtabs .gd,#subtabs .gd"),function(e){els.push(e)});if(fgOn()){els.push($("map"));if(hdn()){var bg=GROUPS.filter(function(g){return g[3].indexOf("battle")>-1})[0],bb=bg&&document.querySelector('#gtabs button[data-g="'+bg[0]+'"]');if(bb)els.push(bb)}}if(lpOn()&&RSEL&&$("rstx"))els.push($("rstx"));if(uk)[].forEach.call(document.querySelectorAll("#trv .tn2.gd,.skc .btn.gd"),function(e){els.push(e)});var tc=$("tutc");if(HTUT&&tc&&!tc.hidden)els.push(tc)}
 els=els.filter(function(e,i){return els.indexOf(e)===i}); /* sin repetidos: con evenodd un hueco repetido se tapa solo */
 HFB=on;HFE=els;
 var W=window.innerWidth,H=window.innerHeight,rs=els.map(function(e){return e.getBoundingClientRect()}).filter(function(r){return r.width>0&&r.height>0&&r.bottom>0&&r.top<H});
 if(!rs.length){if(HFX)HFX.hidden=true;return}
 if(!HFX){HFX=document.createElement("div");HFX.id="hfx";document.body.appendChild(HFX)}
 var d="M0 0H"+W+"V"+H+"H0Z"+rs.map(function(r){var w=Math.round(r.width+12),h=Math.round(r.height+12);return "M"+Math.round(r.left-6)+" "+Math.round(r.top-6)+"h"+w+"v"+h+"h-"+w+"Z"}).join("");
 var v="path(evenodd,'"+d+"')";if(HFX.dataset.d!==v){HFX.dataset.d=v;HFX.style.clipPath=v;HFX.style.webkitClipPath=v}HFX.hidden=false}
/* BLOQUEO DE TOQUES DURANTE LOS TUTORIALES FORZADOS (2026-12-04, queja del usuario: la barra de etapas no se podía deslizar con el dedo): antes bloqueaba la propia capa `#hfx` con un hueco (`clip-path`), pero en el móvil el hueco deja pasar el toque y NO el deslizar. Ahora `#hfx` es solo visual (`pointer-events:none`) y este escuchador (fase de captura) corta todo toque que no caiga dentro de `HFE`. */
 /* sin preventDefault ni touchstart a propósito (2026-12-04): así el dedo SÍ puede desplazar la página para llegar a lo marcado */
function hfxLoop(){hfxUpdate();if(HTUT||HUM||ukOn())requestAnimationFrame(hfxLoop);else{HFXR=0;HFB=false;HFE=[];if(HFX)HFX.hidden=true}}
function sumGroup(){return GROUPS.filter(function(g){return g[3].indexOf("sum")>-1})[0][0]}
/* Lleva la pantalla hasta el elemento señalado por un tutorial forzado (2026-12-04, pedido del usuario: que baje sola hasta que se vea el botón): al cambiar de paso, o si el elemento queda fuera de la pantalla, se desplaza suave hasta centrarlo (como al tocar el mapa). Con un margen de 1,2 s para no pelear con el dedo. */
var FSC=0;
function fScr(el,key){if(!el||!el.scrollIntoView)return;var r=el.getBoundingClientRect(),off=r.top<50||r.bottom>window.innerHeight-60,ch=HLK!==key;if(ch||(off&&Date.now()-FSC>1200)){HLK=key;FSC=Date.now();el.scrollIntoView({block:"center",inline:"nearest",behavior:"smooth"})}}
function fHint(el,txt,dn){var h=$("taphint");if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
 if(!el||!txt){h.hidden=true;return}
 var r=el.getBoundingClientRect(),up=!dn&&r.top>40,off=r.bottom<0||r.top>window.innerHeight||r.right<0||r.left>window.innerWidth;
 h.className="taphint";h.hidden=off;h.textContent=(up?"👇 ":"👆 ")+txt;h.style.left=Math.max(70,Math.min(r.left+r.width/2,window.innerWidth-90))+"px";h.style.top=(up?r.top-34:r.bottom+6)+"px"}
/* TUTORIAL FORZADO DEL BUCLE (2026-12-04, pedido del usuario): tras viajar tocando el mapa (guía `map`), `S.tutLp`=1: se señala «Repetir etapa» → la tarjeta `loopAsk` solo deja «Escoger etapas en el mapa» → hay que tocar las etapas 1, 2 y 3 del mapa → «✅ Listo». Queda el bucle 1-2-3 en marcha (`S.tutLp`=2). Mismo sistema que los otros forzados (`#hfx`, `.ht`, combate parado por `ukOn()`). */
function lpStep(){
 healClear();
 if(document.querySelector(".ovl")){ /* tarjeta «Repetir en bucle» del tutorial: se ilumina su única opción y el cartel apunta ahí (antes: se quedaba el cartel viejo de «Repetir etapa» flotando sobre la tarjeta) */
  var cb=document.querySelector('.ovl .lpo button[data-l="3"]');if(cb){cb.classList.add("tuth","ht");fHint(cb,"Toca «Escoger etapas en el mapa»",1)}else fHint(null);return}
 var el=null,tx="",k="";
 if(hdn()){var bg=GROUPS.filter(function(g){return g[3].indexOf("battle")>-1})[0];el=bg&&document.querySelector('#gtabs button[data-g="'+bg[0]+'"]');tx="Vuelve a Batalla"}
 else if(!RSEL){el=$("tloop");tx="Toca «Repetir etapa»"}
 else{var rest=[1,2,3].filter(function(n){return RSEL.indexOf(n*100)<0});
  if(rest.length){rest.forEach(function(n){var c=document.querySelector('#map .mn[data-n="'+n*100+'"]');if(c)c.classList.add("tuth","ht")});el=document.querySelector('#map .mn[data-n="'+rest[0]*100+'"]');tx="Toca la etapa "+rest[0]+(rest.length>1?" (y la "+rest.slice(1).join(" y la ")+")":"");k="n"+rest[0]}
  else{el=$("rsok");tx="Pulsa «Listo»"}}
 if(el){el.classList.add("tuth","ht");fScr(el,k||tx)}
 fHint(el,tx)}
/* TUTORIAL FORZADO DE EQUIPAR: con la primera pieza de Orin sin equipar (S.tutEq=1) se señala Mochila → Equipo → la pieza → «Equipar». Termina en eqPut (S.tutEq=2). */
function eqPiece(){return S.bag.filter(function(p){return canUse(26,p)})[0]}
function eqOn(){return (S.tutEq===1||S.tutUp===1)&&!!S.hero&&!INC&&!TCW&&!fgOn()&&!lpOn()&&S.tutSk!==1&&!(gcur()&&gcur()[0]==="sk")}
function eqUpSlot(){var m=EQM(26),r=null;Object.keys(m).forEach(function(k){if(m[k]&&!r)r=k});return r}
function eqStep(){
 healClear();var pc=S.tutEq===1?eqPiece():null,usl=S.tutEq!==1?eqUpSlot():null;
 if(S.tutEq===1&&!pc){S.tutEq=3;dirty=true;fHint(null);return}
 if(S.tutEq!==1){var up=usl&&EQM(26)[usl],uc=up&&upCost(up);
  if(!up||up.l>=RLV[EQ[up.t][3]][1]||(S.mats.piedra_mejora||0)<uc.s||S.gil<uc.g){S.tutUp=2;dirty=true;fHint(null);return}}
 if(document.querySelector(".ovl")){fHint(null);return}
 var el=null,tx="",q=function(c){var a=document.querySelectorAll(c),i;for(i=0;i<a.length;i++)if(a[i].offsetParent!==null)return a[i];return a[0]||null};
 if(S.tutEq!==1&&!$("p-eq").hidden&&invChar===26){
  if(invSel&&invSel.k==="slot"&&invSel.s===usl){el=q('#eqd button[data-a="up"]');tx="Toca «Subir de nivel»"}
  else{el=q('#p-eq button.slot[data-s="'+usl+'"]');tx="Toca la pieza equipada"}}
 else if($("p-eq").hidden){var g=GROUPS.filter(function(x){return x[3].indexOf("eq")>-1})[0];el=g&&q('#gtabs button[data-g="'+g[0]+'"]');tx="Abre la Mochila"}
 else if(S.tutEq!==1){el=q('#p-eq button[data-ic="26"]');tx="Elige a "+shn(26)}
 else if(invCat!=="eq"){el=q('#p-eq .bgt[data-bc="eq"]');tx="Toca «Equipo»"}
 else if(invChar!==26){el=q('#p-eq button[data-ic="26"]');tx="Elige a "+shn(26)}
 else if(invTy&&EQ[pc.t][1]!==invTy&&!(invTy==="anillo"&&EQ[pc.t][1].indexOf("anillo")===0)){el=q('#p-eq button[data-bt=""]');tx="Toca «Todo»"}
 else if(invSel&&invSel.k==="bag"&&invSel.id===pc.u){el=q('#eqd button[data-a="eq"]');tx="Toca «Equipar»"}
 else{el=q('#bgq button[data-b="'+pc.u+'"]');tx="Toca la pieza"}
 if(el){el.classList.add("tuth","ht");fScr(el,tx)}
 fHint(el,tx)}
function healTick(){
 clearTimeout(HTT);if(fgOn()&&!document.querySelector(".ovl"))fScr($("map"),"map");if((HTUT||HUM||ukOn())&&!HFXR){HFXR=1;hfxLoop()}
 if(!S.tutSk&&!skPending()&&kuroLearned().length)S.tutSk=3; /* quien ya tiene habilidades no necesita la guía */
 if(S.tutSk===1&&trHas(26,"bleed")){S.tutSk=3;dirty=true} /* Tajo sangrante desbloqueado: fin de la guía (ya no se fuerza lanzarla; antes sí, cambiado el 2026-12-04 a petición del usuario) */
 if(S.tutSk===1&&!$("p-sk").hidden&&skNode===bleedNode()&&!document.querySelector(".ovl")&&$("trv")&&!document.querySelector('.skc button[data-a="tgo"],.skc button[data-a="tunl"]')){S.tutSk=3;dirty=true;log("No se puede guiar el desbloqueo (faltan puntos): elige tú las mejoras del árbol.")} /* seguridad: si el camino hasta Tajo sangrante no se puede pagar, se suelta la pantalla */
 if(S.tutLp===1&&S.lpR&&S.loop&&!RSEL&&[1,2,3].every(function(n){return S.route.indexOf(n*100)>-1})){S.tutLp=2;dirty=true;healClear();fHint(null);var tcl=$("tutc");tcl.innerHTML="¡Bucle activado! Las etapas 1, 2 y 3 se repiten solas. Toca «Bucle» para pararlo.";tcl.hidden=false;ST(function(){tcl.hidden=true},4500);log("🔁 ¡Has aprendido el bucle por trayecto!")}
 if(lpOn()&&!HTUT&&!HUM)lpStep();
 if(eqOn()&&!HTUT&&!HUM)eqStep();
 if(arOn()&&!HTUT&&!HUM)arStep();
 if(ukOn()&&!HTUT&&!HUM){tutPause=true;HUKP=1}else if(HUKP&&!HTUT&&!HUM){HUKP=0;tutPause=false}
 HTT=ST0(healTick,250); /* no se apaga nunca (2026-12-04): las guías forzadas de después (barra de etapas, bucle) también lo necesitan */
 if(HTUT){healStep();return}
 if(HUM){if(!sumPending()){HUM=0;healClear();tutPause=false;S.tutSum=1;dirty=true;if(S.tutCs===0)guide("skc");render();return}
  tutPause=true;healClear();if(!$("p-sum").hidden&&!document.querySelector(".ovl"))$("sc").classList.add("tuth","ht");return}
 if(!HUM&&S.tutHeal===2&&sumPending()&&S.best<=1&&S.own[26]&&S.hero&&!TCW&&!INC&&!document.querySelector(".ovl")){HUM=1;tutPause=true;guide("sum");dirty=true;render();return}
 if(!S.tutCard&&S.tutCrit&&S.hero&&S.own[26]&&!TCW&&!hdn()&&!document.querySelector(".ovl")&&$("tutc").hidden){cardTut();return}
 if(!S.tutCard||!S.tutCrit||!S.own[26]||!S.hero||TCW||vict||lose||INC||hdn()||busy||tutPause||cmdFor!==null||TE().hp<=0||team().indexOf(26)<0||!alive(26)||!elOf(26)||document.querySelector(".ovl")||!$("tutc").hidden)return;
 if(!S.tutHeal){HMODE="h";HID=26;HTUT=1;tutPause=true;S.items.potion=Math.max(1,S.items.potion||0);HTUTN=S.items.potion;dirty=true;
  healHit(26,.35);YB[26]=Math.max(YB[26]||0,1);
  log("💥 "+CH[26][0]+" recibe un golpe. ¡Cúralo con una poción!");render();healStep();return}
 var cid=S.tutCs===0&&S.tutHeal===2&&S.pulls>0&&!gcur()?comps().filter(function(i){return alive(i)&&eqSk(i).length&&elOf(i)})[0]:undefined;
 if(cid!==undefined){HMODE="s";HID=cid;HUSED=0;HTUT=1;tutPause=true;YB[cid]=Math.max(YB[cid]||0,ybMax(cid));if(cid===25&&!anyHurt())healHit(26,.6);dirty=true;log("✦ ¡Lanza la habilidad de "+CH[cid][0].split(" ")[0]+"!");render();healStep()}}
/* Mini tutorial del crítico (2026-11-30): mientras no se aprenda (S.tutCrit), el ataque del protagonista PARA el combate (TCW, ver tick): el aro se cierra despacio, se queda quieto y espera el toque; entonces ataca con crítico seguro. Un toque antes de cerrarse no penaliza. (Antes: cámara lenta, máximo 3 intentos y luego no salía más.) */
function tutCritStart(go){
 var f=C(TF()),r=document.createElement("div"),ms=1400;r.className="crcue";r.style.left=f.x+"px";r.style.top=f.y+"px";r.style.animationDuration=ms+"ms";$("fx").appendChild(r);syncAnim();
 TCW={r:r,t:performance.now()+ms/SPD-250,go:go};
 $("aw").classList.add("slowmo");$("tutc").innerHTML="👆 ¡Toca la arena justo cuando el aro dorado llegue al círculo blanco del centro!";$("tutc").hidden=false;
}
function tutCritEnd(){
 if(!TCW)return;TCW.r.remove();TCW=null;$("aw").classList.toggle("slowmo",cmdFor!==null);$("tutc").hidden=true;
}
function tutCritTap(){
 var w=TCW;if(performance.now()<w.t){var f=C(TF());mk("fxp","¡Espera!",{x:f.x,y:f.y-30},"#9aa7ff",600);return}
 tutCritEnd();w.go();
}
function critMult(){return 1+(st(curAtk).cd+(FOT[curAtk]>0?FOC_CD:0))/100}
function critReady(){return performance.now()>=CR.lock}
/* PROBABILIDAD DE CRÍTICO: cada ataque normal de un personaje con crítico (protagonista y Valerius) tiene st(id).cr % de que aparezca el aro del crítico (quick time event). Mientras no se aprenda el tutorial, el del protagonista sale siempre. */
function critRoll(id){return critReady()&&((id===26&&!S.tutCrit)||Math.random()*100<(FOT[id]>0?Math.max(FOC_P,st(id).cr):st(id).cr))}
function critArm(delay){
 if(!critReady()||hdn())return false;
 var n=performance.now(),w={t:n+delay/SPD,tapped:false,used:false,m:critMult()};CR.win=w;
 var f=C(TF()),r=document.createElement("div");r.className="crcue";r.style.left=f.x+"px";r.style.top=f.y+"px";r.style.animationDuration=delay+"ms";$("fx").appendChild(r);syncAnim();
 ST(function(){r.remove()},delay+240);
 ST(function(){if(CR.win===w)CR.win=null},delay+500);
 return true;
}
function showCrit(d){
 erkCrit();
 if(!S.tutCrit){S.tutCrit=1;dirty=true;$("tutc").innerHTML="¡Genial! Eso es un golpe crítico: hace mucho más daño.";$("tutc").hidden=false;ST(function(){$("tutc").hidden=true},2200)}
 var f=C(TF());
 mk("dmg big","¡CRÍTICO!",{x:Math.min(Math.max(f.x,130),$("arena").clientWidth-130),y:Math.max(60,f.y-70)},null,1100);
 mk("burst","✦",f,"#ffd870",700);
 A(TF(),[{filter:"none"},{filter:"brightness(3)"},{filter:"none"}],260);
 A($("arena"),[{translate:"0 0"},{translate:"-4px 2px"},{translate:"4px -2px"},{translate:"0 0"}],220);
}
function critLate(w){
 w.used=true;var extra=CR.last.d*(CR.last.w.m-1)*erkRed(TE());TE().hp-=extra;
 impact("lunge","#ffd870","✦",extra);showCrit(extra);
 if(TE().hp<=0&&!vict)foeDown();render();
}
var tapEat=0; /* hora del último toque gastado en un aro: el clic que le sigue no marca presa */
function critTap(){
 if(vict||lose||hdn())return;
 if(TCW){tapEat=performance.now();tutCritTap();return}
 if(DG.win&&!DG.win.used){tapEat=performance.now();dodgeTap();return}
 var n=performance.now(),w=CR.win;
 if(w&&!w.used)tapEat=n;
 if(!w||w.used||w.tapped||n<CR.lock)return;
 if(n>=w.t-230&&n<=w.t+140){
  if(n<=w.t)w.tapped=true;else if(CR.last&&CR.last.w===w)critLate(w);
  return;
 }
 CR.lock=n+1400;
 var f=C(TF());mk("fxp","Fallo",{x:f.x,y:f.y-30},"#9aa7ff",600);
}
function partyDown(e){
 var c=e.target.closest(".pc.comp[data-id]");if(!c||(e.button&&e.button>0))return;
 drag={c:c,id:+c.dataset.id,x:e.clientX,y:e.clientY,on:false,pid:e.pointerId,tg:-1};
 drag.t=setTimeout(function(){
  if(!drag)return;drag.on=true;drag.c.classList.add("drag");
  try{drag.c.setPointerCapture(drag.pid)}catch(x){}
  if(navigator.vibrate)try{navigator.vibrate(15)}catch(x){}
 },320);
}
function dragSlot(x,y){
 var cs=[].slice.call($("team").querySelectorAll(".pc.comp")),best=0,bd=1e9;
 cs.forEach(function(c,i){var r=c.getBoundingClientRect(),d=Math.abs(x-(r.left+r.width/2))+Math.abs(y-(r.top+r.height/2))*.3;if(d<bd){bd=d;best=i}});
 return Math.min(best,comps().length-1);
}
function partyMove(e){
 if(!drag)return;
 if(!drag.on){if(Math.abs(e.clientX-drag.x)>10||Math.abs(e.clientY-drag.y)>10){clearTimeout(drag.t);drag=null}return}
 if(e.cancelable)e.preventDefault();
 drag.c.style.transform="translate("+(e.clientX-drag.x)+"px,"+(e.clientY-drag.y)+"px) scale(1.07)";
 var tg=dragSlot(e.clientX,e.clientY);
 if(tg!==drag.tg){drag.tg=tg;[].forEach.call($("team").querySelectorAll(".pc.comp"),function(c,i){c.classList.toggle("droptgt",i===tg&&c!==drag.c)})}
}
function partyUp(e){
 if(!drag)return;clearTimeout(drag.t);
 var d=drag;drag=null;
 if(!d.on)return;
 var tg=dragSlot(e.clientX,e.clientY),ids=comps(),from=ids.indexOf(d.id);
 dragEnd=Date.now()+250;
 d.c.classList.remove("drag");d.c.style.transform="";
 [].forEach.call($("team").querySelectorAll(".pc"),function(c){c.classList.remove("droptgt")});
 if(from>-1&&tg!==from){ids.splice(from,1);ids.splice(tg,0,d.id);S.team=(S.team.indexOf(26)>-1?[26]:[]).concat(ids);partyKey="";arenaKey="";dirty=true;save();log("Equipo reordenado.")}
 render();
}
/* ===== Inventario y equipo del protagonista ===== */
var MGIM=[].concat.apply([],Object.keys(MGP).map(function(k){return MGP[k].map(function(f){var i=new Image();i.src=f.u;return i})})),VXIM=Object.keys(VX).map(function(k){var i=new Image();i.src=VX[k].u;return i}),VMIM=Object.keys(VIMG).map(function(k){var i=new Image();i.src=VIMG[k];return i}),LNIM=LN.run.concat(LN.atk.map(function(f){return f.u})).map(function(u){var i=new Image();i.src=u;return i}); /* precarga: si la imagen no ha cargado cuando el personaje oculta su dibujo de reposo, desaparece un instante (2026-12-01) */
var ICIM=Object.keys(IC).map(function(k){var i=new Image();i.src=IC[k];return i});
/* EMOJI → ICONO PROPIO AUTOMÁTICO (2026-12-01, pedido del usuario: poner los iconos que faltan): un MutationObserver cambia por su imagen (`IC`) los emojis SIN AMBIGÜEDAD que aparecen en cualquier texto del juego (menús, popups, log, tutoriales…), también los de textos nuevos. Quedan como emoji los ambiguos (⚡ 🧪 🔥 🔵 ✨ ★ ☆ 👆 flechas…), que suelen ser provisionales (ver docs/arte/iconos.md). No toca <option>, <textarea>, <script>, <style> ni atributos (title/aria-label). */
var EMI={"🔒":"lock","🚩":"flag","🔷":"shard","🌠":"ascstone","🗺":"map","🛍":"shop","🏆":"trophy","❗":"warn","⚠":"warn","✔":"ok","✅":"ok","✓":"ok","✖":"close","✕":"close","🔄":"swap","🎁":"reward","💰":"gold","🤖":"auto","🧙":"npc","🏰":"raid","🎒":"bag","🔮":"summon","📖":"book","📊":"stats","💾":"save","⚙":"more","❓":"help","❔":"help","📰":"news","🌟":"skills","💠":"gem","🐾":"pet","🔨":"workshop","🪓":"wood","🪵":"wood","💎":"ore","🦷":"fang_wolf","🪶":"phoenix","🩸":"st_bleed","☠":"st_poison","💫":"st_stun","🌑":"shadow","❄":"ice","🌩":"lightning","💥":"critdmg","🎯":"crit","⭐":"star","📜":"quest","📿":"eq_pendant","💍":"eq_ring","🥋":"eq_chest","👖":"eq_legs","🦿":"eq_legs","🥾":"eq_boots","👢":"eq_boots","🧤":"eq_gloves","🪖":"eq_helm","🗡":"atk","⚔":"battle","❤":"hp","🛡":"def","👥":"chars","🧱":"ore","💀":"boss","💢":"defbreak","🧰":"chest","🕊":"revive","💚":"cure","🧛":"t_leech","🎣":"t_hunter","🪨":"t_armor","☣":"t_venom","😡":"t_fury","📌":"mark","💪":"power","🏪":"market"},
 EMF=Object.keys(EMI).reduce(function(a,k){a.push(k+"\uFE0F",k);return a},[]).concat(["⛏\uFE0F","⛏"]),
 EMX=new RegExp(EMF.sort(function(a,b){return b.length-a.length}).join("|"),"g");
function emoId(m){var k=m.replace(/\uFE0F/g,"");if(k==="⛏")return m.length>1?"farm":"ore";return EMI[k]}
function emoScan(root){
 if(!root||!root.nodeType)return;var r0=root.nodeType===3?root.parentNode:root;if(!r0)return;var w=document.createTreeWalker(r0,NodeFilter.SHOW_TEXT,null),list=[],n; /* texto ya quitado de la página (sin padre): nada que hacer */
 if(root.nodeType===3)list.push(root);else while((n=w.nextNode()))list.push(n);
 list.forEach(function(n){var p=n.parentNode;if(!p||/^(OPTION|TEXTAREA|SCRIPT|STYLE|TITLE)$/.test(p.nodeName))return;var t=n.nodeValue;EMX.lastIndex=0;if(!EMX.test(t))return;
  var f=document.createDocumentFragment(),last=0,m;EMX.lastIndex=0;
  while((m=EMX.exec(t))){var id=emoId(m[0]);if(!IC[id])continue;f.appendChild(document.createTextNode(t.slice(last,m.index)));var i=document.createElement("img");i.className="ic";i.alt="";i.src=IC[id];f.appendChild(i);last=m.index+m[0].length}
  if(!last)return;f.appendChild(document.createTextNode(t.slice(last)));p.replaceChild(f,n)})}
function emoStart(){emoScan(document.body);new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==="characterData")emoScan(m.target);else[].forEach.call(m.addedNodes,function(x){if(x.nodeType===1||x.nodeType===3)emoScan(x)})})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
var HEI=HE.idle.concat(HE.combat).map(function(u){var i=new Image();i.src=u;return i}),HSEQ=[0,1,2,3,2,1];
function hcbIdx(e){return HSEQ[Math.floor(clkI(e)/230)%HSEQ.length]}
