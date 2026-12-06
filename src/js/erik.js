// Jefe 50: Erik, hijo de Ivar (plan: docs/progresion/clan_31_60.md). Máscara de Hikiïo, Lanza de dos puntas y Tajo en X.
var ERKR=.6,ERKC=3,ERKH=.5,ERKV=1.3,ERKL=.7,ERKM=4,ERKT=1.5; /* máscara: daño recibido ×.6, se rompe con 3 críticos o al 50 %; sin máscara +30 % de velocidad; lanza 70 %; tajo cada 4.º ×1,5 */
function isErkF(f){return!INC&&!!f&&!!f.b&&!f.v&&f.k===2}
function isErk(e){return!!e&&isErkF(e.f)}
function erkOn(e){return isErk(e)&&!!e.msk}
function erkRed(e){return erkOn(e)?ERKR:1}
function erkVel(e){return isErk(e)&&!e.msk?ERKV:1}
function erkSay(e,txt,col,ms){if(hdn())return;var p=C(slotEl(EL.indexOf(e)));mk("fxp",txt,{x:Math.min(p.x,$("arena").clientWidth-120),y:Math.max(55,p.y-85)},col,ms||1300)}
/* Al empezar el combate: sale con la máscara y dice su frase en un globo. */
function erkInit(e){DTH={};DTX={};e.dk=0;e.dkd=0;e.msk=isErk(e);e.mcr=0;e.ek=0;e.tj=false;e.sd=null;if(e.msk)ST(function(){if(e.msk&&e.hp>0&&!vict&&!hdn())globo(slotEl(EL.indexOf(e)),ERKF.ent,2600)},700)}
/* Se rompe la máscara: cartel, golpe de arena y cambio de dibujo (con la cicatriz). */
function erkBreak(e){if(!erkOn(e))return;e.msk=false;if(!e.dkd){e.dk=1;e.dkd=1}log("¡Se rompe la máscara de Erik! Ahora es más rápido.");if(hdn())return;
 erkSay(e,"🎭 ¡Se rompe la máscara!","#ff4a3a",1700);foeKey="";setFoe();var el=slotEl(EL.indexOf(e)),p=C(el);
 skDrops(p.x,p.y,"#f4e7c8",12,"blood");mk("ring","",{x:p.x,y:p.y},"#ff4a3a",600);A($("arena"),[{translate:"0 0"},{translate:"-3px 2px"},{translate:"3px -2px"},{translate:"0 0"}],300);buzz([30,20,50]);
 ST(function(){if(e.hp>0&&!vict)globo(el,ERKF.rot,2000)},600)}
/* Cada crítico que recibe cuenta (se llama desde showCrit); al 3.º se rompe. */
function erkCrit(){var e=TE();if(!erkOn(e))return;e.mcr++;if(e.mcr>=ERKC)erkBreak(e)}
/* Se mira en cada tic: al bajar del 50 % se rompe. */
function erkChk(){EL.forEach(function(e){if(erkOn(e)&&e.hp>0&&!vict&&e.hp<=eMaxE(e)*ERKH)erkBreak(e)})}
/* Al empezar su ataque: cada ERKM-ésimo es el Tajo en X (al aliado con más vida, ×1,5); el resto, Lanza (70 % al objetivo y 70 % al de al lado). */
function erkPlan(vic,al){var e=TE();if(!isErk(e))return{m:1};e.ek=(e.ek||0)+1;e.tj=false;e.sd=null;
 if(e.ek%ERKM===0&&!PVA){var b=al.slice().sort(function(x,y){return AH[+y.dataset.id]-AH[+x.dataset.id]})[0];e.tj=true;erkSay(e,"✖️ ¡Tajo en X!","#ff4a3a",1100);return{m:ERKT,vic:b}}
 var i=al.indexOf(vic),nb=al[i+1]||al[i-1];e.sd=nb&&nb!==vic?nb:null;return{m:ERKL}}
