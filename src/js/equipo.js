// Piezas de equipo, estadísticas al azar, poder, subir de nivel, destruir y mochila. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* PIEZAS DE EQUIPO ÚNICAS (2026-11-29). EQ[id]=[nombre,tipo,icono,rareza,nivel de armamento] es solo la plantilla. Cada pieza real es {u:id único,t:plantilla,l:nivel de armamento,s:[[stat,valor],...]}.
   - STAT FIJA (SLF, sin azar): no se guarda, se calcula con fixedVal(p) = FLAT[stat][rareza] × 1,1^(nivel−30). FLAT son los valores a nivel 30; la misma curva ×1,1 por nivel que los personajes, así el set pesa lo mismo (8 %…55 % del personaje según rareza) a cualquier nivel.
   - STATS AL AZAR (p.s): salen de SLP (sin repetir) dentro del rango de la rareza; las planas NO escalan con el nivel (2026-12-04; antes sí) y valen RNDF (la mitad del valor de nivel 30). Nº de stats por rareza: NST (común y poco común solo la fija).
   Stats: a=ataque, h=vida, d=defensa (planos), pa=% ataque (solo arma), ph=% vida, c=% daño crítico, v=velocidad (solo botas). Al añadir stats nuevas: SN, SLP, rangos y eqBonus. El nivel de armamento es FIJO: cada pieza es de un nivel y se queda así (no sube con experiencia ni luchando). Más adelante habrá mejoras +1…+5 (con objetos, dinero o piedras de mejora que saldrán de destruir equipo sobrante). */
var NST=[1,1,2,3,4],LREF=30,
 SLF={arma:"a",baston:"a",casco:"d",peto:"h",piernas:"d",botas:"h",guantes:"a",anillo:"a",colgante:"h",pendientes:"a"},
 SLP={arma:["pa","c","pc","v","h","d"],baston:["pa","sa","h","d","ph"],casco:["h","ph","c"],peto:["d","ph","c"],piernas:["h","ph","c"],botas:["d","v","ph","c"],guantes:["c","pc","d","h","ph","sa"],anillo:["c","pc","h","d","ph","sa"],colgante:["c","pc","ph","d","a","sa"],pendientes:["c","pc","h","d","ph","sa"]},
 SN={sa:"Sanación",a:"Ataque",h:"Vida",d:"Defensa",pa:"% Ataque",ph:"% Vida",c:"Daño crítico",pc:"Prob. crítico",v:"Velocidad"},
 FLAT={a:[18,30,45,67,97],h:[105,175,264,397,571],d:[14,22,35,55,45]}, /* 2026-11-29: el equipo pesa más (set completo ≈ 12/20/30/45/65 % según rareza; antes 8/12/20/35/55) */
 PCT={pa:[0,0,[3,6],[5,9],[8,14]],ph:[0,0,[3,6],[5,9],[8,14]],c:[0,0,[5,10],[8,15],[12,25]],pc:[0,0,[2,4],[3,6],[5,9]],v:[0,0,[2,4],[3,6],[5,9]],sa:[0,0,[4,8],[7,12],[10,18]]},RNDF=.5;
/* STATS AL AZAR (sorteo): cada hueco (stat 1, 2, 3…) se sortea por separado con la MISMA tabla de probabilidades en todas las rarezas: las «especiales» (RP) con su probabilidad fija y las «normales» (a, h, d: planas, las malas) se reparten el resto. La rareza solo cambia el valor y el nº de huecos. Las stats se pueden repetir y la fija del tipo también puede salir al azar. ORD = orden fijo en que se muestran las stats en TODOS los paneles. */
var RP={ph:.15,c:.12,v:.06,pc:.06,pa:.06,sa:.10},ORD=["a","h","d","pa","ph","pc","c","v","sa"];
/* SANACIÓN (`sa`, %; 2026-12-02, nombre elegido por el usuario): sube lo que cura Lyra (cada cura = ataque·LYK·(1+sa/100) a cada aliado, ver `lyHeal`). Solo AL AZAR (PCT.sa), en anillos, colgantes, pendientes, guantes y bastones. La stat FIJA del bastón es el ATAQUE (`SLF.baston`; antes, el mismo día, era la sanación). `tk(t)` = «tipo con clase»: bastón o el tipo normal. */
function tk(t){return WSTAFF[t]?"baston":EQ[t][1]}
function lvF(l){return l<LREF?l/LREF:Math.pow(1.1,l-LREF)} /* 2026-11-29: por debajo de nivel 30 las piezas suben en LINEA (nivel/30): la de nivel 10 da 1/3 de la de nivel 30 (antes 0,15, casi nada) */
function fixedVal(p){var e=EQ[p.t];return Math.max(1,Math.round(FLAT[SLF[tk(p.t)]][e[3]]*lvF(p.l)))}
function pstats(p){return[[SLF[tk(p.t)],fixedVal(p)]].concat(p.s.slice().sort(function(a,b){return ORD.indexOf(a[0])-ORD.indexOf(b[0])}))}
function statRange(k,r,l){var p=PCT[k];if(p){var x=p[r]||p[2];return[x[0],x[1]]}var mx=FLAT[k][r]*RNDF;return[Math.max(1,Math.round(mx*.7)),Math.max(1,Math.round(mx))]}
function rollStat(k,r,l){var g=statRange(k,r,l);return Math.round(g[0]+Math.random()*(g[1]-g[0]))}
function sPool(ty){var f=SLF[ty],a=SLP[ty].slice();if(a.indexOf(f)<0)a.push(f);return a}
/* Cada hueco al azar (stat 1, stat 2…) se sortea por SEPARADO y empezando de cero, con la misma tabla de probabilidades en todas las rarezas (RP las especiales; las planas a, h, d se reparten lo que queda). Se pueden repetir. */
function slotQ(ty){var pool=sPool(ty),q={},tot=0,cs=pool.filter(function(k){return!RP[k]});
 pool.forEach(function(k){if(RP[k]){q[k]=RP[k];tot+=RP[k]}});cs.forEach(function(k){q[k]=(1-tot)/cs.length});return q}
function pickStats(ty,m){var q=slotQ(ty),ks=Object.keys(q),out=[],i,j,x;
 for(i=0;i<m;i++){x=Math.random();for(j=0;j<ks.length-1;j++){x-=q[ks[j]];if(x<0)break}out.push(ks[j])}return out}
function rollPiece(t,lv){
 var e=EQ[t],r=e[3],ty=tk(t),l=lv||e[4],st=pickStats(ty,NST[r]-1).map(function(k){return[k,rollStat(k,r,l)]});
 st.sort(function(a,b){return ORD.indexOf(a[0])-ORD.indexOf(b[0])});
 return{u:++S.nu,t:t,l:l,s:st,n:1}} /* n:1 = pieza NUEVA (sin ver); se quita al tocarla o equiparla */
function legacyQ(){ /* la misión antigua «Cazador de la selva» (selva1) ya no existe: si estaba completada sin recoger, se paga ahora */
 var o=S.q&&S.q.selva1;if(!o)return;
 if(o.st===2){S.gil+=1000;S.cry+=3;var ids=Object.keys(EQ).filter(function(k){return EQ[k][4]<=QLVMAX&&!EQ[k][5]&&!CRAFTED[k]});S.bag.push(rollPiece(ids[Math.floor(Math.random()*ids.length)]))}
 delete S.q.selva1}
