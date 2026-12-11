// Niveles, misiones, Orin y Daren, cinemática de la Bestia, «Acerca del juego», ventana de PNJ. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var LVMAX=40,HIT_REF=142,EHIT=40,LYK=.55,ULTM=15; /* cura de Lyra = su ATAQUE × LYK × (1+sanación/100), el MISMO número a cada aliado (2026-12-02; antes: LYH=6 % de la vida máxima de cada aliado, cambiado porque su ataque no servía de nada; LYK=.55 sale de igualar la cura vieja: 6 % de la vida media del equipo ÷ ataque de Lyra, constante a todos los niveles sin equipo) */
function ehpHits(L){return 5+Math.min(L,30)/4}
function lvM(L){return Math.pow(1.1,L-1)}
function lvMax(){return Math.max(1,Math.min(LVMAX,lvOfStage(S.best||0)))}
var FLVMAX=50;
function lvOfStage(n){return Math.min(FLVMAX,n<=30?n:n<=50?30+Math.ceil((n-30)/2):40+(n-50))}
var XLC=11.6; /* CURVA DE NIVELES (2026-12-02, decisión del usuario: «el juego empieza en el 30»): hasta el Nv 29 cada nivel pide ~5-17 victorias de su nivel como antes; desde el 30 se suma XLC·(nivel−29)² (30: ~29 · 35: ~437 · 39: ~1.180 victorias), objetivo: del 30 al 40 en ~4 días de un jugador normal. Antes: 4,8+0,4·nivel en todos los niveles (se llegaba al tope enseguida) */
function kLv(l){return 4.8+.4*l+(l>=30?XLC*(l-29)*(l-29):0)}
function xpWin(Le){return 10*Le}
function buildGrid(){
 var g=$("grid");g.innerHTML="";
 CH.forEach(function(c,i){
  if(i===26)return;
  var o=S.own[i],w=document.createElement("div");w.className="cw";
  var b=document.createElement("button");
  b.className="card"+(o?"":" off")+(S.team.indexOf(i)>-1?" on":"");
  b.style.setProperty("--c","var(--r"+c[2]+")");
  if(o){var s=st(i);
   b.innerHTML='<div class="e">'+art(i,"p")+'</div><div class="n">'+c[0]+'</div>'+(farmOf(i)?'<div style="font-size:14px;color:#7be0a0">'+JOBS[farmOf(i)].tool+' Farmeando'+'</div>':"")+'<div class="s">'+"★".repeat(Math.min(o.n,6)-1)+'</div><div class="dim" style="font-size:16px">'+RN[c[2]]+' · '+c[3]+' · Nv '+(o.lv||1)+'/'+lvMax(o)+'<br>ATQ '+fmt(s.atk)+' PV '+fmt(s.hp)+'</div>';
   b.onclick=function(){var fj=farmOf(i);if(fj){log(CH[i][0]+" está farmeando ("+JOBS[fj].mat+"). Quítalo del farmeo para ponerlo en el equipo.");return}var k=S.team.indexOf(i);if(k>-1)S.team.splice(k,1);else if(comps().length<2)S.team.push(i);else{log("Ya tienes 2 acompañantes. Quita a uno primero.");return}dirty=true;fitTeam();render()};
   w.appendChild(b);
  }else{b.innerHTML='<div class="e">❔</div><div class="n">???</div><div class="s"></div><div class="dim" style="font-size:16px">'+RN[c[2]]+'</div>';b.disabled=true;w.appendChild(b)}
  g.appendChild(w);
 });
}
var NPCS=[{n:"Daren padre",r:"Mercader del clan",hi:"¡Hola, buenas!",img:function(){return npcImg()}},{n:"Orin",r:"El Errante",hi:"Tss…",img:function(){return orinBusto()}}];
/* ORIN EL ERRANTE (nombre provisional): NPC escondido que solo da misiones (sin tienda) y reparte el equipo hasta nivel 30. Se le encuentra en combate: en la etapa 5 sale por un lateral con un globo «Tss…» (S.mt = ya lo conoces). Después aparece en las etapas de APP con esa probabilidad, SOLO si tiene algo que dar o recoger. */
var APP={5:1,8:1,12:1,16:1,20:1,25:1,30:1},ORIN_END=30,ORIN_CD=2*3600*1000,ORIN_PX=.35; /* 2026-11-29: en SU etapa sale siempre; además hace visitas «de paso» al azar (≥2 h reales entre una y otra, también con el juego cerrado) */
/* Recorrido de Orin: cada etapa de APP sirve UNA vez: en ella te entrega la misión anterior (dv) y te da la siguiente (at); una vez aceptada, en esa etapa no vuelve a salir. Solo sale si hay algo que entregar o dar (wandBiz). En la última (ORIN_END=30) solo entrega la última misión; ya NO se queda ahí para siempre (decisión del usuario): después solo hace visitas de paso. */
var QS=[{id:"tut1",npc:0,kind:"craft",item:"katana_colmillo",rw:["anillo_plata","pend_jade"],n:"Tu primera pieza forjada",gil:1000,cry:3,
  d:"<p>Desde el nivel 30 el equipo ya no se encuentra: <b>se forja</b> en el Taller 🔨, y sale mucho mejor.</p><p>Consigue <b>Acero del Clan 🔩</b> (lo sueltan los enemigos del Clan, etapa 31+), abre el Taller y fabrica la <b>Katana de colmillo</b>. Vuelve conmigo y te doy otra pieza forjada.</p>"},
 /* Cadena de Orin: cada una pide la anterior; da `pcs` piezas al azar (de cualquier hueco) del escalón `tier` de QT (nivel de armamento y rareza). */
 {id:"err1",npc:1,at:5,dv:8,n:"Ojos atentos",d:"Los lobos de la selva vigilan a quien camina sin cuidado. Derrota a 5 enemigos en la Selva y te daré con qué protegerte.",goal:5,zone:0,gil:200,cry:0,tier:0,pcs:3,it:{potion:10,ultra:3,antidote:3,phoenix:1}},
 {id:"err2",npc:1,req:"err1",at:8,dv:12,n:"Colmillos y sombras",d:"Hay demasiadas bestias en la espesura. Derrota a 10 enemigos en la Selva.",goal:10,zone:0,gil:400,cry:0,tier:1,pcs:3,it:{potion:10,ultra:4,antidote:3,panacea:2,phoenix:2}},
 {id:"err3",npc:1,req:"err2",at:12,dv:16,n:"El rastro del lobo",d:"Sigue el rastro y acaba con 15 enemigos de la Selva. El bosque te lo agradecerá.",goal:15,zone:0,gil:700,cry:1,tier:2,pcs:3,it:{potion:8,ultra:6,antidote:3,panacea:2,phoenix:3}},
 {id:"err4",npc:1,req:"err3",at:16,dv:20,n:"Cazador paciente",d:"Quien aguanta, gana. Derrota a 25 enemigos de la Selva.",goal:25,zone:0,gil:1200,cry:2,tier:3,pcs:3,it:{potion:8,ultra:6,panacea:2,elixir:1,phoenix:3}},
 {id:"err5",npc:1,req:"err4",at:20,dv:25,n:"Susurros del bosque",d:"Los árboles hablan de ti. Derrota a 35 enemigos de la Selva y te daré algo de lo bueno.",goal:35,zone:0,gil:2000,cry:2,tier:4,pcs:3,it:{ultra:6,panacea:2,elixir:2,phoenix:3}},
 {id:"err6",npc:1,req:"err5",at:25,dv:30,n:"El pacto del Errante",d:"La última prueba. Derrota a 50 enemigos de la Selva y te daré lo mejor que tengo.",goal:50,zone:0,gil:3500,cry:3,tier:5,pcs:3,it:{potion:10,ultra:8,panacea:3,elixir:3,phoenix:3}}];
