// Farmeo (trabajos, pergaminos, cofres, escena). Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var JOBS={wood:{n:"Talar",mat:"Madera",ic:"🪵",tool:"🪓",base:1/31},ore:{n:"Minar",mat:"Mineral",ic:"💎",tool:"⛏",base:1/32}},JOBK=["wood","ore"],FCAP=100,FLMAX=15,FCAPS=[FCAP,200,350,550,800,1100,1500,2000,2500],FUPO=[0,300,800,2000,4500,9000,16000,28000,45000],FUPM=[0,60,120,200,320,480,700,1000,1400], /* AMPLIAR EL ALMACÉN (2026-12-05, pedido del usuario): `S.fcap[j]` = nivel (0-8); capacidad `FCAPS`, coste en ryo `FUPO` y en material propio `FUPM` (se paga de la mochila y, si falta, del almacén) */fkey="",fsKey={},FA={wood:{k:"f",d:[260,280,120,160,160,300],hit:2},ore:{k:"m",d:[260,260,300,140,200,220],hit:3}};
JOBS.wood.ic=ic("wood")||JOBS.wood.ic;
JOBS.ore.ic=ic("ore")||JOBS.ore.ic;
JOBS.wood.tool=ic("wood")||JOBS.wood.tool;
JOBS.ore.tool=ic("ore")||JOBS.ore.tool;
function fLv(id,j){var f=(S.farmLv[id]=S.farmLv[id]||{});return f[j]=f[j]||{lv:1,xp:0}}
function fNeed(l){return Math.round(20*Math.pow(1.25,l-1))}
function fcap(j){return FCAPS[Math.min(FCAPS.length-1,(S.fcap&&S.fcap[j])|0)]}
function fRate(j){var F=S.farm[j];if(F.id===null)return 0;return JOBS[j].base*(1+.12*(fLv(F.id,j).lv-1))*(bAct(j)?SCRM:1)}
function farmOf(id){for(var i=0;i<JOBK.length;i++)if(S.farm[JOBK[i]].id===id)return JOBK[i];return null}
function farmXp(id,j,n){
 var o=fLv(id,j);if(o.lv>=FLMAX){o.xp=0;return}
 o.xp+=n;
 while(o.lv<FLMAX&&o.xp>=fNeed(o.lv)){o.xp-=fNeed(o.lv);o.lv++;log(CH[id][0]+" sube a nivel "+o.lv+" de "+JOBS[j].n.toLowerCase()+".")}
 if(o.lv>=FLMAX)o.xp=0;
}
/* PERGAMINOS DE FARMEO Y EVENTO DEL COFRE (2026-12-02, pedido del usuario): al cruzar de zona con `travel` (Selva <-> Clan) y solo si ya habías llegado al Clan (nunca la primera vez), hay un `EVP` de probabilidad de cofre. Da 1-2 pergaminos al azar (leñador/minero). Cada uno, al usarlo, hace x`SCRM` la producción de ese oficio `SCRT` ms (el tiempo corre aunque estés fuera; usar otro suma tiempo). Estado: `S.scr` (cuántos hay) y `S.bst` (momento en que acaba el efecto). */
var EVP=.02,EVMAX=.5,EVDAY=3,SCRM=2,SCRT=30*60000,SCR={wood:{n:"Pergamino del Leñador",ic:ic("scroll_wood")||"📜",d:"Talas el doble de rápido durante 30 minutos."},ore:{n:"Pergamino del Minero",ic:"📜",d:"Minas el doble de rápido durante 30 minutos."}};
function chestP(){return (itDay().c||0)>=EVDAY?0:Math.min(EVMAX,EVP*(S.chW||0))} /* anti-trampa (cambiado el 2026-12-02): la probabilidad al cruzar es EVP (2 %) por cada victoria desde el último cruce (`S.chW`), tope EVMAX (50 %); el contador vuelve a 0 en CADA cruce; red de seguridad: máximo EVDAY (3) cofres al día (`itDay().c`) */
/* La suerte (`S.chW`) NO se pierde al cruzar sin cofre: solo se pone a 0 cuando sale uno. Entre dos tiradas pasan `CHCD` ms (`S.chT`). */
var CHCD=150000;
function chestRoll(){var p=chestP(),n=Date.now();if(!p||n-(S.chT||0)<CHCD)return;S.chT=n;dirty=true;if(Math.random()<p){S.chW=0;chestEvent()}}
function bAct(j){return (S.bst[j]||0)>Date.now()}
function bLeft(j){var m=Math.max(0,Math.ceil(((S.bst[j]||0)-Date.now())/1000));return Math.floor(m/60)+":"+("0"+m%60).slice(-2)}
function useScroll(j){
 if(!(S.scr[j]>0))return;
 var go=function(){if(!(S.scr[j]>0))return;S.scr[j]--;S.bst[j]=Math.max(Date.now(),S.bst[j]||0)+SCRT;log(SCR[j].ic+" Usas el "+SCR[j].n.toLowerCase()+": "+JOBS[j].n.toLowerCase()+" x"+SCRM+" durante 30 min más.");dirty=true;save();invKey="";render()};
 if(S.farm[j].id===null)return askConfirm("Nadie está "+(j==="wood"?"talando":"minando"),"El efecto empieza ya y el tiempo corre aunque no haya nadie. ¿Usarlo igualmente?","Usar",go);
 go()}
