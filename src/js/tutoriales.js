// Desbloqueo de menús, tutoriales guiados y menú de comandos del combate. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* TUTORIAL DE INVOCAR: tras ganar la etapa 1 (o al caer) sin acompañantes y con cristales, ventana que lleva a Invocar; la pestaña brilla hasta la primera invocación (S.tutSum). Solo, el segundo lobo es muy duro y no se llega al nivel 2. */
var sumAsked=false;
function sumPending(){return !S.tutSum&&!S.pulls&&!comps().length&&S.cry>=3}
function sumCheck(){
 if(!sumPending()){if(S.pulls)S.tutSum=1;return}if(sumAsked||S.best<1||document.querySelector(".ovl"))return;sumAsked=true;guide("sum")}
function sumShow(){popup('<h2>🔮 ¡Invoca a tu primer compañero!</h2><p>Tienes <b>'+S.cry+' cristales</b>: justo para una invocación (3 cristales).</p><p>Solo, '+CH[26][0]+' no podrá con los siguientes enemigos. Invoca a un acompañante para que luche a tu lado.</p><p class="dim">Pulsa el botón <b>«Invocar»</b> de esta pantalla.</p>')}
/* TUTORIAL DEL PUNTO DE CONTROL: la primera vez que se supera uno, tras el cartel (que dura poco) sale una ventana explicada; el combate espera (vict) hasta cerrarla. */
function cpTut(cb,out){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win long"><h2>🚩 ¡Punto de control!</h2><p>Has llegado a tu primer <b>punto de control</b>. Hay uno en la etapa 5 y otro después de cada jefe (10, 20, 30…).</p><h3>¿Para qué sirve?</h3><ul><li>Si tu equipo cae, <b>no empiezas de cero</b>: vuelves a la etapa <b>'+(cp()+1)+'</b>.</li><li>Mientras avanzas por etapas nuevas no se puede volver atrás ni repetir etapa: solo avanzar. Si pulsas ◀ en ese tramo, el juego te avisa y te lleva al punto de control.</li></ul><h3>Ahora puedes farmear</h3><p>Todo lo que queda <b>detrás del punto de control</b> ya es libre:</p><ul><li>Con <b>◀ ▶</b> o tocando el mapa de arriba viajas a cualquier etapa anterior.</li><li>Con <b>«Repetir etapa»</b> peleas siempre contra los mismos enemigos: así ganas <b>ryo, experiencia, materiales</b> y avanzas las misiones sin arriesgar nada.</li><li>Se desbloquea <b>Velocidad x2</b> para que vaya más rápido.</li><li>Si cierras el juego, el modo <b>AFK</b> sigue ganando victorias por ti en esas etapas.</li></ul><p>⛏️ Además, se ha abierto <b>Fabricar → Farmeo</b>: ahora te lo enseño.</p><p class="dim">Consejo: si un enemigo te cuesta mucho, vuelve a una etapa anterior, repítela hasta subir de nivel y regresa más fuerte.</p><p><button class="btn" data-y="1">¡Entendido!</button></p></div>';
 o.addEventListener("click",function(e){if(out&&e.target===o){o.remove();return}var b=e.target.closest("button");if(!b)return;o.remove();if(cb)cb()});
 document.body.appendChild(o);
}
/* Primer paso (.1, .2…) superado: también es punto de control. */
function pasoTut(cb){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>🚩 ¡Otro punto de control!</h2><p>Las etapas con punto (<b>'+pxTxt(pxNow())+'</b>, .1, .2, .3…) también cuentan como <b>punto de control</b> cuando las superas.</p><p>Si tu equipo cae, volverás justo después del último paso superado y podrás repetir los anteriores para farmear.</p><p><button class="btn" data-y="1">¡Entendido!</button></p></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;o.remove();if(cb)cb()});
 document.body.appendChild(o);
}
/* ===== DESBLOQUEO PROGRESIVO DE MENÚS (2026-11-29) =====
 Los menús bloqueados se ven en gris con 🔒 (clase `lk` en el .tab original, que syncNav copia a los botones de grupo y subpestañas) y al tocarlos sale `lockMsg`. Estado: `S.unl` = {bag,eqp,sk,pet,farm,craft}. Se abren así: bag = primer botín (`dropItems`), eqp = primera pieza (`qClaim` de Orin; abre Equipo y Estadísticas), sk = protagonista Nv 5, pet = primera mascota, farm = primer punto de control (`win`), craft = llegar al Clan (`S.npc`, Daren). `unlMigrate()` abre lo que una partida vieja ya tenía. LKT[pestaña] = [clave, nombre, pista]. */
