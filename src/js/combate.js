// Objetos, botín, victoria/derrota, incursiones, turnos y ataques. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var ITEMS={
 potion:{n:"Poción",d:"restaura el 35% de PV"},
 ultra:{n:"Ultra poción",d:"restaura el 80% de PV"},
 panacea:{n:"Panacea",d:"cura todos los estados alterados"},
 elixir:{n:"Elixir",d:"restaura todos los PV y recarga la barra amarilla"},
 antidote:{n:"Antídoto",d:"cura el veneno"},
 phoenix:{n:"Pluma de fénix",d:"revive a un aliado caído (30% de PV)"}
};
(function(){var em={potion:"🧪",ultra:"⚗️",panacea:"🌿",elixir:"🍷",antidote:"💧",phoenix:"🪶"};Object.keys(em).forEach(function(k){ITEMS[k].i=ic(k)||em[k]})})();
var DROPS=[["potion",.1],["antidote",.05],["panacea",.025],["ultra",.025],["elixir",.014],["phoenix",.01]]; /* 2026-11-29: un 65 % menos (antes se acumulaban 200-350 pociones) */
function itemDropTxt(k){var d=DROPS.filter(function(x){return x[0]===k})[0];if(!d)return"";function p(v){return String(Math.round(v*1000)/10).replace(".",",")+" %"}return '<div class="dim">🎲 Botín al ganar un combate: <b>'+p(d[1])+'</b> en enemigos normales y <b>'+p(d[1]*3)+'</b> en jefes.'+(k==="ultra"?" Si un jefe no suelta ningún objeto, te da una segura.":"")+' No cae en el AFK ni en las incursiones. Límite de botín: <b>'+ITLIM[k][0]+' al día</b> (hoy quedan '+itDropLeft(k)+').</div>'}
function mhp(id){return st(id).hp}
function alive(id){return (AH[id]||0)>0}
function allyEls(){return [].slice.call($("allies").children)}
function elOf(id){return allyEls().filter(function(x){return +x.dataset.id===id})[0]}
function turnTime(id){return 300/st(id).vel}
function eTime(){return 300/foeVel()}
function eTimeE(e){return 300/(foeVelOf(grpOn()&&e.f?e.f:curFoe())*(e.fury?FURV:1)*erkVel(e))} /* furia: +25 % de velocidad */
function hdn(){return $("p-battle").hidden}
function initHP(){team().forEach(function(id){var m=mhp(id);if(AH[id]===undefined||AH[id]>m)AH[id]=m;if(YB[id]===undefined)YB[id]=.35;if(TGA[id]===undefined)TGA[id]=Math.random()*.35})}
function fitTeam(){initHP()}
var LD=[];
function dropFx(){
 if(hdn()||!LD.length)return;var f=TF(),n=LD.length,p=C(f),w=$("arena").clientWidth;
 LD.forEach(function(ic,i){ST(function(){var x=Math.min(Math.max(p.x+(i-(n-1)/2)*56,30),w-30);mk("drp",ic+" +1",{x:x,y:Math.max(70,p.y-30)},null,1600)},200+i*260)});
}
/* AVISO DISCRETO EN LA ARENA (2026-12-01, pedido del usuario): cartelito arriba, como el de «se oyen ruidos más atrás» de Orin (`.rum`), que sale unos 5 s y se va solo; si hay varios, salen uno detrás de otro. No sale con el combate oculto (AFK). */
var NOTEQ=[],noteBusy=false;
function arenaNote(txt,cls){if(hdn())return;NOTEQ.push([txt,cls]);if(!noteBusy)noteNext()}
function noteNext(){var n=NOTEQ.shift(),a=$("arena");if(!n||!a||hdn()){NOTEQ=[];noteBusy=false;return}noteBusy=true;var e=document.createElement("div");e.className="rum "+(n[1]||"");e.textContent=n[0];a.appendChild(e);setTimeout(function(){e.remove();noteNext()},5300)}
function itGot(k,r){S.items[k]=(S.items[k]||0)+1;r.push(k);var o=itDay();o.g[k]=(o.g[k]||0)+1;if(o.g[k]>=ITLIM[k][0]){log("Has llegado al límite diario de botín de "+ITEMS[k].n+" ("+ITLIM[k][0]+"). Se renueva a medianoche.");arenaNote("Límite diario de «"+ITEMS[k].n+"» alcanzado: no caerá más hasta medianoche.","lim")}}
function dropItems(first){
 var r=[],b=boss(),nm=[];LD=[];
 DROPS.forEach(function(d){if(Math.random()<d[1]*(b?3:1)*SH()&&itDropLeft(d[0])>0)itGot(d[0],r)});
 if(b&&!r.length&&itDropLeft("ultra")>0)itGot("ultra",r)
 r.forEach(function(k){nm.push(ITEMS[k].n);LD.push(ITEMS[k].i)});
 matDrops(curFoe()).forEach(function(d){if((first&&d[0]==="piedra_mejora")||matRoll(d[0],d[1],SD())){S.mats[d[0]]=(S.mats[d[0]]||0)+1;nm.push(MAT[d[0]][1]+" "+MAT[d[0]][0]);LD.push(MAT[d[0]][1])}});
 pzDrops(b).forEach(function(id){S.bag.push(rollPiece(id,RLV[EQ[id][3]][0]));nm.push(EQ[id][2]+" "+EQ[id][0]);LD.push(EQ[id][2]);invKey=""});
 if(nm.length&&!S.unl.bag){S.unl.bag=1;S.tutBag=2;dirty=true;guide("bag")}
 return nm.join(", ");
}
function win(){if(vict)return;if(INC)return incWin();evt("win");fightClear();
 var rg=Math.ceil(rew()*SH()),rc=0;S.gil+=rg;rg+=GRG;GRG=0; /* el cartel enseña el oro de todo el grupo */S.kills++;S.chW=(S.chW||0)+1;
 var nw=S.stage>S.best;
 if(val()){dirty=true;if(nw){log("¡Valerius derrotado! Recibes 3 cristales.");S.cry+=3;rc=3}else log("¡Valerius derrotado otra vez! Sin cristales: ya los recibiste.")}else if(boss()){if(nw){rc=2+Math.floor(S.stage/10);S.cry+=rc;log("¡Guardián derrotado! Recibes cristales.")}else log("¡Guardián derrotado otra vez! Sin cristales: ya los recibiste.")}
 S.best=Math.max(S.best,S.stage);qCount(1);petKill(TE().rw||1,TE().f);
 var dr=dropItems(nw&&boss());dropFx();giveXp(SH());
 var cpn=nw&&cpAt(S.stage),dur=cpn?4200:1800;
 vict=Date.now()+dur;vShow(rg,rc,dr,cpn,dur);if(sumPending())ST(sumCheck,dur+300);victT=ST(cpn&&!S.tutCp?function(){S.tutCp=1;S.unl.farm=1;dirty=true;cpTut(function(){guide("farm");guide("map");nextStage()})}:nextStage,dur);if(cpn)log("🚩 Punto de control: si caes, reaparecerás en la etapa "+(S.stage+1)+".");
}
function nextStage(){
 if(S.stage===29&&!S.cineB){orinCine(function(){S.cineB=1;dirty=true;nextStage()});return} /* primera vez: cinemática de Orin ANTES de saltar a la etapa 30 (la Bestia); `vict` sigue puesto, así que el combate está en pausa */
 vict=0;var free=canLoop(); /* «Repetir etapa» (2026-12-02, pedido del usuario): SOLO si repites la misma etapa (S.loop en etapa libre) todos se curan al máximo y los caídos reviven llenos; al PASAR a la siguiente etapa (también en las ya superadas) la vida se mantiene: +25 % y los caídos al 30 %. Antes: en cualquier etapa libre se curaba todo al pasar a la siguiente. */
 if(rtOn())S.stage=rtNext(S.stage);else if(!(S.loop&&free)){if(S.stage>=LASTST){S.stage=LASTST;log("🚧 Aquí acaban las etapas por ahora: ¡próximamente habrá más! Repites la etapa "+LASTST+".")}else S.stage++} /* trayecto: a la siguiente etapa elegida (tras la última, a la primera); con S.loop la vida se llena igual que en «Repetir etapa» */
 team().forEach(function(id){var m=mhp(id);if(free&&S.loop)AH[id]=m;else if((AH[id]||0)<=0)AH[id]=Math.ceil(m*.3);else AH[id]=Math.min(m,AH[id]+m*.25);delete PSN[id];delete STN[id];delete WEB[id]});
 spawn();render();frontWarn();
 var f=$("foe");if(f&&!$("p-battle").hidden)A(f,[{opacity:0,transform:"translateX(40px) scale(.9)"},{opacity:1,transform:"none"}],450);
}
/* Combate en curso guardado aparte (cada ~0,4 s y al cerrar): si recargas la página en un tramo sin superar, se recupera la vida de aliados y enemigo en vez de empezar de cero (antes era una forma de saltarse el punto de control). */
var FK="crystal-chronicles-fight",fsT=0;
function fightClear(){try{localStorage.removeItem(FK)}catch(e){}}
function fightSave(force){if(clNoSave){fightClear();return}
 var n=Date.now();if(!force&&n-fsT<400)return;fsT=n;
 try{if(INC||vict||lose||S.stage<=cp()||!team().length){localStorage.removeItem(FK);return}
  localStorage.setItem(FK,JSON.stringify({st:S.stage,tm:team().join(","),ah:AH,yb:YB,ps:PSN,sn:STN,eh:TE().hp,bt:BF,fb:TE().FB,fp:TE().FP,pv:PROV,bk:TE().BRK,rv:REVU?1:0,gp:grpOn()?1:0}))}catch(e){}
}
function fightRestore(){
 try{var r=localStorage.getItem(FK);if(!r)return;var d=JSON.parse(r);
  if(!d||d.st!==S.stage||S.stage<=cp()||d.tm!==team().join(","))return;
  var ids=team();if(!ids.some(function(i){return (d.ah[i]||0)>0}))return;
  ids.forEach(function(i){AH[i]=Math.max(0,Math.min(mhp(i),+d.ah[i]||0));if(d.yb&&d.yb[i]!==undefined)YB[i]=Math.min(ybMax(i),+d.yb[i]||0);if(d.ps&&d.ps[i])PSN[i]=+d.ps[i]>1?VENF:true;if(d.sn&&d.sn[i]>0)STN[i]=Math.min(9,+d.sn[i]||0)});
  if(!d.gp){TE().hp=Math.max(1,Math.min(eMax(),+d.eh||eMax()));TE().FB=(d.fb||[]).filter(function(b){return b&&b.t>0&&b.d>0}).slice(0,4).map(function(b){return{t:Math.min(3,+b.t),d:+b.d}});TE().FP=Math.max(0,Math.min(5,+d.fp||0));TE().BRK=Math.max(0,Math.min(BRT,+d.bk||0))} /* con un GRUPO (gp) solo se guardan los aliados: los enemigos reaparecen enteros */PROV=Math.max(0,Math.min(PRT,+d.pv||0));REVU=!!d.rv;BF={};if(d.bt)ids.forEach(function(i){BF[i]=Math.max(0,Math.min(BUFT+1,+d.bt[i]||0))});
 }catch(e){}
}
/* DERROTA (2026-11-30): al caer los tres, el combate se queda quieto `LOSE_MS` con el cartel (`defShow`) y los personajes arrodillados; la etapa nueva se fija en el acto (así recargar no sirve para esquivar la caída) pero la curación y el nuevo enemigo llegan al acabar el cartel. */
var lose=0,loseT=0,LOSE_MS=3200;
function defShow(bk,st,ms){
 if($("p-battle").hidden)return;vHide();
 var d=document.createElement("div");d.id="vict";d.className="vict lose";
 d.innerHTML='<div class="vt">DERROTA</div><div class="vs">Tu equipo ha caído…</div><div class="vr">'+(bk?'🚩 Vuelves al último punto de control<br>Reapareces en la etapa '+st:'Retrocedes a la etapa '+st+' para recuperarte')+'</div>';
 d.style.animationDuration=ms+"ms";$("arena").appendChild(d);syncAnim()
}
/* ===== INCURSIONES (2026-11-30, orden del usuario; detalle en docs/equipo/incursiones.md) =====
 Varios combates seguidos (4 enemigos + jefe) en una «guarida». El combate normal sigue siendo el mismo, pero el enemigo sale de `INC.f` (`curFoe()`) y no de la etapa: `win()`/`wipe()` se desvían a `incWin()`/`incWipe()`. Enemigos de NIVEL FIJO (no se adaptan al jugador: si ya eres muy fuerte, los destrozas). 3 dificultades (`DIFS`): Normal (para pasarla con el combate automático, sin objetos ni magias), Difícil (hay que usar alguna poción) y Pesadilla (exige usar bien todo). Las piedras de mejora se dan al ganar CADA combate (si cierras el juego o caes, te quedas con lo ganado). 2 entradas al día en total (`INC_DAY`), con anti-trampa del reloj (`incDay`). */