/* Cuando el golpe acierta: Tajo = envenena; Lanza = también golpea al de al lado. */
function erkHit(vid){var e=TE();if(!isErk(e))return;var el,p;
 if(e.tj){e.tj=false;if(alive(vid)&&!PSN[vid]){PSN[vid]=true;if(!S.tutPsn){S.tutPsn=1;dirty=true;ST(psnTut,1100)}el=elOf(vid);if(el&&!hdn()){p=C(el);mk("fxp","☠ Herida",{x:p.x,y:p.y-60},"#c070ff",1000)}log(CH[vid][0]+" queda envenenado por la herida.")}
  if(!hdn()){el=elOf(vid);if(el){p=C(el);mk("slash","",{x:p.x,y:p.y-6},"#ff4a3a",400);mk("slash","",{x:p.x,y:p.y-6},"#ff4a3a",400)}}return}
 var n=e.sd;e.sd=null;if(!n)return;var nid=+n.dataset.id;if(!alive(nid))return;
 dealAlly(nid,eAtk()*3*(1-allyRed(nid))*ERKL,hdn());if(!hdn()){p=C(n);mk("slash","",{x:p.x,y:p.y-6},"#cfd8e6",400)}}
/* EL PODER DE LA OSCURIDAD: al romperse la máscara, su siguiente turno es este (1 vez por combate). Cada aliado vivo recibe «Muerte»:
   `DTH[id]` = turnos suyos que le quedan; al llegar a 0 muere y no se puede revivir (`DTX[id]`: ni Pluma de fénix ni Revivir). La Panacea no lo quita. */
var ERKD=10,DTH={},DTX={};
function erkDark(ei,done){var e=EL[ei];if(!isErk(e)||!e.dk)return false;e.dk=0;var ids=team().filter(alive),el=slotEl(ei),im=el.firstChild,p=C(el),g=gen;
 ids.forEach(function(id){DTH[id]=ERKD});log("¡El poder de la oscuridad! Cada aliado morirá en "+ERKD+" turnos suyos: no se cura ni se revive.");
 if(hdn()){done();return true}
 erkSay(e,"⚫ ¡El poder de la oscuridad!","#b070ff",2000);globo(el,ERKF.osc,2000);
 if(im&&im.dataset){im.dataset.atk=1;var a=EN.erik_rot.a;[[0,0],[3,350],[1,1100],[0,1500]].forEach(function(q){ST(function(){if(g===gen&&im.isConnected)im.src=a[q[0]]},q[1])})}
 A(el,[{transform:"none"},{transform:"translateY(-16px)",offset:.3},{transform:"translateY(-16px)",offset:.62},{transform:"none"}],1250,{easing:"ease-in-out"});
 if(im)A(im,[{filter:"brightness(1)"},{filter:"brightness(.35) drop-shadow(0 0 12px #8a2be2)",offset:.35},{filter:"brightness(.35) drop-shadow(0 0 12px #8a2be2)",offset:.8},{filter:"brightness(1)"}],1500);
 [0,250,500].forEach(function(t){ST(function(){if(g===gen)mk("ring","",{x:p.x,y:p.y},"#7a1fd0",700)},t)});
 ST(function(){if(g!==gen)return;A($("arena"),[{translate:"0 0"},{translate:"-4px 3px"},{translate:"4px -3px"},{translate:"-3px 1px"},{translate:"0 0"}],420);buzz([40,30,70]);
  ids.forEach(function(id){var ae=elOf(id);if(!ae)return;var q=C(ae);mk("ring","",{x:q.x,y:q.y},"#7a1fd0",700);mk("fxp","💀 "+ERKD,{x:q.x,y:q.y-60},"#b070ff",1500);
   A(ae,[{filter:"none"},{filter:"brightness(.35) saturate(.3)"},{filter:"none"}],700);skDrops(q.x,q.y,"#5a1a90",8,"blood")});render()},1100);
 ST(function(){if(im&&im.dataset)delete im.dataset.atk;done()},1800);return true}
/* Al empezar el turno de un aliado maldito: baja su cuenta; al llegar a 0 muere (true = ya no actúa). */
function dthTick(id){if(!(DTH[id]>0))return false;DTH[id]--;if(DTH[id]>0)return false;delete DTH[id];DTX[id]=1;var el=elOf(id);
 if(el&&!hdn()){var p=C(el);mk("fxp","💀 ¡Muere!",{x:p.x,y:p.y-60},"#b070ff",1500);skDrops(p.x,p.y,"#5a1a90",12,"blood");buzz([60,30,90])}
 log(CH[id][0]+" muere por el poder de la oscuridad.");dealAlly(id,(AH[id]||0)+1,hdn());return true}
