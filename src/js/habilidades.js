// Estado de combate, habilidades, iconos, red de habilidades, provocar y cruzados. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var AH={},YB={},TGA={},PSN={},STN={},WEB={},CQ={},TGE=0,busy=false,ACTOR=null,gen=0,BF={},BUFT=3,cmdFor=null,cmdStep=0,cmdIt=null,partyKey="";
var CMDT={24:28,25:24,26:20},IBAR=.5; /* los objetos gastan media barra amarilla (antes la entera: usar pociones hacía perder el ataque final y la Bendición) */
function mgBar(m){return MG[m]&&MG[m].r?1:IBAR} /* magia común = media barra amarilla (1 segmento); rara = la barra entera (2) */
function skCost(id,s){if((id===25&&lKey(s)==="rev")||(id===24&&vKey(s)==="quake"))return 1.5;return(id===24&&vKey(s)==="cross")||(id===25&&(lKey(s)==="prov"||lKey(s)==="heal"))||(id===26&&(s==="bleed"||s==="venom"))?IBAR:1} /* barra amarilla que gasta una habilidad: el Golpe quebrantador, Provocar, Luz sanadora, Tajo sangrante y Estocada venenosa solo 1 segmento (media barra), el resto la barra entera */
function qReady(id,q){return (YB[id]||0)>=(q&&q.t==="item"?IBAR:q&&q.t==="magic"?mgBar(q.m):q&&q.t==="skill"?skCost(id,q.s):1)}
/* Habilidades del protagonista (26): se desbloquean en su red de habilidades (ver «ÁRBOL DE HABILIDADES DE KURO» más abajo). */
var HSK={bleed:{k:"bleed",n:"Tajo sangrante",ic:ic("bleed"),col:"#e0314b",par:"🩸",d:"Tu golpe hace sangrar al enemigo: 3 turnos de daño según tu ataque. Se acumula (hasta 4 a la vez). Ideal contra enemigos normales."},venom:{k:"venom",n:"Estocada venenosa",ic:ic("venom"),col:"#5be06a",par:"☠",d:"Tu golpe envenena al enemigo: 5 turnos de daño del 3% de su vida máxima (la mitad en jefes) y su ataque baja un 10%. No se acumula, se renueva. Ideal contra jefes."},shadow:{k:"shadow",n:"Sombras",ic:ic("shadow"),col:"#9a7bff",par:"🌑",d:"Kuro se esfuma entre las sombras y reaparece junto al enemigo con un tajo de ×3 de daño que ignora su defensa (el doble contra voladores). Ideal contra enemigos con mucha defensa y contra murciélagos."}};
/* Habilidades de Valerius (24) en su red: `ult` (Ataque final, ver `ult()`) y `cross` (Golpe quebrantador, ver `crossCut()`) y `quake` (Espada sísmica, ver `quakeGo()` en `sismo.js`). */
var VSK={ult:{k:"ult",n:"Ataque final",ic:ic("ultimate"),col:"#9a8aff",d:"Valerius se eleva y se lanza contra el enemigo con el Filo del Olvido: dos golpes que, juntos, hacen 5 veces el daño de su ataque normal."},cross:{k:"cross",n:"Golpe quebrantador",ic:ic("cross"),col:"#a58bff",d:"Dos cortes en cruz (1,5 veces el daño de su ataque normal) que le bajan la defensa al enemigo un 75 % durante 3 turnos suyos: todo el equipo le hace más daño. Gasta solo 1 segmento de la barra amarilla."},quake:{k:"quake",n:"Espada sísmica",ic:ic("quake")||"🌋",col:"#a58bff",d:"Valerius salta, clava la espada en el suelo y un terremoto golpea a todos los enemigos terrestres a la vez (los voladores no lo sienten) y retrasa su turno. Solo con 2 o más enemigos terrestres. Gasta 3 segmentos de barra amarilla."}};
/* Habilidades de Lyra (25) en su red: `bless` (Bendición celestial, ver `lyraBuff()`) y `prov` (Provocar, ver `provoke()`). */
var LSK={bless:{k:"bless",n:"Bendición celestial",ic:ic("bless"),col:"#ffd36a",d:"Lyra bendice al equipo: +30 % de ataque durante 3 turnos de cada uno."},prov:{k:"prov",n:"Provocar",ic:ic("taunt"),col:"#ffc840",d:"Durante 2 turnos del enemigo, sus ataques van contra Lyra y ella recibe un 30 % menos de daño. Gasta solo 1 segmento de la barra amarilla."},rev:{k:"rev",n:"Revivir",ic:ic("revive")||"🕊️",col:"#fff1a8",d:"Lyra devuelve a la vida a todos los aliados caídos con la vida completa. Gasta 3 segmentos de la barra amarilla y solo se puede usar una vez por combate."},heal:{k:"heal",n:"Luz sanadora",ic:ic("lyheal")||"💖",col:"#ff9ad0",d:"Durante 3 turnos de Lyra, su cura básica cura el triple (más o menos la mitad de la vida de cada aliado) y las pociones, ultrapociones y la magia Cura de todos curan un 40 % más. Gasta solo 1 segmento de la barra amarilla."}};
function skl(id){if(id===26){var k=kuroSk()[0];return k?HSK[k]:null}if(id===24){var k2=vSk()[0];return k2?VSK[k2]:null}if(id===25){var k3=lSk()[0];return k3?LSK[k3]:null}return null}
/* ===== ÁRBOL DE HABILIDADES DE KURO (2026-12-01, pedido del usuario) =====
 Versión 1 (2026-12-01): red de 8 brazos × 5 anillos (41 nodos), 1 punto por nivel, 3 habilidades, antes árbol de 2 ramas (S.sk[26][5], SKT). Versión 2 (2026-12-01, pedido del usuario: más grande y laberíntica): 12 brazos × 7 anillos = 84 nodos + centro, 2 PUNTOS POR NIVEL, nodos pequeños con la mitad de valor, «paredes» (`TRWALL`) y enlaces entre brazos solo en algunos sitios (hay que rodear), cada brazo con su estilo (`TRARM`). 7 habilidades repartidas por brazos distintos: 3 reales (Tajo sangrante, Estocada venenosa, Sombras; 6 puntos) y 4 «Próximamente» en gris (`soon1..4`, aún sin diseñar, no se pueden desbloquear). 2 nodos de barra amarilla (10 puntos, en el anillo exterior). Solo se puede desbloquear un nodo pegado a uno ya desbloqueado (o al centro). Se pueden DESBLOQUEAR todas las habilidades pero solo llevar EQUIPADAS 4 a la vez (`TREQ`, `S.tq[26]`). Restablecer es gratis. S.tr[id] = nodos desbloqueados (solo Kuro por ahora). Coste total ≈ 133 puntos > 80 de nivel 40: hay que elegir. */
