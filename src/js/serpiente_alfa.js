// Jefe 45: Serpiente alfa de las catacumbas (plan: docs/progresion/clan_31_60.md). Veneno fuerte (en poisoners/maybePoison), Muda y Constricción.
var MUDH=.5,MUDR=.15,CONM=4,CONT=1; /* Muda: al bajar del 50 % de vida se quita sus estados y recupera el 15 % (1 vez); Constricción: cada 4 ataques, Aturdido CONT turnos al aliado */
function isSerpF(f){return!INC&&!!f&&!!f.b&&!f.v&&f.k===1}
function isSerp(e){return!!e&&isSerpF(e.f)}
function serpSay(e,txt,col,ms){if(hdn())return;var p=C(slotEl(EL.indexOf(e)));mk("fxp",txt,{x:Math.min(p.x,$("arena").clientWidth-75),y:Math.max(55,p.y-85)},col,ms||1300)}
/* Al empezar el combate: dice su frase en un globo. */
function serpInit(e){e.mu=0;e.cn=0;e.cons=false;if(isSerp(e))ST(function(){if(e.hp>0&&!vict&&!hdn())globo(slotEl(EL.indexOf(e)),SERF.ent,2600)},700)}
/* Muda (se mira en cada tic): una sola vez, al llegar al 50 % se quita sus estados y recupera el 15 %. */
function serpChk(){EL.forEach(function(e,i){if(!isSerp(e)||e.mu||e.hp<=0||vict||e.hp>eMaxE(e)*MUDH)return;
 e.mu=1;e.ICE=0;e.FB=[];e.FP=0;e.BRK=0;e.hp=Math.min(eMaxE(e),e.hp+eMaxE(e)*MUDR);
 serpSay(e,"🐍 ¡Muda de piel!","#9be07b",1600);if(!hdn())A(slotEl(i),[{filter:"none"},{filter:"brightness(2.2) saturate(.3)"},{filter:"none"}],650);
 log("¡La Serpiente alfa muda la piel: se cura y se libra de todo!")})}
/* Constricción: al empezar su ataque, cada CONM-ésimo marca el golpe; si acierta (`serpSqz`, desde trHit) el aliado queda Aturdido. */
function serpCons(){var e=TE();if(!isSerp(e))return;e.cons=false;e.cn=(e.cn||0)+1;if(e.cn%CONM)return;e.cons=true;serpSay(e,"🐍 ¡Constricción!","#c58bff",1100)}
function serpSqz(id){var e=TE();if(!e||!e.cons)return;e.cons=false;if(!alive(id))return;STN[id]=Math.max(STN[id]||0,CONT);
 var el=elOf(id);if(el&&!hdn()){var p=C(el);mk("fxp","💫 Aturdido",{x:p.x,y:p.y-60},"#ffe27a",1000)}log(CH[id][0]+" queda aturdido por la constricción.")}