var INC_DAY=2,
 DIFS=[{n:"Normal",dl:0,hp:.85,atk:.8,heal:.6,m:1,fang:.15},{n:"Difícil",dl:3,hp:1.15,atk:1.05,heal:.4,m:1.5,fang:.2},{n:"Pesadilla",dl:7,hp:1.6,atk:1.4,heal:.25,m:2,fang:.25}],
 INCS=[{id:"lobo",n:"Cubil de Nika",ic:"🐺",d:"Los lobos de la vieja selva guardan su cubil. Al fondo te espera su líder, el Lobo alfa.",req:10,zone:0,
  seq:[{st:4,lv:7},{st:4,lv:8},{st:4,lv:9},{st:4,lv:10},{st:10}],rs:[2,3,3,4,6],rg:[30,35,40,50,200],fang:"colmillo_alfa"}];
function incDay(){var n=new Date(Math.max(Date.now(),S.inc.mx||0));return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()}
function incLeft(){var o=S.inc;if(o.d!==incDay()){o.d=incDay();o.n=0}return Math.max(0,INC_DAY-o.n)}
function incFoes(c,d){var D=DIFS[d];return c.seq.map(function(q){var f=Object.assign({},foeOf(q.st));f.lv=Math.min(FLVMAX,(q.lv||f.lv)+D.dl);f.xh=D.hp;f.xa=D.atk;return f})}
function incStart(id,d){
 var c=INCS.filter(function(x){return x.id===id})[0];if(!c||INC||S.best<c.req||!team().length)return;
 if(d>(S.inc.u[id]||0)){log("Todavía no has desbloqueado esa dificultad.");return}
 if(!incLeft()){log("Hoy ya no te quedan entradas. Se renuevan a medianoche.");return}
 S.inc.n++;S.inc.mx=Math.max(S.inc.mx||0,Date.now());if(S.tutIncB===1)S.tutIncB=2;
 INC={id:id,c:c,dif:d,i:0,foes:incFoes(c,d),st:0,g:0,fang:0,zone:c.zone};INC.f=INC.foes[0];
 team().forEach(function(i){AH[i]=mhp(i);delete PSN[i];delete STN[i];delete WEB[i];delete CQ[i]});BF={};HT={};SHL={};FOT={};TE().ICE=0;
 dirty=true;save();goPanel("battle");spawn();log("Entras en «"+c.n+"» ("+DIFS[d].n+"). Combate 1 de "+INC.foes.length+".");render()}