function eqMigrate(){
 var nb=[],old=S.bag;S.nu=S.nu||0;
 function fix(p){if(p&&p.t==="baston_selva")p.t="baston_roble"; /* Bastón de la Selva QUITADO (2026-12-02, repetía al de roble): las piezas guardadas pasan a Bastón de roble con sus stats */if(!p||typeof p!=="object"||!EQ[p.t]||!Array.isArray(p.s))return null;if(p.l===undefined){p.l=EQ[p.t][4];p.s=p.s.slice(1)}
  var rg=RLV[EQ[p.t][3]],nl=Math.min(rg[1],Math.max(rg[0],p.l)); /* nivel fuera del rango de su rareza (2026-11-30): se lleva al rango y las stats planas se reescalan */
  p.l=nl;p.s=p.s.map(function(x){return(x[0]==="a"||x[0]==="h"||x[0]==="d")?[x[0],Math.min(x[1],statRange(x[0],EQ[p.t][3],nl)[1])]:x}); /* 2026-12-04: las stats planas al azar YA NO suben con el nivel (valor fijo por rareza); las piezas viejas con valores inflados se recortan al máximo de su rareza */
  var need=NST[EQ[p.t][3]]-1-p.s.length; /* REPARACIÓN (2026-12-01): una pieza guardada cuando su plantilla era de menor rareza (p. ej. los escalones de Orin, que pasaron de verde a azul) se queda sin las stats al azar que le tocan: se le sortean ahora (con su rareza y nivel) */
  if(need>0){pickStats(tk(p.t),need).forEach(function(k){p.s.push([k,rollStat(k,EQ[p.t][3],p.l)])});p.s.sort(function(a,b){return ORD.indexOf(a[0])-ORD.indexOf(b[0])})}
  return p}
 if(Array.isArray(old))old.forEach(function(p){p=fix(p);if(p)nb.push(p)});
 else if(old&&typeof old==="object")Object.keys(old).forEach(function(id){var n=+old[id]||0,i;if(EQ[id])for(i=0;i<n;i++)nb.push(rollPiece(id))});
 S.bag=nb;
 Object.keys(S.eq).forEach(function(k){var p=S.eq[k];if(typeof p==="string"&&EQ[p])p=rollPiece(p);p=fix(p);if(p)S.eq[k]=p;else delete S.eq[k]});
 Object.keys(S.eqc).forEach(function(id){var m=S.eqc[id];Object.keys(m).forEach(function(k){var p=m[k];if(typeof p==='string'&&EQ[p])p=rollPiece(p);p=fix(p);if(p)m[k]=p;else delete m[k]})});
 giveStaff()}
function stLine(x){var k=x[0],v=x[1];return(k==="pa"||k==="ph"||k==="c"||k==="pc"||k==="sa"?"+"+v+"% ":"+"+v+" ")+(k==="pa"?"Ataque":k==="ph"?"Vida":SN[k])}
function eqStat(p){return pstats(p).map(stLine).join(" · ")}
function pcHtml(p){return'<div class="dim">Nivel de armamento <b>'+p.l+'</b> <span class="dim">(máx. '+RLV[EQ[p.t][3]][1]+')</span></div>'+pstats(p).map(function(x,i){return '<div>'+(i?'':'★ ')+stLine(x)+(i?'':' <span class="dim">(fija)</span>')+'</div>'}).join("")}
function tplTxt(t){var e=EQ[t],n=NST[e[3]]-1;return"Nivel "+e[4]+" (máx. "+RLV[e[3]][1]+") · Fija: "+stLine([SLF[tk(t)],fixedVal({t:t,l:e[4]})])+(n?" · +"+n+" stat"+(n>1?"s":"")+" al azar":"")}
function rngTxt(k,r,l){var g=statRange(k,r,l);return"+"+(g[0]===g[1]?g[0]:g[0]+"-"+g[1])+(k==="pa"||k==="ph"||k==="c"||k==="pc"||k==="sa"?" %":"")}
function probTxt(t){var e=EQ[t],r=e[3],ty=tk(t),fx=SLF[ty],n=NST[r]-1,pool=sPool(ty),pr=slotQ(ty);
 var h='<div><b>Stat fija:</b> '+stLine([fx,fixedVal({t:t,l:e[4]})])+' (siempre igual)</div>';
 if(n<1)return h+'<div class="dim">Esta pieza solo lleva su stat fija: no tiene stats al azar.</div>';
 h+='<div class="dim">Lleva '+n+' stat'+(n>1?'s':'')+' al azar, que se sortean por separado y pueden repetirse (incluso coincidir con la fija). Probabilidad de cada stat en cada hueco:</div>';
 ORD.forEach(function(k){var nm=k==="pa"?"% Ataque":k==="ph"?"% Vida":SN[k];
  if(pool.indexOf(k)<0){h+='<div class="crpr off"><span>'+nm+'</span><b>—</b><span class="dim">no sale</span></div>';return}
  var q=pr[k]*100;h+='<div class="crpr"><span>'+nm+(k===fx?" <small>(como la fija)</small>":"")+'</span><b>'+(Math.round(q*10)/10).toString().replace('.',',')+' %</b><span class="dim">'+rngTxt(k,r,e[4])+'</span></div>'});
 return h}
/* PIEZA NUEVA Y MEJOR (2026-11-30): en la Mochila, una pieza recién conseguida (`p.n`) solo se marca «⬆ NUEVO» si además MEJORA al equipo (puntuación `eqScore` > la actual al ponérsela en su hueco; en anillos, probando los dos). Si es peor, no se marca nada. */
/* EQUIPO POR PERSONAJE (2026-12-02, idea del usuario): cada personaje tiene sus 10 huecos. Kuro en `S.eq`; Valerius (24) y Lyra (25) en `S.eqc[id]` (antes: solo el protagonista llevaba equipo). Las piezas son COMPARTIDAS: una pieza está en la Mochila o en UN solo personaje, y se pasa de uno a otro sin gastar nada. Solo el arma tiene clase: espada (katanas; Kuro y Valerius) o bastón (Lyra y futuros con bastón), ver `wcl`/`CWC`. */
var WSTAFF={baston_ent:1,baston_roble:1,baston_colmillo:1,baston_alfa:1,baston_bestia:1,baston_dr1:1,baston_dr2:1,baston_dr3:1},CWC={26:"espada",24:"espada",25:"baston"},WCN={espada:"espada",baston:"bastón"},EQC=[26,24,25],invChar=26;
function wcl(t){return WSTAFF[t]?"baston":"espada"}
function canUse(id,p){return EQ[p.t][1]!=="arma"||wcl(p.t)===(CWC[id]||"espada")}
function tyName(t){var e=EQ[t];return e[1]==="arma"?"Arma ("+WCN[wcl(t)]+")":TN[e[1]]}
function EQM(id){if(id===26||id===undefined)return S.eq;return S.eqc[id]||(S.eqc[id]={})}
function shn(id){return CH[id][0].split(" ")[0]}
function giveStaff(){if(!S.own[25])return;var m=EQM(25);if(m.arma)return;if(S.bag.some(function(p){return wcl(p.t)==="baston"&&EQ[p.t][1]==="arma"}))return;m.arma=rollPiece("baston_ent")}
function eqScore(id){id=id===undefined?26:id;var s=st(id),L=foeOf(S.stage).lv;return s.atk*(id===25?1+s.sa/100:1+s.cr/100*(1+s.cd/100))*s.hp/(1-dred(s.def,L))*s.vel}
function lyHeal(){var s=st(25);return s.atk*LYK*(1+s.sa/100)*(LYH>0?LYHM:1)} /* lo que cura Lyra a CADA aliado en una cura (la Plegaria curativa es su ataque básico, repartido en 3 pulsos) */
function eqBetter(p,id){if(id===undefined)return EQC.some(function(c){return S.own[c]&&canUse(c,p)&&eqBetter(p,c)});
 var m=EQM(id),ty=EQ[p.t][1],ss=ty==="anillo"?["anillo1","anillo2"]:[ty],base=eqScore(id),r=false;
 ss.forEach(function(k){var o=m[k];m[k]=p;var v=eqScore(id);if(o)m[k]=o;else delete m[k];if(v>base*1.0005)r=true});return r}
function bagIx(u){for(var i=0;i<S.bag.length;i++)if(S.bag[i].u===u)return i;return-1}
function eqBonus(id){var o={a:0,h:0,fa:0,fh:0,d:0,v:0,c:0,pc:0,sa:0},m=EQM(id);Object.keys(m).forEach(function(k){pstats(m[k]).forEach(function(x){var q=x[0],v=x[1];
 if(q==="a")o.fa+=v;else if(q==="h")o.fh+=v;else if(q==="pa")o.a+=v/100;else if(q==="ph")o.h+=v/100;else if(q==="d")o.d+=v;else if(q==="v")o.v+=v;else if(q==="c")o.c+=v;else if(q==="pc")o.pc+=v;else if(q==="sa")o.sa+=v})});return o}