function chestEvent(){
 var o=document.createElement("div");o.className="evt";
 o.innerHTML='<div class="evc"><button class="evch" aria-label="Abrir el cofre">🧰</button><p class="evtx">Entre las sombras del camino asoma el cofre de un guerrero que nunca volvió.</p><p class="evh">👆 Toca el cofre para abrirlo</p></div>';
 document.body.appendChild(o);void o.offsetWidth;o.classList.add("on");
 var open=0;
 o.addEventListener("click",function(){
  if(open){o.remove();return}
  open=1;o.classList.add("open");itDay().c=(itDay().c||0)+1;
  var got={wood:0,ore:0},n=Math.random()<.25?2:1,i,h="";
  for(i=0;i<n;i++){
   if(gemUnl()&&Math.random()<RMP){var rm=recPick();S.rec[rm]=(S.rec[rm]||0)+1;h+='<div class="evr">📜 <b>Receta de '+MG[rm].n+'</b><br><span>Con '+recCost(rm)+' esquirlas da su gema.</span></div>';log("🧰 Cofre: Receta de "+MG[rm].n+".");continue}
   var j=Math.random()<.5?"wood":"ore";got[j]++;S.scr[j]=(S.scr[j]||0)+1}
  JOBK.forEach(function(j){if(got[j]){h+='<div class="evr">'+SCR[j].ic+' <b>'+SCR[j].n+'</b> ×'+got[j]+'<br><span>'+SCR[j].d+'</span></div>';log("🧰 Cofre: "+SCR[j].n+" ×"+got[j]+".")}});
  o.querySelector(".evtx").textContent="Lo que los caídos dejaron para el camino, ahora es tuyo.";
  var hn=o.querySelector(".evh");hn.insertAdjacentHTML("beforebegin",h);hn.textContent="👆 Toca para seguir · se usan en Farmeo o en la Mochila";
  hn.insertAdjacentHTML("beforebegin",'<button class="evq'+(S.chHelp?"":" glow")+'" aria-label="Cómo funciona el cofre">?</button><div class="evi" hidden>'+CHEST_INFO+'</div>');
  o.querySelector(".evq").onclick=function(e){e.stopPropagation();S.chHelp=1;dirty=true;this.classList.remove("glow");var iv=o.querySelector(".evi");iv.hidden=!iv.hidden};
  dirty=true;save();invKey="";render()});
}
function farmTick(){
 var now=Date.now();
 JOBK.forEach(function(j){
  var F=S.farm[j];
  if(F.id===null||!S.own[F.id]){F.t=now;return}
  var dt=Math.max(0,(now-F.t)/1000),bs=Math.max(0,Math.min(now,S.bst[j]||0)-F.t)/1000;dt+=bs*(SCRM-1);F.t=now; /* pergamino: el tiempo con efecto cuenta doble (también si estabas fuera) */
  if(F.store>=fcap(j)){F.acc=0;return}
  F.acc+=dt*fRate(j);var n=Math.floor(F.acc);
  if(n>0){n=Math.min(n,fcap(j)-F.store);F.acc-=Math.floor(F.acc);F.store+=n;if(j==="ore"&&fLv(F.id,j).lv>=FRLV){var fi,fc=0;for(fi=0;fi<n;fi++)if(Math.random()<FRP)fc++;if(fc){S.mats.esquirla=(S.mats.esquirla||0)+fc;log("🔷 Entre el mineral encuentras "+fc+" esquirla"+(fc>1?"s":"")+" arcana"+(fc>1?"s":"")+" ("+S.mats.esquirla+"/"+GEMN+" para fusionar).");invKey="";skKey="";mgKey=""}}farmXp(F.id,j,n);fpop(j,n);dirty=true}
 });
}
function farmFree(id){if(id===26&&S.team.indexOf(id)<0&&S.own[id]){S.team.unshift(id);partyKey="";arenaKey="";initHP();log(CH[id][0]+" vuelve al equipo de combate.")}}
function farmAssign(j,id){
 if(id!==26)return;
 var F=S.farm[j];if(F.id===id)return;
 var old=F.id,from=farmOf(id);
 if(from)S.farm[from].id=null;
 if(old!==null&&!from)farmFree(old);
 var k=S.team.indexOf(id);if(k>-1){S.team.splice(k,1);partyKey="";arenaKey="";initHP()}
 F.id=id;F.t=Date.now();F.acc=0;dirty=true;
 log(CH[id][0]+" empieza a "+JOBS[j].n.toLowerCase()+"."+(team().length?"":" ¡Ojo! No queda nadie en el equipo de combate."));
 save();render();
}
function farmUnassign(j){var F=S.farm[j];if(F.id===null)return;var id=F.id;F.id=null;log(CH[id][0]+" deja de "+JOBS[j].n.toLowerCase()+".");farmFree(id);dirty=true;save();render()}
function farmCollect(j){var F=S.farm[j];if(!F.store)return{};var n0=F.store;S.mats[j]=(S.mats[j]||0)+F.store;log("Recoges "+F.store+" de "+JOBS[j].mat+".");F.store=0;if(j==="ore"&&F.frag){S.mats.esquirla=(S.mats.esquirla||0)+F.frag;log("🔷 Entre el mineral hay "+F.frag+" esquirla"+(F.frag>1?"s":"")+" arcana"+(F.frag>1?"s":"")+" ("+S.mats.esquirla+" / "+GEMN+").");F.frag=0}var nb=nobleRoll(j,n0,fBest(j));if(Object.keys(nb).length){Object.keys(nb).forEach(function(k){S.mats[k]=(S.mats[k]||0)+nb[k]});log("✨ Entre lo recogido hay: "+nobleTxt(nb)+".");invKey="";crKey=""}save();render();return nb}
function fbg(j){return j==="wood"?"assets/img/farm_bg_wood.webp":"assets/img/farm_bg_ore.webp"}
function rng(seed){return function(){seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296}}
function drawCrate(cv){ /* almacén del farmeo (2026-12-01): cajón de tablas dibujado por código */
 var W=40,H=34;cv.width=W;cv.height=H;var c=cv.getContext("2d"),r=rng(3),x,y;
 for(y=0;y<H;y++)for(x=0;x<W;x++){var edge=x<2||x>=W-2||y<2||y>=H-2,pl=y%9===8,sh=Math.floor(r()*14);c.fillStyle=edge?"#3a2410":pl?"#4a2e14":"rgb("+(140+sh)+","+(96+sh)+","+(52+sh/2)+")";c.fillRect(x,y,1,1)}
 for(x=2;x<H-2;x++){c.fillStyle="#5a3a1a";c.fillRect(x+1,x,2,2);c.fillRect(W-x-3,x,2,2)}
}
function buildFarm(){
 var L=$("farml");L.innerHTML="";
 JOBK.forEach(function(j){
  var d=document.createElement("div");d.className="fcard";d.dataset.j=j;
  d.innerHTML='<h3>'+JOBS[j].tool+' '+JOBS[j].n+' · '+JOBS[j].mat+' <button class="btn fup" data-up="1" aria-label="Ampliar el almacén">'+(ic("storeup")||"⬆")+'</button><button class="btn finf" data-inf="1" aria-label="Información del oficio">ℹ</button></h3>'+
   '<div class="fscene" id="fs-'+j+'" style="background-image:url('+fbg(j)+')"><img class="ftr" alt="" hidden><div class="fch" hidden></div><img class="fsp" alt="" hidden>'+
   '<button class="fbox" aria-label="Recoger '+JOBS[j].mat.toLowerCase()+'"><canvas class="fcr"></canvas><span class="fbl"></span><span class="fbb"><i></i></span></button>'+
   '<div class="fempty">👆 Toca para '+JOBS[j].n.toLowerCase()+'</div><div class="fask" hidden>¿Dejar de '+JOBS[j].n.toLowerCase()+'? <button class="btn" data-fa="yes">✔</button><button class="btn" data-fa="no">✖</button></div></div>'+
   '<div class="finfo"><div class="fwho"></div><div class="xbar"><i class="fxi"></i></div><div class="fst"></div><div class="fvt dim"></div><div class="fsc" hidden><span class="fsb"></span> <button class="btn" data-sc="1"></button></div></div>';
  L.appendChild(d);
  drawCrate(d.querySelector(".fcr"));
 });
 L.addEventListener("click",function(e){
  var card=e.target.closest(".fcard");if(!card)return;var j=card.dataset.j,F=S.farm[j],ask=card.querySelector(".fask");
  var b=e.target.closest("button");
  if(b&&b.dataset.inf){jobInfo(j);return}
  if(b&&b.dataset.up){farmUp(j);return}
  if(b&&b.dataset.sc){useScroll(j);return}
  if(b&&b.classList.contains("fbox")){if(F.store){var n=F.store,nb=farmCollect(j);fpop(j,n,1);Object.keys(nb).forEach(function(k,i){ST(function(){fpop(j,0,1,"+"+nb[k]+" "+MAT[k][1])},350*(i+1))})}return}
  if(b&&b.dataset.fa==="yes"){ask.hidden=true;farmUnassign(j);return}
  if(b&&b.dataset.fa==="no"){ask.hidden=true;return}
  if(!e.target.closest(".fscene"))return;
  if(F.id===null){if(S.own[26])farmAssign(j,26)}
  else{ask.hidden=false;clearTimeout(ask._t);ask._t=setTimeout(function(){ask.hidden=true},4000)}
 });
}
function farmUp(j){ /* AMPLIAR EL ALMACÉN (2026-12-05): botón ⬆ de la cabecera de cada oficio (tocar la caja sigue siendo «Recoger»). Tarjeta con capacidad actual → siguiente, coste en ryo y en material propio (mochila + almacén) y Sí/No; se cierra pulsando fuera. */
 var F=S.farm[j],lv=S.fcap[j]|0,mx=lv>=FCAPS.length-1,h='<h2>'+JOBS[j].ic+' Almacén de '+JOBS[j].mat.toLowerCase()+'</h2>';
 var o=document.createElement("div");o.className="ovl";
 if(mx)h+='<p>Tu almacén ya está al máximo: <b>'+fcap(j)+'</b>.</p><p style="text-align:center"><button class="btn">Entendido</button></p>';
 else{var go=FUPO[lv+1],gm=FUPM[lv+1],have=(S.mats[j]||0)+F.store,ok=(S.gil||0)>=go&&have>=gm;
  h+='<p>Capacidad: <b>'+fcap(j)+'</b> → <b>'+FCAPS[lv+1]+'</b> (nivel '+lv+' de '+(FCAPS.length-1)+')</p><p class="'+((S.gil||0)>=go?"":"dim")+'">💰 Ryo: '+go+' (tienes '+fmt(S.gil||0)+')</p><p class="'+(have>=gm?"":"dim")+'">'+JOBS[j].ic+' '+JOBS[j].mat+': '+gm+' (tienes '+have+', contando el almacén)</p>'+(ok?'':'<p class="dim">Aún no te llega.</p>')+'<p style="text-align:center"><button class="btn" data-y="1"'+(ok?'':' disabled')+'>Ampliar</button> <button class="btn">Ahora no</button></p>'}
 o.innerHTML='<div class="win">'+h+'</div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");
  if(b&&b.dataset.y&&!b.disabled){var G=FUPO[lv+1],M=FUPM[lv+1],inv=Math.min(S.mats[j]||0,M);if((S.gil||0)<G||(S.mats[j]||0)+F.store<M)return;S.gil-=G;S.mats[j]=(S.mats[j]||0)-inv;F.store-=M-inv;S.fcap[j]=lv+1;log("⬆ Almacén de "+JOBS[j].mat.toLowerCase()+" ampliado: ahora guarda "+fcap(j)+".");dirty=true;save();invKey="";o.remove();render();return}
  if(e.target===o||b)o.remove()});document.body.appendChild(o)}