function incBanner(t,sub,rows,cls,ms){
 if($("p-battle").hidden)return;vHide();
 var d=document.createElement("div");d.id="vict";d.className="vict"+(cls?" "+cls:"");
 d.innerHTML='<div class="vt">'+t+'</div><div class="vs">'+sub+'</div>'+rows.map(function(r){return '<div class="vr" style="font-size:15px">'+r+'</div>'}).join("");
 d.style.animationDuration=ms+"ms";$("arena").appendChild(d);syncAnim()}
function incWin(){
 var I=INC,D=DIFS[I.dif],last=I.i>=I.foes.length-1,n=Math.round(I.c.rs[I.i]*D.m),g=Math.round(I.c.rg[I.i]*D.m),rows;
 evt("win");fightClear();
 S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+n;S.gil+=g;I.st+=n;I.g+=g;rows=["+"+n+" 🌠 piedras de mejora · +"+fmt(g)+" oro"];
 if(last){if(Math.random()<D.fang){S.mats[I.c.fang]=(S.mats[I.c.fang]||0)+1;I.fang++;rows.push("¡Botín raro: "+MAT[I.c.fang][1]+" "+MAT[I.c.fang][0]+"!")}
  S.inc.u[I.id]=Math.max(S.inc.u[I.id]||0,Math.min(DIFS.length-1,I.dif+1));S.inc.done=S.inc.done||{};S.inc.done[I.id]=1;S.kills++}
 var ms=last?3600:1700;vict=Date.now()+ms;dirty=true;
 incBanner(last?"¡INCURSIÓN SUPERADA!":"¡COMBATE SUPERADO!","Combate "+(I.i+1)+" de "+I.foes.length,rows,"",ms);
 if(sumPending())ST(sumCheck,ms+300);
 victT=ST(last?function(){incEnd(true)}:incNext,ms)}
function incNext(){
 var I=INC;if(!I)return;vict=0;I.i++;I.f=I.foes[I.i];
 team().forEach(function(id){var m=mhp(id);if((AH[id]||0)>0)AH[id]=Math.min(m,AH[id]+m*DIFS[I.dif].heal);delete PSN[id];delete STN[id];delete WEB[id]});
 spawn();render();log("Combate "+(I.i+1)+" de "+I.foes.length+".");
 var f=$("foe");if(f&&!$("p-battle").hidden)A(f,[{opacity:0,transform:"translateX(40px) scale(.9)"},{opacity:1,transform:"none"}],450)}
function incWipe(){
 var I=INC;evt("wipe");fightClear();lose=1;log("Tu equipo cayó en la incursión.");
 incBanner("DERROTA","Tu equipo ha caído…",[I.st?"Te quedas con lo ganado: "+I.st+" 🌠":"No has conseguido nada esta vez."],"lose",LOSE_MS);
 var fo=$("foe");if(fo)fo.style.visibility="hidden";
 loseT=ST(function(){lose=0;vHide();incEnd(false)},LOSE_MS)}
function incEnd(won,quit){
 var I=INC;if(!I)return;INC=null;vict=0;
 team().forEach(function(id){AH[id]=mhp(id);delete PSN[id];delete STN[id];delete WEB[id];delete CQ[id]});BF={};HT={};SHL={};FOT={};TE().ICE=0;
 dirty=true;save();spawn();render();
 popup('<h2>'+(won?"🏆 ¡Incursión superada!":quit?"🚪 Has abandonado la incursión":"💀 Incursión terminada")+'</h2><p><b>'+I.c.n+'</b> · '+DIFS[I.dif].n+'</p><ul><li>🌠 Piedras de mejora: <b>'+I.st+'</b></li><li>💰 Oro: <b>'+fmt(I.g)+'</b></li>'+(I.fang?'<li>'+MAT[I.c.fang][1]+' '+MAT[I.c.fang][0]+': <b>'+I.fang+'</b></li>':'')+'</ul>'+(won&&I.dif<DIFS.length-1&&(S.inc.u[I.id]||0)===I.dif+1?'<p class="dim">¡Has desbloqueado la dificultad <b>'+DIFS[I.dif+1].n+'</b>!</p>':'')+'<p class="dim">Entradas que te quedan hoy: '+incLeft()+' de '+INC_DAY+'.</p>')}