/* Etapa MÍNIMA para que cuenten las victorias de cada misión de Orin (decisión del usuario, 2026-11-29): así no se pueden hacer farmeando los enemigos más flojos. */
var QMS={err1:5,err2:8,err3:12,err4:16,err5:20,err6:25};
QS.forEach(function(q){if(QMS[q.id])q.ms=QMS[q.id]});
function msTxt(q){return q.ms?"Solo cuentan las victorias desde la etapa "+q.ms+" en adelante.":""}
function qById(id){return QS.filter(function(q){return q.id===id})[0]}
function qOpen(q){return q.npc===0||(!!S.mt&&(!q.req||qs(qById(q.req)).st===3))}
function qs(q){return S.q[q.id]||(S.q[q.id]={st:0,n:0})}
function qCount(k){QS.forEach(function(q){var o=qs(q);if(o.st===1&&q.goal&&zoneIx(S.stage)===q.zone&&S.stage>=(q.ms||0)){o.n+=k;if(o.n>=q.goal){o.n=q.goal;o.st=2;log("¡Misión «"+q.n+"» cumplida! Vuelve con "+NPCS[q.npc].n+".")}}})}
var QLVMAX=30; /* las misiones dan equipo de nivel de armamento 30 como máximo; a partir de ahí, solo crafteo (y más adelante mazmorras) */
/* Reparto de las piezas de Orin: huecos DISTINTOS hasta cubrir los 10 (SLE; los anillos son 2); cuando ya hay uno de cada, las siguientes piezas mejoran los huecos de menor escalón. S.eqq = lista de {t:hueco,k:escalón} ya dados. */
var SLE=["arma","casco","peto","piernas","botas","guantes","anillo","anillo","colgante","pendientes"];
function qPick(tier,n){
 var g=S.eqq=Array.isArray(S.eqq)?S.eqq:[],out=[],i;
 for(i=0;i<n;i++){
  var free=SLE.slice(),ty;g.forEach(function(h){var ix=free.indexOf(h.t);if(ix>-1)free.splice(ix,1)});
  if(free.length)ty=free[Math.floor(Math.random()*free.length)];
  else{var low=Math.min.apply(null,g.map(function(h){return h.k})),m=g.filter(function(h){return h.k===low}),pk=m[Math.floor(Math.random()*m.length)];ty=pk.t;g.splice(g.indexOf(pk),1)}
  g.push({t:ty,k:tier});out.push(ty)}
 return out}
/* Partidas con misiones de Orin ya cobradas con 2 piezas: se les da la pieza que faltaba (una vez; marca S.orin3). */
function orinMigra(){var n=0;QS.forEach(function(q){
 if(q.tier!==undefined&&q.id!=="err6"&&qs(q).st===3){qPick(q.tier,1).forEach(function(ty){S.bag.push(rollPiece("q"+q.tier+"_"+ty));n++})}});
 S.orin3=1;if(n){invKey="";RFMSG="Orin te manda "+n+" pieza"+(n>1?"s":"")+" más por tus misiones: míralas en la mochila."}}
/* Objetos de curar que da una misión de Orin: q.it = {id:cantidad}. */
function itTxt(it){return Object.keys(it||{}).map(function(k){return it[k]+" "+ITEMS[k].n}).join(", ")}
/* Partidas con misiones ya cobradas antes de que dieran objetos: se les dan los de cada misión cobrada (una vez; marca S.orin4). */
function orinMigraIt(){var t={};QS.forEach(function(q){if(q.it&&qs(q).st===3)Object.keys(q.it).forEach(function(k){t[k]=(t[k]||0)+q.it[k]})});
 S.orin4=1;if(Object.keys(t).length){Object.keys(t).forEach(function(k){S.items[k]=(S.items[k]||0)+t[k]});
  RFMSG=(RFMSG?RFMSG+" ":"")+"Orin te manda objetos por tus misiones: "+itTxt(t)+"."}}
function qClaim(q){var o=qs(q);if(o.st!==2)return;o.st=3;S.gil+=q.gil;S.cry+=q.cry;invKey="";var got=[],i;Object.keys(q.it||{}).forEach(function(k){S.items[k]=(S.items[k]||0)+q.it[k]});if((q.tier!==undefined||q.rw)&&!S.unl.eqp){S.unl.eqp=1;S.tutEq=1;S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+3;guide("eqp")}
 if(q.tier!==undefined){qPick(q.tier,q.pcs||1).forEach(function(ty){var id="q"+q.tier+"_"+ty;S.bag.push(rollPiece(id));got.push(EQ[id][0]+" (Nv "+EQ[id][4]+")")})}
 else if(q.rw){var id3=q.rw[Math.floor(Math.random()*q.rw.length)];S.bag.push(rollPiece(id3));got.push(EQ[id3][0]+" (Nv "+EQ[id3][4]+")")}
 else{var ids=Object.keys(EQ).filter(function(k){return EQ[k][4]<=QLVMAX&&!EQ[k][5]&&!CRAFTED[k]}),id2=ids[Math.floor(Math.random()*ids.length)];S.bag.push(rollPiece(id2));got.push(EQ[id2][0])}
 o.got=got.join(", ");log("Misión completada: +"+fmt(q.gil)+" ryo"+(q.cry?", +"+q.cry+" cristales":"")+(q.it?", "+itTxt(q.it):"")+" y "+o.got+".")}
/* Daren padre: imagen de Gemini (daren_busto.png). */
function npcImg(){return '<img class="npcimg" src="'+DAREN.b+'" alt="Daren padre">'}
/* Orin: imágenes de Gemini (orin_asoma = medio cuerpo que asoma en combate; orin_busto = busto de frente para el diálogo y la ficha). */
function wandImg(){return '<img class="orin" src="'+ORIN.w+'" alt="Orin">'}
function orinBusto(){return '<img class="orin" src="'+ORIN.b+'" alt="Orin">'}
var wandT=0,wandR=0;
function orinDone(){return qs(qById("err6")).st===3}
function wandBiz(st,ex){ /* ¿qué puede hacer Orin en la etapa st? d = misión que entregar, o = misión que dar, s = tienda especial. ex = visita «de paso» (cualquier etapa de la Selva): entrega CUALQUIER misión ya cumplida, y da la siguiente solo si ya has llegado a su etapa (S.best>=at) */
 var d,o,sh;
 if(ex){d=QS.filter(function(q){return q.npc===1&&qs(q).st===2})[0];
  o=QS.filter(function(q){return q.npc===1&&q.at<=S.best&&qs(q).st===0&&(!q.req||qs(qById(q.req)).st===3||(d&&q.req===d.id))})[0];
  return{d:d,o:o,s:false,a:d||o||!orinDone()?"":S.orinAla===0?"o":S.orinAla===1?((S.mats.ala_murcielago_alfa||0)>0?"d":"w"):""}}
 d=QS.filter(function(q){return q.npc===1&&q.dv===st&&qs(q).st===2})[0];
 o=QS.filter(function(q){return q.npc===1&&q.at===st&&qs(q).st===0&&(!q.req||qs(qById(q.req)).st===3||(d&&q.req===d.id))})[0];
 return(d||o)?{d:d,o:o,s:false}:null}
