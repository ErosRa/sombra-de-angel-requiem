// Jefe 50: Erik, hijo de Ivar (plan: docs/progresion/clan_31_60.md). Máscara de Hikiïo, Lanza de dos puntas y Tajo en X.
var ERKR=.6,ERKC=3,ERKH=.5,ERKV=1.3,ERKL=.7,ERKM=4,ERKT=1.5; /* máscara: daño recibido ×.6, se rompe con 3 críticos o al 50 %; sin máscara +30 % de velocidad; lanza 70 %; tajo cada 4.º ×1,5 */
function isErkF(f){return!INC&&!!f&&!!f.b&&!f.v&&f.k===2}
function isErk(e){return!!e&&isErkF(e.f)}
function erkOn(e){return isErk(e)&&!!e.msk}
function erkRed(e){return erkOn(e)?ERKR:1}
function erkVel(e){return isErk(e)&&!e.msk?ERKV:1}
function erkSay(e,txt,col,ms){if(hdn())return;var p=C(slotEl(EL.indexOf(e)));mk("fxp",txt,{x:Math.min(p.x,$("arena").clientWidth-75),y:Math.max(55,p.y-85)},col,ms||1300)}
/* Al empezar el combate: sale con la máscara y dice su frase en un globo. */
function erkInit(e){e.msk=isErk(e);e.mcr=0;e.ek=0;e.tj=false;e.sd=null;if(e.msk)ST(function(){if(e.msk&&e.hp>0&&!vict&&!hdn())globo(slotEl(EL.indexOf(e)),ERKF.ent,2600)},700)}
/* Se rompe la máscara: cartel, golpe de arena y cambio de dibujo (con la cicatriz). */
function erkBreak(e){if(!erkOn(e))return;e.msk=false;log("¡Se rompe la máscara de Erik! Ahora es más rápido.");if(hdn())return;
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