function eqChips(b){var l=[[b.fa,"atk","+"+fmt(b.fa)+" ATQ"],[b.a,"atk","+"+Math.round(b.a*100)+"% ATQ"],[b.fh,"hp","+"+fmt(b.fh)+" PV"],[b.h,"hp","+"+Math.round(b.h*100)+"% PV"],[b.d,"def","+"+b.d+" DEF"],[b.v,"speed","+"+b.v+" VEL"],[b.c,"critdmg","+"+b.c+"% daño crít."],[b.pc,"crit","+"+b.pc+"% prob. crít."],[b.sa,"heal","+"+b.sa+"% sanación"]].filter(function(x){return x[0]});
 return l.length?'<div class="dim" style="margin-bottom:4px">Bonificación del equipo</div><div class="eqch">'+l.map(function(x){return'<span class="stx">'+(ic(x[1])||"")+' <b>'+x[2]+'</b></span>'}).join("")+'</div>':'<div class="dim">Sin bonificación del equipo.</div>'}
function eqTxt(b){return[b.fa?"+"+fmt(b.fa)+" ATQ":"",b.a?"+"+Math.round(b.a*100)+"% ATQ":"",b.fh?"+"+fmt(b.fh)+" PV":"",b.h?"+"+Math.round(b.h*100)+"% PV":"",b.d?"+"+b.d+" DEF":"",b.v?"+"+b.v+" VEL":"",b.c?"+"+b.c+"% daño crít.":"",b.pc?"+"+b.pc+"% prob. crít.":"",b.sa?"+"+b.sa+"% sanación":""].filter(Boolean).join(" · ")||"ninguna"}
function eqSlotFor(ty,id,p){if(ty!=="anillo")return ty;var m=EQM(id);if(!m.anillo1)return"anillo1";if(!m.anillo2)return"anillo2";if(!p)return"anillo1";
 /* LOS DOS ANILLOS PUESTOS (2026-12-02, pedido del usuario): el nuevo sustituye al PEOR de los dos (el hueco donde, al ponerlo, mejor queda el personaje según `eqScore`). Antes: siempre sustituía al primer anillo aunque el segundo fuera peor. */
 var bs="anillo1",bv=-1;["anillo1","anillo2"].forEach(function(k){var o=m[k];m[k]=p;var v=eqScore(id);m[k]=o;if(v>bv){bv=v;bs=k}});return bs}
/* BRILLO DEL NOMBRE EN LA MOCHILA (2026-12-02, pedido del usuario): solo si a ese personaje le falta una pieza en algún hueco Y hay en la Mochila una que pueda usar para ese hueco libre. */
function eqFill(c){var m=EQM(c);return S.bag.some(function(p){return canUse(c,p)&&!m[eqSlotFor(EQ[p.t][1],c)]})}
function eqPut(u,quiet){var i=bagIx(u);if(i<0)return;var id=invChar,p=S.bag[i],e=EQ[p.t];if(!canUse(id,p)){log(shn(id)+" no puede usar "+e[0]+": es un arma de otra clase.");return}
 var m=EQM(id),s=eqSlotFor(e[1],id,p),old=m[s];
 S.bag.splice(i,1);if(old)S.bag.push(old);delete p.n;m[s]=p;if(id===26&&S.tutEq===1){S.tutEq=2;S.tutUp=1;ST0(upShow,400)}invSel=null;
 dirty=true;initHP();save();log(shn(id)+" se equipa: "+e[0]+".");renderInv()}
/* PASAR UNA PIEZA DE UN PERSONAJE A OTRO (QoL 2026-12-02, un toque desde su ficha): si el otro ya lleva algo en ese hueco, se intercambian (si el de vuelta no le sirve al primero, va a la Mochila). */
function eqPass(from,s,to){var mf=EQM(from),p=mf[s];if(!p||!S.own[to]||to===from||!canUse(to,p))return;
 var mt=EQM(to),ts=eqSlotFor(EQ[p.t][1],to,p),q=mt[ts];mt[ts]=p;
 if(q&&canUse(from,q))mf[s]=q;else{delete mf[s];if(q)S.bag.push(q)}
 invSel=null;dirty=true;initHP();save();log(shn(from)+" pasa "+EQ[p.t][0]+" a "+shn(to)+(q?" (y recibe "+EQ[q.t][0]+")":"")+".");renderInv()}
/* EQUIPAR LO MEJOR (QoL 2026-12-02): por cada hueco, la pieza de la Mochila que más sube la puntuación del personaje (`eqScore`). No quita nada a los demás personajes. */
function eqBest(){var id=invChar,m=EQM(id),n=0;
 ["arma","casco","peto","piernas","botas","guantes","anillo","anillo","colgante","pendientes"].forEach(function(ty){
  var bp=null,bs=null,bv=eqScore(id)*1.0005;
  S.bag.forEach(function(p){if(EQ[p.t][1]!==ty||!canUse(id,p))return;(ty==="anillo"?["anillo1","anillo2"]:[ty]).forEach(function(sl){var o=m[sl];m[sl]=p;var v=eqScore(id);if(o)m[sl]=o;else delete m[sl];if(v>bv){bv=v;bp=p;bs=sl}})});
  if(bp){var old=m[bs];S.bag.splice(S.bag.indexOf(bp),1);if(old)S.bag.push(old);delete bp.n;m[bs]=bp;n++}});
 invSel=null;dirty=true;initHP();save();log(n?shn(id)+" se equipa lo mejor de la Mochila ("+n+" pieza"+(n>1?"s":"")+").":"Nada de la Mochila mejora el equipo de "+shn(id)+".");renderInv()}
