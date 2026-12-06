// Jefe 40: El Carnicero de Lunín (plan: docs/progresion/clan_31_60.md). Disfraz (aldeano que no ataca) y Machetazo (2 golpes seguidos).
var CARP=.15,CART=2,CARM=3; /* Disfraz: se descubre al perder el 15 % de vida o tras 2 turnos suyos; Machetazo: cada 3 ataques */
function isCar(e){return!INC&&!!e&&!!e.f&&e.f.b&&!e.f.v&&e.f.k===0}
function carSay(e,txt,col,ms){if(hdn())return;var p=C(slotEl(EL.indexOf(e)));mk("fxp",txt,{x:p.x,y:Math.max(55,p.y-85)},col,ms||1300)}
/* Al empezar el combate: sale disfrazado y pide ayuda. */
function carInit(e){e.dis=e.mask=isCar(e);e.dt=0;e.mc=0;e.rv=0;e.x2=0;if(e.dis)ST(function(){if(e.dis&&e.hp>0&&!vict)globo(slotEl(EL.indexOf(e)),CARF.ent,2600)},700)}
/* Turno del Carnicero disfrazado: pide ayuda y no ataca; al perder el 15 % o a su 3.er turno se descubre y ataca ya con +50 % (`sur`). Devuelve true si pierde el turno. */
function carTurn(ei,done){var e=EL[ei];if(!isCar(e)||!e.dis)return false;
 if(e.hp>eMaxE(e)*(1-CARP)&&e.dt<CART){e.dt++;globo(slotEl(EL.indexOf(e)),CARF.ped[e.dt-1],1700);log("El aldeano pide ayuda.");ST(done,1800);return true}
 e.dis=false;e.sur=true;if(hdn())e.mask=false;else e.rv=1; /* el dibujo cambia en la animación del ataque (clan_anim.js) */
 return false}
/* Machetazo: cada CARM-ésimo ataque va seguido de otro golpe al mismo aliado. */
function carMach(){var e=TE();if(!isCar(e)||e.dis)return false;e.mc=(e.mc||0)+1;if(e.mc%CARM)return false;carSay(e,"🔪 ¡Machetazo!","#ff8a5a",1100);return true}
