/* ===== INCURSIONES (detalle en docs/equipo/incursiones.md) =====
 Varios combates seguidos en una «guarida»; cada combate puede ser un GRUPO (hasta 3). El enemigo sale de `INC.l` (lista; `INC.f` = el primero), no de la etapa:
 `win()`/`wipe()` se desvían a `incWin()`/`incWipe()`. Cada dificultad copia la fuerza de una ETAPA (`c.eq[dificultad]`): nivel, vida y daño salen de las mismas fórmulas que esa etapa.
 `c.seq` = un combate por entrada, con la lista de tipos (`k`; ≥100 = jefe de `FN_B`). 2 entradas al día en total (`INC_DAY`), con anti-trampa del reloj (`incDay`). */
var INC_DAY=2,
 DIFS=[{n:"Normal",heal:.6,fang:.15},{n:"Difícil",heal:.4,fang:.2},{n:"Pesadilla",heal:.25,fang:.25}],
 INCOFF=[-4,-3,-2,-1,0], /* etapas que se restan a la fuerza de cada combate (el último = la fuerza de la dificultad) */
 INCS=[
 {id:"lobo",n:"Cubil de Nika",ic:"🐺",d:"Los lobos de la vieja selva guardan su cubil. Al fondo te esperan sus líderes, los Lobos alfa.",req:10,zone:0,
  eq:[15,35,50],seq:[[5],[5,5],[5,5,5],[103],[103,103]],rs:[2,3,3,4,6],rg:[30,35,40,50,200],ms:[1,1.5,2],fang:"colmillo_alfa"},
 {id:"jabali",n:"Cubil del Jabalí",ic:"🐗",d:"Los jabalíes guardan un botín de oro. Al fondo te esperan sus líderes, los Jabalíes alfa.",req:20,zone:0,
  eq:[18,38,52],seq:[[6],[6,6],[6,6,6],[105],[105,105]],rs:[0,0,0,0,0],rg:[200,300,400,600,1500],ms:[1,4,10],fang:"colmillo_jabali_alfa"}];
function incDay(){var n=new Date(Math.max(Date.now(),S.inc.mx||0));return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()}
function incLeft(){var o=S.inc;if(o.d!==incDay()){o.d=incDay();o.n=0}return Math.max(0,INC_DAY-o.n)}
function incFoe(k,eq,gh,ga){var b=k>=100,kk=b?k-100:k,z=zoneIx(eq);
 return{v:false,b:b,k:kk,cyc:0,n:eq,lv:Math.min(FLVMAX,lvOfStage(eq)+(b?BLVZ[Math.min(z,BLVZ.length-1)]:0)),name:b?FN_B[kk]:FN_N[kk],gh:gh,ga:ga}}
function incFoes(c,d){return c.seq.map(function(g,i){var n=g.length,eq=Math.max(1,c.eq[d]+INCOFF[i]);return g.map(function(k){return incFoe(k,eq,GRPH[n-1],GRPA[n-1])})})}
function incSet(I,i){I.i=i;I.l=I.foes[i];I.f=I.l[0]}
function incStats(c,d){var m=c.ms[d];return{st:c.rs.reduce(function(a,b){return a+Math.round(b*m)},0),g:c.rg.reduce(function(a,b){return a+Math.round(b*m)},0)}}
function incGain(I){return(I.st?"🌠 "+I.st+" · ":"")+"💰 "+fmt(I.g)}
function incStart(id,d){
 var c=INCS.filter(function(x){return x.id===id})[0];if(!c||INC||S.best<c.req||!team().length)return;
 if(d>(S.inc.u[id]||0)){log("Todavía no has desbloqueado esa dificultad.");return}
 if(!incLeft()){log("Hoy ya no te quedan entradas. Se renuevan a medianoche.");return}
 S.inc.n++;S.inc.mx=Math.max(S.inc.mx||0,Date.now());if(S.tutIncB===1)S.tutIncB=2;
 INC={id:id,c:c,dif:d,foes:incFoes(c,d),st:0,g:0,fang:0,zone:c.zone};incSet(INC,0);
 team().forEach(function(i){AH[i]=mhp(i);delete PSN[i];delete STN[i];delete WEB[i];delete CQ[i]});BF={};HT={};SHL={};FOT={};TE().ICE=0;
 dirty=true;save();goPanel("battle");spawn();log("Entras en «"+c.n+"» ("+DIFS[d].n+"). Combate 1 de "+INC.foes.length+".");render()}