/* SUBIR DE NIVEL LAS PIEZAS (2026-11-30): solo las EQUIPADAS (toca la pieza en el muñeco → «Subir de nivel»). Sube 1 nivel hasta el máximo de su rareza (`RLV`). Cuesta `upCost`: piedras de mejora + ryo. Las stats planas al azar (a/h/d) se reescalan con `lvF`, la fija sale sola de `fixedVal`. */
/* PODER DE EQUIPO (2026-12-02, idea del usuario: «un nivel de equipo recomendado, poder de equipo»). Cada pieza equipada vale nivel × PWR[rareza] (blanca 1, verde 1,5, azul 2,2, morada 3,2, legendaria 4,5); el poder de un personaje es la suma de sus piezas y el del EQUIPO es la MEDIA de los personajes del equipo (decisión del usuario). Cada etapa tiene un poder RECOMENDADO (`recPow`, tramos de PWREC, interpolado; tras la 50 +4 % por etapa): se ve en la línea de la etapa en verde (lo cumples), amarillo (80 %+) o rojo; tocándolo sale el detalle (`powShow`). Referencias: 31 = los 3 con verde Nv18; 35 = azul Nv25; 40 = protagonista con 5 moradas; 50 = protagonista todo legendario Nv42 y compañeros morados. */
var PWP=[30,50,75,111,162],PWREC={1:11,2:11,3:22,4:33,5:44,6:55,7:66,8:84,9:95,10:106,11:117,12:134,13:145,14:156,15:167,16:201,17:212,18:223,19:234,20:267,21:278,22:289,23:300,24:311,25:372,26:383,27:394,28:405,29:416,30:502,31:620,32:715,33:780,34:860,35:1025,36:1070,37:1090,38:1130,39:1185,40:2000,41:2155,42:2340,43:2735,44:2975,45:3510,46:4035,47:4565,48:5090,49:7000,50:10045,51:10100,52:10300,53:10600,54:10800,55:11000,56:11200,57:11700,58:11850,59:11950,60:12050},powKey=""; /* recomendado TOTAL (equipo + árbol + nivel), ver «NIVEL EN EL PODER» */
/* NIVEL EN EL PODER (2026-12-02, pedido del usuario: «el oso pide 85 y me lo paso de sobra con 33»): cada nivel del personaje suma LVPW=5. El RECOMENDADO (PWREC) es el poder TOTAL MÍNIMO para ganar (definición del usuario: «con el recomendado te lo pasas jugando bien —habilidades, pociones, magias que tengas—; por debajo te dan una paliza»): medido con `tools/equilibrio/recal.js` = poder con el que, jugando bien, se gana la MITAD de las veces; con un 85 % se gana 0-10 % (desde la 13) y con un 115 % ~95 %. Colores: rojo por debajo, amarillo justo (100-110 %), verde con margen (110 %+). Antes (mismo día): equipo + árbol de un jugador normal, que hasta la 30 pedía casi el doble de lo necesario, y rojo solo por debajo del 80 %. */
/* ÁRBOL EN EL PODER (2026-12-02, pedido del usuario: «la subida de las stats de habilidades también es poder»): cada punto GASTADO en el árbol de habilidades (nodos, habilidades y barras) suma TRPW al poder del personaje. Antes: el poder era solo el equipo. */
var TRPW=3,LVPW=5;
function ipol(T,n){var ks=Object.keys(T).map(Number).sort(function(a,b){return a-b}),i;if(n<=ks[0])return T[ks[0]];for(i=1;i<ks.length;i++)if(n<=ks[i]){var a=ks[i-1],b=ks[i];return T[a]+(T[b]-T[a])*(n-a)/(b-a)}return T[ks[ks.length-1]]}
function trPow(id){return TRG[id]&&S.own[id]?TRPW*trSpent(id):0}
function lvPow(id){return S.own[id]?LVPW*(S.own[id].lv||1):0}
function eqPow(id){var m=EQM(id),t=0;Object.keys(m).forEach(function(k){if(m[k]&&EQ[m[k].t])t+=pPow(m[k])});return t}
function pPow(p){return Math.round(PWP[EQ[p.t][3]]*lvF(p.l||1))} /* poder de pieza = base de su rareza × lvF(nivel): sigue lo que dan sus estadísticas */
var PETPW=.5,PETPQ=.25; /* MASCOTAS EN EL PODER (2026-12-05, pedido del usuario; antes no contaban): cada 1 % de pasiva de la mascota EQUIPADA en ataque, vida, defensa o velocidad suma PETPW (0,5 %) del poder del personaje; crítico (puntos) y veneno/sangrado, PETPQ (0,25 %); las subestadísticas planas (+ataque y +vida de TODAS las mascotas) valen PETPW por su % sobre el ataque/vida del personaje sin ellas. El RECOMENDADO (PWREC) se subió un 8 % desde la etapa 10 a ojo, sin recalibrar. */
function petPow(id){if(!S.own[id])return 0;var pb=petBonus(),ps=petSub(),s=st(id),xa=s.atk/(1+pb.a)-ps.a,xh=s.hp/(1+pb.h)-ps.h,w=PETPW*(pb.a+pb.h+pb.d+pb.v)+PETPQ*(pb.c+pb.t+pb.r+pb.x+pb.k+pb.s)+PETPW*((xa>0?ps.a/xa:0)+(xh>0?ps.h/xh:0));return Math.round((eqPow(id)+trPow(id)+lvPow(id))*w)}
function chPow(id){return eqPow(id)+trPow(id)+lvPow(id)+petPow(id)}
function teamPow(){var ids=team();if(!ids.length)return 0;return Math.round(ids.reduce(function(a,i){return a+chPow(i)},0)/ids.length)}
function recPow(n,s){if(s>0&&PASOP[n]&&PASOP[n][s-1])return PASOP[n][s-1];return Math.round(n>60?PWREC[60]*Math.pow(1.04,n-60):ipol(PWREC,n))}
function powCol(p,r){return p>=r*1.1?"#7be08a":p>=r?"#ffd84a":"#ff6a5a"}
function powShow(){var r=recPow(S.stage,S.sub),p=teamPow();popup("<h2>💪 Poder de equipo</h2><p>Etapa "+pxTxt(pxNow())+": poder recomendado <b>"+fmt(r)+"</b>. Tu equipo tiene <b style=\"color:"+powCol(p,r)+"\">"+fmt(p)+"</b> (la media de tus personajes).</p><ul>"+team().map(function(i){return "<li>"+CH[i][0]+": <b>"+fmt(chPow(i))+"</b> <small>(equipo "+fmt(eqPow(i))+" + árbol "+fmt(trPow(i))+" + nivel "+fmt(lvPow(i))+" + mascotas "+fmt(petPow(i))+")</small></li>"}).join("")+"</ul><p>Cada pieza equipada suma según su <b>rareza</b> y su <b>nivel</b> (cuanto más alto el nivel y la rareza, más: una legendaria de Nv 50 vale como casi cuatro moradas de Nv 40), cada punto gastado en el <b>árbol de habilidades</b> suma "+TRPW+" y cada <b>nivel</b> del personaje suma "+LVPW+" y las <b>mascotas</b> suman un poco más (su pasiva equipada y sus subestadísticas). Para subirlo: <b>fabrica</b> piezas mejores en el Taller, <b>súbelas de nivel</b> en la Mochila y <b>gasta tus puntos</b> en Habilidades. El recomendado es el <b>mínimo</b> para ganar jugando bien (habilidades, pociones, magias): por debajo, el enemigo te dará una paliza.</p>","eq",0,1)}
function stoneL(l){return Math.round(1+.1*l+8*Math.pow(l/50,6))} /* piedras de subir una pieza del nivel l al l+1: sube nivel a nivel y se dispara cerca del 50 (2 en el 10, 4 en el 30, 7 en el 40, 14 en el 49). Una pieza de punta a punta de su rareza: blanca 14, verde 23, azul 32, morada 50, legendaria 90. Historia: hasta el 2026-12-02 escalones 6/9/12/15; el 2026-12-02 round(3+0,2·l+30·(l/50)^6) y ese mismo día (estudio de equilibrio) bajada a ~1/3 porque un jugador normal tardaba ~12 días en el verde y ~56 en el legendario (objetivo del usuario: verde 3-4 días, legendario 2-3 semanas) */
function upCost(p){return{s:stoneL(p.l),g:Math.round(30*Math.pow(1.127,p.l))}} /* ryo de subir de nivel: 50·1,127^l (2026-12-02, decisión del usuario «que pida menos ryo»: con 100·1,127^l el ryo era lo que más frenaba en el Clan y sobraban piedras; con 50 se gastan las dos y la etapa 50 llega ~6 días antes). Pieza de punta a punta: verde ~3.000, azul ~9.500, morada ~31.000, legendaria ~102.000. Antes, el mismo día: 100·1,127^l; equipo de 30 piezas ≈ 4-5 días de ryo de un jugador normal en el verde y ~15 en el legendario. Antes: 11·l·1,13^l (2026-12-01; el ryo era el cuello de botella: azul ~20 días, morado ~43, legendario ~87) y antes 20·l·1,12^l */
function upPiece(p,nl){return{u:p.u,t:p.t,l:nl,s:p.s}} /* 2026-12-04: al subir de nivel solo cambia la stat fija; las del azar se quedan igual */
function stUpd(x,y){var k=x[0],u=(k==="pa"||k==="ph"||k==="c"||k==="pc"||k==="sa")?"%":"";return"+"+x[1]+u+(y&&y[1]!==x[1]?' <b class="upg">➜ +'+y[1]+u+'</b>':"")+" "+(k==="pa"?"Ataque":k==="ph"?"Vida":SN[k])}
function upChip(ic,n,have,bad){return'<span class="upc'+(bad?" no":"")+'">'+ic+' <b>'+fmt(n)+'</b>'+(have!==undefined?'<small>/'+fmt(have)+'</small>':"")+'</span>'}
function upBlock(p,sl){var mx=RLV[EQ[p.t][3]][1],mxd=p.l>=mx,t=mxd?p.l:upMaxLv(p),k=sl+":"+p.l+":"+t,ask=upMaxAsk===k&&t>p.l+1,n=mxd?null:upPiece(p,ask?t:p.l+1),a=pstats(p),b=n?pstats(n):a,
  c=ask?upMaxCost(p,t):upCost(p),have=S.mats.piedra_mejora||0,ok=have>=c.s&&S.gil>=c.g,h='<div class="upb">';
 h+='<div class="lvb"><span>Nv <b>'+p.l+'</b>'+(ask?'➜<b>'+t+'</b>':"")+'/'+mx+'</span><i><u style="width:'+Math.round(p.l/mx*100)+'%"></u>'+(ask?'<u class="gh" style="left:'+Math.round(p.l/mx*100)+'%;width:'+Math.round((t-p.l)/mx*100)+'%"></u>':"")+'</i></div>';
 h+=a.map(function(x,i){return'<div>'+(i?'':'★ ')+stUpd(x,b[i])+'</div>'}).join("");
 if(mxd)return h+'<div class="upr"><button class="btn" disabled>Nivel máximo</button></div></div>'; /* el botón apagado se queda en su sitio para que nada suba bajo el dedo */
 h+='<div class="upr">'+upChip(MAT.piedra_mejora[1],c.s,have,have<c.s)+upChip("💰",c.g,undefined,S.gil<c.g)+'</div>';
 h+='<div class="upr"><button class="btn'+(S.tutUp===1?' gd':'')+'" data-a="up" data-s="'+sl+'"'+(ok||ask?'':' disabled')+(ask?' hidden':'')+'>⬆ Nv '+(p.l+1)+'</button>';
 if(t>p.l+1)h+='<button class="btn'+(ask?' gd':'')+'" data-a="upmax" data-s="'+sl+'">'+(ask?'✔ Confirmar Nv ':'⏫ Nv ')+t+'</button>';
 return h+'</div></div>'}