/* ICONOS PROPIOS (2026-12-01): `ic(id)` = <img class="ic"> del icono `IC[id]` (sprites.js, hojas de Gemini); sin icono devuelve "" y se usa el emoji provisional (ver docs/arte/iconos.md). Los emojis de datos (MAT, ITEMS, MG, HSK, EQ, JOBS) se sustituyen por la imagen en un bloque tras `WOODC`; los textos de LOG no llevan icono (log usa textContent). */

var TRDF=4,TRDV=45,TRSTAT={a:["Ataque",ic("atk"),15],h:["Vida",ic("hp"),90],d:["Defensa",ic("def"),4],pc:["Prob. de crítico",ic("crit"),.5],c:["Daño crítico",ic("critdmg"),3],v:["Velocidad",ic("speed"),.5]},
 TREQ=4,TRPL=2,TRCS=6,TRCB=10, /* máx. de habilidades equipadas; puntos por nivel; coste por defecto de una habilidad y de un nodo de barra */
 /* UNA RED PROPIA POR PERSONAJE (2026-12-01, pedido del usuario: «que el diseño del laberinto sea diferente en cada personaje»). `mode`: "web" = telaraña (Kuro: brazos con enlaces entre brazos sueltos y «paredes» en los brazos); "maze" = laberinto circular (Valerius: cada anillo es un muro con huecos y solo se pasa de un anillo al siguiente por unas pocas «puertas»). `arm[brazo]` = [estadística principal, secundaria] (la secundaria sale en los anillos 3, 6, 9); `sk` = habilidades por «brazo_anillo» (soonN = aún sin diseñar, gris «Próximamente»); `bar` = nodos de barra amarilla; `cost` = coste propio de una habilidad. */
 TRCFG={
  26:{mode:"web",na:12,nr:7,cx:640,r0:120,rs:75,del:["2_7","7_7","11_7"],
   sk:{"1_3":"bleed","5_5":"shadow","8_4":"venom","3_7":"soon1","6_7":"soon2","10_6":"soon3","0_7":"soon4"},bar:{"4_7":"bar1","9_7":"bar2"},
   wall:["0_3","2_2","3_5","4_3","6_4","7_2","9_4","10_3","11_5","1_5","5_2","8_6"]}, /* «paredes»: trozos de brazo SIN camino entre el anillo r y r+1 */
  24:{mode:"maze",na:8,nr:10,cx:720,r0:110,rs:62,ex:["1_11"],
   sk:{"3_1":"ult","6_4":"cross","1_5":"quake","4_6":"soon2","7_8":"soon3","2_9":"soon4","5_10":"soon5"},bar:{"0_10":"bar1","4_10":"bar2"},cost:{ult:2}},
  25:{mode:"spiral",na:10,nr:8,cx:780,r0:100,rs:8,ex:["1_9"],entry:[0,3,6,8],brk:[8,17,26,33,41,49,58,66,74], /* ESPIRAL (Lyra): un solo camino largo que gira alrededor del centro (10 nodos por vuelta, 8 vueltas) con 9 cortes en el camino y atajos entre vueltas vecinas; al centro se entra por 4 sitios */
   sk:{"3_1":"bless","7_5":"prov","8_2":"soon1","3_4":"heal","1_5":"soon3","6_7":"rev","4_8":"soon5"},bar:{"9_8":"bar1","0_8":"bar2"},cost:{bless:2}}},
 TRG={},TR0={a:0,h:0,d:0,v:0,c:0,pc:0,seg:0};
