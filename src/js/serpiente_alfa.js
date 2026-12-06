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
 serpSay(e,"🐍 ¡Muda de piel!","#9be07b",2000);
 if(!hdn()){var el=slotEl(i),im=el.firstChild,p=C(el),h0=eMaxE(e)*MUDR,k;
  mk("fxp","+"+fmt(h0),{x:Math.min(p.x,$("arena").clientWidth-60),y:Math.max(55,p.y-45)},"#7be08a",1400);
  if(im)A(im,[{scale:"1 1",filter:"brightness(1)"},{scale:"1.12 .9",filter:"brightness(3) saturate(.2)",offset:.25},{scale:".94 1.06",filter:"brightness(1.6)",offset:.6},{scale:"1 1",filter:"brightness(1)"}],900,{easing:"ease-out"});
  for(k=0;k<3;k++)ST(function(){mk("ring","",{x:p.x,y:p.y},"#9be07b",600)},k*160);
  skDrops(p.x,p.y,"#d8c8a0",14,"blood");A($("arena"),[{translate:"0 0"},{translate:"-3px 2px"},{translate:"3px -2px"},{translate:"0 0"}],300);buzz([30,20,50])}
 log("¡La Serpiente alfa muda la piel: se cura y se libra de todo!")})}
/* Constricción: al empezar su ataque, cada CONM-ésimo marca el golpe; si acierta (`serpSqz`, desde trHit) el aliado queda Aturdido. */
function serpCons(){var e=TE();if(!isSerp(e))return;e.cons=false;e.cn=(e.cn||0)+1;if(e.cn%CONM)return;e.cons=true;serpSay(e,"🐍 ¡Constricción!","#c58bff",1100)}
function serpSqz(id){var e=TE();if(!e||!e.cons)return;e.cons=false;if(!alive(id))return;STN[id]=Math.max(STN[id]||0,CONT);
 var el=elOf(id);if(el&&!hdn()){var p=C(el);mk("fxp","💫 Aturdido",{x:p.x,y:p.y-60},"#ffe27a",1000)}log(CH[id][0]+" queda aturdido por la constricción.")}