function upMaxLv(p){var mx=RLV[EQ[p.t][3]][1],l=p.l,st=S.mats.piedra_mejora||0,g=S.gil,c;while(l<mx){c={s:stoneL(l),g:Math.round(30*Math.pow(1.127,l))};if(st<c.s||g<c.g)break;st-=c.s;g-=c.g;l++}return l} /* nivel al que llegarías con tus piedras y ryo */
function upMaxCost(p,t){var l,r={s:0,g:0};for(l=p.l;l<t;l++){r.s+=stoneL(l);r.g+=Math.round(30*Math.pow(1.127,l))}return r}
var upMaxAsk="";
var UPT=0,invScK="";
function eqUp(sl){UPT=performance.now();var m=EQM(invChar),p=m[sl];if(!p)return;var e=EQ[p.t],c=upCost(p);if(p.l>=RLV[e[3]][1]||(S.mats.piedra_mejora||0)<c.s||S.gil<c.g)return;
 S.mats.piedra_mejora-=c.s;S.gil-=c.g;m[sl]=upPiece(p,p.l+1);if(S.tutUp===1)S.tutUp=2;
 dirty=true;initHP();save();log(e[0]+" sube a Nv "+(p.l+1)+" (−"+c.s+" "+MAT.piedra_mejora[0]+", −"+fmt(c.g)+" ryo).");invKey="";renderInv()}
function eqUpMax(sl){UPT=performance.now();var m=EQM(invChar),p=m[sl];if(!p)return;var e=EQ[p.t],t=upMaxLv(p),c,ps,pg,k=sl+":"+p.l+":"+t;if(t<=p.l)return;
 if(upMaxAsk!==k){upMaxAsk=k;invKey="";return renderInv()}
 upMaxAsk="";c=upMaxCost(p,t);ps=c.s;pg=c.g;
 S.mats.piedra_mejora-=ps;S.gil-=pg;m[sl]=upPiece(p,t);if(S.tutUp===1)S.tutUp=2;
 dirty=true;initHP();save();log(e[0]+" sube a Nv "+t+" (−"+ps+" "+MAT.piedra_mejora[0]+", −"+fmt(pg)+" ryo).");invKey="";renderInv()}
function upShow(){popup('<h2>⬆️ ¡Sube de nivel tu equipo!</h2><p>Las piezas se pueden <b>mejorar</b>. Cada rareza tiene un nivel máximo: blanca 10, verde 20, azul 30, morada 40 y legendaria 50.</p><p>1. Toca la pieza que llevas puesta (en el muñeco).<br>2. Pulsa <b>«Subir de nivel»</b>.</p><ul><li>Cada subida cuesta <b>🌠 piedras de mejora</b> y <b>ryo</b>.</li><li>Las piedras las sueltan <b>todos los monstruos</b>, pero pocas: úsalas con cabeza.</li></ul><p class="dim">Te regalamos unas cuantas piedras para empezar.</p>')}
function eqTake(s){var m=EQM(invChar),p=m[s];if(!p)return;delete m[s];S.bag.push(p);invSel=null;
 dirty=true;initHP();save();log(shn(invChar)+" se quita: "+EQ[p.t][0]+".");renderInv()}
/* DESTRUIR EQUIPO SOBRANTE (2026-12-02, idea del usuario): una pieza de la Mochila se destruye y da Piedras de Ascensión = `DSTONE[rareza]` + la MITAD de las piedras que gastaste en subirla de nivel (`spentStones`, se calcula con la fórmula de `upCost` desde el nivel de la plantilla hasta el actual; el ryo NO se devuelve). Nunca se destruye lo EQUIPADO. Piezas que piden confirmar Sí/No: azules o mejores, subidas de nivel, o «NUEVO» que mejora a alguien. «Destruir sobrantes» = piezas que no mejoran a ningún personaje (`eqBetter`), por rareza y sin legendarias. */
var DSTONE=[1,2,4,8,16],invDel=0,invDelOpen=false,invDelR=-1,invDelInfo=false;
function spentStones(p){var s=0,l;for(l=EQ[p.t][4];l<p.l;l++)s+=stoneL(l);return s}
function destroyGain(p){return DSTONE[EQ[p.t][3]]+Math.floor(spentStones(p)/2)}
function destroyAsk(p){return EQ[p.t][3]>=2||spentStones(p)>0||!!(p.n&&eqBetter(p))}
function spares(){return S.bag.filter(function(p){return EQ[p.t][3]<4&&!eqBetter(p)})}
function destroyPieces(list){var tot=0,n=0,nm="";list.forEach(function(p){var i=bagIx(p.u);if(i<0)return;tot+=destroyGain(p);n++;nm=EQ[p.t][0];S.bag.splice(i,1)});if(!n)return;
 S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+tot;invSel=null;invDel=0;invDelR=-1;dirty=true;save();
 log(n>1?"Destruyes "+n+" piezas sobrantes: +"+tot+" "+MAT.piedra_mejora[0]+".":"Destruyes "+nm+": +"+tot+" "+MAT.piedra_mejora[0]+".");renderInv()}
function lvTag(l){return '<b class="clv" title="Nivel '+l+'">'+l+'</b>'} /* nivel de armamento en la esquina de la pieza (equipada o guardada) */
function invCell(ic,n,sub,sel,att,rar,lv){return '<button class="cell'+(sel?" on":"")+'"'+(rar!==undefined?' style="--c:var(--r'+rar+')"':"")+' '+att+'>'+(lv?lvTag(lv):"")+'<span class="ci">'+ic+'</span><span class="cn">'+n+'</span>'+(sub?'<span class="cs">'+sub+'</span>':"")+'</button>'}
/* MOCHILA = equipo + inventario (2026-11-29; la pantalla «Inventario» se eliminó: era lo mismo sin el muñeco): `bagHtml` se pinta debajo del muñeco, con apartados: ⚔️ Equipo (piezas SIN equipar, con filtro por hueco; se equipan desde aquí), 🧱 Materiales (por tipo), 🧪 Objetos y 💠 Gemas. `invCat` = apartado, `invTy` = filtro de equipo, `invSel` = selección. */
var NOCRAFT=["piedra_mejora","esencia_fusion","gema_olvido","esquirla"]; /* materiales que NO sirven para fabricar equipo */
var invCat="eq",invTy="",MGRP=[["Recolección",["wood","ore","esquirla"]],["Mejora",["piedra_mejora","esencia_fusion"]],["Misión",["gema_olvido"]],["De enemigos",null],["De jefes",["colmillo_alfa","colmillo_jabali_alfa","ala_murcielago_alfa","nucleo_bestia","escama_dragon"]]];
function matGroups(){ /* materiales por tipo; los de recolección siempre se ven, el resto solo si tienes */
 var used={},nb=nobKeys();MGRP.forEach(function(g){if(g[1])g[1].forEach(function(m){used[m]=1})});nb.forEach(function(m){used[m]=1});
 return MGRP.map(function(g){var l=(g[1]||MATK.filter(function(m){return !used[m]}));if(g[0]==="Recolección")l=l.concat(nb);l=l.filter(function(m){return(g[0]==="Recolección"&&g[1].indexOf(m)>-1)||(S.mats[m]||0)>0});return[g[0],l]}).filter(function(g){return g[1].length})}