function trN(v){return String(v).replace(".",",")}
function trBuild(id){
 var c=TRCFG[id],na=c.na,nr=c.nr,N={},E=[],A={},d,r;
 function pos(d,r){var a=d*2*Math.PI/na,R=c.mode==="spiral"?c.r0+((r-1)*na+d)*c.rs:c.r0+(r-1)*c.rs;return{x:Math.round(c.cx+R*Math.sin(a)),y:Math.round(c.cx-R*Math.cos(a))}}
 function kid(d,r){d=(d%na+na)%na;var k=d+"_"+r;return c.sk[k]||c.bar[k]||"n"+k}
 N.c={id:"c",x:c.cx,y:c.cx,ic:ic("treecenter"),t:"Inicio",d:"El centro del árbol. Desde aquí se abren todas las ramas: solo puedes desbloquear un nodo si está pegado a uno que ya tengas.",cost:0,kind:"c"};
 var CELLS=[],STT={},sm=[];for(d=0;d<na;d++)for(r=1;r<=nr;r++)if(!(c.del&&c.del.indexOf(d+"_"+r)>-1))CELLS.push([d,r]);(c.ex||[]).forEach(function(k){var p=k.split("_");CELLS.push([+p[0],+p[1]])});CELLS.forEach(function(cl){var k=cl[0]+"_"+cl[1];if(!c.sk[k]&&!c.bar[k])sm.push(k)});
 var sd=id*9301+49297,SQ=["a","h","d","v","c","pc"];sm.sort();for(var i=sm.length-1;i>0;i--){sd=(sd*9301+49297)%233280;var j=Math.floor(sd/233280*(i+1)),tt=sm[i];sm[i]=sm[j];sm[j]=tt}sm.forEach(function(k,i){STT[k]=SQ[i%6]}); /* MISMO NÚMERO DE NODOS DE CADA TIPO EN LAS TRES REDES (2026-12-02): 72 pequeños = 12 de cada estadística, repartidos al azar (siempre igual, por personaje) */
 var FD={},ks=Object.keys(STT).sort(),isF=function(k){return +k.split("_")[1]>=nr-1},fd=ks.filter(function(k){return STT[k]==="d"&&isF(k)}),nd=ks.filter(function(k){return STT[k]==="d"&&!isF(k)}),fo=ks.filter(function(k){return STT[k]!=="d"&&isF(k)}),nn=ks.filter(function(k){return STT[k]!=="d"&&!isF(k)}),a1,b1;
 while(fd.length<TRDF&&nd.length&&fo.length){a1=nd.pop();b1=fo.pop();STT[a1]=STT[b1];STT[b1]="d";fd.push(b1)}
 while(fd.length>TRDF&&nn.length){b1=fd.pop();a1=nn.pop();STT[b1]=STT[a1];STT[a1]="d"}
 fd.forEach(function(k){FD[k]=1}); /* DEFENSA FUERTE (2026-12-04, pedido del usuario): TRDF=4 de los 12 nodos de defensa se colocan en los 2 anillos de fuera (end game) y dan TRDV=45 en vez de 4 (180 + 8x4 = 212 de defensa con toda la red, una pieza legendaria); solo se intercambian tipos, siguen siendo 12 de cada */
 CELLS.forEach(function(cl){var d=cl[0],r=cl[1];
  var key=d+"_"+r,p=pos(d,r),sk=c.sk[key],br=c.bar[key],st=STT[key],i2=kid(d,r);
  if(sk&&skInfo(id,sk))N[i2]={id:i2,x:p.x,y:p.y,kind:"k",sk:sk,cost:(c.cost&&c.cost[sk])||TRCS};
  else if(sk)N[i2]={id:i2,x:p.x,y:p.y,kind:"z",ic:"🔒",t:"Habilidad por descubrir",d:"Próximamente: aquí irá una habilidad nueva de este personaje. De momento está bloqueada y no se puede desbloquear.",cost:TRCS};
  else if(br)N[i2]={id:i2,x:p.x,y:p.y,kind:"b",ic:ic("barnode"),t:"Segmento de barra amarilla",d:"+1 segmento a la barra amarilla (de 2 a "+(br==="bar1"?3:4)+" en total si los desbloqueas los dos). Más barra = más habilidades, magias y objetos seguidos. Cuesta "+TRCB+" puntos y está muy lejos del centro.",cost:TRCB};
  else N[i2]={id:i2,x:p.x,y:p.y,kind:"s",st:st,val:FD[key]?TRDV:TRSTAT[st][2],big:!!FD[key],ic:TRSTAT[st][1],t:"+"+trN(FD[key]?TRDV:TRSTAT[st][2])+" "+TRSTAT[st][0],d:FD[key]?"Mejora FUERTE de defensa, de las últimas de la red. Cuesta 1 punto.":"Mejora pequeña y fija. Cuesta 1 punto.",cost:1};
  N[i2].key=key;N[i2].dir=d;N[i2].ring=r});
 Object.keys(N).forEach(function(k){A[k]=[]});
 function add(a,b){if(!A[a]||!A[b])return;E.push([a,b]);A[a].push(b);A[b].push(a)}
 for(d=0;d<na;d++){if(!c.entry||c.entry.indexOf(d)>-1)add("c",kid(d,1));for(r=1;r<=nr;r++){
  if(c.mode==="spiral"){var ix=(r-1)*na+d;if(c.brk.indexOf(ix)<0){if(d<na-1)add(kid(d,r),kid(d+1,r));else if(r<nr)add(kid(d,r),kid(0,r+1))}if(r<nr&&[1,6].indexOf((d*7+r*3)%10)>-1)add(kid(d,r),kid(d,r+1))}
  else if(c.mode==="web"){if(r<nr&&c.wall.indexOf(d+"_"+r)<0)add(kid(d,r),kid(d,r+1));if((d*5+r*3)%7<3)add(kid(d,r),kid(d+1,r))}
  else{if(!((d+r*3)%na===0||(d+r*5)%na===na/2))add(kid(d,r),kid(d+1,r)); /* muro del anillo: 2 huecos por anillo */
   var m=(d*3+r*2+r*r)%na;if(r<nr&&(m===3||m===4||m===7))add(kid(d,r),kid(d,r+1))}}} /* puertas entre anillos */
 (c.ex||[]).forEach(function(k){var p=k.split("_");add(kid(+p[0],+p[1]),kid(+p[0],+p[1]-1))});
 function reach(){var D={c:0},q=["c"],x;while(q.length){x=q.shift();if(N[x].kind==="z")continue;A[x].forEach(function(y){if(!(y in D)){D[y]=1;q.push(y)}})}return D}
 var D=reach(),un;while((un=Object.keys(N).filter(function(k){return !(k in D)}).sort())[0]){ /* seguridad: las habilidades «Próximamente» (grises) no se pueden atravesar; si algún nodo queda aislado detrás de una o sin camino, se abre una puerta hasta uno ya alcanzado */
  var n0=N[un[0]],cand=[kid(n0.dir,n0.ring-1),kid(n0.dir,n0.ring+1),kid(n0.dir-1,n0.ring),kid(n0.dir+1,n0.ring)].filter(function(k){return N[k]&&N[k].kind!=="z"&&(k in D)&&!(c.mode==="spiral"&&Math.abs(N[k].dir-n0.dir)>1)});
  if(!cand.length)break;add(un[0],cand[0]);D=reach()}
 TRG[id]={N:N,E:E,A:A,cx:c.cx}}