function incShow(){if(!S.tutIncB&&!(S.inc.n>0))S.tutIncB=1;dirty=true;popup('<h2>🏰 ¡Nuevas incursiones!</h2><p>Has derrotado al <b>Lobo alfa</b> y se abre el <b>Cubil de Nika</b>, tu primera incursión.</p><ul><li>Son <b>5 combates seguidos</b> (4 enemigos y un jefe).</li><li>Solo <b>2 entradas al día</b>, se renuevan a medianoche.</li><li>Dan <b>🌠 piedras de mejora</b>. Si caes, te quedas con lo ganado.</li><li>La <b>velocidad x2</b> no se puede usar la primera vez: se abre cuando superas la incursión entera.</li><li>Entre combates recuperas poca vida y <b>los caídos no reviven</b>.</li></ul><p class="dim">Al cerrar esta ventana te señalo el botón <b>Normal</b>: púlsalo para hacer tu primera incursión.</p>')}
var incKey="";
function renderInc(){
 var inb=$("tinca"),mp=$("map");if(inb)inb.hidden=!INC;if(mp)mp.style.display=INC?"none":"";
 if(INC){powKey="";$("stage").textContent="🏰 "+INC.c.n+" · "+DIFS[INC.dif].n+" · Combate "+(INC.i+1)+" de "+INC.foes.length+" · 🌠 "+INC.st;$("tprev").disabled=$("tnext").disabled=true}
 var t=$("tinc");if(t){t.hidden=S.best<10;t.classList.toggle("lk",false);t.classList.toggle("glow",S.tutIncB===1)}
 if(S.best>=10&&!S.tutInc){S.tutInc=1;dirty=true;guide("inc")}
 var pn=$("p-inc");if(!pn||pn.hidden)return;
 var key=JSON.stringify([S.best,S.inc,S.mats.piedra_mejora||0,!!INC,S.tutIncB,Math.floor(Date.now()/60000)]);if(key===incKey)return;incKey=key;
 var h='<h2>🏰 Incursiones</h2><div class="dim">Entradas de hoy: <b style="color:var(--gold)">'+incLeft()+' / '+INC_DAY+'</b> · se renuevan a medianoche · 🌠 Piedras: <b>'+(S.mats.piedra_mejora||0)+'</b></div>';
 INCS.forEach(function(c){
  h+='<div class="up"><div><div style="color:var(--gold)">'+c.ic+' '+c.n+'</div><div class="dim">'+c.d+' 5 combates seguidos.</div></div><div class="sumrow">'+DIFS.map(function(D,d){
   var ok=d<=(S.inc.u[c.id]||0),n=c.rs.reduce(function(a,b){return a+Math.round(b*D.m)},0);
   return '<button class="btn'+(d===0&&S.tutIncB===1?" gd":"")+'" data-inc="'+c.id+'" data-d="'+d+'"'+(ok&&!INC&&incLeft()?"":" disabled")+'>'+(ok?"":"🔒 ")+D.n+' · 🌠 '+n+'</button>'}).join("")+'</div></div>'});
 h+='<div class="dim" style="margin-top:8px">Normal: se pasa con el combate automático. Difícil: usa alguna poción. Pesadilla: exige usar bien objetos, habilidades y magias. Cada dificultad se abre al superar la anterior. Entre combates recuperas poca vida y los caídos no reviven.</div>';
 pn.innerHTML=h}
function wipe(){if(lose)return;if(INC)return incWipe();evt("wipe");if(sumPending()){sumAsked=false;ST(sumCheck,LOSE_MS+300)}fightClear();var bk=S.stage>cp();S.stage=bk?cp()+1:Math.max(1,S.stage-1);
 lose=1;log(bk?"Tu equipo cayó. Vuelves al punto de control: etapa "+S.stage+".":"Tu equipo cayó. Retrocedes una etapa para recuperarte.");defShow(bk,S.stage,LOSE_MS);var fo=$("foe");if(fo)fo.style.visibility="hidden"; /* sin enemigo mientras sale el cartel: su nombre ya sería el de la etapa nueva; spawn() lo vuelve a mostrar */
 loseT=ST(function(){lose=0;vHide();team().forEach(function(id){AH[id]=mhp(id);delete PSN[id];delete STN[id];delete WEB[id];delete CQ[id]});spawn();render()},LOSE_MS)}