var LKT={arena:["arena","Arena","Se abre cuando superes al jefe de la etapa 30: combates automáticos contra los equipos de otros jugadores."],mkt:["mkt","Mercado","Se abre cuando superes al jefe de la etapa 30. Hasta ahí el juego se juega sin mercado (es como el tutorial); después podrás comprar y vender con otros jugadores."],eq:["bag","Mochila","Se abre cuando consigas tu primer botín: los enemigos sueltan materiales y objetos al derrotarlos."],stats:["eqp","Estadísticas","Se abre cuando consigas tu primera pieza de equipo."],sk:["sk","Habilidades","Se abre cuando el protagonista llegue al nivel 5."],pet:["pet","Mascotas","Se abre cuando desbloquees tu primera mascota."],farm:["farm","Farmeo","Se abre cuando superes tu primer punto de control (etapa 5)."],mg:["mg","Magias","Se abre cuando consigas tu primera gema de magia."],craft:["craft","Taller","Se abre cuando llegues al Clan Musaäshi y conozcas a Daren padre."]};
function ul(k){return !!(S.unl&&S.unl[k])}
function unlMigrate(){
 if(!S.unl||typeof S.unl!=="object")S.unl={};
 if(S.unlM===2)return;S.unlM=2;
 var u=S.unl,mt=0;Object.keys(S.mats).forEach(function(k){mt+=S.mats[k]||0});
 if(mt>0||S.bag.length||S.best>=3){u.bag=1;S.tutBag=2}
 if(S.bag.length||Object.keys(S.eq).length||S.mt||(S.eqq&&S.eqq.length)){u.eqp=1;S.tutEq=S.tutEq||2}
 if(S.own[26]&&(S.own[26].lv||1)>=5)u.sk=1;
 PKEYS.forEach(function(k){if(S.pets[k]&&S.pets[k].n>=PETS[k].s[0]){u.pet=1;S.tutPet=1}});
 if(S.best>=5||S.farm.wood.id!==null||S.farm.ore.id!==null){u.farm=1;S.tutCp=1}
 if(S.npc||S.best>=31)u.craft=1}
function lockMsg(p){
 var l=LKT[p]||LKT.eq;if(document.querySelector(".ovl"))return;
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>🔒 '+l[1]+'</h2><p>'+l[2]+'</p><p><button class="btn">Vale</button></p></div>';
 o.addEventListener("click",function(e){if(e.target.closest("button")||e.target===o)o.remove()});document.body.appendChild(o)}
function unlCheck(){
 var u=S.unl;if(!u)return;
 fusTick();
 if(S.tutSk===1&&$("p-sk").hidden)guide("sk");if(S.tutGem===1&&$("p-mg").hidden)guide("gem"); /* si se va sin equipar la gema, se vuelve a iluminar el camino */
 if(!u.sk&&S.own[26]&&(S.own[26].lv||1)>=5){u.sk=1;dirty=true}
 if(!u.mg&&gemUnl()){u.mg=1;dirty=true}
 if(!S.tutAcero&&(S.mats.acero_clan||0)>0){S.tutAcero=1;dirty=true;guide("acero")} /* primer Acero del Clan (también si cae en AFK): ilumina la Mochila y explica la fundición */
 if(!S.tutEsq&&S.npc&&(S.mats.esquirla||0)>0){dirty=true;if(S.gems.length||S.tutGem)S.tutEsq=2;else{S.tutEsq=1;DLN=0;guide("esq")}} /* primera esquirla (con Daren ya conocido; si cae antes, en cuanto llegues al Clan): ilumina NPCs → Hablar → Charlar para oír su mensaje de las esquirlas (2026-12-04) */
 if(!u.craft&&S.npc){u.craft=1;dirty=true}
 if(!u.mkt&&S.best>=30){u.mkt=1;dirty=true}
 if(!u.arena&&S.best>=ARMIN){u.arena=1;dirty=true}
 if(u.arena&&!S.tutAr&&S.tutMkt&&SB&&CU&&frP!==null&&!gcur()&&!document.querySelector(".ovl")){S.tutAr=1;arTS=0;dirty=true;guide("arena")} /* tutorial forzado de la Arena (arena_ui.js) */ /* MERCADO (2026-12-04, decisión del usuario): se abre al superar al jefe de la etapa 30 (S.best = etapa más alta superada) */
 if(u.mkt&&!S.tutMkt&&(S.npc||S.best>=31)&&!gcur()&&!document.querySelector(".ovl")){S.tutMkt=1;dirty=true;guide("mkt")} /* tutorial del Mercado: cuando ya no quedan otras guías en cola */
 if(!u.eqp&&(S.bag.length||Object.keys(S.eq).length)){u.eqp=1;dirty=true}
 if(!u.pet)PKEYS.forEach(function(k){if(S.pets[k]&&S.pets[k].n>=PETS[k].s[0]){u.pet=1;dirty=true;if(!S.tutPet){S.tutPet=1;guide("pet")}}});
 Object.keys(LKT).forEach(function(p){var t=tabEl(p);if(t)t.classList.toggle("lk",!ul(LKT[p][0]))});
 bagCheck()}