Object.keys(TRCFG).forEach(function(k){trBuild(+k)});
function trL(id){return(S.tr&&S.tr[id])||[]}
function trHas(id,n){return trL(id).indexOf(n)>-1}
function trSpent(id){var N=TRG[id].N;return trL(id).reduce(function(s,n){return s+(N[n]?N[n].cost:0)},0)}
function trPts(id){return((S.own[id]&&S.own[id].lv)||1)*TRPL-trSpent(id)}
function trAvail(id,n){var g=TRG[id];return !!g&&!!g.N[n]&&n!=="c"&&!trHas(id,n)&&g.A[n].some(function(m){return m==="c"||trHas(id,m)})}
function trNeed(id,n){var N=TRG[id]&&TRG[id].N[n];return N&&N.kind==="k"&&(N.sk==="rev"||N.sk==="quake")&&trBonus(id).seg<1?"Para esta habilidad necesitas 3 segmentos de barra amarilla. Desbloquea primero un segmento extra de barra en el árbol (los nodos de barra, muy lejos del centro).":""} /* requisito de una habilidad (2026-12-04): Revivir y Espada sísmica gastan 3 segmentos, así que no se puede desbloquear sin algún nodo de barra */
function trCan(id,n){return trAvail(id,n)&&TRG[id].N[n].kind!=="z"&&!trNeed(id,n)&&trPts(id)>=TRG[id].N[n].cost}
/* ¿Algún personaje tiene puntos y un nodo que pueda comprar ya? Ilumina «Habilidades» (y «Personajes»). */
function trAnyCan(){return Object.keys(S.own).some(function(k){var id=+k,g=TRG[id];return!!g&&trPts(id)>0&&Object.keys(g.N).some(function(n){return trCan(id,n)})})}
/* Brilla solo con puntos NUEVOS: `S.skSeen` = puntos libres cuando el jugador miró Habilidades; si gasta, baja; si gana más, vuelve a brillar. */
function trTotal(){return Object.keys(S.own).reduce(function(s,k){return s+(TRG[+k]?Math.max(0,trPts(+k)):0)},0)}
function trGlow(){var t=trTotal();if(!$("p-sk").hidden||t<S.skSeen)S.skSeen=t;return trAnyCan()&&t>S.skSeen}
var trCache={};
function trBonus(id){
 if(!TRG[id])return TR0;var l=trL(id),k=l.join(","),c=trCache[id];if(c&&c.k===k)return c.v;
 var v={a:0,h:0,d:0,v:0,c:0,pc:0,seg:0},N=TRG[id].N;l.forEach(function(n){var x=N[n];if(!x)return;if(x.kind==="s")v[x.st]+=x.val;else if(x.kind==="b")v.seg++});
 trCache[id]={k:k,v:v};return v}