function nobKeys(){var o=[];Object.keys(NOB).forEach(function(j){NOB[j].forEach(function(v){if(o.indexOf(v[0])<0)o.push(v[0])})});return o} /* metales y maderas nobles: salen del farmeo, van en Recolección */
function bagHtml(){
 var nm=0,ni=0;MATK.forEach(function(m){if((S.mats[m]||0)>0)nm++});Object.keys(ITEMS).forEach(function(k){if(S.items[k])ni++});
 var nn=0;S.bag.forEach(function(p){if(p.n&&eqBetter(p))nn++});
 var tabs=[["eq","⚔️","Equipo",S.bag.length+(nn?" ⬆"+nn:"")],["mat","🧱","Materiales",nm],["it","🧪","Objetos",ni],["gem","💠","Gemas",S.gems.length]];
 var h='<div class="bgtabs">'+tabs.map(function(t){return '<button class="bgt'+(t[0]===invCat?" on":"")+(t[0]==="eq"&&!ul("eqp")?" lk":"")+'" data-bc="'+t[0]+'"><span>'+t[1]+'</span> '+t[2]+' <b>'+t[3]+'</b></button>'}).join("")+'</div>',c="";
 if(invCat==="eq"){
  var ty=[["","Todo"]].concat(SLOTS.filter(function(x){return x[0]!=="anillo2"}).map(function(x){var k=x[0]==="anillo1"?"anillo":x[0];return[k,x[2]]}));
  if(S.bag.length)h+='<button class="btn" data-a="best">⚡ Equipar lo mejor a '+shn(invChar)+'</button>';
  h+='<div class="bgchips">'+ty.map(function(t){return '<button class="bgc'+(t[0]===invTy?" on":"")+'" data-bt="'+t[0]+'" title="'+(t[0]?TN[t[0]]:"Todo")+'">'+t[1]+'</button>'}).join("")+'</div>';
  var sp=spares();
  if(sp.length){h+='<button class="dsp'+(invDelOpen?" open":"")+'" data-a="dsp" style="width:100%">'+ic("destroy")+' Destruir sobrantes ('+sp.length+')</button>';
   if(invDelOpen){h+='<div><button class="dsp pill'+(invDelInfo?" open":"")+'" data-a="dspi">ℹ️ Cómo funciona</button></div>'+(invDelInfo?'<div class="stx" style="margin:4px 0">Sobrantes = piezas de la Mochila que no mejoran a ningún personaje (no se incluyen las legendarias). Cada una da piedras según su rareza, más la mitad de las que gastaste en subirla.</div>':"")+'<div class="bgchips">';
    [0,1,2,3].forEach(function(r){var l=sp.filter(function(p){return EQ[p.t][3]===r});if(!l.length)return;var g=0;l.forEach(function(p){g+=destroyGain(p)});h+='<button class="bgc'+(invDelR===r?" on":"")+'" data-dr="'+r+'">'+RN[r]+' ×'+l.length+' → +'+g+' '+MAT.piedra_mejora[1]+'</button>'});
    h+='</div>';
    if(invDelR>-1){var l2=sp.filter(function(p){return EQ[p.t][3]===invDelR}),g2=0;l2.forEach(function(p){g2+=destroyGain(p)});if(l2.length)h+='<div style="margin:4px 0">¿Destruir <b>'+l2.length+'</b> pieza'+(l2.length>1?'s':'')+' ('+RN[invDelR].toLowerCase()+') y recibir <b>+'+g2+' '+MAT.piedra_mejora[1]+'</b>?</div><button class="btn" data-a="drok">Sí, destruir</button> <button class="btn" data-a="drno">No</button>'}}}
  var nw={};S.bag.forEach(function(p){if(p.n&&eqBetter(p))nw[p.u]=1});
  S.bag.filter(function(p){return !invTy||EQ[p.t][1]===invTy}).sort(function(a,b){return(nw[b.u]||0)-(nw[a.u]||0)||EQ[b.t][3]-EQ[a.t][3]||(EQ[a.t][1]<EQ[b.t][1]?-1:EQ[a.t][1]>EQ[b.t][1]?1:0)||a.u-b.u}).forEach(function(p){var e=EQ[p.t];c+=invCell(e[2],e[0],(e[1]==="arma"?WCN[wcl(p.t)][0].toUpperCase()+WCN[wcl(p.t)].slice(1):TN[e[1]])+" Nv "+p.l+" · "+stLine(pstats(p)[0]),invSel&&invSel.k==="bag"&&invSel.id===p.u,'data-b="'+p.u+'"'+(nw[p.u]?' data-nw="1"':""),e[3],p.l)});
  return h+(c?'<div class="bag">'+c+'</div>':'<div class="dim" style="margin-top:6px">'+(S.bag.length?'No tienes piezas de ese tipo sin equipar.':'No tienes piezas de equipo sin equipar.')+'</div>')}
 if(invCat==="mat"){
  matGroups().forEach(function(g){h+='<div class="bgh">'+g[0]+'</div><div class="bag">'+g[1].map(function(m){return invCell(MAT[m][1],MAT[m][0],"×"+(S.mats[m]||0),invSel&&invSel.k==="mat"&&invSel.id===m,'data-m="'+m+'"',MAT[m][3])}).join("")+'</div>'});
  return h}
 if(invCat==="it"){
  Object.keys(ITEMS).forEach(function(k){if(S.items[k])c+=invCell(ITEMS[k].i||"🧪",ITEMS[k].n,"×"+S.items[k],invSel&&invSel.k==="it"&&invSel.id===k,'data-i="'+k+'"')});
  JOBK.forEach(function(j){if(S.scr[j])c+=invCell(SCR[j].ic,SCR[j].n,"×"+S.scr[j],invSel&&invSel.k==="sc"&&invSel.id===j,'data-sc="'+j+'"',3)});
  Object.keys(S.rec).forEach(function(m){if(S.rec[m]>0&&MG[m])c+=invCell("📜","Receta de "+MG[m].n,"×"+S.rec[m],invSel&&invSel.k==="rc"&&invSel.id===m,'data-rc="'+m+'"',MG[m].r?3:2)});
  return h+(c?'<div class="bag">'+c+'</div>':'<div class="dim" style="margin-top:6px">No tienes objetos de uso. Se compran en la tienda de Daren padre. Los pergaminos y las recetas salen de los cofres.</div>')}
 S.gems.forEach(function(g){var ow=gemOwner(g.u);c+=invCell(MG[g.m].ic,"Gema de "+gName(g),ow!==null?"en "+CH[ow][0].split(" ")[0]:"libre",invSel&&invSel.k==="gem"&&invSel.id===g.u,'data-gm="'+g.u+'"',gRar(g))});
 return h+(c?'<div class="bag">'+c+'</div>':'<div class="dim" style="margin-top:6px">Aún no tienes gemas de magia.</div>')}