function popup(html,go,out,x){ /* ventana de aviso con botón «Entendido» y, si hay `go`, otro que lleva a esa pestaña */
 var o=document.createElement("div");o.className="ovl";o.innerHTML='<div class="win long">'+(x?'<button class="xcl" data-y="0" aria-label="Cerrar">✕</button>':'')+html+'<p style="text-align:center">'+(go?'<button class="btn" data-y="1">Ir allí</button> ':'')+(x?'':'<button class="btn" data-y="0">Entendido</button>')+'</p></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(x&&e.target===o)o.remove();return}o.remove();if(b.dataset.y==="1"&&go)goPanel(go)});document.body.appendChild(o)}
/* ===== TUTORIALES GUIADOS (2026-11-29, idea del usuario) =====
 En vez de abrir la ventana del tutorial de golpe, se ILUMINA el menú donde se explica y sale «👆 Toca aquí»: el tutorial aparece al entrar. `guide(clave)` pone la guía en la cola `S.gq` (se guarda); la primera de la cola es la activa: `syncNav` marca con `gd` el botón del grupo (y de la subpestaña) que lleva a su pestaña y `tapHint` coloca el cartel flotante; al entrar en esa pestaña (`gdone`, en el clic de #tabs) se muestra el tutorial (GD[clave][1]) y la guía se retira. Para añadir una: entrada en GD + función `xShow` + llamar a `guide("x")` donde antes salía la ventana. */
var GD={inc:["inc",function(){incShow()}],bag:["eq",function(){bagShow()}],eqp:["eq",function(){eqShow()}],sk:["sk",function(){if(!S.tutSk){S.tutSk=1;dirty=true;skShow()}}],skc:["battle",function(){}],pet:["pet",function(){petShow()}],farm:["farm",function(){farmShow()}],sum:["sum",function(){sumShow()}],orin:["npc",function(){orinShow()}],daren:["npc",function(){darenShow()}],gem:["mg",function(){if(!gemSeen)gemShow()}],acero:["eq",function(){aceroShow()}],mkt:["mkt",function(){mktShow()}],esq:["npc",function(){esqShow()}],fus:["npc",function(){fusShow()}],fusg:["mg",function(){}],arena:["arena",function(){}],map:["map",function(){}]}; /* map = guía de la barra de etapas (no es una pestaña): se completa al viajar tocando una etapa */
function guide(k){if(!GD[k])return;if(!Array.isArray(S.gq))S.gq=[];if(S.gq.indexOf(k)<0){S.gq.push(k);dirty=true}}
function gcur(){if(!Array.isArray(S.gq))return null;while(S.gq.length&&!GD[S.gq[0]])S.gq.shift();return S.gq.length?GD[S.gq[0]]:null}
function gdone(p){var g=gcur();if(g&&g[0]===p){S.gq.shift();if(p==="map"&&!S.tutLp)S.tutLp=1;dirty=true;ST0(g[1],300)}} /* al viajar tocando el mapa (fin de la guía `map`) se arma el tutorial forzado del bucle (`S.tutLp` 1) */
function tapHint(){
 if(lpOn()||eqOn()||(arOn()&&!$("p-arena").hidden))return; /* el cartel lo gestiona `lpStep` / `eqStep` */
 var h=$("taphint"),gm=gcur(),mp=!!gm&&gm[0]==="map"&&!$("p-battle").hidden;$("map").classList.toggle("gdm",mp);
 if(mp&&!document.querySelector(".ovl")){
  if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
  var rm=$("map").getBoundingClientRect();h.hidden=false;h.className="taphint wide";h.textContent="👆 ¡Esta barra se puede desplazar! Deslízala con el dedo (o arrastrando) y toca la etapa 1 para viajar a ella.";h.style.left=(rm.left+rm.width/2)+"px";h.style.top=(rm.bottom+6)+"px";return}
 if(h)h.className="taphint";
 /* primera gema sin equipar y ya en Magias (sin guía de menú pendiente): se señala el botón «Equipar» */
 var ge=S.tutGem===1&&!$("p-mg").hidden&&(S.gq||[]).indexOf("gem")<0?document.querySelector("#mgbody button[data-ge]"):null;
 if(ge){
  if(document.querySelector(".ovl")){if(h)h.hidden=true;return}
  ge.classList.add("gd");if(!gemScr){gemScr=true;ge.scrollIntoView({block:"center",behavior:"smooth"})}
  if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
  var rg=ge.getBoundingClientRect(),up=rg.top>40,off=rg.bottom<0||rg.top>window.innerHeight;
  h.hidden=off;h.textContent=up?"👇 Equípala aquí":"👆 Equípala aquí";h.style.left=Math.min(rg.left+rg.width/2,window.innerWidth-90)+"px";h.style.top=(up?rg.top-34:rg.bottom+6)+"px";return}
 /* tutorial de la fusión: se señala «Fusionar» y luego el botón de la tarjeta */
 var fb=S.tutFus===1&&!$("p-mg").hidden&&(S.gq||[]).indexOf("fusg")<0?($("fzo")?document.querySelector("#fzo .fzgo"):document.querySelector("#mgbody button[data-fz]")):null;
 if(fb){
  if(document.querySelector(".ovl:not(#fzo)")){if(h)h.hidden=true;return}
  fb.classList.add("gd");
  if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
  var rf=fb.getBoundingClientRect(),uf=rf.top>40;h.hidden=false;h.textContent=uf?"👇 Fusiona aquí":"👆 Fusiona aquí";h.style.left=Math.min(rf.left+rf.width/2,window.innerWidth-90)+"px";h.style.top=(uf?rf.top-34:rf.bottom+6)+"px";return}
 /* primera esquirla: dentro de NPCs se señala «Hablar» y después «Charlar» (sin guía de menú pendiente) */
 var eb=S.tutEsq===1&&!$("p-npc").hidden&&(S.gq||[]).indexOf("esq")<0?(npcOpen<0?document.querySelector("#npcl button[data-hab]"):document.querySelector('#npcmenu button[data-n="talk"]')):null;
 if(!eb&&S.fus===1&&S.fusG&&!$("p-npc").hidden&&(S.gq||[]).indexOf("fus")<0)eb=npcOpen<0?document.querySelector("#npcl button[data-hab]"):npcTab!=="quest"?document.querySelector('#npcmenu button[data-n="quest"]'):null; /* misión de Daren de la fusión */
 if(eb){
  if(document.querySelector(".ovl")){if(h)h.hidden=true;return}
  eb.classList.add("gd");
  if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
  var re=eb.getBoundingClientRect(),ue=re.top>40,oe=re.bottom<0||re.top>window.innerHeight;
  h.hidden=oe;h.textContent=ue?"👇 Pulsa aquí":"👆 Pulsa aquí";h.style.left=Math.min(re.left+re.width/2,window.innerWidth-90)+"px";h.style.top=(ue?re.top-34:re.bottom+6)+"px";return}
 /* primera incursión sin hacer y ya en Incursiones (sin guía de menú pendiente): se señala el botón «Normal» */
 var ib=S.tutIncB===1&&!$("p-inc").hidden&&(S.gq||[]).indexOf("inc")<0?document.querySelector('#p-inc button[data-inc][data-d="0"]:not([disabled])'):null;
 if(ib){
  if(document.querySelector(".ovl")){if(h)h.hidden=true;return}
  if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
  var ri=ib.getBoundingClientRect(),upi=ri.top>40,offi=ri.bottom<0||ri.top>window.innerHeight;
  h.hidden=offi;h.textContent=upi?"👇 Empieza aquí":"👆 Empieza aquí";h.style.left=Math.min(ri.left+ri.width/2,window.innerWidth-90)+"px";h.style.top=(upi?ri.top-34:ri.bottom+6)+"px";return}
 /* primera habilidad de Kuro (tutorial guiado, 2026-12-04): dentro de Habilidades se señala el nodo «Tajo sangrante» y luego el botón de desbloquear el camino */
 var tk=S.tutSk===1&&!$("p-sk").hidden&&(S.gq||[]).indexOf("sk")<0&&skSel===26&&TRG[26]?bleedNode():null;
 if(tk){
  if(document.querySelector(".ovl")){if(h)h.hidden=true;return}
  var sel=skNode===tk,tb=sel?document.querySelector('.skc button[data-a="tgo"],.skc button[data-a="tunl"]'):document.querySelector('#trv button[data-n="'+tk+'"]');
  if(tb){tb.classList.add("gd");if(trScrG!==tk+sel){trScrG=tk+sel;tb.scrollIntoView({block:sel?"nearest":"center",inline:"center"})}
   if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
   var rk=tb.getBoundingClientRect(),uk=rk.top>40,ok2=rk.bottom<0||rk.top>window.innerHeight||rk.right<0||rk.left>window.innerWidth;
   h.hidden=ok2;h.textContent=sel?(uk?"👇 Desbloquéala aquí":"👆 Desbloquéala aquí"):(uk?"👇 Toca «Tajo sangrante»":"👆 Toca «Tajo sangrante»");h.style.left=Math.max(70,Math.min(rk.left+rk.width/2,window.innerWidth-90))+"px";h.style.top=(uk?rk.top-34:rk.bottom+6)+"px";return}
  if(h)h.hidden=true;return}
 var b=document.querySelector("#subtabs .gd")||document.querySelector("#gtabs .gd");
 if(!b||document.querySelector(".ovl")){if(h)h.hidden=true;return}
 if(!h){h=document.createElement("div");h.id="taphint";h.className="taphint";document.body.appendChild(h)}
 var r=b.getBoundingClientRect(),below=r.bottom+46<window.innerHeight; /* por debajo del botón con el dedo hacia arriba (👆); si abajo no cabe (barra del móvil), por encima con el dedo hacia abajo (👇) */
 h.hidden=false;h.textContent=below?"👆 Toca aquí":"👇 Toca aquí";h.style.left=(r.left+r.width/2)+"px";h.style.top=(below?r.bottom+6:Math.max(4,r.top-36))+"px"}
function farmShow(){popup('<h2>⛏️ ¡Farmeo!</h2><p>Aquí el protagonista puede <b>talar madera</b> o <b>picar mineral</b>:</p><ul><li>Toca el dibujo (el árbol o la mina) para poner al protagonista a trabajar. Para quitarlo, tócalo a él y confirma con ✔.</li><li>Mientras trabaja <b>no lucha</b>: pelean solo tus acompañantes. Por eso no lo pongas si estás solo.</li><li>Sigue trabajando <b>aunque cierres el juego</b>, hasta llenar el almacén. Luego entras y tocas el <b>cajón</b> de la esquina para recoger lo que se ha guardado.</li><li>Con la práctica sube de nivel y va más rápido.</li></ul><p class="dim">Madera y mineral sirven para fabricar y se pueden vender a los comerciantes. Más adelante conocerás a alguien que te enseñará a fabricar equipo.</p>')}
function skShow(){popup('<h2>🌟 ¡Árbol de habilidades!</h2><p>'+CH[26][0]+' ha llegado al nivel 5 y ya tiene <b>puntos</b> para gastar en su árbol (<b>2 puntos por nivel</b>).</p><ul><li><b>Nodos pequeños</b> (1 punto): dan una mejora fija pequeña, como +ataque, +defensa, +vida o +crítico. Cada rama tiene su estilo.</li><li><b>Habilidades</b> (6 puntos): '+ic('bleed')+' Tajo sangrante, '+ic('venom')+' Estocada venenosa y '+ic('shadow')+' Sombras, repartidas por ramas distintas. Hay más en gris que llegarán en el futuro.</li><li><b>Segmentos de barra amarilla</b> (10 puntos): están muy lejos, en el borde.</li></ul><p>Puedes <b>desbloquear todas las habilidades</b> que quieras, pero solo llevar <b>'+TREQ+' equipadas</b> a la vez. Solo puedes desbloquear un nodo si está <b>pegado a otro que ya tengas</b>, y algunos caminos están cortados: hay que rodear. Arrastra el mapa con el dedo. Si te arrepientes, puedes restablecerlo gratis.</p><p class="dim">Las habilidades equipadas se usan desde el menú de combate (toca la carta del personaje → ✦ Habilidades).</p><p><b>Ahora te guío para desbloquear la primera: Tajo sangrante.</b></p>')}
function orinShow(){popup('<h2>🧙 NPCs</h2><p>Esta pestaña reúne a los <b>personajes que vas conociendo</b> por el mundo. De cada uno verás su ficha: <b>dónde encontrarlo</b>, qué te ofrece y tus misiones con él.</p><p>Ya has conocido al primero, <b>Orin, el Errante</b>. Pulsa «Ver info» en su ficha:</p><ul><li>Verás en qué etapas de la Selva puede aparecer y tu progreso en sus misiones.</li><li>A los NPC escondidos como él <b>no se les habla desde aquí</b>: hay que encontrarlos <b>en combate</b>. Asoman por un lateral («Tss…»): tócalos.</li></ul><p class="dim">A medida que descubras a más NPC, sus fichas irán apareciendo en esta pestaña.</p>')}
function darenShow(){popup('<div class="npcface" style="margin:0 auto 8px">'+npcImg()+'</div><h2>🏘️ ¡Has llegado al Clan Musaäshi!</h2><p>Aquí vive <b>Daren padre</b>. Pulsa «Hablar» para visitarlo:</p><ul><li><b>🛍️ Tienda:</b> vende pociones y otros objetos de uso para el combate.</li><li><b>📜 Misión:</b> te enseña a <b>fabricar equipo</b>. Con ella se abre el <b>Taller</b> (Fabricar → Taller).</li><li><b>💬 Charlar:</b> a veces suelta pistas útiles.</li></ul>')}
function esqShow(){popup('<div class="npcface" style="margin:0 auto 8px">'+npcImg()+'</div><h2>🔷 ¡Tu primera esquirla!</h2><p>Picando mineral has sacado una <b>esquirla arcana</b>. <b>Daren padre</b> sabe qué hacer con ellas.</p><p>Pulsa <b>«Hablar»</b> y luego <b>💬 Charlar</b> para oír lo que te cuenta.</p>')}
function bagShow(){popup('<h2>🎒 ¡Tu primer botín!</h2><p>Los enemigos sueltan <b>materiales</b> y <b>objetos</b> al azar. Todo va a tu <b>Mochila</b>, que ya está abierta.</p><ul><li><b>🧱 Materiales:</b> colmillos, pieles, escamas… Servirán para fabricar equipo más adelante. Si te sobran, se venden a los comerciantes (Daren, Orin).</li><li><b>🧪 Objetos:</b> pociones y antídotos. Se usan en combate: toca la carta de un personaje → «Objeto».</li><li><b>💠 Gemas:</b> aparecerán más adelante.</li></ul><p class="dim">El apartado <b>⚔️ Equipo</b> y el muñeco siguen en gris 🔒: se abren cuando consigas tu primera pieza de equipo.</p>')}
var bagAsked=false;
function bagCheck(){}
function petShow(){popup('<h2>🐾 ¡Primera mascota!</h2><p>Has derrotado tantas veces a este enemigo que se ha unido a ti como <b>mascota</b>.</p><ul><li>Abre <b>Personajes → Mascotas</b> y equípala: solo la mascota equipada gana experiencia y da su pasiva.</li><li>Todas las mascotas desbloqueadas suman sus pequeñas bonificaciones de ataque y vida, aunque no estén equipadas.</li><li>Pulsa el botón <b>Equipar</b> de su fila (o toca su <b>dibujo</b>) y <b>ℹ️</b> para ver su ficha (botín, estadísticas, nivel…).</li></ul>')}
/* TUTORIAL DE EQUIPAR: al recibir la primera pieza de Orin (S.tutEq=1) sale una ventana que lleva a la Mochila; la pestaña brilla hasta equipar algo (S.tutEq=2). */
var eqAsked=false;
function eqCheck(){}
function eqShow(){popup('<h2>🛡️ ¡Tu primera pieza de equipo!</h2><p>Orin te ha dado una pieza. Para que '+CH[26][0]+' la use hay que <b>equiparla</b>:</p><p>1. Toca la pieza en el apartado «⚔️ Equipo».<br>2. Pulsa <b>«Equipar»</b>.</p><p>👥 Cuando tengas más compañeros, arriba del todo en la Mochila aparecerán botones con sus nombres: tócalos para <b>equiparles a ellos</b> también.</p><p class="dim">Verás que sube su ataque o su vida. Si te cambias de idea, tócala en el muñeco y pulsa «Quitar».</p>')}
function skCheck(){
 if(skAsked||!skPending())return;skAsked=true;guide("sk")
}
var cmdSk="";
function pickEnemy(i){var e=EL[i];if(cmdFor===null||cmdStep!==5||!e||e.hp<=0)return;var id=cmdFor;CQ[id]={t:"skill",s:cmdSk,et:e};log(CH[id][0]+" usará "+skName(id,cmdSk)+" contra "+(e.f?e.f.name:"el enemigo")+((YB[id]||0)>=skCost(id,cmdSk)?" en su turno.":" en cuanto cargue la barra amarilla."));closeCmd();render()}
function openCmd(id){cmdFor=id;cmdStep=0;cmdIt=null;renderCmd();spdUpd()}
function closeCmd(){cmdFor=null;renderCmd();spdUpd()}
function slowFx(on){
 var aw=$("aw"),ar=$("arena");aw.classList.toggle("slowmo",on);
 document.getAnimations().forEach(function(a){
  var ef=a.effect,tg=ef&&ef.target,t=ef&&ef.getComputedTiming&&ef.getComputedTiming();
  if(tg&&t&&t.iterations===Infinity&&ar.contains(tg)&&a.updatePlaybackRate&&!(a.animationName&&a.animationName.indexOf("tens")===0))a.updatePlaybackRate(on?.12:1);
 });
}
var slowOn=false;
var CHPS=[[18,12],[78,30],[35,48],[65,6],[8,38],[88,55]]; /* chispas del aliado elegido: [izq %, abajo %] */
function tenseFx(){var w=cmdFor!==null;$("aw").classList.toggle("tense",w);allyEls().forEach(function(x){var s=w&&+x.dataset.id===cmdFor;x.classList.toggle("sel",s);var c=x.querySelector(".chp");if(s&&!c)x.insertAdjacentHTML("beforeend",CHPS.map(function(q,i){return "<i class=\"chp\" style=\"left:"+q[0]+"%;bottom:"+q[1]+"%;animation-delay:"+i*.27+"s\"></i>"}).join(""));else if(!s&&c)[].slice.call(x.querySelectorAll(".chp")).forEach(function(q){q.remove()})})} /* temblor de tensión con el menú abierto */
/* Franja con la vida y la barra amarilla de los aliados, arriba del menú (las cartas quedan ocultas debajo) */
function cmdStrip(pick){return '<div class="cst">'+team().map(function(i){var ok=cmdIt==="phoenix"?!alive(i):alive(i),tg=pick?'button':'div';return '<'+tg+' class="cs1'+(pick?' pk':'')+'"'+(pick?' data-a="tg" data-t="'+i+'"'+(ok?'':' disabled'):'')+' data-id="'+i+'"><b>'+esc(CH[i][0].split(" ")[0])+' <span class="cst2"></span></b><div class="chb"><i></i></div><span class="cpt"></span><div class="ycb"><i></i></div></'+tg+'>'}).join("")+'</div>'}
function updStrip(){
 [].forEach.call(document.querySelectorAll("#cmd .cs1"),function(e){var id=+e.dataset.id,m=mhp(id),hp=Math.max(0,AH[id]||0);
  e.classList.toggle("ko",hp<=0);e.classList.toggle("me",id===cmdFor);
  e.querySelector(".chb i").style.width=(hp/m*100)+"%";e.querySelector(".ycb i").style.width=Math.min(100,(YB[id]||0)/ybMax(id)*100)+"%";e.querySelector(".ycb").style.setProperty("--n",Math.round(ybMax(id)*2));
  e.querySelector(".cpt").textContent=hp<=0?"Caído":fmt(hp)+" / "+fmt(m);e.querySelector(".cst2").textContent=PSN[id]?"☠":""})
}
/* Efecto de botón al pulsar una carta */
function pressFx(c){A2(c,[{transform:"scale(1)",filter:"brightness(1)"},{transform:"scale(.92)",filter:"brightness(.75)",offset:.45},{transform:"scale(1)",filter:"brightness(1)"}],150);buzz(8)}
function ST0(f,ms){return setTimeout(f,ms)}
function A2(el,k,ms){try{el.animate(k,{duration:ms,easing:"ease-out"})}catch(e){}}
function segTag(n){var s="";for(var i=0;i<n;i++)s+='<i class="on"></i>';return '<span class="seg" title="Gasta '+n+(n>1?" segmentos":" segmento")+' de la barra amarilla">'+s+'</span>'} /* n pips (1-4): cada habilidad/magia/objeto muestra SU coste; los botones de grupo (Habilidades, Magia) no llevan etiqueta porque dentro hay costes distintos */
function renderCmd(){renderCmd0();if(HTUT)healStep()}
function renderCmd0(){
 var c=$("cmd"),want=cmdFor!==null;
 if(want!==slowOn){slowOn=want;slowFx(want)}tenseFx();
 c.parentNode.classList.toggle("cm",want);$("arena").classList.toggle("pick",want&&cmdStep===5);
 if(cmdFor===null){c.hidden=true;c.innerHTML="";return}
 c.hidden=false;var id=cmdFor,sk=skl(id),h=(cmdStep===2?'':cmdStrip(false));
 if(cmdStep===0){
  h+='<button class="btn" data-a="skills">'+ic('skills')+' Habilidades<small>'+(sk?eqSk(id).map(function(k){return skInfo(id,k).n}).join(" · "):"Todavía ninguna")+'</small></button><button class="btn" data-a="items">'+segTag(1)+ic('bag')+' Objeto<small>Gasta 1 segmento</small></button><button class="btn" data-a="magic"'+(magics(id).length?"":" disabled")+'>'+ic('magic')+' Magia'+(magics(id).length?'':'<small>Sin gemas equipadas (Magias)</small>')+'</button>'+'<button class="btn" data-a="x">Cancelar</button>';
 }else if(cmdStep===4){ /* submenú de habilidades (2026-12-01): siempre dos huecos; lo que falta sale con candado */
  var lk=function(n,s){return '<button class="btn" disabled>🔒 '+n+'<small>'+s+'</small></button>'};
  if(id===26)h+=sk?kuroSk().map(function(k){var q2=HSK[k];return '<button class="btn" data-a="skill" data-s="'+k+'">'+segTag(skCost(id,k)*2)+"✦ "+q2.n+"<small>"+q2.d+"</small></button>"}).join(""):(S.own[26].lv||1)<5?lk("Habilidad · Nivel 5","Podrás desbloquearla en Personajes → Habilidades."):kuroLearned().length?lk("Equipa una habilidad","Elige hasta "+TREQ+" en Personajes → Habilidades."):lk("Desbloquea una habilidad","Gasta tus puntos en Personajes → Habilidades.");
  else h+=sk?eqSk(id).map(function(k){var q2=skInfo(id,k),bad=(id===25&&k==="rev"&&(REVU||ybMax(id)<1.5))||(id===25&&k==="heal"&&LYH>0)||(id===24&&k==="quake"&&(!quakeOk(id)||ybMax(id)<1.5));return '<button class="btn" data-a="skill" data-s="'+k+'"'+(bad?" disabled":"")+'>'+segTag(skCost(id,k)*2)+q2.ic+" "+q2.n+"<small>"+q2.d+(bad?(id===24?" Solo con 2 o más enemigos terrestres y una barra de 3 segmentos.":REVU?" Ya la has usado en este combate.":" Necesitas una barra de 3 segmentos: desbloquea un nodo de barra amarilla en el árbol."):"")+"</small></button>"}).join(""):lk(trLearned(id).length?"Equipa una habilidad":"Desbloquea una habilidad","Elige hasta "+TREQ+" en Personajes → Habilidades.");
  h+='<button class="btn" data-a="back">« Volver</button>';
 }else if(cmdStep===5){ /* escoger enemigo para una habilidad (2026-12-05, varios enemigos): botones aquí o tocando al enemigo en la arena */
  h+='<div class="pkt">'+skName(id,cmdSk)+': escoge un enemigo (o tócalo)</div><div class="cg">'+EL.map(function(e,i){return e.hp>0?'<button class="btn" data-a="et" data-e="'+i+'">'+(e.f?e.f.name:"Enemigo")+' <small>PV '+fmt(e.hp)+' ('+Math.ceil(e.hp/eMaxE(e)*100)+' %)</small></button>':""}).join("")+'</div><button class="btn" data-a="back">« Volver</button>';
 }else if(cmdStep===3){
  h+='<div class="cg">'+magics(id).map(function(m){return '<button class="btn" data-a="mg" data-m="'+m+'">'+segTag(MG[m].r?2:1)+MG[m].ic+' '+MG[m].n+(MG[m].r?' <span class="rar">· Rara</span>':'')+'<small>'+MG[m].d+'</small></button>'}).join("")+'</div><button class="btn" data-a="back">« Volver</button>';
 }else if(cmdStep===1){
  h+='<div class="cg">';Object.keys(ITEMS).forEach(function(k){var n=S.items[k]||0;h+='<button class="btn" data-a="it" data-k="'+k+'"'+(n?"":" disabled")+'>'+segTag(1)+(ITEMS[k].i||"")+' '+ITEMS[k].n+' ×'+n+'<small>'+ITEMS[k].d+'</small></button>'});
  h+='</div><button class="btn" data-a="back">« Volver</button>';
 }else{
  h+='<div class="pkt">'+(cmdIt==="cura"?MG.cura.n:ITEMS[cmdIt].n)+': escoge un aliado</div>'+cmdStrip(true);
  h+='<button class="btn" data-a="back">« Volver</button>';
 }
 c.innerHTML=h;updStrip();
}
function compPick(rep){
 var ids=Object.keys(S.own).map(Number).filter(function(i){return i!==26&&S.team.indexOf(i)<0}),o=document.createElement("div");o.className="ovl";
 var h='<div class="win"><h2>'+(rep?'Cambiar a '+esc(CH[rep][0])+' por…':'Elige un acompañante')+'</h2>';
 if(!ids.length)h+='<p class="dim">No tienes más acompañantes. Consigue nuevos en <b>Obtener → Invocar</b>.</p><p><button class="btn" data-g="1">Ir a Invocar</button> <button class="btn" data-x="1">Cerrar</button></p>';
 else{ids.forEach(function(i){var s=st(i),fj=farmOf(i);h+='<button class="btn pkc" data-id="'+i+'"'+(fj?" disabled":"")+'><b>'+esc(CH[i][0])+'</b> · '+RN[CH[i][2]]+' · Nv '+(S.own[i].lv||1)+' · '+CH[i][3]+'<small>ATQ '+fmt(s.atk)+' · PV '+fmt(s.hp)+(fj?" · está farmeando":"")+'</small></button>'});h+='<p><button class="btn" data-x="1">Cancelar</button></p>'}
 o.innerHTML=h+'</div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}
  if(b.dataset.x)o.remove();else if(b.dataset.g){o.remove();goPanel("sum")}
  else if(b.dataset.id&&rep&&S.team.indexOf(rep)>-1){var k=S.team.indexOf(rep);delete CQ[rep];S.team[k]=+b.dataset.id;o.remove();dirty=true;partyKey="";arenaKey="";save();log(CH[rep][0]+" sale del equipo y entra "+CH[+b.dataset.id][0]+".");fitTeam();render()}
  else if(b.dataset.id&&!rep&&comps().length<2){S.team.push(+b.dataset.id);o.remove();dirty=true;fitTeam();render()}});
 document.body.appendChild(o);
}
/* TRAER AL PROTAGONISTA DEL FARMEO (2026-12-01, pedido del usuario): tocar su carta «Farmeando» en Batalla pregunta «¿Traer a X?» y, si se acepta, deja de farmear (`farmUnassign`) y vuelve al equipo de combate. */
function farmBring(){
 var j=farmOf(26);if(!j||document.querySelector(".ovl"))return;
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+JOBS[j].tool+' ¿Traer a '+esc(CH[26][0])+'?</h2><p>'+esc(CH[26][0])+' deja de '+JOBS[j].n.toLowerCase()+' y vuelve al combate. Lo que haya guardado en el almacén no se pierde.</p><div class="sumrow" style="justify-content:center"><button class="btn" data-y="1">Sí</button><button class="btn" data-y="0">No</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b&&e.target!==o)return;o.remove();if(b&&b.dataset.y==="1"&&farmOf(26))farmUnassign(farmOf(26))});
 document.body.appendChild(o)}