function ybMax(id){return 1+.5*trBonus(id).seg} /* barra amarilla: 1 = 2 segmentos; cada nodo de barra suma medio (1 segmento) */
function skInfo(id,k){return id===26?HSK[k]:id===24?VSK[k]:id===25?LSK[k]:null} /* ficha de una habilidad de la red (nombre n, icono ic, color col, texto d) */
function trLearned(id){var t=id===26?HSK:id===24?VSK:LSK;return Object.keys(t).filter(function(k){return trHas(id,k)})} /* desbloqueadas en el árbol */
function eqSk(id){return((S.tq&&S.tq[id])||[]).filter(function(k){return trHas(id,k)}).slice(0,TREQ)} /* EQUIPADAS (máx. TREQ): las que salen en combate */
function kuroLearned(){return trLearned(26)}
function kuroSk(){return eqSk(26)}
function vSk(){return eqSk(24)}
function lSk(){return eqSk(25)}
function trEquip(id,k){var l=eqSk(id);if(!trHas(id,k)||l.indexOf(k)>-1||l.length>=TREQ)return;S.tq[id]=l.concat([k]);dirty=true;skKey="";save();render()}
/* ELEGIR HABILIDAD DESDE EL HUECO (2026-12-02, pedido del usuario): tocar un hueco libre de «Equipadas» abre la lista de las desbloqueadas sin equipar (antes había que buscar el nodo en el árbol y pulsar «Equipar»); tocar una equipada pide confirmación Sí/No antes de quitarla. */
function skPick(id){
 var eqs=eqSk(id),l=trLearned(id).filter(function(k){return eqs.indexOf(k)<0});if(!l.length||eqs.length>=TREQ||document.querySelector(".ovl"))return;
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win long"><h2>🎯 Elegir habilidad</h2><div class="dim">Toca la que quieras equipar ('+eqs.length+'/'+TREQ+'):</div>'+l.map(function(k){var i=skInfo(id,k);return '<button class="btn" data-k="'+k+'" style="display:block;width:100%;text-align:left;margin:4px 0;border-color:'+i.col+'"><b>'+i.ic+' '+i.n+'</b><br><small class="dim">'+i.d+'</small></button>'}).join("")+'<p style="text-align:center"><button class="btn" data-k="">Cancelar</button></p></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b&&e.target!==o)return;o.remove();if(b&&b.dataset.k)trEquip(id,b.dataset.k)});document.body.appendChild(o)}
function skAskDel(id,k){
 if(document.querySelector(".ovl"))return;var i=skInfo(id,k),o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+i.ic+' '+i.n+'</h2><p>¿Quitar esta habilidad de las equipadas?</p><p class="dim">Sigue desbloqueada: podrás volver a equiparla cuando quieras.</p><p style="text-align:center"><button class="btn" data-y="1">Sí, quitar</button> <button class="btn" data-y="0">No</button></p></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b&&e.target!==o)return;o.remove();if(b&&b.dataset.y==="1")trUnequip(id,k)});document.body.appendChild(o)}
function trUnequip(id,k){S.tq[id]=eqSk(id).filter(function(x){return x!==k});if(CQ[id]&&CQ[id].t==="skill"&&CQ[id].s===k)delete CQ[id];dirty=true;skKey="";save();render()}
function trUnlock(id,n){
 var N=TRG[id].N[n];if(!trCan(id,n))return;(S.tr[id]=S.tr[id]||[]).push(n);if(N.kind==="k"&&eqSk(id).length<TREQ)S.tq[id]=eqSk(id).concat([N.sk]);dirty=true;skKey="";mgKey="";initHP();
 log(CH[id][0]+" desbloquea "+(N.kind==="k"?skInfo(id,N.sk).n:N.t)+".");save();render()}
function trCost(id,p){var c=0;p.forEach(function(n){c+=TRG[id].N[n].cost});return c}
function trGo(id,n){ /* CAMINO RÁPIDO: desbloquea el camino más corto hasta `n`; si no llegan los puntos, avanza lo máximo posible (parcial) */
 var p=trPath(id,n),N=TRG[id].N[n],pts=trPts(id),full,done=[],c=0;if(!p||!p.length||trNeed(id,n))return;
 p.forEach(function(x){var k=TRG[id].N[x].cost;if(c+k<=pts&&done.length===p.indexOf(x)){c+=k;done.push(x)}});if(!done.length)return;full=done.length===p.length;
 done.forEach(function(x){(S.tr[id]=S.tr[id]||[]).push(x)});if(full&&N.kind==="k"&&eqSk(id).length<TREQ)S.tq[id]=eqSk(id).concat([N.sk]);dirty=true;skKey="";mgKey="";initHP();
 log(full?CH[id][0]+" desbloquea "+(N.kind==="k"?skInfo(id,N.sk).n:N.t)+" ("+p.length+" nodos, "+c+" puntos).":CH[id][0]+" avanza "+done.length+" nodos hacia "+(N.kind==="k"?skInfo(id,N.sk).n:N.t)+" (faltan "+(p.length-done.length)+" nodos).");save();render()}
function trReset(id){S.tr[id]=[];S.tq[id]=[];if(CQ[id]&&CQ[id].t==="skill")delete CQ[id];dirty=true;skKey="";mgKey="";initHP();log("Árbol de "+CH[id][0]+" restablecido: recuperas todos los puntos.");save();render()}
function trPath(id,k){ /* camino más corto del centro a la habilidad k pasando solo por nodos pequeños; devuelve los nodos que faltan por desbloquear (o null) */
 var G=TRG[id],prev={c:null},q=["c"],path=[],m,x;
 while(q.length){x=q.shift();if(x===k)break;G.A[x].forEach(function(y){if(!(y in prev)&&(G.N[y].kind==="s"||y===k||trHas(id,y))){prev[y]=x;q.push(y)}})}
 if(!(k in prev))return null;for(m=k;m&&m!=="c";m=prev[m])if(!trHas(id,m))path.unshift(m);return path}
function trBuy(id,ks){ks.forEach(function(k){var p=trPath(id,k),cost=0;if(!p)return;p.forEach(function(n){cost+=TRG[id].N[n].cost});if(trPts(id)<cost)return;p.forEach(function(n){S.tr[id].push(n)});if(eqSk(id).length<TREQ)S.tq[id]=eqSk(id).concat([k])})} /* desbloquea, si llegan los puntos, el camino y la habilidad */
function trMigrate(){ /* Kuro: red nueva de 12 brazos (2026-12-01, `trV`=2): se devuelven todos los puntos y se vuelven a desbloquear, si llegan, el camino y las habilidades que ya tenías (también la elegida con el árbol viejo, S.sk[26][5]) */
 if(!S.tr||typeof S.tr!=="object"||Array.isArray(S.tr))S.tr={};if(!S.tq||typeof S.tq!=="object"||Array.isArray(S.tq))S.tq={};
 trInit24();trInit25();
 if(S.trV===2)return;S.trV=2;
 var old=(S.tr[26]||[]).filter(function(n){return HSK[n]}),ch=S.sk&&S.sk[26]&&S.sk[26][5],had=!!(S.tr[26]&&S.tr[26].length);
 if(!old.length&&HSK[ch]&&S.own[26]){old=[ch];had=true}
 S.tr[26]=[];S.tq[26]=[];if(!S.own[26])return;
 trBuy(26,old);if(had)S.trNew=1}
function trInit25(){ /* Lyra (2026-12-01): igual que Valerius: se le desbloquea la Bendición (2 puntos) y, si ya tenía Nv ≥ 10, también Provocar si llegan los puntos */
 if(!S.own[25]||S.trV25)return;S.trV25=1;if(!S.tr)S.tr={};if(!S.tq)S.tq={};S.tr[25]=[];S.tq[25]=[];
 trBuy(25,(S.own[25].lv||1)>=10?["bless","prov"]:["bless"])}
function trInit24(){ /* Valerius (2026-12-01): al tener red propia, sus habilidades dejan de venir «gratis»; la primera vez se le desbloquea el Ataque final (cuesta 2 puntos, pegado al centro) y, si ya tenía nivel 10, también el Golpe quebrantador si llegan los puntos */
 if(!S.own[24]||S.trVal)return;S.trVal=1;if(!S.tr)S.tr={};if(!S.tq)S.tq={};S.tr[24]=[];S.tq[24]=[];
 trBuy(24,(S.own[24].lv||1)>=10?["ult","cross"]:["ult"])}
/* PROVOCAR (Lyra, Nv PRLV; 2026-12-01): durante PRT turnos del enemigo sus ataques van contra Lyra y ella recibe x PRRED de daño. PROV = turnos que quedan; PVA = true mientras dura un turno enemigo provocado. */
var REVU=false; /* REVIVIR (Lyra, 2026-12-04): REVU = ya se usó en este combate (una vez por combate; se guarda con la pelea y se limpia en `spawn`) */
var PRT=2,PRRED=.7,PROV=0,PVA=false,PRSK={n:LSK.prov.n,d:LSK.prov.d};
function provOk(id){return id===25&&!!S.own[25]&&lSk().indexOf("prov")>-1}
function revCan(id){return id===25&&alive(25)&&!REVU&&team().some(function(i){return !alive(i)&&!DTX[i]})}
function revive(id,done){
 var dead=team().filter(function(i){return !alive(i)&&!DTX[i]}),g=gen,el=elOf(id);REVU=true;
 function apply(){dead.forEach(function(i){AH[i]=mhp(i);TGA[i]=0;delete CQ[i]});render()}
 log(CH[id][0]+" usa Revivir: "+dead.map(function(i){return CH[i][0].split(" ")[0]}).join(" y ")+" vuelve"+(dead.length>1?"n":"")+" a la vida con la vida completa.");
 if(hdn()||!el){apply();done();return}
 var vp=el.querySelector(".vp"),z=zf(el),from=C(el),fy=from.y+el.offsetHeight/2-4,col="#fff1a8",cur;el._ly=true;actFx(el,1700);
 mk("skill",(ic("revive")||"🕊️")+" Revivir",{x:Math.max(70,from.x),y:from.y-85},col,1500);
 A(vp,[{transform:"none"},{transform:"translateY(-18px)",offset:.5},{transform:"none"}],500);
 cur=lyPose(el,vp,LY.buff);dustAt(from.x,fy,8,z*1.2);lyRing(from.x,fy,z*2,1);lyGlow(from.x,fy-55*z,120*z,170*z,900,.3,1);skRing(from.x,fy,2.4,col,700);
 ST(function(){if(g!==gen)return;dead.forEach(function(i){var te=elOf(i);if(!te)return;var tp=C(te);lyGlow(tp.x,tp.y,110*z,170*z,800,.3,1);skRing(tp.x,tp.y+20,2,col,600);plusFx(tp.x,tp.y-30,24);mk("fxp","🕊️ ¡Revive!",{x:tp.x,y:tp.y-60},col,1000);A(te,[{filter:"none"},{filter:"drop-shadow(0 0 14px "+col+") brightness(1.5)"},{filter:"none"}],800)});apply();buzz([30,30,60])},650);
 ST(function(){if(cur)cur.remove();vp.style.visibility="";lyEnd(el,vp);if(done)done()},1500)}
function lKey(s){var l=lSk();if(s&&l.indexOf(s)>-1)return s;return l.indexOf("bless")>-1?"bless":l[0]||null} /* Lyra: habilidad que se lanzaría con la orden `s` ("" = la Bendición si la lleva, si no la primera equipada) */
function skName(id,k){return id===25?(LSK[lKey(k)]||{n:"Habilidad"}).n:id===24?(VSK[vKey(k)]||{n:"Habilidad"}).n:id===26?(HSK[kKey(k)]||{n:"Habilidad"}).n:skl(id).n}
function provoke(id,done){
 PROV=PRT;log(CH[id][0]+" usa Provocar: el enemigo irá a por ella en sus "+PRT+" siguientes turnos.");
 var el=elOf(id);if(hdn()||!el){done();return}
 var vp=el.querySelector(".vp"),z=zf(el),from=C(el),fy=from.y+el.offsetHeight/2-4,col="#ffc840",cur;el._ly=true;actFx(el,1200);
 mk("skill","🛡️ Provocar",{x:Math.max(70,from.x),y:from.y-85},col,1300);
 A(vp,[{transform:"none"},{transform:"translateY(-24px)",offset:.55},{transform:"translateY(0) scale(1.06,.9)",offset:.8},{transform:"none"}],420);
 ST(function(){if(!el.isConnected)return;cur=lyPose(el,vp,LY.buff);dustAt(from.x,fy,9,z*1.2);lyRing(from.x,fy,z*1.8,1);lyGlow(from.x,fy-55*z,110*z,160*z,700,.25,1);skRing(from.x,fy,2.2,col,600);
  A($("arena"),[{translate:"0 0"},{translate:"-5px 3px"},{translate:"5px -3px"},{translate:"-3px 1px"},{translate:"0 0"}],300);buzz([30,30,50])},400);
 ST(function(){var f=C(TF());mk("ring","",f,"#ff5a4a",560);mk("fxp","❗",{x:f.x,y:Math.max(50,f.y-80)},"#ff5a4a",800);A($("foe"),[{filter:"none"},{filter:"drop-shadow(0 0 14px #ff3a2a) brightness(1.25)"},{filter:"none"}],600)},620);
 ST(function(){if(cur)cur.remove();vp.style.visibility="";lyEnd(el,vp);if(done)done()},1150)}
/* GOLPE QUEBRANTADOR (Valerius, se desbloquea en su red; 2026-12-01, elegido por el usuario entre 4 ideas; usa el icono y la animación de «Tajo en cruz»): dos cortes violeta en X que hacen XRM veces el daño de su ataque normal y ROMPEN la defensa del enemigo: durante BRT turnos del enemigo (TE().BRK = los que quedan) su defensa BAJA un BRKD=75 % (se multiplica su defensa por 0,25 antes de calcular la reducción de daño) y TODO el equipo le hace más daño directo (no afecta a sangrado ni veneno). Gasta la barra amarilla entera. */
var XRM=1.5,BRT=3,BRKD=.75,XRCOL="#a58bff",XRSK={n:VSK.cross.n,d:VSK.cross.d};
function crossOk(id){return id===24&&!!S.own[24]&&vSk().indexOf("cross")>-1}
function vKey(s){var l=vSk();if(s&&l.indexOf(s)>-1)return s;return l.indexOf("ult")>-1?"ult":l[0]||null} /* Valerius: habilidad que se lanzaría con la orden `s` ("" = el Ataque final si lo lleva equipado, si no la primera equipada) */
function xCut(x,y,ang){var e=fxEl("xcut",x,y);A(e,[{transform:"rotate("+ang+"deg) scaleX(0)",opacity:1},{transform:"rotate("+ang+"deg) scaleX(1)",opacity:1,offset:.35},{transform:"rotate("+ang+"deg) scaleX(1.08)",opacity:0}],420,{fill:"forwards"});ST(function(){e.remove()},460)}
function crossCut(id,done){
 var el=elOf(id),raw=st(id).atk*3*bm(id),d=raw*XRM*(1-foeRed(id));
 function brk(){TE().BRK=BRT;log("¡Defensa rota! La defensa del enemigo baja un 75 % durante "+BRT+" turnos suyos.")}
 log(CH[id][0]+" usa "+XRSK.n+".");
 if(hdn()||!el){dealFoe(d);brk();done();return}
 var from=C(el),to=C(TF()),dx=Math.max(60,to.x-from.x-70-reach()),vp=el.querySelector(".vp"),col=XRCOL,N0={transform:"none"},cx=to.x-20,cy=to.y,z=zf(el),P=560; /* P = carga antes de salir (como las habilidades de Kuro) */
 actFx(el,1150+P);
 skCharge(el,z,col,"cross",P,XRSK.n);
 vp.style.filter="drop-shadow(0 0 3px "+col+")";A(vp,[{filter:"drop-shadow(0 0 2px "+col+")"},{filter:"drop-shadow(0 0 14px "+col+") brightness(1.35)"}],P,{fill:"forwards",easing:"ease-in"});
 A(el,[{transform:"translate(0,0)"},{transform:"translate(-1.5px,1px)",offset:.2},{transform:"translate(1.5px,1px)",offset:.4},{transform:"translate(-2px,2px)",offset:.6},{transform:"translate(2px,2px)",offset:.8},{transform:"translate(0,2px)"}],P);
 ST(function(){vp.getAnimations().forEach(function(x){x.cancel()});vp.style.filter="";dust(el,5);trail(el,0,260,col);[60,120,190].forEach(function(t){ST(function(){dust(el,2)},t)});
  A(el,[N0,{transform:"translateX("+dx+"px)",offset:.3},{transform:"translateX("+dx+"px)",offset:.82},N0],1000)},P);
 ST(function(){vp.src=VIMG.atk;A(vp,[{transform:"rotate(0)"},{transform:"rotate(-16deg)",offset:.5},{transform:"rotate(0)"}],300,{easing:"ease-in-out"});
  xCut(cx,cy,38);mk("ring","",{x:cx,y:cy},col,380);hitFoe(d*.5,"lunge",col,"✦");foeKnock(10);buzz(30)},P+330);
 ST(function(){vp.src=VIMG.atk2;A(vp,[{transform:"rotate(0)"},{transform:"rotate(14deg)",offset:.5},{transform:"rotate(0)"}],300,{easing:"ease-in-out"});
  xCut(cx,cy,-38);var gl=fxEl("hglow",cx,cy,"width:"+150*z+"px;height:"+110*z+"px");A(gl,[{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1.3)"}],520,{fill:"forwards"});ST(function(){gl.remove()},560);
  mk("ring","",{x:cx,y:cy},"#ffffff",420);ST(function(){mk("ring","",{x:cx,y:cy},col,520)},80);sparks(cx,cy,20,"#b99aff");
  A($("arena"),[{translate:"0 0"},{translate:"-6px 3px"},{translate:"6px -3px"},{translate:"-4px 2px"},{translate:"0 0"}],300);buzz([40,30,60]);
  hitFoe(d*.5,"dash",col,"✦");foeKnock(18);if(TE().hp>0){brk();mk("fxp",(ic("defbreak")||"💢")+" ¡Defensa rota!",{x:to.x,y:Math.max(50,to.y-85)},col,1000)}},P+580);
 ST(function(){vp.src=VIMG.idle},P+920);
 ST(done,P+1050)}