var SLOW=.02; /* barras con el menú de órdenes abierto (antes .08: con las barras sin pausa se hacía corto; 2026-12-01) */
function tick(dt){if(vict||lose||tutPause||TCW)return;if(!team().length)return;step((cmdFor!==null?dt*SLOW:dt)*BSPD)}
function step(dt){
 var ids=team();if(!ids.length)return;
 initHP();
 ids.forEach(function(id){if(alive(id)){YB[id]=Math.min(ybMax(id),(YB[id]||0)+dt/(CMDT[id]||24)*(HT[id]>0?HASTE:1));if(HT[id]>0)HT[id]=Math.max(0,HT[id]-dt)}});
 ids.forEach(function(id){if(SHL[id]>0)SHL[id]=Math.max(0,SHL[id]-dt)});EL.forEach(function(e){if(e.ICE>0)e.ICE=Math.max(0,e.ICE-dt)});
 /* BARRAS SIN PAUSA (2026-12-01, opción elegida por el usuario): las barras de turno siguen llenándose mientras otro actúa; solo no sube la de quien está actuando (ACTOR: id del aliado o "e" = enemigo). Antes se paraban todas durante cada animación. */
 var bi=null,bv=.9999;
 furyChk();serpChk();erkChk();
 ids.forEach(function(id){if(!alive(id)||(busy&&ACTOR===id))return;TGA[id]=(TGA[id]||0)+dt/turnTime(id)*(WEB[id]>0?.5:1);if(TGA[id]>bv){bv=TGA[id];bi=id}});
 if(!(busy&&ACTOR==="e"))EL.forEach(function(e){if(e.hp>0)e.tg+=dt/eTimeE(e)*(e.ICE>0?ICEM:1)}); /* cada enemigo tiene su barra de turno y su velocidad */
 if(busy)return;
 var ei=-1,ev=bv;EL.forEach(function(e,i){if(e.hp>0&&e.tg>ev){ev=e.tg;ei=i}});
 if(ei>-1){enemyTurn(ei);return}
 if(bi!==null)allyTurn(bi);
}
function applyFoeSkill(k,base){
 var fo=TF(),p=!hdn()&&fo?C(fo):null;
 if(k==="bleed"){if(TE().FB.length>=4)TE().FB.shift();TE().FB.push({t:3,d:base*.5});if(p)mk("fxp","🩸 Sangrado",{x:p.x,y:p.y-70},"#ff5470",1000)}
 else if(k==="venom"){TE().FP=5;if(p)mk("fxp","☠ Veneno",{x:p.x,y:p.y-70},"#7be08a",1000)}
}
function foeDots(){
 var fo=TF(),p=!hdn()&&fo?C(fo):null,f=curFoe(),tot=0,v=0;
 TE().FB.forEach(function(b){tot+=b.d;b.t--});TE().FB=TE().FB.filter(function(b){return b.t>0});
 var pt=1+petBonus().t;tot*=pt;
 if(TE().FP>0){v=eMax()*.03*((f.b||f.v)?.5:1)*pt;TE().FP--}
 tot*=cz(TE());v*=cz(TE());
 if(tot>0){TE().hp-=tot;if(p)mk("dmg","🩸 -"+fmt(tot),{x:p.x-10,y:p.y-30},"#ff5470",900)}
 if(v>0){TE().hp-=v;if(p)mk("dmg","☠ -"+fmt(v),{x:p.x+16,y:p.y-52},"#7be08a",900)}
 if((tot>0||v>0)&&p){A(fo,[{filter:"none"},{filter:"brightness(1.6)"},{filter:"none"}],300)}
 if(TE().hp<=0&&!vict){foeDown();return true}
 return false;
}
function dealFoe(d){if(camMiss())return;d*=cz(TE())*erkRed(TE());TE().hp-=d;if(TE().hp<=0&&!vict)foeDown()}
/* MUERTE DE UN ENEMIGO (2026-12-05, pedido del usuario: «cuando muera un enemigo, aunque queden más vivos, que salga la animación de muerte»): `foeDeath(el,hide)` deja una COPIA del dibujo encima (z-index 30, sin barra ni cartel) que se pone blanca, tiembla y se deshace hacia arriba en 760 ms. Se usa con CADA muerte, también la del último (entonces `hide`=true: el dibujo real se oculta, `spawn()` lo vuelve a mostrar). Antes (hasta el 2026-12-05): solo si quedaban más vivos, y era un simple desvanecido de 520 ms por DEBAJO del siguiente enemigo, que ocupa el mismo sitio de golpe: apenas se notaba. */
function foeDeath(el,hide){if(!el||hdn())return;var gh=el.cloneNode(true);gh.removeAttribute("id");gh.className=el.className+" ghost";gh.classList.remove("tgt","hurt","atk","prey");gh.style.pointerEvents="none";gh.style.animation="none";gh.style.zIndex=30;[].forEach.call(gh.querySelectorAll(".ehm,.ename,.sbs"),function(x){x.remove()});
 el.parentNode.insertBefore(gh,el);
 A(gh,[{opacity:1,transform:"none",filter:"none",offset:0},{opacity:1,transform:"translateX(9px)",filter:"brightness(3) saturate(0)",offset:.18},{opacity:1,transform:"translateX(-6px) scale(1.04)",filter:"brightness(2.2) saturate(0)",offset:.4},{opacity:0,transform:"translateY(-30px) scale(.5) rotate(8deg)",filter:"brightness(3) saturate(0) blur(3px)",offset:1}],760,{fill:"forwards",easing:"ease-in"});
 if(hide)el.style.visibility="hidden";ST(function(){gh.remove()},800)}
/* Cae un enemigo: SIEMPRE sale su animación de muerte; si quedan más, pasa al final de la lista (el siguiente vivo se convierte en el que ataca, `EL[0]`) y se elige nuevo objetivo; si era el último, victoria. */
function foeDown(){var d=TE(),lead=TI===0;if(splitFoe(d))return;cmpFall(d);if(!liveE().some(function(e){return e!==d&&e.hp>0})){foeDeath(TF(),true);win();return}
 if(PREY===d)PREY=null;foeLoot();foeDeath(TF());
 EL.splice(EL.indexOf(d),1);EL.push(d);autoT();render();
 if(lead&&!hdn()){var nl=$("foe");if(nl)A(nl,[{opacity:0,transform:"translateX(24px)"},{opacity:1,transform:"none"}],380)}}
function hitFoe(d,kind,col,par,main){
 if(camMiss())return;var w=CR.win,crit=false;d*=cz(TE())*erkRed(TE()); /* Coraza de la manada */
 if(main&&w&&!w.used){if(w.tapped){crit=true;w.used=true;d*=w.m}else CR.last={w:w,d:d}}
 TE().hp-=d;impact(kind,col,par,d);if(crit)showCrit(d);
 if(TE().hp<=0&&!vict)foeDown();render();
}
function dealAlly(id,d,hid){
 if(!alive(id))return;if(SHL[id]>0)d=d*SHM;if(id===25&&PVA)d*=PRRED;AH[id]=Math.max(0,AH[id]-d);
 var el=elOf(id);
 if(!hid&&el){hurtAlly(el);var p=C(el);mk("dmg r","-"+fmt(d),{x:p.x,y:p.y-40},null,800)}
 if(AH[id]<=0){if(id===25){PROV=0;PVA=false}delete CQ[id];delete PSN[id];delete STN[id];delete WEB[id];log(CH[id][0]+" ha caído.");if(!team().some(alive))wipe()}
 render();
}
function healNow(id,h){var b=AH[id]||0;AH[id]=Math.min(mhp(id),b+h*hmul());return AH[id]-b}
function anyHurt(){return team().some(function(i){return alive(i)&&AH[i]<mhp(i)*.97})}
function poisoners(){var f=curFoe();return !f.v&&((!f.b&&f.k===7)||(f.b&&(f.k===4||f.k===1)))}
/* TUTORIAL DE ESTADOS NEGATIVOS: la primera vez que envenenan a alguien el combate se pausa (tutPause) hasta cerrar la ventana. */
var tutPause=false;
/* TUTORIAL DE LA CARTA DEL PERSONAJE (2026-11-30, idea del usuario): al empezar, una carta GRANDE de ejemplo y un paso por barra (vida, turno, amarilla, experiencia) con la barra resaltada. `force` = repetirlo desde la pestaña Tutoriales. */
var CARDT=[
 {s:"",t:"Tu carta de personaje",d:"Esta es la carta de <b>tu protagonista</b>. En combate verás una así por cada personaje de tu equipo: te dice cómo está y desde ella le das órdenes. Te enseño qué es cada cosa."},
 {s:".pbar,.pt",t:"❤️ Vida (barra verde)",d:"Es la vida del personaje. Cuando llega a <b>0</b>, el personaje <b>cae</b>. Si caen los tres, pierdes el combate."},
 {s:".tbar",t:"⏱️ Turno (barra azul fina)",d:"Se llena sola. Cuando se llena, el personaje <b>actúa</b>: ataca al enemigo."},
 {s:".ybar",t:"⚡ Barra amarilla",d:"También se llena sola, más despacio. Es la energía para lo especial: con <b>media barra</b> (la rayita del medio) puedes usar un <b>objeto</b>, como una poción, y con la <b>barra entera</b>, tu <b>habilidad</b>."},
 {s:".xbar",t:"⭐ Experiencia (barra morada)",d:"Se llena con cada victoria. El número dice cuánta lleva y cuánta necesita. Al completarse, el personaje <b>sube de nivel</b> (Nv) y se hace más fuerte."},
 {s:"",t:"👆 Cómo dar órdenes",d:"Toca la carta en combate y elige qué hacer: <b>habilidades</b>, <b>objeto</b>… Mientras eliges, el tiempo va <b>muy lento</b> para que no te agobies. La orden se hace sola en cuanto la barra esté lista."}];