function jobInfo(j){ /* botón ℹ del oficio (2026-12-04, pedido del usuario): tabla de producción por nivel de oficio. Se cierra con «Entendido» o pulsando fuera. La producción usa la misma fórmula que fRate (sin pergamino). */
 var F=S.farm[j],cur=F.id!==null?fLv(F.id,j).lv:0,h='<h2>'+JOBS[j].tool+' '+JOBS[j].n+': producción por nivel</h2><p class="dim">Cada nivel de oficio sube la producción un 12 % de la base. Se sube con la práctica (nivel máx. '+FLMAX+').</p><table class="jtab" style="width:100%;text-align:center"><tr><th>Nivel</th><th>'+JOBS[j].mat+' / min</th><th>Práctica para subir</th></tr>',i;
 for(i=1;i<=FLMAX;i++)h+='<tr'+(i===cur?' style="color:var(--gold)"':'')+'><td>'+i+(i===cur?' ◀':'')+'</td><td>'+(JOBS[j].base*60*(1+.12*(i-1))).toFixed(1)+'</td><td>'+(i<FLMAX?fNeed(i):"—")+'</td></tr>';
 h+='</table><p class="dim">Con un pergamino la producción se multiplica por '+SCRM+' mientras dura.</p>'+nobleInfo(j,cur||fBest(j));
 var o=document.createElement("div");o.className="ovl";o.innerHTML='<div class="win long">'+h+'<p style="text-align:center"><button class="btn">Entendido</button></p></div>';
 o.addEventListener("click",function(e){if(e.target===o||e.target.closest("button"))o.remove()});document.body.appendChild(o)}