function incDone(id){return!!((S.inc.done&&S.inc.done[id])||(S.inc.u[id]||0)>0)}
function incSkipOk(c,d){return incDone(c.id)&&d<=(S.inc.u[c.id]||0)&&!INC&&incLeft()>0&&teamPow()>=recPow(c.eq[d])}
function incSkip(id,d){ /* completa sola una incursión ya superada si tu poder iguala o supera el recomendado; gasta 1 entrada */
 var c=INCS.filter(function(x){return x.id===id})[0],r,fang=0;if(!c||!incSkipOk(c,d))return;
 r=incStats(c,d);S.inc.n++;S.inc.mx=Math.max(S.inc.mx||0,Date.now());S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+r.st;S.gil+=r.g;
 if(Math.random()<DIFS[d].fang){S.mats[c.fang]=(S.mats[c.fang]||0)+1;fang=1}
 S.inc.u[id]=Math.max(S.inc.u[id]||0,Math.min(DIFS.length-1,d+1));S.kills++;dirty=true;invKey="";save();incKey="";render();
 popup('<h2>⏩ Incursión saltada</h2><p><b>'+c.n+'</b> · '+DIFS[d].n+'</p><ul>'+(r.st?'<li>🌠 Piedras de mejora: <b>'+r.st+'</b></li>':'')+'<li>💰 Ryo: <b>'+fmt(r.g)+'</b></li>'+(fang?'<li>'+MAT[c.fang][1]+' '+MAT[c.fang][0]+': <b>1</b></li>':'')+'</ul><p class="dim">Entradas que te quedan hoy: '+incLeft()+' de '+INC_DAY+'.</p>')}
function incBanner(t,sub,rows,cls,ms){
 if($("p-battle").hidden)return;vHide();
 var d=document.createElement("div");d.id="vict";d.className="vict"+(cls?" "+cls:"");
 d.innerHTML='<div class="vt">'+t+'</div><div class="vs">'+sub+'</div>'+rows.map(function(r){return '<div class="vr" style="font-size:15px">'+r+'</div>'}).join("");
 d.style.animationDuration=ms+"ms";$("arena").appendChild(d);syncAnim()}
function incWin(){
 var I=INC,D=DIFS[I.dif],last=I.i>=I.foes.length-1,n=Math.round(I.c.rs[I.i]*I.c.ms[I.dif]),g=Math.round(I.c.rg[I.i]*I.c.ms[I.dif]),rows;
 evt("win");fightClear();
 S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+n;S.gil+=g;I.st+=n;I.g+=g;rows=[(n?"+"+n+" 🌠 piedras de mejora · ":"")+"+"+fmt(g)+" ryo"];
 if(last){if(Math.random()<D.fang){S.mats[I.c.fang]=(S.mats[I.c.fang]||0)+1;I.fang++;rows.push("¡Botín raro: "+MAT[I.c.fang][1]+" "+MAT[I.c.fang][0]+"!")}
  S.inc.u[I.id]=Math.max(S.inc.u[I.id]||0,Math.min(DIFS.length-1,I.dif+1));S.inc.done=S.inc.done||{};S.inc.done[I.id]=1;S.kills++}
 var ms=last?3600:1700;vict=Date.now()+ms;dirty=true;
 incBanner(last?"¡INCURSIÓN SUPERADA!":"¡COMBATE SUPERADO!","Combate "+(I.i+1)+" de "+I.foes.length,rows,"",ms);
 if(sumPending())ST(sumCheck,ms+300);
 victT=ST(last?function(){incEnd(true)}:incNext,ms)}