function invDetail(){
 var d='<span class="dim">Toca una pieza, un objeto o un hueco para ver sus datos.</span>';
 if(!invSel)return d;
 if(invSel.k==="bag"&&bagIx(invSel.id)>-1){var p1=S.bag[bagIx(invSel.id)],e1=EQ[p1.t],cur=EQM(invChar)[eqSlotFor(e1[1],invChar,p1)],cu=canUse(invChar,p1);
  d='<b style="color:var(--r'+e1[3]+')">'+e1[2]+' '+e1[0]+'</b><div class="dim">'+tyName(p1.t)+' · '+RN[e1[3]]+'</div>'+pcHtml(p1)+(cu?"":'<div style="color:#e66;margin-top:4px">🚫 '+shn(invChar)+' no puede usar este tipo de arma ('+WCN[wcl(p1.t)]+').</div>')+(cur?'<div class="dim" style="margin-top:4px">Ahora llevas: <b>'+EQ[cur.t][0]+'</b> (Nv '+cur.l+') · '+eqStat(cur)+'</div>':'<div class="dim" style="margin-top:4px">Ese hueco está vacío.</div>')+(cu&&eqBetter(p1,invChar)?'<div style="color:var(--gold);margin-top:4px">⬆ Mejora el equipo de '+shn(invChar)+'</div>':'')+'<button class="btn" data-a="eq" data-id="'+p1.u+'"'+(cu?'':' disabled')+'>Equipar a '+shn(invChar)+'</button>'+(invDel===p1.u?'<div style="margin-top:6px">¿Destruir <b>'+e1[0]+'</b> y recibir <b>+'+destroyGain(p1)+' '+MAT.piedra_mejora[1]+'</b>?'+(spentStones(p1)?' <span class="dim">(incluye '+Math.floor(spentStones(p1)/2)+' devueltas por lo que la subiste)</span>':'')+'</div><button class="btn" data-a="dok" data-id="'+p1.u+'">Sí, destruir</button> <button class="btn" data-a="dno">No</button>':'<button class="btn" data-a="dest" data-id="'+p1.u+'">'+ic("destroy")+' Destruir (+'+destroyGain(p1)+' '+MAT.piedra_mejora[1]+')</button>')}
 else if(invSel.k==="slot"){var p2=EQM(invChar)[invSel.s],e2=p2&&EQ[p2.t];d=e2?'<b style="color:var(--r'+e2[3]+')" title="'+tyName(p2.t)+' · '+RN[e2[3]]+'">'+e2[2]+' '+e2[0]+'</b>'+upBlock(p2,invSel.s)+'<div class="upx"><button class="btn" data-a="un" data-s="'+invSel.s+'">↩ Quitar</button>'+EQC.filter(function(c){return c!==invChar&&S.own[c]&&canUse(c,p2)}).map(function(c){return' <button class="btn" data-a="pass" data-s="'+invSel.s+'" data-to="'+c+'">➡ '+shn(c)+'</button>'}).join("")+'</div>':'<span class="dim">Hueco vacío: '+SLOTS.filter(function(x){return x[0]===invSel.s})[0][1]+'. Toca una pieza sin equipar para ponértela.</span>'}
 else if(invSel.k==="mat"&&invSel.id==="esquirla"){var en=S.mats.esquirla||0;d='<b style="color:var(--r2)">🔷 Esquirla arcana</b><div class="dim">'+MAT.esquirla[4]+' Reúne '+GEMN+' y fúndelas para obtener una gema de magia al azar.</div><div class="bar"><i style="width:'+Math.min(100,en/GEMN*100)+'%;background:var(--hp)"></i></div><div class="dim">Tienes '+en+' / '+GEMN+'</div><button class="btn" data-a="fuse"'+(en>=GEMN?"":" disabled")+'>🔮 Fusionar '+GEMN+' esquirlas</button>'}
 else if(invSel.k==="gem"&&gemByU(invSel.id)){var gg=gemByU(invSel.id),go2=gemOwner(gg.u);d='<b style="color:var(--r'+gRar(gg)+')">'+MG[gg.m].ic+' Gema de '+gName(gg)+'</b><div class="dim">'+MG[gg.m].d+'</div><div class="dim">'+(go2!==null?"Equipada en "+esc(CH[go2][0])+".":"Sin equipar.")+' Se equipa en Personajes → Habilidades.</div>'}
 else if(invSel.k==="mat"&&MAT[invSel.id]){var mm=MAT[invSel.id],mn=S.mats[invSel.id]||0;d='<b style="color:var(--r'+mm[3]+')">'+mm[1]+' '+mm[0]+'</b><div class="dim">'+mm[4]+(NOCRAFT.indexOf(invSel.id)>-1?'':' Sirve para fabricar equipo en el Taller. Precio de venta: '+mm[2]+' ryo.')+'</div>'+(invSel.id==='acero_clan'?'<button class="btn" data-a="sealfuse"'+(mn>=SFUSE?"":" disabled")+'>📜 Fundir '+SFUSE+' → 1 Sello del Clan</button>'+(mn>=SFUSE*2?' <button class="btn" data-a="sealfuse" data-all="1">Fundir todo (×'+Math.floor(mn/SFUSE)+' sellos)</button>':'')+'<div class="dim">Tienes '+mn+' / '+SFUSE+'</div>':'')+(REFI[invSel.id]?refBtns(invSel.id):NOBUP[invSel.id]?refBtns(NOBUP[invSel.id]):'')+(mm[2]&&invSel.id!=='piedra_mejora'?'<div class="dim">'+(S.npc?'Se vende a los comerciantes: Daren (NPCs → Daren → Tienda) u Orin, cuando lo encuentres.':'Todavía no conoces a ningún mercader: llegarás a uno en el Clan Musaäshi.')+'</div>'+(S.npc&&mn?'<button class="btn" data-go="npc">🛍️ Ir a la tienda de Daren</button>':''):'')}
 else if(invSel.k==="rc"&&S.rec[invSel.id]>0&&MG[invSel.id])d=recDetail(invSel.id);
 else if(invSel.k==="it"&&ITEMS[invSel.id])d='<b>'+ITEMS[invSel.id].n+'</b><div class="dim">'+ITEMS[invSel.id].d+'. Se usa en combate.</div>'+itemDropTxt(invSel.id);
 else if(invSel.k==="sc"&&SCR[invSel.id])d='<b style="color:var(--r3)">'+SCR[invSel.id].ic+' '+SCR[invSel.id].n+'</b><div class="dim">'+SCR[invSel.id].d+' Si ya está activo, suma 30 minutos. Solo se consigue en cofres al volver atrás entre zonas.</div>'+(bAct(invSel.id)?'<div class="dim">🔥 Activo: quedan '+bLeft(invSel.id)+'</div>':"")+'<button class="btn" data-a="usc" data-j="'+invSel.id+'">Usar</button>';
 return d}