function cardTut(force){
 if(!force&&(S.tutCard||!S.tutCrit||!S.own[26]||!S.hero))return; /* 2026-12-04: va DESPUÉS del tutorial del crítico (antes iba primero y al cerrarlo el aro del crítico salía ya pequeño y se fallaba) */
 if(document.querySelector(".ovl")){ST0(function(){cardTut(force)},1500);return}
 if(!force){S.tutCard=1;dirty=true;save()}
 tutPause=true;var o=document.createElement("div"),n=0;o.className="ovl";
 function paint(){var st=CARDT[n],last=n===CARDT.length-1;
  o.innerHTML='<div class="win long"><h2>'+st.t+'</h2><div class="tcw">'+pcardH(26)+'</div><p>'+st.d+'</p><div class="sumrow" style="justify-content:center"><button class="btn" data-a="n">'+(last?"¡Entendido!":"Siguiente ("+(n+1)+"/"+CARDT.length+")")+'</button>'+(last?"":'<button class="btn" data-a="x">Saltar</button>')+'</div></div>';
  var c=o.querySelector(".pc");c.classList.remove("rdy");
  var set=function(q,f){var e=c.querySelector(q);if(e)f(e)};
  set(".plv",function(e){e.textContent="Nv 3"});set(".php",function(e){e.style.width="78%"});set(".pt",function(e){e.textContent="PV 368 / 470"});set(".ybar i",function(e){e.style.width="70%"});set(".tbar i",function(e){e.style.width="55%"});set(".xbar i",function(e){e.style.width="45%"});set(".pxt",function(e){e.textContent="EXP 540 / 1.2K"});set(".pst",function(e){e.textContent="Toca para preparar"});
  if(st.s)st.s.split(",").forEach(function(q){set(q,function(e){e.classList.add("tuth")})})}
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.a==="n"&&n<CARDT.length-1){n++;paint()}else{o.remove();tutPause=false}});
 paint();document.body.appendChild(o)}
function psnTut(){
 if(document.querySelector(".ovl")){ST(psnTut,1500);return}
 tutPause=true;var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win long"><h2>☠ ¡Te han envenenado!</h2><p>El veneno es un <b>estado negativo</b>: un efecto malo que los enemigos te ponen y que se queda en el personaje.</p><h3>Qué hace el veneno</h3><ul><li>El personaje envenenado pierde un poco de vida <b>en cada turno</b> (se ve el símbolo ☠ sobre su cabeza).</li><li>El veneno <b>no lo mata</b>: lo deja en 1 de vida como mucho. Pero lo debilita mucho para el siguiente golpe.</li><li>Se quita solo al pasar a la siguiente etapa.</li></ul><h3>Cómo quitarlo</h3><ul><li>Usa un <b>🌿 Antídoto</b>: cura el veneno.</li><li>La <b>Panacea</b> cura todos los estados negativos a la vez.</li></ul><p class="dim">Toca la carta del personaje envenenado → <b>Objeto</b> → elige el Antídoto y a quién se lo das. Los antídotos se encuentran de vez en cuando como botín y se compran más adelante.</p><p><button class="btn">¡Entendido!</button></p></div>';
 o.addEventListener("click",function(e){if(e.target.closest("button")){o.remove();tutPause=false}});document.body.appendChild(o)}
function maybePoison(id){var vf=trOf(curFoe())==="veneno"||isSerpF(curFoe()); /* Veneno fuerte (serpiente): siempre envenena y `PSN[id]`=1,5 (el tic pega ×1,5); el resto, 40 % y `true`. Antes: murciélago, serpiente y araña envenenaban al 40 %; cambiado el 2026-12-05 porque cada enemigo de la Selva tiene su rasgo. */
 if(alive(id)&&(!PSN[id]||(vf&&PSN[id]<VENF))&&poisoners()&&(vf||Math.random()<.4)){PSN[id]=vf?VENF:true;if(!S.tutPsn){S.tutPsn=1;dirty=true;ST(psnTut,1100)}var el=elOf(id);if(el&&!hdn()){var p=C(el);mk("fxp","☠ Veneno",{x:p.x,y:p.y-60},"#c070ff",1000)}log(CH[id][0]+" ha sido envenenado.")}}
