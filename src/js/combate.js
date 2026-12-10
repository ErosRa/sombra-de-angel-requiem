// Objetos, botín, victoria/derrota, incursiones, turnos y ataques. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var ITEMS={
 potion:{n:"Poción",d:"restaura el 35% de PV"},
 ultra:{n:"Ultra poción",d:"restaura el 80% de PV"},
 panacea:{n:"Panacea",d:"cura todos los estados alterados de TODO el equipo"},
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
 var rg=Math.ceil(rew()*SH()),rc=0;S.gil+=rg;rg+=GRG;GRG=0; /* el cartel enseña el ryo de todo el grupo */S.kills++;S.chW=(S.chW||0)+1;
 var nw=pxNow()>pxBest();
 if(val()){dirty=true;if(nw){log("¡Valerius derrotado! Recibes 3 cristales.");S.cry+=3;rc=3}else log("¡Valerius derrotado otra vez! Sin cristales: ya los recibiste.")}else if(boss()){if(nw){rc=2+Math.floor(S.stage/10);S.cry+=rc;log("¡Guardián derrotado! Recibes cristales.")}else log("¡Guardián derrotado otra vez! Sin cristales: ya los recibiste.")}
 if(nw){S.best=S.stage;S.bsub=S.sub}vNew=nw;qCount(1);petKill(TE().rw||1,TE().f);
 var dr=dropItems(nw&&boss());dropFx();giveXp(SH());
 var cpn=nw&&!S.sub&&cpAt(S.stage),dur=cpn?4200:1800;
 vict=Date.now()+dur;vShow(rg,rc,dr,cpn,dur);if(sumPending())ST(sumCheck,dur+300);var go0=cpn&&!S.tutCp?function(){S.tutCp=1;S.unl.farm=1;dirty=true;cpTut(function(){guide("farm");guide("map");nextStage()})}:nextStage;var go=go0;if(nw&&S.sub>0&&!S.tutPs&&!cpn){go=function(){S.tutPs=1;dirty=true;pasoTut(go0)}}var g1=go;if(nw&&S.stage===30&&!S.sub&&!S.finSel)go=function(){S.finSel=1;S.loop=false;S.lpR=0;dirty=true;selvaFin(g1)}; /* primera vez que cae la Bestia: cartel de gracias y paso seguro a la etapa 31 */ victT=ST(go,dur);if(cpn)log("🚩 Punto de control: si caes, reaparecerás en la etapa "+pxTxt(pxNext(pxNow()))+".");
}
function nextStage(){
 if(S.stage===29&&!S.cineB){orinCine(function(){S.cineB=1;dirty=true;nextStage()});return} /* primera vez: cinemática de Orin ANTES de saltar a la etapa 30 (la Bestia); `vict` sigue puesto, así que el combate está en pausa */
 vict=0;var nv=vNew;vNew=false;var free=canLoop()&&!nv; /* etapa superada por primera vez: avanza siempre, aunque estés repitiendo */ /* «Repetir etapa» (2026-12-02, pedido del usuario): SOLO si repites la misma etapa (S.loop en etapa libre) todos se curan al máximo y los caídos reviven llenos; al PASAR a la siguiente etapa (también en las ya superadas) la vida se mantiene: +25 % y los caídos al 30 %. Antes: en cualquier etapa libre se curaba todo al pasar a la siguiente. */
 if(rtOn()&&!nv)pxSet(rtNext(pxNow()));else if(!(S.loop&&free)){if(S.stage>=LASTST&&S.sub>=pasoN(LASTST)){S.stage=LASTST;S.sub=pasoN(LASTST);log("🚧 Aquí acaban las etapas por ahora: ¡próximamente habrá más! Repites la etapa "+LASTST+".")}else pxSet(pxNext(pxNow()))} /* trayecto: a la siguiente etapa elegida (tras la última, a la primera); con S.loop la vida se llena igual que en «Repetir etapa» */
 team().forEach(function(id){var m=mhp(id);if(free&&S.loop)AH[id]=m;else if((AH[id]||0)<=0)AH[id]=Math.ceil(m*.3);else AH[id]=Math.min(m,AH[id]+m*.25);delete PSN[id];delete STN[id];delete WEB[id]});
 spawn();render();frontWarn();
 var f=$("foe");if(f&&!$("p-battle").hidden)A(f,[{opacity:0,transform:"translateX(40px) scale(.9)"},{opacity:1,transform:"none"}],450);
}
/* Combate en curso guardado aparte (cada ~0,4 s y al cerrar): si recargas la página en un tramo sin superar, se recupera la vida de aliados y enemigo en vez de empezar de cero (antes era una forma de saltarse el punto de control). */
var vNew=false,FK="crystal-chronicles-fight",fsT=0,fsL=null; /* fsL: lo último escrito ("" = borrado) para no repetir escrituras */
function fightClear(){fsL="";try{localStorage.removeItem(FK)}catch(e){}}
function fightSave(force){if(clNoSave){fightClear();return}
 var n=Date.now();if(!force&&n-fsT<400)return;fsT=n;
 try{if(INC||vict||lose||pxNow()<=pxCp()||!team().length){if(fsL!=="")fightClear();return}
  var v=JSON.stringify({st:S.stage,sb:S.sub,tm:team().join(","),ah:AH,yb:YB,ps:PSN,sn:STN,eh:TE().hp,bt:BF,fb:TE().FB,fp:TE().FP,pv:PROV,lh:LYH,bk:TE().BRK,rv:REVU?1:0,gp:grpOn()?1:0});if(v!==fsL){fsL=v;localStorage.setItem(FK,v)}}catch(e){}
}
function fightRestore(){
 try{var r=localStorage.getItem(FK);if(!r)return;var d=JSON.parse(r);
  if(!d||d.st!==S.stage||(d.sb|0)!==S.sub||pxNow()<=pxCp()||d.tm!==team().join(","))return;
  var ids=team();if(!ids.some(function(i){return (d.ah[i]||0)>0}))return;
  ids.forEach(function(i){AH[i]=Math.max(0,Math.min(mhp(i),+d.ah[i]||0));if(d.yb&&d.yb[i]!==undefined)YB[i]=Math.min(ybMax(i),+d.yb[i]||0);if(d.ps&&d.ps[i])PSN[i]=+d.ps[i]>1?VENF:true;if(d.sn&&d.sn[i]>0)STN[i]=Math.min(9,+d.sn[i]||0)});
  if(!d.gp){TE().hp=Math.max(1,Math.min(eMax(),+d.eh||eMax()));TE().FB=(d.fb||[]).filter(function(b){return b&&b.t>0&&b.d>0}).slice(0,4).map(function(b){return{t:Math.min(3,+b.t),d:+b.d}});TE().FP=Math.max(0,Math.min(5,+d.fp||0));TE().BRK=Math.max(0,Math.min(BRT,+d.bk||0))} /* con un GRUPO (gp) solo se guardan los aliados: los enemigos reaparecen enteros */PROV=Math.max(0,Math.min(PRT,+d.pv||0));LYH=Math.max(0,Math.min(LYHT+1,+d.lh||0));REVU=!!d.rv;BF={};if(d.bt)ids.forEach(function(i){BF[i]=Math.max(0,Math.min(BUFT+1,+d.bt[i]||0))});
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
function wipe(){if(lose)return;if(INC)return incWipe();evt("wipe");if(sumPending()){sumAsked=false;ST(sumCheck,LOSE_MS+300)}fightClear();var bk=pxNow()>pxCp();pxSet(bk?pxNext(pxCp()):pxPrev(pxNow()));
 lose=1;log(bk?"Tu equipo cayó. Vuelves al punto de control: etapa "+pxTxt(pxNow())+".":"Tu equipo cayó. Retrocedes una etapa para recuperarte.");defShow(bk,pxTxt(pxNow()),LOSE_MS);var fo=$("foe");if(fo)fo.style.visibility="hidden"; /* sin enemigo mientras sale el cartel: su nombre ya sería el de la etapa nueva; spawn() lo vuelve a mostrar */
 loseT=ST(function(){lose=0;vHide();team().forEach(function(id){AH[id]=mhp(id);delete PSN[id];delete STN[id];delete WEB[id];delete CQ[id]});spawn();render()},LOSE_MS)}
var SLOW=.02; /* barras con el menú de órdenes abierto (antes .08: con las barras sin pausa se hacía corto; 2026-12-01) */
function tick(dt){if(vict||lose||tutPause||TCW)return;if(cmdFor!==null&&!hdn())return; /* menú abierto con la Batalla visible: todo parado */if(!team().length)return;step((cmdFor!==null?dt*SLOW:dt)*BSPD)}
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
 if(!alive(id))return;if(SHL[id]>0)d=d*SHMV;if(id===25&&PVA)d*=PRRED;AH[id]=Math.max(0,AH[id]-d);
 var el=elOf(id);
 if(!hid&&el){hurtAlly(el);var p=C(el);mk("dmg r","-"+fmt(d),{x:p.x,y:p.y-40},null,800)}
 if(AH[id]<=0){if(id===25){PROV=0;PVA=false;LYH=0}delete CQ[id];delete PSN[id];delete STN[id];delete WEB[id];log(CH[id][0]+" ha caído.");if(!team().some(alive))wipe()}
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
 function done(){if(g===gen){busy=false;if(BF[id]>0)BF[id]--;if(id===25&&LYH>0)LYH--;if(FOT[id]>0)FOT[id]--}}
 if(dthTick(id)){ST(function(){if(g===gen)busy=false;render()},500);return} /* Muerte (Erik): cuenta atrás de sus turnos */
 if(PSN[id]){var pd=Math.max(1,Math.floor(mhp(id)*.07*(PSN[id]>1?PSN[id]:1))),pe=elOf(id);AH[id]=Math.max(1,AH[id]-pd);if(pe&&!hdn()){var pp=C(pe);mk("dmg r","☠ -"+fmt(pd),{x:pp.x,y:pp.y-40},"#c070ff",800);A(pe,[{filter:"none"},{filter:"hue-rotate(80deg) brightness(1.3)"},{filter:"none"}],500)}}
 if(STN[id]>0){STN[id]--;var se=elOf(id); /* ATURDIDO: pierde su turno (se gasta 1 de sus turnos de aturdimiento); sus barras siguen cargando y se conservan */
  if(se&&!hdn()){var sp=C(se);mk("fxp","💫 Aturdido",{x:sp.x,y:sp.y-70},"#ffe27a",900);A(se,[{translate:"0 0"},{translate:"-4px 0"},{translate:"4px 0"},{translate:"-3px 0"},{translate:"0 0"}],420)}
  ST(function(){if(g===gen)busy=false;render()},420);return}
 if(S.auto&&!S.tutAuto&&!autoOk()&&sk&&(YB[id]||0)>=1&&!document.querySelector(".ovl")){S.tutAuto=1;dirty=true;autoLockPop()} /* aviso una sola vez a quien jugaba en automático */
 var q=CQ[id],act="atk",pk="",ai,am;
 if(q&&qReady(id,q)){delete CQ[id];act=q.t;pk=q.s||""}
 else if(S.auto&&autoOk()&&(YB[id]||0)>=IBAR&&(ai=auItem(id))){act="item";q={t:"item",i:ai.k,tg:ai.t}} /* objetos automáticos */
 else if(S.auto&&autoOk()&&(YB[id]||0)>=IBAR&&(am=auMagic(id))){act="magic";q={t:"magic",m:am}} /* magias automáticas */
 else if(S.auto&&autoOk()&&(YB[id]||0)>=IBAR){var ap=auPick(id);if(ap!==null&&(YB[id]||0)>=skCost(id,ap)){act="skill";pk=ap}} /* modo automático (Inteligente o Mis prioridades) */
 if(q&&q.et&&EL.indexOf(q.et)>-1&&q.et.hp>0)TI=EL.indexOf(q.et);else autoT(); /* ataques básicos: solos al enemigo de menos vida; habilidades de un objetivo: al que escogió el jugador (`et`) */
 if(act==="item"){useItem(id,q,done);return}
 if(act==="magic"&&q&&magics(id).indexOf(q.m)<0)act="atk";
 if(act==="magic"){YB[id]=Math.max(0,(YB[id]||0)-mgBar(q.m));castMagic(id,q.m,done,q.tg);return}
 if(act==="skill"&&sk){if(id===HID&&HTUT&&HMODE==="s")HUSED=1;YB[id]=Math.max(0,(YB[id]||0)-skCost(id,pk));if(id===24)pk=vKey(pk);if(id===25)pk=lKey(pk);if(pk==="rev"&&revCan(id))revive(id,done);else if(pk==="rev"){YB[id]=(YB[id]||0)+skCost(id,pk);basicAttack(id,done)}else if(pk==="prov"&&provOk(id))provoke(id,done);else if(pk==="heal"&&lhOk(id))lyraHealBuff(id,done);else if(pk==="cross"&&crossOk(id))crossCut(id,done);else if(pk==="quake"){if(quakeOk(id))quakeGo(id,done);else{YB[id]=(YB[id]||0)+skCost(id,pk);basicAttack(id,done)}}else useSkill(id,done,pk);return}
 basicAttack(id,done);
}
function actFx(el,ms){el.classList.add("act");ST(function(){el.classList.remove("act")},ms)}
function lyraSolo(){return !team().some(function(i){return i!==25&&alive(i)})}
/* SOMBRAS (Kuro; 2026-12-01): daño ×SHDM que IGNORA la defensa del enemigo (ARREGLO 2026-12-02: antes se llamaba SHM, igual que el Escudo de luz (SHM=.7, más abajo), y como esa línea se ejecuta después, Sombras hacía ×0,7 en vez de ×1,8; se descubrió al comprobar el juego con el simulador). Animación solo con código: Kuro se esfuma en humo oscuro, un rastro de sombra cruza hasta el enemigo, dos tajos cruzados y Kuro reaparece en su sitio. */
var SHDM=3,SHFLY=2; /* Sombras: ×3; ×2 extra contra voladores (×6 en total) (murciélago y murciélago alfa) */
function shMul(){return SHDM*(foeAir(TE())?SHFLY:1)}
function shadowGo(el,from,to,dmg,col,done){
 var fly=shMul()>SHDM,ang=Math.atan2(to.y-from.y,to.x-from.x)*180/Math.PI,len=Math.hypot(to.x-from.x,to.y-from.y),dk,k;
 actFx(el,1700);buzz(10);
 /* 0-320: se agacha, se oscurece y tiembla; una mancha de sombra crece bajo sus pies */
 dk=A(el,[{filter:"none"},{filter:"brightness(.25) saturate(.6)"}],320,{fill:"forwards"});
 A(el,[{translate:"0 0"},{translate:"-2px 0"},{translate:"2px 0"},{translate:"-3px 0"},{translate:"3px 0"},{translate:"0 0"}],320);
 skAura(from.x,from.y+30,170,46,"#2a1670",420,.8);skDrops(from.x,from.y+30,"#6a4ad0",6,"ember",.9);
 /* 320: se esfuma en humo; la arena se oscurece un momento */
 ST(function(){if(!el.isConnected)return;dust(el,10);skAura(from.x,from.y,150,190,"#6a4ad0",600,.8);skDrops(from.x,from.y+30,col,10,"ember",1.2);buzz(15);
  el.style.transition="opacity .15s";el.style.opacity="0";if(dk)dk.cancel();
  var dm=fxEl("skd",0,0,"left:0;top:0;margin:0;width:100%;height:100%;background:#0a0420;pointer-events:none");
  fxGo(dm,[{opacity:0},{opacity:.4,offset:.25},{opacity:.4,offset:.7},{opacity:0}],1000)},320);
 /* 340-520: estela de humo oscuro de Kuro al enemigo */
 for(k=1;k<=5;k++)(function(k){ST(function(){var f=k/6;skAura(from.x+(to.x-from.x)*f,from.y+(to.y-from.y)*f,90,80,"#5a3ab0",420,.7)},300+k*38)})(k);
 ST(function(){skGash(from.x,from.y,ang,len,col,0,10);skGash(from.x,from.y+8,ang,len*.9,"#ffffff",40,3)},340);
 /* 560: primer tajo, medio (sin número) */
 ST(function(){skAura(to.x,to.y,170,130,"#7a5af0",520,.8);skGash(to.x,to.y,-35,150,col,0,8);sparks(to.x,to.y,6,col);foeKnock(7);buzz(18);
  A($("arena"),[{translate:"0 0"},{translate:"-4px 2px"},{translate:"4px -2px"},{translate:"0 0"}],200)},560);
 /* 560-740: pausa corta, todo queda «congelado» un instante; 740: segundo tajo, el fuerte (aquí va el daño) */
 ST(function(){skAura(to.x,to.y,230,170,"#9a7bff",650,.9);skRing(to.x,to.y+34,2.2,col,640);skGash(to.x,to.y,35,170,"#ffffff",0,6);skGash(to.x,to.y,-12,150,col,50,9);
  sparks(to.x,to.y,14,col);skDrops(to.x,to.y,col,12,"ember",1.2);
  hitFoe(dmg,"dash",col,"🌑",true);foeKnock(22);buzz([40,30,25]);
  A($("arena"),[{translate:"0 0"},{translate:"-8px 4px"},{translate:"8px -4px"},{translate:"-5px 3px"},{translate:"3px -1px"},{translate:"0 0"}],320);
  if(fly){skAura(to.x,to.y,300,240,"#c8a0ff",500,.9);skRing(to.x,to.y,3,"#c8a0ff",520);A(TF(),[{translate:"0 0"},{translate:"0 16px"},{translate:"0 0"}],420);
   mk("fxp","🌑 ×2",{x:to.x,y:Math.max(55,to.y-75)},"#c8a0ff",1000)}},740);
 /* 1000-1500: la sombra se disipa hacia arriba desde el enemigo; Kuro reaparece en su sitio */
 ST(function(){for(k=0;k<4;k++)skAura(to.x+(k-1.5)*14,to.y-k*18,80,90,"#3a2380",700,.6);skDrops(to.x,to.y,"#6a4ad0",12,"ember",1.4)},1000);
 ST(function(){if(!el.isConnected)return;el.style.opacity="";skRing(from.x,from.y+34,1.6,col,500);dust(el,6);skAura(from.x,from.y+30,150,40,"#2a1670",400,.7)},1250);
 ST(function(){el.style.transition=""},1500);
 ST(done,1700)}
function basicAttack(id,done,skk){
 var el=elOf(id),foe=TF(),s=st(id),raw=s.atk*3*bm(id),base=raw*(1-foeRed(id));curAtk=id;
 /* LYRA SOLA (2026-11-30): si es la única viva del equipo su turno de ataque básico NO cura, para que el combate no se atasque (ella no hace daño). Sí puede usar objetos (p. ej. Pluma de fénix para revivir) y magias; el automático no gasta su barra en la Bendición. */
 var solo=id===25&&lyraSolo();
 if(solo){if(el&&!hdn()){var sf=C(el);mk("skill","Sin fuerzas",{x:Math.max(70,sf.x),y:sf.y-85},"#9aa7ff",1400)}done();return}
 if(id===25&&!anyHurt()){TGA[id]=.55;if(el&&!hdn()){var lp=C(el);mk("skill","Todos sanos",{x:Math.max(70,lp.x),y:lp.y-85},"#7be0a0",1400)}done();return}
 if(hdn()||!el){if(id===25){team().forEach(function(i){if(alive(i))healNow(i,lyHeal())})}else{dealFoe(skk&&skk.k==="shadow"?raw*shMul():base);if(skk&&skk.k!=="shadow")applyFoeSkill(skk.k,raw)}done();return}
 var ani=ANI[id]||["lunge","#cfd6e0"],kind=ani[0],col=ani[1],par=ani[2]||"✦";if(skk){col=skk.col;par=skk.par}var from=C(el),to=C(foe),dx=Math.max(60,to.x-from.x-70-reach()),vp=el.querySelector(".vp");
 if(id===25){actFx(el,2350);lyraHeal(el,vp,from,allyEls(),done);return}
 var pre=(id===24||(id===26&&!skk))&&critRoll(id)?430:0;
 if(id===26){
  if(skk&&skk.k==="shadow"){shadowGo(el,from,to,raw*shMul(),skk.col,done);return}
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
 var gain=applyItem(k,t),el=elOf(id),tel=elOf(t),pall=(k==="panacea"||((k==="potion"||k==="ultra")&&LYH>0))?team().filter(function(i){return alive(i)&&i!==t}):[];
 pall.forEach(function(i){applyItem(k,i)});
 log(CH[id][0]+" usa "+ITEMS[k].n+(pall.length?" en todo el equipo.":" en "+CH[t][0]+"."));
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
   pall.forEach(function(i){var pe=elOf(i);if(!pe)return;var pc=C(pe);mk("fxp","✔ Curado",{x:pc.x,y:pc.y-60},col,900);A(pe,[{filter:"none"},{filter:"drop-shadow(0 0 12px "+col+") brightness(1.4)"},{filter:"none"}],700)});
   if(k==="elixir")mk("fxp","✦ Barra recargada",{x:tp.x,y:tp.y-70},"#ffe14a",1000);
   if(k==="phoenix")mk("fxp","🔥 ¡Revive!",{x:tp.x,y:tp.y-60},col,1000);
   if(k==="potion"||k==="ultra"||k==="elixir")plusFx(tp.x,tp.y-30,24);
   A(tel,[{filter:"none"},{filter:"drop-shadow(0 0 12px "+col+") brightness(1.4)"},{filter:"none"}],700);
   render();
  },400);
  ST(done,820)});
}