var invDollOff=false;
function renderInv(){
 var pe=$("p-eq");if(!S.own[26]||pe.hidden)return;
 var lkE=!ul("eqp");if(lkE&&invCat==="eq")invCat="mat";pe.classList.toggle("lkeq",lkE);
 if(!S.own[invChar])invChar=26;var key=JSON.stringify([S.eq,S.eqc,S.bag,S.mats,S.items,S.scr,S.rec,bAct("wood"),bAct("ore"),S.gems,S.gs,invSel,invCat,invTy,CH[26][0],pe.hidden,lkE,invChar,invDollOff,!!S.own[24],!!S.own[25],invDel,invDelOpen,invDelR,invDelInfo,upMaxAsk]);if(key===invKey)return;invKey=key;
 var h;
 if(!pe.hidden){
  var b=eqBonus(invChar),mq=EQM(invChar);h='';
  $("invt").textContent="Mochila de "+shn(invChar);
  var chs=EQC.filter(function(c){return S.own[c]}),ich=$("invch");ich.hidden=chs.length<2;ich.innerHTML='<span class="bgl">👥 Equipar a:</span>'+chs.map(function(c){return'<button class="bgc'+(c===invChar?" on":"")+(eqFill(c)?" gl":"")+'" data-ic="'+c+'">'+(c===26?CH[26][0]:shn(c))+'</button>'}).join("");
  var dg=$("dfig");dg.className="dfig"+(invChar===24?" vai":invChar===25?" ly":"");dg.src=invChar===24?VIDLE[0]:invChar===25?LY.f[0]:HE.idle[0];dg.dataset.f="";
  var sx=stBreak(invChar);$("invb").innerHTML=lkE?"🔒 El muñeco y el equipo se abren cuando consigas tu primera pieza de equipo.":eqChips(b);
  SLOTS.forEach(function(sl){var s=sl[0];var d=SLOTS.filter(function(x){return x[0]===s})[0],id=mq[s],e=id&&EQ[id.t];
   h+='<button class="slot sl-'+s+(e?" full":"")+(invSel&&invSel.k==="slot"&&invSel.s===s?" on":"")+'" data-s="'+s+'"'+(e?' style="--c:var(--r'+e[3]+')"':"")+'>'+(e?lvTag(id.l):"")+'<span class="ci">'+(e?e[2]:d[2])+'</span><span class="cn">'+(e?e[0]:d[1])+'</span></button>'});
  $("eqg").innerHTML=h;$("eqstrip").innerHTML=h;$("eqstrip").hidden=!invDollOff;document.querySelector(".doll").hidden=invDollOff;$("dollbar").classList.toggle("open",!invDollOff);
  var ip=invSel&&(invSel.k==="bag"||invSel.k==="slot"),osc=document.querySelector("#eqd .invsc"),sy=osc?osc.scrollTop:0,sk=JSON.stringify(invSel);$("bgq").innerHTML=bagHtml();$("eqd").className="invd"+(ip?" pop "+invPop:"");$("eqd").innerHTML=ip?'<button class="icl" data-a="iclose" aria-label="Cerrar">✕</button><div class="invsc">'+invDetail()+'</div>':invDetail();
 var nsc=document.querySelector("#eqd .invsc");if(nsc&&sy&&sk===invScK)nsc.scrollTop=sy;invScK=sk; /* al subir de nivel la ventana no vuelve arriba */
 }
}
var VIM=VIDLE.map(function(u){var i=new Image();i.src=u;return i});
var VSEQ=[0,1,2,3,4,5,4,3,2,1];
function valAnim(){
 [].forEach.call(document.querySelectorAll(".vai"),function(e){var f=VIDLE[VSEQ[Math.floor(clkI(e)/150)%VSEQ.length]],c=e.getAttribute("src");if(c!==f&&VIDLE.indexOf(c)>-1)e.src=f})}
var LYI=LY.f.concat(LY.heal.map(function(p){return p.u}),LY.buff.u,LY.bust).map(function(u){var i=new Image();i.src=u;return i});
function lyAnim(){
 [].forEach.call(document.querySelectorAll("img.ly"),function(e){var f=LY.f[Math.floor(clkI(e)/280)%LY.f.length];if(e.getAttribute("src")!==f)e.src=f})}
function heroAnim(){if(document.hidden)return;syncAnim();valAnim();lyAnim();enAnim();var i=hcbIdx($("dfig")),pn=$("p-eq"),im=$("dfig");if(pn&&!pn.hidden&&im&&invChar===26&&im.dataset.f!==String(i)){im.dataset.f=i;im.src=HE.idle[i]}
 [].forEach.call(document.querySelectorAll("img.fh"),function(e){var i=hcbIdx(e);if(e.dataset.f!==String(i)){e.dataset.f=i;e.src=HE.idle[i]}}); /* protagonista en el muñeco del perfil de un amigo (`frDoll`) */
 [].forEach.call(document.querySelectorAll(".hcb"),function(e){var i=hcbIdx(e);if(e.dataset.f!==String(i)){e.dataset.f=i;e.src=HE.combat[i]}})}
function initInv(){setInterval(heroAnim,60);
 ["p-eq"].forEach(function(pid){$(pid).addEventListener("click",function(e){
  var bt=e.target.closest("button");if(!bt)return;
  if(bt.dataset.a==="eq")return eqPut(+bt.dataset.id);
  if(bt.dataset.a==="iclose"){invSel=null;return renderInv()}
  if(bt.dataset.a==="fuse")return gemFuse();
  if(bt.dataset.a==="urec"&&!bt.disabled)return recUse(bt.dataset.rc);
  if(bt.dataset.a==="refine"&&!bt.disabled)return refine(bt.dataset.m,bt.dataset.all?1e9:1);if(bt.dataset.a==="sealfuse"&&!bt.disabled)return sealFuse(!!bt.dataset.all);
  if((bt.dataset.a==="un"||bt.dataset.a==="pass")&&performance.now()-UPT<800)return; /* tras «Subir de nivel» se ignoran 0,8 s «Quitar» y «Pasar a…»: al subir rápido se pasaba la pieza a otro personaje sin querer */
  if(bt.dataset.a==="un")return eqTake(bt.dataset.s);
  if(bt.dataset.a==="best")return eqBest();
  if(bt.dataset.a==="dest"){var dp=S.bag[bagIx(+bt.dataset.id)];if(!dp)return;if(destroyAsk(dp)){invDel=dp.u;return renderInv()}return destroyPieces([dp])}
  if(bt.dataset.a==="dok"){var dq=S.bag[bagIx(+bt.dataset.id)];return dq?destroyPieces([dq]):undefined}
  if(bt.dataset.a==="dno"){invDel=0;invDelR=-1;return renderInv()}
  if(bt.dataset.a==="dsp"){invDelOpen=!invDelOpen;invDelR=-1;return renderInv()}if(bt.dataset.a==="dspi"){invDelInfo=!invDelInfo;return renderInv()}
  if(bt.dataset.a==="drok"){return destroyPieces(spares().filter(function(p){return EQ[p.t][3]===invDelR}))}
  if(bt.dataset.dr!==undefined){invDelR=+bt.dataset.dr;return renderInv()}
  if(bt.dataset.a==="usc")return useScroll(bt.dataset.j);
  if(bt.dataset.a==="pass")return eqPass(invChar,bt.dataset.s,+bt.dataset.to);
  if(bt.dataset.ic){invChar=+bt.dataset.ic;invSel=null;return renderInv()}
  if(bt.dataset.a==="up")return eqUp(bt.dataset.s);if(bt.dataset.a==="upmax")return eqUpMax(bt.dataset.s);
  if(bt.dataset.go)return goPanel(bt.dataset.go);
  if(bt.dataset.bc){if(bt.dataset.bc==="eq"&&!ul("eqp"))return lockMsg("stats");invCat=bt.dataset.bc;invSel=null;return renderInv()}
  if(!ul("eqp")&&(bt.dataset.s||bt.dataset.b||bt.dataset.bt!==undefined))return lockMsg("stats");
  if(bt.dataset.bt!==undefined){invTy=bt.dataset.bt;invSel=null;return renderInv()}
  if(bt.dataset.b){var np=S.bag[bagIx(+bt.dataset.b)];if(np&&np.n){delete np.n;dirty=true}
   /* DOBLE TOQUE (2026-12-02): dos toques seguidos a la misma pieza la equipan solos si el hueco está libre */
   var nT=Date.now(),dbl=invLast.id===+bt.dataset.b&&nT-invLast.t<500;invLast={id:+bt.dataset.b,t:nT};
   if(dbl&&np&&canUse(invChar,np)&&!EQM(invChar)[eqSlotFor(EQ[np.t][1],invChar)]){invDel=0;return eqPut(np.u,1)}}
  var br=bt.getBoundingClientRect();invPop=br.top+br.height/2>innerHeight/2?"pt":"pb";
  invDel=0;invSel=bt.dataset.s?{k:"slot",s:bt.dataset.s}:bt.dataset.b?{k:"bag",id:+bt.dataset.b}:bt.dataset.m?{k:"mat",id:bt.dataset.m}:bt.dataset.i?{k:"it",id:bt.dataset.i}:bt.dataset.sc?{k:"sc",id:bt.dataset.sc}:bt.dataset.rc?{k:"rc",id:bt.dataset.rc}:bt.dataset.gm?{k:"gem",id:+bt.dataset.gm}:null;
  renderInv()})});
}