function allyTurn(id){
 TGA[id]=0;busy=true;ACTOR=id;var g=gen,sk=skl(id);if(WEB[id]>0)WEB[id]--; /* Telaraña: cada turno suyo baja 1 */
 function done(){if(g===gen){busy=false;if(BF[id]>0)BF[id]--;if(FOT[id]>0)FOT[id]--}}
 if(dthTick(id)){ST(function(){if(g===gen)busy=false;render()},500);return} /* Muerte (Erik): cuenta atrás de sus turnos */
 if(PSN[id]){var pd=Math.max(1,Math.floor(mhp(id)*.07*(PSN[id]>1?PSN[id]:1))),pe=elOf(id);AH[id]=Math.max(1,AH[id]-pd);if(pe&&!hdn()){var pp=C(pe);mk("dmg r","☠ -"+fmt(pd),{x:pp.x,y:pp.y-40},"#c070ff",800);A(pe,[{filter:"none"},{filter:"hue-rotate(80deg) brightness(1.3)"},{filter:"none"}],500)}}
 if(STN[id]>0){STN[id]--;var se=elOf(id); /* ATURDIDO: pierde su turno (se gasta 1 de sus turnos de aturdimiento); sus barras siguen cargando y se conservan */
  if(se&&!hdn()){var sp=C(se);mk("fxp","💫 Aturdido",{x:sp.x,y:sp.y-70},"#ffe27a",900);A(se,[{translate:"0 0"},{translate:"-4px 0"},{translate:"4px 0"},{translate:"-3px 0"},{translate:"0 0"}],420)}
  ST(function(){if(g===gen)busy=false;render()},420);return}
 if(S.auto&&!S.tutAuto&&!autoOk()&&sk&&(YB[id]||0)>=1&&!document.querySelector(".ovl")){S.tutAuto=1;dirty=true;autoLockPop()} /* aviso una sola vez a quien jugaba en automático */
 var q=CQ[id],act="atk",pk="";
 if(q&&qReady(id,q)){delete CQ[id];act=q.t;pk=q.s||""}
 else if(S.auto&&autoOk()&&(YB[id]||0)>=IBAR){var ap=auPick(id);if(ap!==null&&(YB[id]||0)>=skCost(id,ap)){act="skill";pk=ap}} /* modo automático (Inteligente o Mis prioridades) */
 if(q&&q.et&&EL.indexOf(q.et)>-1&&q.et.hp>0)TI=EL.indexOf(q.et);else autoT(); /* ataques básicos: solos al enemigo de menos vida; habilidades de un objetivo: al que escogió el jugador (`et`) */
 if(act==="item"){useItem(id,q,done);return}
 if(act==="magic"&&q&&magics(id).indexOf(q.m)<0)act="atk";
 if(act==="magic"){YB[id]=Math.max(0,(YB[id]||0)-mgBar(q.m));castMagic(id,q.m,done,q.tg);return}
 if(act==="skill"&&sk){if(id===HID&&HTUT&&HMODE==="s")HUSED=1;YB[id]=Math.max(0,(YB[id]||0)-skCost(id,pk));if(id===24)pk=vKey(pk);if(id===25)pk=lKey(pk);if(pk==="rev"&&revCan(id))revive(id,done);else if(pk==="rev"){YB[id]=(YB[id]||0)+skCost(id,pk);basicAttack(id,done)}else if(pk==="prov"&&provOk(id))provoke(id,done);else if(pk==="cross"&&crossOk(id))crossCut(id,done);else useSkill(id,done,pk);return}
 basicAttack(id,done);
}
function actFx(el,ms){el.classList.add("act");ST(function(){el.classList.remove("act")},ms)}
function lyraSolo(){return !team().some(function(i){return i!==25&&alive(i)})}
/* SOMBRAS (Kuro; 2026-12-01): daño ×SHDM que IGNORA la defensa del enemigo (ARREGLO 2026-12-02: antes se llamaba SHM, igual que el Escudo de luz (SHM=.7, más abajo), y como esa línea se ejecuta después, Sombras hacía ×0,7 en vez de ×1,8; se descubrió al comprobar el juego con el simulador). Animación solo con código: Kuro se esfuma en humo oscuro, un rastro de sombra cruza hasta el enemigo, dos tajos cruzados y Kuro reaparece en su sitio. */
var SHDM=1.8;
function shadowGo(el,from,to,dmg,col,done){
 actFx(el,1400);dust(el,8);skAura(from.x,from.y,150,190,"#6a4ad0",600,.8);skDrops(from.x,from.y+30,col,10,"ember",1.2);buzz(15);
 el.style.transition="opacity .2s";el.style.opacity="0";
 var ang=Math.atan2(to.y-from.y,to.x-from.x)*180/Math.PI,len=Math.hypot(to.x-from.x,to.y-from.y);
 ST(function(){if(!el.isConnected)return;skGash(from.x,from.y,ang,len,col,0,10);skGash(from.x,from.y+8,ang,len*.9,"#ffffff",40,3);dust(el,4)},200);
 ST(function(){skAura(to.x,to.y,190,150,"#7a5af0",620,.85);skRing(to.x,to.y+34,2,col,600);skDrops(to.x,to.y,col,10,"ember",1.2)},430);
 ST(function(){skGash(to.x,to.y,-35,150,col,0,8);skGash(to.x,to.y,35,150,"#ffffff",60,5);sparks(to.x,to.y,10,col);hitFoe(dmg,"dash",col,"🌑",true);foeKnock(14);buzz(30)},560);
 ST(function(){if(!el.isConnected)return;el.style.opacity="";skRing(from.x,from.y+34,1.6,col,500);dust(el,6)},900);
 ST(function(){el.style.transition=""},1200);
 ST(done,1250)}