function partyClick(e){
 if(Date.now()<dragEnd)return;var sw=e.target.closest(".swp");if(sw){compPick(+sw.dataset.sw);return}if(e.target.closest(".pc.empty")){compPick();return}if(e.target.closest(".pc.away")){farmBring();return}var c=e.target.closest(".pc[data-id]");if(!c)return;var id=+c.dataset.id;
 if(CQ[id]){delete CQ[id];log("Acción de "+CH[id][0]+" cancelada.");render();return}
 if(!alive(id))return;
 if(c._pr)return;c._pr=1;pressFx(c);ST0(function(){c._pr=0;if(cmdFor===null&&alive(id)&&!CQ[id])openCmd(id);render()},120);
}
function cmdClick(e){
 var b=e.target.closest("button");if(!b||b.disabled)return;var a=b.dataset.a;
 if(a==="x")closeCmd();
 else if(a==="skill"&&cmdFor!==25&&liveE().length>1){cmdSk=b.dataset.s||"";cmdStep=5;renderCmd();return}
 else if(a==="et"){pickEnemy(+b.dataset.e);return}
 else if(a==="skill"){CQ[cmdFor]={t:"skill",s:b.dataset.s||""};log(CH[cmdFor][0]+" usará "+skName(cmdFor,b.dataset.s)+((YB[cmdFor]||0)>=skCost(cmdFor,b.dataset.s)?" en su turno.":" en cuanto cargue la barra amarilla."));closeCmd()}
 else if(a==="items"){cmdStep=1;renderCmd()}
 else if(a==="skills"){cmdStep=4;renderCmd()}
 else if(a==="magic"){cmdStep=3;renderCmd()}
 else if(a==="mg"&&b.dataset.m==="cura"){cmdIt="cura";cmdStep=2;renderCmd()}
 else if(a==="mg"){CQ[cmdFor]={t:"magic",m:b.dataset.m};log(CH[cmdFor][0]+" lanzará "+MG[b.dataset.m].n+((YB[cmdFor]||0)>=mgBar(b.dataset.m)?" en su turno.":" en cuanto cargue la barra amarilla."));closeCmd()}
 else if(a==="it"&&b.dataset.k==="panacea"){CQ[cmdFor]={t:"item",i:"panacea",tg:cmdFor};log(CH[cmdFor][0]+" usará Panacea en todo el equipo"+((YB[cmdFor]||0)>=IBAR?" en su turno.":" en cuanto tenga 1 segmento de barra amarilla."));closeCmd()}
 else if(a==="it"){cmdIt=b.dataset.k;cmdStep=2;renderCmd()}
 else if(a==="back"){cmdStep=cmdStep===5?4:cmdStep===2?(cmdIt==="cura"?3:1):0;renderCmd()}
 else if(a==="tg"&&cmdIt==="cura"){CQ[cmdFor]={t:"magic",m:"cura",tg:+b.dataset.t};log(CH[cmdFor][0]+" lanzará Cura en "+CH[+b.dataset.t][0]+((YB[cmdFor]||0)>=mgBar("cura")?" en su turno.":" en cuanto cargue la barra amarilla."));closeCmd()}
 else if(a==="tg"){CQ[cmdFor]={t:"item",i:cmdIt,tg:+b.dataset.t};log(CH[cmdFor][0]+" usará "+ITEMS[cmdIt].n+" en "+CH[+b.dataset.t][0]+((YB[cmdFor]||0)>=IBAR?" en su turno.":" en cuanto tenga 1 segmento de barra amarilla."));closeCmd()}
 render();
}