function incNext(){
 var I=INC;if(!I)return;vict=0;incSet(I,I.i+1);
 team().forEach(function(id){var m=mhp(id);if((AH[id]||0)>0)AH[id]=Math.min(m,AH[id]+m*DIFS[I.dif].heal);delete PSN[id];delete STN[id];delete WEB[id]});
 spawn();render();log("Combate "+(I.i+1)+" de "+I.foes.length+".");
 var f=$("foe");if(f&&!$("p-battle").hidden)A(f,[{opacity:0,transform:"translateX(40px) scale(.9)"},{opacity:1,transform:"none"}],450)}
function incWipe(){
 var I=INC;evt("wipe");fightClear();lose=1;log("Tu equipo cayó en la incursión.");
 incBanner("DERROTA","Tu equipo ha caído…",[I.g?"Te quedas con lo ganado: "+incGain(I):"No has conseguido nada esta vez."],"lose",LOSE_MS);
 var fo=$("foe");if(fo)fo.style.visibility="hidden";
 loseT=ST(function(){lose=0;vHide();incEnd(false)},LOSE_MS)}
function incEnd(won,quit){
 var I=INC;if(!I)return;INC=null;vict=0;
 team().forEach(function(id){AH[id]=mhp(id);delete PSN[id];delete STN[id];delete WEB[id];delete CQ[id]});BF={};HT={};SHL={};FOT={};TE().ICE=0;
 dirty=true;save();spawn();render();
 popup('<h2>'+(won?"🏆 ¡Incursión superada!":quit?"🚪 Has abandonado la incursión":"💀 Incursión terminada")+'</h2><p><b>'+I.c.n+'</b> · '+DIFS[I.dif].n+'</p><ul>'+(I.st?'<li>🌠 Piedras de mejora: <b>'+I.st+'</b></li>':'')+'<li>💰 Ryo: <b>'+fmt(I.g)+'</b></li>'+(I.fang?'<li>'+MAT[I.c.fang][1]+' '+MAT[I.c.fang][0]+': <b>'+I.fang+'</b></li>':'')+'</ul>'+(won&&I.dif<DIFS.length-1&&(S.inc.u[I.id]||0)===I.dif+1?'<p class="dim">¡Has desbloqueado la dificultad <b>'+DIFS[I.dif+1].n+'</b>!</p>':'')+'<p class="dim">Entradas que te quedan hoy: '+incLeft()+' de '+INC_DAY+'.</p>')}