function basicAttack(id,done,skk){
 var el=elOf(id),foe=TF(),s=st(id),raw=s.atk*3*bm(id),base=raw*(1-foeRed(id));curAtk=id;
 /* LYRA SOLA (2026-11-30): si es la única viva del equipo su turno de ataque básico NO cura, para que el combate no se atasque (ella no hace daño). Sí puede usar objetos (p. ej. Pluma de fénix para revivir) y magias; el automático no gasta su barra en la Bendición. */
 var solo=id===25&&lyraSolo();
 if(solo){if(el&&!hdn()){var sf=C(el);mk("skill","Sin fuerzas",{x:Math.max(70,sf.x),y:sf.y-85},"#9aa7ff",1400)}done();return}
 if(id===25&&!anyHurt()){TGA[id]=.55;if(el&&!hdn()){var lp=C(el);mk("skill","Todos sanos",{x:Math.max(70,lp.x),y:lp.y-85},"#7be0a0",1400)}done();return}
 if(hdn()||!el){if(id===25){team().forEach(function(i){if(alive(i))healNow(i,lyHeal())})}else{dealFoe(skk&&skk.k==="shadow"?raw*SHDM:base);if(skk&&skk.k!=="shadow")applyFoeSkill(skk.k,raw)}done();return}
 var ani=ANI[id]||["lunge","#cfd6e0"],kind=ani[0],col=ani[1],par=ani[2]||"✦";if(skk){col=skk.col;par=skk.par}var from=C(el),to=C(foe),dx=Math.max(60,to.x-from.x-70-reach()),vp=el.querySelector(".vp");
 if(id===25){actFx(el,2350);lyraHeal(el,vp,from,allyEls(),done);return}
 var pre=(id===24||(id===26&&!skk))&&critRoll(id)?430:0;
 if(id===26){
  if(skk&&skk.k==="shadow"){shadowGo(el,from,to,raw*SHDM,skk.col,done);return}
  if(skk){
   var P=620,sk2=skk.k==="bleed"?"skb":"skv",hue=skk.k==="bleed"?"hue-rotate(135deg) saturate(1.6)":"hue-rotate(-95deg) saturate(1.5)";
   actFx(el,1300+P);el.classList.add("sk-"+skk.k);ST(function(){el.classList.remove("sk-"+skk.k)},1300+P);
   leonRun(el,vp,dx,function(){hitFoe(base*.55,sk2,col,"1",true)},function(){hitFoe(base*.45,sk2,col,"2");ST(function(){applyFoeSkill(skk.k,raw)},100)},{pre:P,col:col,hue:hue,k:skk.k});
   ST(done,1330+P);return;
  }
  var run=function(pre){
   actFx(el,1300+pre);if(pre)critArm(pre+620);
   ST(function(){
    leonRun(el,vp,dx,function(){hitFoe(base*.55,"lunge",col,par,true);mk("arc","",{x:to.x-30,y:to.y-5},col,500)},function(){hitFoe(base*.45,"dash",col,par)});
   },pre);
   ST(done,1330+pre)};
  if(pre&&!S.tutCrit){tutCritStart(function(){CR.win={t:0,tapped:true,used:false,m:critMult()};run(0)});return} /* tutorial: el ataque espera al toque y es crítico seguro */
  run(pre);return;
 }
 if(id===24){
  actFx(el,760+pre);if(pre)critArm(pre+330);
  ST(function(){
   vp.src=VIMG.atk;ST(function(){vp.src=VIMG.atk2},180);ST(function(){vp.src=VIMG.idle},560);
   A(vp,[{transform:"rotate(0)"},{transform:"rotate(-14deg)",offset:.3},{transform:"rotate(12deg)",offset:.55},{transform:"rotate(0)"}],520,{easing:"ease-in-out"});
   ST(function(){mk("arc","",{x:(from.x+to.x)/2+30,y:to.y-5},col,550)},200);
   valSlash(el,vp);dust(el,5);trail(el,0,200);[55,110,160].forEach(function(t){ST(function(){dust(el,2)},t)});ST(function(){dust(el,6)},195);ST(function(){dust(el,4)},560);ST(function(){dust(el,5)},725);
   var N0={transform:"none"};A(el,[N0,{transform:"translateX("+dx+"px)",offset:.27},{transform:"translateX("+dx+"px)",offset:.78},N0],720);
   ST(function(){hitFoe(base*.55,"lunge",col,par,true)},330);
   ST(function(){hitFoe(base*.45,"dash",col,par)},480);
  },pre);
  ST(done,760+pre);return;
 }
  actFx(el,700);
 A(el,KF(kind,dx),kind==="dash"?350:kind==="jump"?650:500);
 mk("skill","Ataque",{x:from.x,y:from.y-56},col,800);
 ST(function(){hitFoe(base,kind,col,par)},230);
 ST(done,700);
}
function useSkill(id,done,pk){
 if(id===26){var hk=HSK[kKey(pk)];if(hk)basicAttack(26,done,hk);else done();return}
 if(hdn()){if(id===24)dealFoe(st(24).atk*ULTM*bm(24)*(1-foeRed(24)));if(id===25)bless();done();return}
 var el=elOf(id);
 if(id===24){ult(done);return}
 if(id===25&&el){lyraBuff(el,el.querySelector(".vp"),C(el),allyEls(),done);return}
 done();
}
function pickTarget(k){
 var ids=team();
 if(k==="phoenix"){ids=ids.filter(function(i){return !alive(i)&&!DTX[i]});return ids.length?ids[0]:null}
 ids=ids.filter(alive);if(!ids.length)return null;
 if(k==="antidote"||k==="panacea"){var p=ids.filter(function(i){return PSN[i]||(k==="panacea"&&(STN[i]>0||WEB[i]>0))});if(p.length)return p[0]}
 ids.sort(function(a,b){return AH[a]/mhp(a)-AH[b]/mhp(b)});return ids[0];
}
function validT(k,t){return k==="phoenix"?(S.own[t]&&!alive(t)&&!DTX[t]):(S.own[t]&&alive(t))}
function applyItem(k,t){
 var m=mhp(t),b=AH[t]||0;
 if(k==="potion")AH[t]=Math.min(m,b+m*.35*hmul());
 else if(k==="ultra")AH[t]=Math.min(m,b+m*.8*hmul());
 else if(k==="elixir"){AH[t]=m;YB[t]=ybMax(t)}
 else if(k==="antidote"||k==="panacea"){delete PSN[t];if(k==="panacea"){delete STN[t];delete WEB[t]}}
 else if(k==="phoenix"){AH[t]=Math.ceil(m*.3);TGA[t]=0}
 return AH[t]-b;
}
function useItem(id,q,done){
 var k=q.i,t=q.tg;
 if(!(S.items[k]>0)){basicAttack(id,done);return}
 if(!validT(k,t))t=pickTarget(k);
 if(t===null||t===undefined){log("No hay objetivo válido para "+ITEMS[k].n+".");basicAttack(id,done);return}
 S.items[k]--;YB[id]=Math.max(0,(YB[id]||0)-IBAR);
 var gain=applyItem(k,t),el=elOf(id),tel=elOf(t);
 log(CH[id][0]+" usa "+ITEMS[k].n+" en "+CH[t][0]+".");
 if(hdn()||!el||!tel){done();return}
 var from=C(el),tp=C(tel),col=k==="phoenix"?"#ff9a4a":k==="antidote"||k==="panacea"?"#c070ff":"#7be0a0";
 mk("skill",ITEMS[k].n,{x:Math.max(70,from.x),y:from.y-70},"#ffe08a",1100);
 /* gesto con el mismo dibujo de las magias (más corto) y el objeto vuela hasta el objetivo (2026-12-01) */
 gesture(id,col,330,function(){
  var fl=fxEl("fico",from.x,from.y-30,"position:absolute;font-size:28px;line-height:1;translate:-50% -50%;pointer-events:none;filter:drop-shadow(0 0 6px "+col+")");fl.innerHTML=ITEMS[k].i;
  fxGo(fl,[{transform:"translate(0,0) scale(.7)",opacity:0},{transform:"translate("+(tp.x-from.x)*.5+"px,"+(tp.y-from.y-70)+"px) scale(1.15)",opacity:1,offset:.5},{transform:"translate("+(tp.x-from.x)+"px,"+(tp.y-from.y-30)+"px) scale(.9)",opacity:0}],420);
  ST(function(){
   if(gain>0.5)mk("dmg g","+"+fmt(gain),{x:tp.x,y:tp.y-40},null,900);
   if(k==="antidote"||k==="panacea")mk("fxp","✔ Curado",{x:tp.x,y:tp.y-60},col,900);
   if(k==="elixir")mk("fxp","✦ Barra recargada",{x:tp.x,y:tp.y-70},"#ffe14a",1000);
   if(k==="phoenix")mk("fxp","🔥 ¡Revive!",{x:tp.x,y:tp.y-60},col,1000);
   if(k==="potion"||k==="ultra"||k==="elixir")plusFx(tp.x,tp.y-30,24);
   A(tel,[{filter:"none"},{filter:"drop-shadow(0 0 12px "+col+") brightness(1.4)"},{filter:"none"}],700);
   render();
  },400);
  ST(done,820)});
}