function orinCdLeft(){return Math.max(0,ORIN_CD-(Date.now()-(S.orinT||0)))}
var rumT=0;
function rumor(){ /* pista para quien se saltó a Orin en la etapa 5: de vez en cuando, un mensaje discreto en la selva */
 var r1=!S.mt&&S.stage>5&&zoneIx(S.stage)===0,r2=S.mt&&orinDone()&&!S.orinAla; /* r2: tiene el encargo del ala y aún no lo has aceptado */
 if(INC||!(r1||r2)||hdn()||Date.now()-rumT<75000||Math.random()>.5)return;
 var a=$("arena");if(!a)return;rumT=Date.now();var t=r2?(zoneIx(S.stage)===0?ORIN_ALA.r1:ORIN_ALA.r2):["Se oyen ruidos más atrás, entre los árboles…","Algo se mueve en la selva, más atrás…","Se escucha un susurro lejano… viene de más atrás."],e=document.createElement("div");
 e.className="rum orn";e.textContent=t[Math.floor(Math.random()*t.length)];a.appendChild(e);setTimeout(function(){e.remove()},11300)} /* dentro de la arena pero ENCIMA de la mascota y el resto (clase .orn) */
function wandHide(now){clearTimeout(wandT);var w=$("wand"),l=$("wwl"),bb=$("wbb");if(!w)return;if(now){w.remove();if(l)l.remove();if(bb)bb.remove();return}w.classList.add("out");if(bb)bb.classList.add("out");setTimeout(function(){w.remove();if(l)l.remove();if(bb)bb.remove()},520)}
function wandRoll(){ /* al empezar cada combate: ¿sale Orin? Sale casi al instante (hay quien mata de un golpe) y NO se esconde al ganar/cambiar de etapa: se va solo a los 10 s. Tiempo real, no depende de la velocidad. */
 clearTimeout(wandR);if(INC)return;
 var p=!S.mt?(S.stage===5?1:0):(wandBiz(S.stage)?(APP[S.stage]||0):0),ex=false;
 if(!p&&S.mt&&zoneIx(S.stage)===0&&S.orinAla!==2&&!orinCdLeft()){p=ORIN_PX;ex=true} /* visita de paso */
 if(p&&Math.random()<p)wandR=setTimeout(function(){if(!hdn()&&!$("wand"))wandShow(ex)},500+Math.random()*900)
}
/* Orin se esconde detrás del MURO DE RUINAS del fondo de la Selva (zone_selva.jpg, a la izquierda). Truco: encima de él se pone `orin_muro_izq.webp`, un trozo del PROPIO fondo (región x 0-620, y 230-650 de la imagen de 1375×768) en el que solo se ven los píxeles de «primer plano» (muro, raíces, piedras, hierba, tronco; se distinguen del cielo y los árboles lejanos, que son más morados) y el resto es transparente. Como es el mismo dibujo en la misma posición, no se nota, y Orin se ve por los huecos del cielo y queda tapado por lo demás. La posición se calcula igual que el fondo de la arena (cover, centrado abajo). Si se cambia el fondo de la Selva, rehacer `orin_muro.webp` (script: umbral b−g ≥ 21 = cielo, quitar islas pequeñas) y la posición (`ex`,`fy`). */
var MURO={x:0,y:230,w:620,h:420};
function wandShow(ex){
 var a=$("arena");if(!a||zoneIx(S.stage)!==0||!a.style.backgroundImage)return;
 var W=a.offsetWidth,H=a.offsetHeight,sc=Math.max(W/1375,H/768),ox=(W-1375*sc)/2,oy=H-768*sc,
  X=function(x){return Math.round(x*sc+ox)},Y=function(y){return Math.round(y*sc+oy)},
  ww=Math.round(220*sc),wh=Math.round(ww*364/340),wx=X(330),fy=Y(385),wst=S.stage,
  wl=document.createElement("div"),w=document.createElement("div");
 wl.className="wwl";wl.id="wwl";wl.style.backgroundImage='url("'+ORIN.m+'")';wl.style.left=(ox+MURO.x*sc)+"px";wl.style.top=(oy+MURO.y*sc)+"px";wl.style.width=(MURO.w*sc)+"px";wl.style.height=(MURO.h*sc)+"px";
 w.className="wand wizq";w.id="wand";w.style.width=ww+"px";w.style.left=(wx-8-Math.round(.4*ww))+"px";w.style.top=(fy-Math.round(.35*wh))+"px";
 w.innerHTML=wandImg().replace('class="orin"','class="orin wf"');
 /* El globo «Tss…» va APARTE, por encima de todo (z-index 15): los enemigos grandes (araña, oso, Bestia) tapaban a Orin y no se le podía pulsar (2026-11-30). Pulsar el globo = pulsar a Orin. Además `.foe` ya no recibe toques (pointer-events:none) y los atraviesan hasta Orin. */
 var bb=document.createElement("div");bb.className="wb wb2";bb.id="wbb";bb.textContent="Tss…";bb.style.left=(parseFloat(w.style.left)-50)+"px";bb.style.top=(parseFloat(w.style.top)-36)+"px";
 function oc(e){e.stopPropagation();wandHide(true);wandTalk(wst,ex)}
 [w,bb].forEach(function(x){x.addEventListener("pointerdown",function(e){e.stopPropagation()});x.addEventListener("click",oc)});
 a.appendChild(w);a.appendChild(wl);a.appendChild(bb);
 /* P2 (2026-11-30): tras el «Tss…» el globo llama al jugador; se mantiene dentro de la arena. */
 function clampB(){var m=a.offsetWidth-bb.offsetWidth-4,l=parseFloat(bb.style.left);if(l>m)bb.style.left=Math.max(4,m)+"px";else if(l<4)bb.style.left="4px"}
 clampB();setTimeout(function(){if(bb.parentNode){bb.textContent="¡Viajero, ven aquí!";clampB()}},1100);
 wandT=setTimeout(function(){wandHide();if(!S.mt&&S.stage===5)wandR=setTimeout(function(){if(!hdn()&&!S.mt&&!$("wand"))wandShow()},3000+Math.random()*3000)},10000);
}
/* TIENDA DE ORIN (2026-11-29): vende materiales de la Selva. Precio = valor de venta × multiplicador por rareza × 1,12^(etapa más lejana−1), parecido a lo que ganarías farmeándolo (los raros, muy caros). No vende materiales del Clan, esquirlas ni objetos. */
var ORIN_SHOP=["wood","ore","gel_limo","colmillo_lobo","piel_lobo","colmillo_jabali","cuero_jabali","ala_murcielago","escama_serpiente","seda_arana","garra_oso","colmillo_alfa","colmillo_jabali_alfa","nucleo_bestia"],ORIN_MULT={0:10,1:12,3:28,4:20},ORLN=0;
/* PRECIOS DE LA TIENDA DE ORIN (2026-12-01): `ORP` = valor de cada material ANTES de subir los precios de venta (se conserva para que la tienda de Orin no se encarezca; antes `orinPrice` usaba el precio de venta, que se multiplicó). */
var ORP={"wood":2, "ore":3, "colmillo_lobo":6, "piel_lobo":5, "colmillo_jabali":7, "cuero_jabali":6, "ala_murcielago":6, "escama_serpiente":8, "seda_arana":8, "garra_oso":10, "gel_limo":5, "polvora":8, "ectoplasma":10, "colmillo_alfa":120, "colmillo_jabali_alfa":120, "nucleo_bestia":250};
function orinPrice(m){return Math.ceil(ORP[m]*ORIN_MULT[MAT[m][3]]*Math.pow(1.08,Math.max(0,S.best-1)))}
function orinTalkLine(){var L=(S.orinWho?["(Orin se ajusta la capucha, nervioso.) Lo que te conté de mis cuernos… ni una palabra a nadie, ¿eh?","Gracias por guardar mi secreto, viajero. No todos lo habrían hecho.","A veces echo de menos el clan. Pero la selva no pregunta de dónde vienes."]:[]).concat([S.npc?"¿Objetos como pociones? Ya diste con Daren, ¿no? Buen tipo, aunque cobra caro por las plumas de fénix.":"¿Buscas objetos, como pociones y esas cosas? Yo no vendo de eso. Pero sé de un comerciante que los vende más adelante… Si no recuerdo mal, se llama Daren o algo así. Lo encontrarás cuando llegues más lejos.","Yo solo vendo materiales de la selva. Los comunes son baratos; los raros, como el colmillo del lobo alfa, cuestan una fortuna. Cuesta mucho conseguirlos, ¿sabes?","Si prefieres farmearlos tú mismo, repite etapas ya superadas. Cada enemigo suelta lo suyo.","Los árboles hablan, viajero. Dicen que vas por buen camino."]);return L[ORLN++%L.length]}
function wandTalkLine(o){o.dataset.mode="talk";if(orinDone()&&!S.orinWho&&!o.dataset.sp){o.dataset.sp="1";o.dataset.line="Has cumplido hasta el último de mis encargos… Pocos llegan tan lejos, viajero. (Orin te observa en silencio unos instantes.)"}else o.dataset.line=orinTalkLine()}
function wandTalk(st,ex,npc){
 var first=!S.mt,o=document.createElement("div");tutPause=true;FRZ=true;spdUpd(); /* el combate se congela del todo (barras, golpes y efectos a medias) mientras dura su ventana */ o.className="ovl nospd";o.dataset.st=st;if(ex)o.dataset.ex="1";S.orinT=Date.now();dirty=true;
 if(first){S.mt=1;S.npcSeen=0;dirty=true;o.dataset.fm="1";log("Has conocido a Orin, el Errante. Búscalo en la pestaña NPCs: allí verás en qué etapas puede aparecer.")}
 o.addEventListener("input",shInput);o.addEventListener("change",shInput);o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var a=b.dataset.w;
  if(!a&&shClick(e))return;
  if(a==="x"){o.remove();tutPause=false;FRZ=false;spdUpd();if(o.dataset.fm)guide("orin");render();return}
  var z=wandBiz(st,!!o.dataset.ex);
  if(a==="shop"){o.dataset.mode="shop";o.dataset.msg="";shReset("orin")}
  else if(a==="talk")wandTalkLine(o)
  else if(z&&z.a==="o"&&a==="alaA"){S.orinAla=1;dirty=true;log("Misión aceptada: "+ORIN_ALA.n+".");o.dataset.msg=ORIN_ALA.ac}
  else if(z&&z.a==="d"&&a==="alaD"){S.mats.ala_murcielago_alfa--;S.orinAla=2;invKey="";crKey="";dirty=true;save();log("📜 «"+ORIN_ALA.n+"» completada. "+ORIN_ALA.rw);o.dataset.msg=ORIN_ALA.d}
  else if(a==="who"){o.dataset.mode="who"}
  else if(a==="secret"){S.orinWho=1;dirty=true;o.dataset.mode="talk";o.dataset.line="…Gracias. De verdad. Que quede entre tú y yo. (Orin se recoloca la capucha y mira a los lados.)"}
  else if(a==="buy"){var m=b.dataset.m,q=+b.dataset.q,c=orinPrice(m)*q;if(S.gil>=c){S.gil-=c;S.mats[m]=(S.mats[m]||0)+q;dirty=true;invKey="";crKey="";save();o.dataset.msg="Compras "+q+" × "+MAT[m][0]+" por "+fmt(c)+" ryo."}else o.dataset.msg="No tienes ryo suficiente."}
  else if(a==="back"){o.dataset.mode="";o.dataset.msg=""}
  else if(z&&z.o&&a==="acc"){var r=qs(z.o);r.st=1;r.n=0;log("Misión aceptada: "+z.o.n+".");o.dataset.msg="Hecho. Nos veremos más adelante, en otra etapa: entonces me cuentas cómo te ha ido."}
  else if(z&&z.d&&a==="claim"){qClaim(z.d);o.dataset.msg="Recibes: "+qs(z.d).got+"."}
  wandView(o)});
 if(npc){o.dataset.npc="1";if(npc==="shop"){o.dataset.mode="shop";shReset("orin")}else wandTalkLine(o)} /* abierto desde la pestaña NPCs */
 document.body.appendChild(o);wandView(o,first);render();
}
/* CINEMÁTICA DE ORIN ANTES DE LA BESTIA (2026-11-30, pedida por el usuario): la primera vez que se va a pasar a la etapa 30, ventana con el busto de Orin que avisa de la Bestia invocada; «Siguiente»/«Aceptar» y empieza el combate. Estados en S.cineB: 0 = no vista, 1 = vista (falta el rugido largo), 2 = todo visto (en los siguientes combates solo un rugido corto). */
var CINE_B=["Tss… Detente un momento, viajero. Esta selva tiene una historia oscura: aquí se libraron innumerables batallas entre demonios y deganos. Miles de guerreros y civiles murieron bajo estos árboles.","Cuenta la leyenda que, para que los deganos pudieran huir, el rey de Dega invocó a un monstruo catastrófico. Una bestia que camina, corre, salta y vuela. Con garras y colmillos, capaz de matar a un hombre en un abrir y cerrar de ojos.","Y más adelante, viajero, la encontrarás. Ve con mucho ojo. Toma, te regalo 2 plumas de fénix: te harán falta."];
/* Regalo de Orin antes de la Bestia: 2 plumas de fénix, una sola vez (marca S.plumB). */
function plumasBestia(){if(S.plumB)return;S.plumB=1;S.items.phoenix=(S.items.phoenix||0)+2;dirty=true}
function orinCine(cb){
 tutPause=true;var o=document.createElement("div"),n=0;o.className="ovl";
 function paint(){var last=n===CINE_B.length-1;o.innerHTML='<div class="win"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>'+(S.mt?"Orin · El Errante":"Un encapuchado")+'</b><div>'+CINE_B[n]+'</div></div></div><div class="sumrow"><button class="btn" data-a="n">'+(last?"Aceptar":"Siguiente ▶")+'</button></div></div>'}
 paint();o.addEventListener("click",function(e){if(!e.target.closest("button"))return;if(n<CINE_B.length-1){n++;paint()}else{o.remove();tutPause=false;plumasBestia();cb()}});
 document.body.appendChild(o);var w=o.firstChild;if(w)A(w,[{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],380)}
/* RUGIDO DE LA BESTIA: ondas desde la boca (EN[x].mouth = {x,y} en px del lienzo), sacudida de la arena, pulso del cuerpo y vibración; big = rugido largo con globo de texto. */
function roarFx(big){
 var f=$("foe"),im=f&&f.firstChild,sp=im&&im.dataset&&im.dataset.sp?EN[im.dataset.sp]:null;if(!sp||!sp.mouth||hdn())return;
 var ir=im.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,hx=(ir.left-ar.left+sp.mouth.x*ir.width/sp.w)/kk,hy=(ir.top-ar.top+sp.mouth.y*ir.height/sp.h)/kk,i,s=big?1:.5;
 for(i=0;i<(big?4:2);i++)ST(function(){mk("ring","",{x:hx,y:hy},"#ff9a7a",620)},i*200);
 A(im,[{transform:"scale(1)",transformOrigin:"50% 100%"},{transform:"scale(1.06)",transformOrigin:"50% 100%",offset:.25},{transform:"scale(1)",transformOrigin:"50% 100%",offset:.5},{transform:"scale(1.04)",transformOrigin:"50% 100%",offset:.75},{transform:"scale(1)",transformOrigin:"50% 100%"}],big?900:520,{easing:"ease-in-out"});
 A($("arena"),[{translate:"0 0"},{translate:-5*s+"px "+3*s+"px"},{translate:5*s+"px "+-3*s+"px"},{translate:-4*s+"px "+2*s+"px"},{translate:3*s+"px "+-2*s+"px"},{translate:-2*s+"px 1px"},{translate:"0 0"}],big?900:480,{easing:"linear"});buzz(big?[40,30,60,30,40]:[25]);
 if(big){var b=document.createElement("div");b.className="bbl";b.textContent="¡GRAAAAARRR!";$("arena").appendChild(b);var aw=$("arena").clientWidth,bw=b.offsetWidth; /* se mide el ancho REAL del globo y se mantiene dentro de la arena (antes se suponía 180 px y podía salirse y quedar cortado) */
  if(bw>aw-16){b.style.fontSize=Math.max(14,Math.floor(26*(aw-16)/bw))+"px";bw=b.offsetWidth}
  b.style.left=Math.min(Math.max(hx,bw/2+8),aw-bw/2-8)+"px";b.style.top=Math.max(8,hy-90)+"px";A(b,[{opacity:0,transform:"translateX(-50%) scale(.4)"},{opacity:1,transform:"translateX(-50%) scale(1.15)",offset:.2},{opacity:1,transform:"translateX(-50%) scale(1)",offset:.32},{opacity:1,transform:"translateX(-50%) scale(1)",offset:.85},{opacity:0,transform:"translateX(-50%) scale(1)"}],1700,{fill:"forwards"});ST(function(){b.remove()},1900)}} /* fill:"forwards": sin él, al acabar la animación el globo volvía a verse entero hasta que se quitaba = el «parpadeo» del segundo globo que vio el usuario (2026-11-30) */
function bestiaIntro(){
  var F=foeOf(S.stage,S.sub);if(INC||!(F.b&&F.k===4&&zoneIx(S.stage)===0)||hdn()||!S.own[26])return;
 var st=S.cineB||0;
 if(st===0&&S.best<30){tutPause=true;orinCine(function(){S.cineB=1;dirty=true;bestiaIntro()});return}
 /* SIEMPRE que empieza el combate contra la Bestia (primera vez, repetir la etapa, volver tras caer…): rugido largo con globo «¡GRAAAAARRR!» y el combate espera ~2 s (la primera vez, algo más). Pedido por el usuario el 2026-11-30 (antes, desde la 2.ª vez, solo salía un rugido corto sin globo). */
 tutPause=true;ST(function(){roarFx(true)},st===1?650:450);ST(function(){tutPause=false;if(st===1){S.cineB=2;dirty=true}},st===1?2500:1900)}
function wandView(o,first){
 var st=+o.dataset.st,ex=!!o.dataset.ex,z=wandBiz(st,ex),t,b="",msg=o.dataset.msg||"";
 var gl=orinDone()&&!S.orinWho?" glow":""; /* charla nueva sin leer (secreto de Orin): «Hablar» brilla en cada visita hasta que la leas */
 if(o.dataset.mode==="shop"){o.innerHTML='<div class="win long">'+shShell("orin")+'</div>';return}
 if(o.dataset.mode==="who"){
  o.innerHTML='<div class="win long"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>Orin · El Errante</b><div>…Está bien. Te lo has ganado. Me llamo <b>Orin</b>, y no soy un simple viajero: soy un <b>demonio</b>, del clan Demon. Me expulsaron de él y, desde entonces, me busco la vida por ahí. Me cortaron los cuernos para humillarme; por eso llevo siempre la capucha, para que nadie los vea. Así que, por favor… que no se entere nadie.</div></div></div><div class="sumrow"><button class="btn" data-w="secret">🤐 Guardaré tu secreto</button></div></div>';return}
 if(o.dataset.mode==="talk"){
  o.innerHTML='<div class="win long"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>Orin · El Errante</b><div>'+o.dataset.line+'</div></div></div><div class="sumrow"><button class="btn" data-w="talk">💬 Otra cosa</button>'+(orinDone()&&!S.orinWho?'<button class="btn glow" data-w="who">❓ ¿Quién eres en realidad?</button>':'')+'<button class="btn" data-w="back">◀ Volver</button><button class="btn" data-w="x">Hasta luego</button></div></div>';return}
 if(first)t="Tss… Qué ojo tienes, viajero: pocos me ven entre los árboles. Me llaman Orin, el Errante. Tengo equipo de sobra para quien me haga algún favor. Si quieres encontrarme, estaré más adelante: aparezco en ciertas etapas, y no siempre. En la pestaña NPCs verás dónde.";
 else t=(msg?msg+" ":"")+(z?(z.d?"Lo lograste. Toma lo prometido.":z.o?"Tengo un encargo para ti.":z.a==="o"?ORIN_ALA.o:z.a==="w"?ORIN_ALA.w:z.a==="d"?"¡Traes el ala! Dámela, viajero.":o.dataset.npc?ORIN_ALA.npc:"Ando de paso por la selva. ¿Te interesa algo de lo que llevo?"):(msg?"":"Por ahora no tengo nada más para ti."));
 if(z&&z.d)b='<div class="qbox"><b style="color:var(--gold)">📜 '+z.d.n+'</b><div class="dim">¡Completada!</div></div><div class="sumrow"><button class="btn" data-w="claim">Recoger recompensa</button><button class="btn" data-w="x">Luego</button></div>';
 else if(z&&z.o)b='<div class="qbox"><b style="color:var(--gold)">📜 '+z.o.n+'</b><div class="dim">'+z.o.d+'</div>'+(z.o.ms?'<div class="dim">⚠ '+msTxt(z.o)+'</div>':'')+'<div class="dim">Recompensa: '+fmt(z.o.gil)+' ryo'+(z.o.cry?' · '+z.o.cry+' cristales':'')+' · '+z.o.pcs+' piezas de equipo (nivel '+QT[z.o.tier][0]+')</div></div><div class="sumrow"><button class="btn" data-w="acc">Aceptar encargo</button><button class="btn" data-w="x">Luego</button></div>';
 else if(z&&z.a==="o")b='<div class="qbox"><b style="color:var(--gold)">📜 '+ORIN_ALA.n+'</b><div class="dim">'+ORIN_ALA.q+'</div><div class="dim">Recompensa: '+ORIN_ALA.rw+'</div></div><div class="sumrow"><button class="btn" data-w="alaA">Aceptar encargo</button><button class="btn" data-w="x">Luego</button></div>';
 else if(z&&z.a==="d")b='<div class="qbox"><b style="color:var(--gold)">📜 '+ORIN_ALA.n+'</b><div class="dim">Tienes el ala del Murciélago alfa.</div></div><div class="sumrow"><button class="btn" data-w="alaD">Entregar el ala</button><button class="btn" data-w="x">Luego</button></div>';
 else b='<div class="sumrow"><button class="btn" data-w="x">Hasta luego</button></div>';
 if(!(z&&(z.d||z.o||z.a==="o"||z.a==="d")))b='<div class="sumrow"><button class="btn" data-w="shop">🛍️ Tienda</button><button class="btn'+gl+'" data-w="talk">💬 Hablar</button><button class="btn" data-w="x">Hasta luego</button></div>';
 else b+='<div class="sumrow"><button class="btn" data-w="shop">🛍️ Tienda</button><button class="btn'+gl+'" data-w="talk">💬 Hablar</button></div>';
 o.innerHTML='<div class="win long"><div class="npcbox"><div class="npcface">'+orinBusto()+'</div><div class="npcsay"><b>Orin · El Errante</b><div>'+t+'</div></div></div>'+b+'</div>';
}
var POPS=[["🃏","La carta del personaje","Qué es cada barra",function(){cardTut(true)}],["🎒","Primer botín","Mochila: materiales y objetos",function(){bagShow()}],["🔮","Invocar a tu primer compañero","Para qué sirven los cristales",function(){sumShow()}],["🚩","Punto de control","Qué es y dónde farmear",function(){cpTut(null)}],["🛡️","Equiparte una pieza","Cómo usar el equipo",function(){eqShow()}],["☠","Estados negativos","Veneno y antídotos",function(){psnTut()}],["🐾","Primera mascota","Cómo funcionan",function(){petShow()}],["⛏️","Farmeo","Talar y minar",function(){farmShow()}],["💠","Primera gema","Cómo equiparla",function(){gemShow()}],["🌟","Habilidad del nivel 5","Elegir tu primera habilidad",function(){skShow()}],["🧙","NPCs","Qué hay en la pestaña NPCs",function(){orinShow()}],["🏘️","Daren padre","Tienda, crafteo y charla",function(){darenShow()}],["🏪","Mercado","Comprar y vender con otros jugadores",function(){mktShow(true)}],["🧪","Curar con una poción","Tocar la carta y usar un objeto",function(){S.tutHeal=0;HTUT=0;dirty=true;goPanel("battle");healTick()}]];
function buildTut(open){
 var l=$("tutl"),v=$("tutv");
 if(open===undefined||open<0){l.hidden=false;v.hidden=true;$("tuth").textContent="Tutoriales";l.innerHTML=TUTS.map(function(t,i){return '<button class="btn" data-t="'+i+'"><span class="ti2">'+t.ic+'</span><span><b>'+t.t+'</b><small>'+t.d+'</small></span></button>'}).join("")+'<h3 style="margin:10px 0 4px">Enemigos y estados</h3><div class="dim">Lo que explica la primera vez que ves a cada enemigo, para volver a verlo.</div>'+TRIK.map(function(k){var I=k==="prey"?["📌","Marcar presa","Tocar un enemigo para que tus ataques vayan a él"]:[TRI[k][0],TRI[k][1],TRI[k][2]];return '<button class="btn" data-tri="'+k+'"><span class="ti2">'+I[0]+'</span><span><b>'+I[1]+'</b><small>'+I[2]+'</small></span></button>'}).join("")+'<h3 style="margin:10px 0 4px">Avisos del juego</h3><div class="dim">Los avisos que salen en medio de la partida, para volver a verlos.</div>'+POPS.map(function(x,i){return '<button class="btn" data-pop="'+i+'"><span class="ti2">'+x[0]+'</span><span><b>'+x[1]+'</b><small>'+x[2]+'</small></span></button>'}).join("");return}
 var t=TUTS[open];l.hidden=true;v.hidden=false;$("tuth").textContent=t.ic+" "+t.t;
 v.innerHTML='<div class="sumrow"><button class="btn" data-t="-1">◀ Volver a los tutoriales</button></div>'+t.h;
}
/* ACERCA DEL JUEGO (2026-11-30): versión, notas de la versión y derechos de autor. Al hacer una VERSIÓN NUEVA (cuando el usuario lo diga): subir `VER` en el script de la pantalla de inicio de index.html (de ahí sale `VERSION`) y añadir arriba de VERNOTES (ahora en src/textos.js) un bloque con sus cambios. */
var VERSION=window.CCVER||"Beta 0.5.5";
function aboutInit(){var e=$("aboutv");if(!e)return;
 var d=$("donb");if(d)d.onclick=function(){popup("<h2>♥ Apoyar el juego</h2><p>Las donaciones todavía no están disponibles. ¡Gracias de corazón por querer apoyar el juego!</p>")};
 e.innerHTML='<h3>Sombra de Ángel: Réquiem</h3><p class="dim">Versión '+VERSION+'</p><h3>Notas de la versión</h3>'+VERNOTES.map(function(x){return'<p><b>Versión '+x.v+'</b> · <span class="dim">'+x.d+'</span></p><ul class="vn">'+x.n.map(function(t){return typeof t==='string'?'<li>'+t+'</li>':'</ul><h4>'+t.h+'</h4><ul>'}).join("")+'</ul>'}).join("")+'<h3>Derechos de autor</h3><p>© 2026 ErosRa. Todos los derechos reservados.</p><p class="dim">Sombra de Ángel: Réquiem, su historia, personajes, textos, imágenes y música son obra de su autor, que es titular de los derechos de autor. No se permite copiarlo, distribuirlo, modificarlo ni utilizarlo con fines comerciales (venderlo o ganar dinero con él) sin permiso expreso y por escrito del autor.</p>'}
function initTut(){buildTut(-1);$("p-tut").addEventListener("click",function(e){var pb=e.target.closest("button[data-pop]");if(pb){POPS[+pb.dataset.pop][3]();return}var tb=e.target.closest("button[data-tri]");if(tb){trTutShow(tb.dataset.tri);return}var b=e.target.closest("button[data-t]");if(!b)return;buildTut(+b.dataset.t)})}
var npcOpen=-1,npcTab="",npcKey="",sayT=0,orinOpen=false;
var DLN=0;
function darenLine(){
 var L=(S.gnu>0||(S.mats.esquirla||0)>0)?["¡Esas esquirlas! Cuando reúnas bastantes, fúndelas en la Mochila y saldrá una gema de magia. Equípala en Magias (Personajes → Magias) y tendrás magia en combate.","Los viejos del clan decían que la magia pide paciencia… y mucho mineral."]:["Hmm… Dicen que del mineral nace una energía…","Quizás, si lo picas lo suficiente…","…y con la suficiente maestría, claro…","(Daren padre se queda pensando, mirando el mineral que llevas.)"];
 return L[DLN++%L.length]}
function say(t){clearInterval(sayT);var e=$("npcsay"),i=0;e.textContent="";sayT=setInterval(function(){i++;e.textContent=t.slice(0,i);if(i>=t.length)clearInterval(sayT)},25)}
function npcQuestLine(q){var o=qs(q);if(q.npc===0&&S.fus)return fusLine();if(q.kind==="craft")return o.st===0?"Tengo un encargo que te enseñará a forjar. ¿Te interesa?":o.st===1?"¿Ya has forjado la katana? Mira en el Taller lo que te falta.":o.st===2?"¡Mira qué buena pieza! Toma tu recompensa.":"Ya sabes forjar. Por ahora no tengo más encargos.";return o.st===0?"Tengo un encargo para ti. ¿Te interesa?":o.st===1?"¿Cómo va el encargo? Aún te faltan "+(q.goal-o.n)+".":o.st===2?"¡Lo lograste! Toma tu recompensa.":"Gracias por tu ayuda. Por ahora no tengo más encargos."}
function craftQBox(q,o){
 var rc=RCP.filter(function(x){return x[0]===q.item})[0],cost=rc?rc[1]:{},e=EQ[q.item];
 return '<div class="qbox"><b style="color:var(--gold)">📜 '+q.n+'</b><div class="dim qtut">'+q.d+'</div><div class="dim">Recompensa: '+fmt(q.gil)+' ryo · '+q.cry+' cristales · 1 pieza forjada de nivel 32 (anillo o pendientes)</div>'+
  (o.st===1?'<div style="margin-top:6px"><b>Objetivo:</b> fabricar la '+e[2]+' '+e[0]+'. Materiales:</div><div class="crm">'+Object.keys(cost).map(function(m){var n=S.mats[m]||0;return '<span class="'+(n>=cost[m]?"ok":"no")+'">'+MAT[m][1]+' '+MAT[m][0]+' '+n+'/'+cost[m]+'</span>'}).join("")+'</div>':"")+
  (o.st===0?'<div class="sumrow"><button class="btn" data-q="acc" data-id="'+q.id+'">Aceptar misión</button></div>':o.st===1?'<div class="sumrow"><button class="btn" data-q="go" data-id="'+q.id+'">Ir al Taller</button></div>':o.st===2?'<div class="sumrow"><button class="btn" data-q="claim" data-id="'+q.id+'">Recoger recompensa</button></div>':'<div class="dim" style="color:#7be07b">✔ Completada · recibiste '+(o.got||"")+'</div>')+'</div>'}
function updNpc(){
 var k=npcOpen+"|"+npcTab+"|"+(S.npc?1:0)+(S.mt?1:0)+(orinOpen?1:0)+"|"+(S.orinAla||0)+((S.mats.ala_murcielago_alfa||0)>0?1:0)+"|"+(S.fus||0)+((S.mats.gema_olvido||0)>0?1:0)+"|"+Math.floor(orinCdLeft()/60000)+"|"+(npcOpen===0?JSON.stringify(S.mats):"")+"|"+QS.map(function(q){var o=qs(q);return o.st+"."+o.n}).join(",");if(k===npcKey)return;npcKey=k;
 $("npcl").hidden=npcOpen>=0;$("npcv").hidden=npcOpen<0;
 if(npcOpen<0){$("npcl").innerHTML=NPCS.map(function(n,i){
   if(i===1){if(!S.mt)return"";return orinCard()}
   if(!S.npc)return"";
   var f=QS.some(function(q){return q.npc===i&&qs(q).st<=0||q.npc===i&&qs(q).st===2})||(i===0&&(S.fus===1||S.fus===2&&(S.mats.gema_olvido||0)>0));return '<div class="up"><div><span class="npcmini">'+n.img()+'</span><b style="color:var(--gold)">'+n.n+'</b> <span class="dim">'+n.r+'</span>'+(f?' <b style="color:#ff8">❗</b>':'')+'</div><button class="btn" data-hab="'+i+'">Hablar</button></div>'}).join("");return}
 var n=NPCS[npcOpen];$("npcshop").hidden=npcTab!=="shop";$("npcquest").hidden=npcTab!=="quest";
 var h="";QS.forEach(function(q){if(q.npc!==npcOpen)return;var o=qs(q);
  if(q.kind==="craft"){h+=craftQBox(q,o);return}
  h+='<div class="qbox"><b style="color:var(--gold)">📜 '+q.n+'</b><div class="dim">'+q.d+'</div><div class="bar"><i style="width:'+(o.n/q.goal*100)+'%;background:var(--hp)"></i></div><div class="dim">Progreso: '+o.n+' / '+q.goal+'</div><div class="dim">Recompensa: '+fmt(q.gil)+' ryo · '+q.cry+' cristales'+(q.it?' · '+itTxt(q.it):'')+' · '+(q.pcs||1)+' piezas de equipo al azar</div>'+
  (o.st===0?'<div class="sumrow"><button class="btn" data-q="acc" data-id="'+q.id+'">Aceptar misión</button></div>':o.st===1?'<div class="sumrow"><button class="btn" data-q="go" data-id="'+q.id+'">Viajar a la Selva</button></div><div class="dim">Se combate en la pestaña Batalla. También puedes usar ◀ ▶ y «Repetir etapa» allí. Con el juego cerrado o en segundo plano también cuenta (a la mitad de velocidad), pero solo en etapas ya superadas.</div>':o.st===2?'<div class="sumrow"><button class="btn" data-q="claim" data-id="'+q.id+'">Recoger recompensa</button></div>':'<div class="dim" style="color:#7be07b">✔ Completada · recibiste '+(o.got||"")+'</div>')+'</div>'});
 if(npcOpen===0)h+=fusBox();
 $("npcquest").innerHTML=h;
}
/* Ficha de Orin en la pestaña NPCs: no se le puede «hablar» desde aquí; hay que encontrarlo en combate. */
function orinCard(){
 var n=NPCS[1],done=orinDone(),stages=Object.keys(APP).map(Number).sort(function(a,b){return a-b}),nxt=-1;
 var rows=stages.map(function(e,i){
  var qa=QS.filter(function(q){return q.npc===1&&q.at===e})[0],used=e===ORIN_END?done:(qa&&qs(qa).st>=1); /* en la 30 solo entrega la última misión; después ya no vuelve a esa etapa, solo hace visitas de paso */
  if(!used&&nxt<0)nxt=e;
  var pc='siempre';
  return used?'<div style="color:#7be07b">✔ Etapa '+e+' <span class="dim">· ya la visitaste</span></div>':'<div>'+(e===nxt?'👉':'🔒')+' Etapa '+e+' · '+pc+'</div>'}).join("");
 var act=QS.filter(function(q){return q.npc===1&&qs(q).st===1})[0],hint=act?'<div class="dim" style="margin-top:6px">Cuando termines «'+act.n+'» ('+qs(act).n+' / '+act.goal+'), búscalo en la etapa '+act.dv+' para entregarla. '+msTxt(act)+'</div>':'';
 var ql=QS.filter(function(q){return q.npc===1}).map(function(q){var o=qs(q);
  return !qOpen(q)?'<div class="dim">🔒 ???</div>':o.st===3?'<div style="color:#7be07b">✔ '+q.n+' <span class="dim">· '+(o.got||"")+'</span></div>':o.st===2?'<div><b style="color:#ff8">❗ '+q.n+'</b> · ¡completada! Entrégasela a Orin en la etapa '+q.dv+'.</div>':o.st===1?'<div>📜 '+q.n+' <span class="dim">· '+o.n+' / '+q.goal+' · desde la etapa '+q.ms+'</span></div>':'<div><b style="color:#ff8">❗ '+q.n+'</b> <span class="dim">· sin aceptar</span></div>'}).join("");
 var pend=QS.some(function(q){return q.npc===1&&qs(q).st===2})||(orinDone()&&(!S.orinAla||S.orinAla===1&&(S.mats.ala_murcielago_alfa||0)>0)),al=S.orinAla===2,
  alq=!orinDone()?'<div class="dim">🔒 ???</div>':al?'<div style="color:#7be07b">✔ '+ORIN_ALA.n+' <span class="dim">· ya puedes intercambiar desde aquí</span></div>':S.orinAla===1?'<div>📜 '+ORIN_ALA.n+' <span class="dim">· Ala de murciélago alfa '+Math.min(1,S.mats.ala_murcielago_alfa||0)+' / 1 · entrégasela cuando se deje ver de paso en la selva</span></div>':'<div><b style="color:#ff8">❗ '+ORIN_ALA.n+'</b> <span class="dim">· sin aceptar: búscalo en la selva, cuando se deje ver de paso</span></div>';
 return '<div class="up"><div><span class="npcmini">'+n.img()+'</span><b style="color:var(--gold)">'+n.n+'</b> <span class="dim">'+n.r+'</span>'+(pend?' <b style="color:#ff8">❗</b>':'')+'</div>'+(al?'<button class="btn" data-orin2="shop">🛍️ Tienda</button><button class="btn" data-orin2="talk">💬 Hablar</button>':'')+'<button class="btn" data-orin="1">'+(orinOpen?'▴ Ocultar':'▾ Ver info')+'</button></div>'+
  (orinOpen?'<div class="qbox" style="margin:0 0 8px"><div class="dim">Da misiones, reparte equipo hasta nivel 30 y <b>vende materiales de la Selva</b> (los raros, muy caros) cada vez que lo encuentres. No se le habla desde aquí: búscalo <b>en combate</b>, asoma por un lateral («Tss…»; tócalo). Cada etapa de su recorrido sirve una vez y solo sale si tiene algo que darte o recoger. Además, <b>de vez en cuando se deja ver de paso</b> por cualquier etapa de la Selva (como mucho una vez cada 2 horas, también con el juego cerrado): entonces puedes comprarle y entregarle misiones ya cumplidas, y te da la siguiente solo si ya has llegado a su etapa.</div><div class="dim" style="margin-top:4px">'+(al?"Ya no se deja ver de paso: ábrelo desde aquí.":orinCdLeft()?"⏳ Próxima visita de paso posible en "+afkHours(orinCdLeft()/1000)+".":"✨ Ya puede dejarse ver de paso: entra en un combate de la Selva.")+'</div>'+
  '<div style="margin-top:6px"><b>Dónde encontrarlo</b> <span class="dim">(en estas etapas sale seguro si tiene algo para ti)</span></div><div style="margin-top:4px">'+rows+'</div>'+hint+'<div style="margin-top:8px"><b>Misiones</b></div>'+ql+alq+'</div>':'');
}
function initNpc(){
 $("npcl").addEventListener("click",function(e){var o2=e.target.closest("button[data-orin2]");if(o2){wandTalk(0,true,o2.dataset.orin2);return}if(e.target.closest("button[data-orin]")){orinOpen=!orinOpen;npcKey="";render();return}var b=e.target.closest("button[data-hab]");if(!b)return;npcOpen=+b.dataset.hab;npcTab="";var n=NPCS[npcOpen];$("npcface").innerHTML=n.img();bob($("npcface").firstChild,1400);$("npcname").textContent=n.n+" · "+n.r;say(n.hi);npcKey="";render()});
 $("npcmenu").addEventListener("click",function(e){var b=e.target.closest("button[data-n]");if(!b)return;var d=b.dataset.n;
  if(d==="exit"){say("¡Hasta luego!");npcOpen=-1;npcTab=""}
  else if(d==="talk"){npcTab="";say(darenLine());if(S.tutEsq===1){S.tutEsq=2;dirty=true}}
  else{npcTab=d;if(d==="shop")shReset("daren");say(d==="shop"?"Mira lo que tengo. ¡Todo a buen precio!":npcQuestLine(QS.filter(function(q){return q.npc===npcOpen})[0]))}
  npcKey="";render()});
 $("npcquest").addEventListener("click",function(e){var b=e.target.closest("button[data-q]");if(!b)return;var q=qById(b.dataset.id)||QS[0],o=qs(q),d=b.dataset.q;
  if(d==="fusacc"||d==="fusgo"){fusQ(d);say(fusLine());npcKey="";render();return}
  if(d==="acc"){o.st=1;o.n=0;log("Misión aceptada: "+q.n+".")}
  else if(d==="claim"){qClaim(q)}
  else if(d==="go"){if(q.kind==="craft"){crCat="arma";crSub="arma";crOpen=q.item;crKey="";document.querySelector('.tab[data-p="craft"]').click();return}S.loop=true;S.lpR=0;travel(px(24,0));document.querySelector('.tab[data-p="battle"]').click();return}
  say(npcQuestLine(q));npcKey="";render()});
}
