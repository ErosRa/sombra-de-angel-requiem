// Jefe 40: El Carnicero de Lunín (plan: docs/progresion/clan_31_60.md). Disfraz (aldeano que no ataca) y Machetazo (2 golpes seguidos).
var CARP=.15,CART=2,CARM=3; /* Disfraz: se descubre al perder el 15 % de vida o tras 2 turnos suyos; Machetazo: cada 3 ataques */
function isCar(e){return!INC&&!!e&&!!e.f&&e.f.b&&!e.f.v&&e.f.k===0}
function carSay(e,txt,col,ms){if(hdn())return;var p=C(slotEl(EL.indexOf(e)));mk("fxp",txt,{x:p.x,y:Math.max(55,p.y-85)},col,ms||1300)}
/* Al empezar el combate: sale disfrazado y pide ayuda. */
function carInit(e){e.dis=isCar(e);e.dt=0;e.mc=0;if(e.dis)ST(function(){if(e.dis&&e.hp>0&&!vict)carSay(e,"🙏 "+CARF.ent,"#ffe2b0",2200)},700)}
/* Turno del Carnicero disfrazado: pide ayuda y no ataca; al perder el 15 % o a su 3.er turno se descubre y ataca ya con +50 % (`sur`). Devuelve true si pierde el turno. */
function carTurn(ei,done){var e=EL[ei];if(!isCar(e)||!e.dis)return false;
 if(e.hp>eMaxE(e)*(1-CARP)&&e.dt<CART){e.dt++;carSay(e,"🙏 "+CARF.ped[e.dt-1],"#ffe2b0",1100);log("El aldeano pide ayuda.");ST(done,900);return true}
 e.dis=false;e.sur=true;carSay(e,"🎭 ¡Era él!","#ff4a3a",1700);log("¡Era él! "+CARF.rev);
 if(!hdn()){A($("arena"),[{translate:"0 0"},{translate:"-3px 2px"},{translate:"3px -2px"},{translate:"0 0"}],300)}
 foeKey="";setFoe();return false}
/* Machetazo: cada CARM-ésimo ataque va seguido de otro golpe al mismo aliado. */
function carMach(){var e=TE();if(!isCar(e)||e.dis)return false;e.mc=(e.mc||0)+1;if(e.mc%CARM)return false;carSay(e,"🔪 ¡Machetazo!","#ff8a5a",1100);return true}