function fScene(j){
 var F=S.farm[j],sc=$("fs-"+j),id=F.id,mode=id===null?"empty":(id===26?"anim":"idle"),key=mode+"|"+id;
 if(fsKey[j]===key)return;fsKey[j]=key;
 var q=function(s){return sc.querySelector(s)};
 q(".fempty").hidden=mode!=="empty";q(".fsp").hidden=mode!=="anim";q(".fask").hidden=true;
 var idle=mode==="idle",showT=mode==="empty"||idle; /* en vacío se ve el árbol/la mina para poder tocarlos */
 q(".ftr").hidden=!showT;q(".fch").hidden=!idle;
 q(".ftr").src=j==="wood"?FW.tree:FW.rock; /* el mineral es el mismo dibujo que sale al minar (farm_13 = montón de farm_09 recortado, mismo lienzo 340x340) */if(idle){q(".fch").innerHTML=art(id);var im=q(".fch img");if(im)A(im,[{transform:"translateY(0)"},{transform:"translateY(-3px)"},{transform:"translateY(0)"}],1400,{iterations:Infinity})}
 if(mode==="anim"){q(".fsp").src=FW[FA[j].k][0];fIdx[j]=-1}
}
function fpop(j,n,box,txt){
 if($("p-farm").hidden)return;var sc=$("fs-"+j);if(!sc)return;
 var p=document.createElement("div");p.className="fpop"+(box?" fpb":"");p.innerHTML=txt||"+"+n+" "+JOBS[j].ic;sc.appendChild(p);
 A(p,[{transform:"translateY(0)",opacity:1},{transform:"translateY(-60px)",opacity:0}],1100);ST(function(){p.remove()},1100);
}
var fIdx={};
function farmAnim(){
 if($("p-farm").hidden)return;
 JOBK.forEach(function(j){
  if(S.farm[j].id!==26)return;
  var c=FA[j],d=c.d,cy=d.reduce(function(a,b){return a+b},0),t=Date.now()%cy,i=0,a=0;while(i<d.length-1&&t>=a+d[i]){a+=d[i];i++}
  if(i!==fIdx[j]){fIdx[j]=i;var sc=$("fs-"+j),im=sc.querySelector(".fsp");if(im&&!im.hidden)im.src=FW[c.k][i];
   if(i===c.hit)A(sc,[{transform:"translate(0,0)"},{transform:"translate(-3px,2px)"},{transform:"translate(3px,-1px)"},{transform:"translate(0,0)"}],150)}
 });
}
function updFarm(){
 if($("p-farm").hidden)return;
 JOBK.forEach(function(j){
  var F=S.farm[j],d=$("farml").querySelector('.fcard[data-j="'+j+'"]');if(!d)return;
  fScene(j);
  var id=F.id,o=id!==null?fLv(id,j):null,rt=fRate(j)*60;
  d.querySelector(".fwho").textContent=id===null?"Sin personaje asignado":CH[id][0]+" · Nv de oficio "+o.lv+(o.lv>=FLMAX?" (máx)":" ("+o.xp+"/"+fNeed(o.lv)+")");
  d.querySelector(".fxi").style.width=(o?(o.lv>=FLMAX?100:o.xp/fNeed(o.lv)*100):0)+"%";
  d.querySelector(".fst").textContent=id===null?"Producción: —":"Producción: "+rt.toFixed(1)+"/min"+(bAct(j)?" (x"+SCRM+")":"");
  d.querySelector(".fvt").textContent=nobleCard(j,o?o.lv:fBest(j));
  var sb=d.querySelector(".fsc"),sn=S.scr[j]||0;sb.hidden=!(sn||bAct(j));sb.querySelector(".fsb").textContent=bAct(j)?"🔥 x"+SCRM+" · "+bLeft(j):"";var sbt=sb.querySelector("button");sbt.hidden=!sn;sbt.innerHTML=SCR[j].ic+" "+(bAct(j)?"+30 min":"Usar pergamino")+" (×"+sn+")";
  var bx=d.querySelector(".fbox");bx.querySelector(".fbl").innerHTML=JOBS[j].ic+" "+F.store+"/"+fcap(j);bx.querySelector(".fbb i").style.width=(F.store/fcap(j)*100)+"%";var lv=S.fcap[j]|0,up=d.querySelector(".fup");up.classList.toggle("rd",lv<FCAPS.length-1&&(S.gil||0)>=FUPO[lv+1]&&(S.mats[j]||0)+F.store>=FUPM[lv+1]);up.classList.toggle("mx",lv>=FCAPS.length-1);
  bx.classList.toggle("has",F.store>0);bx.classList.toggle("full",F.store>=fcap(j));
 });
 $("mats").innerHTML=JOBK.map(function(j){return JOBS[j].ic+" "+JOBS[j].mat+": "+(S.mats[j]||0)}).join("   ");
}