function incShow(){if(!S.tutIncB&&!(S.inc.n>0))S.tutIncB=1;dirty=true;popup('<h2>🏰 ¡Nuevas incursiones!</h2><p>Has derrotado al <b>Lobo alfa</b> y se abre el <b>Cubil de Nika</b>, tu primera incursión.</p><ul><li>Son <b>5 combates seguidos</b>, con <b>grupos de enemigos</b>, y al final te esperan <b>dos jefes</b>.</li><li>Solo <b>2 entradas al día</b> entre todas las incursiones, se renuevan a medianoche.</li><li>Dan <b>🌠 piedras de mejora</b>. Si caes, te quedas con lo ganado.</li><li>La <b>velocidad x2</b> no se puede usar la primera vez: se abre cuando superas la incursión entera.</li><li>Entre combates recuperas poca vida y <b>los caídos no reviven</b>.</li></ul><p class="dim">Al cerrar esta ventana te señalo el botón <b>Normal</b>: púlsalo para hacer tu primera incursión.</p>')}
function incShow2(){dirty=true;popup('<h2>🐗 ¡Nueva incursión!</h2><p>Has derrotado al <b>Jabalí alfa</b> y se abre el <b>Cubil del Jabalí</b>.</p><ul><li>Es como el Cubil de Nika, pero algo más difícil.</li><li>En vez de piedras da mucho <b>💰 ryo</b>.</li><li>Las 2 entradas diarias se reparten entre todas las incursiones: elige dónde gastarlas.</li></ul>')}
var incKey="";function tpKey(){return Math.floor(teamPow())}
/* brillo de Incursiones: con entradas del día sin ver; al abrir la pestaña se apaga hasta el lote del día siguiente */
function incGlow(){if(S.best<10||INC||!incLeft())return false;if(!$("p-inc").hidden){S.inc.sn=incDay();dirty=true}return S.inc.sn!==incDay()}
function renderInc(){
 var inb=$("tinca"),mp=$("map");if(inb)inb.hidden=!INC;if(mp)mp.style.display=INC?"none":"";
 if(INC){powKey="";$("stage").textContent="🏰 "+INC.c.n+" · "+DIFS[INC.dif].n+" · Combate "+(INC.i+1)+" de "+INC.foes.length+" · "+incGain(INC);$("tprev").disabled=$("tnext").disabled=true}
 var t=$("tinc");if(t){t.hidden=S.best<10;t.classList.toggle("lk",false);t.classList.toggle("glow",S.tutIncB===1||incGlow())}
 if(S.best>=10&&!S.tutInc){S.tutInc=1;dirty=true;guide("inc")}
 if(S.best>=20&&!S.tutInc2&&S.tutInc&&!document.querySelector(".ovl")){S.tutInc2=1;dirty=true;incShow2()}
 var pn=$("p-inc");if(!pn||pn.hidden)return;
 var key=JSON.stringify([S.best,S.inc,tpKey(),S.mats.piedra_mejora||0,!!INC,S.tutIncB,incLeft()]);if(key===incKey)return;incKey=key;
 var h='<h2>🏰 Incursiones</h2><div class="dim">Entradas de hoy: <b style="color:var(--gold)">'+incLeft()+' / '+INC_DAY+'</b> (entre todas) · se renuevan a medianoche · 🌠 Piedras: <b>'+(S.mats.piedra_mejora||0)+'</b></div>';
 var tp=teamPow();
 INCS.forEach(function(c){
  if(S.best<c.req)return;
  h+='<div class="up"><div><div style="color:var(--gold)">'+c.ic+' '+c.n+'</div><div class="dim">'+c.d+' 5 combates seguidos.</div></div><div class="sumrow">'+DIFS.map(function(D,d){
   var ok=d<=(S.inc.u[c.id]||0),r=incStats(c,d),rp=recPow(c.eq[d]);
   return '<button class="btn'+(d===0&&c.id==="lobo"&&S.tutIncB===1?" gd":"")+'" data-inc="'+c.id+'" data-d="'+d+'"'+(ok&&!INC&&incLeft()?"":" disabled")+'>'+(ok?"":"🔒 ")+D.n+' · '+(r.st?'🌠 '+r.st:'💰 '+fmt(r.g))+'<br><small style="color:'+powCol(tp,rp)+'">💪 '+fmt(rp)+'</small></button>'}).join("")+'</div>'+(INCS.length&&DIFS.some(function(D,d){return incSkipOk(c,d)})?'<div class="sumrow">'+DIFS.map(function(D,d){return incSkipOk(c,d)?'<button class="btn" data-isk="'+c.id+'" data-d="'+d+'">⏩ Saltar '+D.n+'</button>':""}).join("")+'</div>':"")+'</div>'});
 h+='<div class="dim" style="margin-top:8px">💪 = poder recomendado de cada dificultad (verde: te sobra; amarillo: justo; rojo: te falta). Tu equipo: <b style="color:var(--gold)">'+fmt(tp)+'</b>.</div>';
 pn.innerHTML=h}
