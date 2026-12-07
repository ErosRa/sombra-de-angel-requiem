/* MAGIAS AUTOMÁTICAS: S.aum[m]={on:0|1,c:modo}. La lanza quien tenga su gema, con la barra llena para ella, tras los objetos y antes que las habilidades. Reflejos y Foco son manuales. */
var AUMG=["cura","escudo","relampago","hielo","prisa"];
var AUMD={cura:{c:"40",o:[["40","Si alguien baja del 40 %"],["50","Si alguien baja del 50 %"],["60","Si alguien baja del 60 %"]]},
 escudo:{c:"any",o:[["any","Siempre que no esté puesto"],["boss","Solo contra jefes"]]},
 relampago:{c:"any",o:[["any","Siempre"],["boss","Solo contra jefes"],["fgt50","Si el enemigo tiene más del 50 %"]]},
 hielo:{c:"any",o:[["any","Siempre que no esté puesto"],["boss","Solo contra jefes"]]},
 prisa:{c:"any",o:[["any","Siempre que no esté puesta"],["boss","Solo contra jefes"]]}};
function aumCfg(m){var c=S.aum&&S.aum[m];return{on:c&&c.on?1:0,c:c&&c.c?c.c:AUMD[m].c}}
function aumEdit(m){S.aum=S.aum||{};return S.aum[m]=aumCfg(m)}
function aumOn(m,c){var ids=team().filter(alive),F=curFoe(),f=TE().hp/eMax();
 if(c==="boss"&&!(F.b||F.v))return false;if(c==="fgt50"&&f<=.5)return false;
 if(m==="cura"){var low=ids.filter(function(i){return AH[i]/mhp(i)*100<+c});return low.length>0}
 if(m==="escudo")return!ids.some(function(i){return SHL[i]>0});
 if(m==="hielo")return!(TE().ICE>0);
 if(m==="prisa")return!ids.some(function(i){return HT[i]>0});
 return true}
/* magia que lanzaría el automático para `id` ahora: clave o null */
function auMagic(id){if(iaMode("m")==="smart")return iaMagic(id);var l=magics(id),i,m,c;if(id===25&&alive(25)&&auCan(25,"rev"))return null;
 for(i=0;i<AUMG.length;i++){m=AUMG[i];if(l.indexOf(m)<0)continue;c=aumCfg(m);if(!c.on||(YB[id]||0)<mgBar(m))continue;if(aumOn(m,c.c))return m}
 return null}
function aumBlock(){
 var h='<h3 class="skl dsp'+(skOpen.aum?" open":"")+'" data-tg="aum">✨ Magias automáticas</h3>';if(!skOpen.aum)return h;h+='<div class="stx aub">'+iaModes("m","Cura si hay peligro; Escudo y Hielo ante golpes fuertes o jefes; Prisa en peleas largas; Relámpago si no quita la barra a una habilidad. Reflejos y Foco, a mano.");if(iaMode("m")==="smart")return h+'</div>';
 AUMG.forEach(function(m){var c=aumCfg(m);
  h+='<div class="aur"><div class="aurh"><span>'+MG[m].ic+'</span><b>'+MG[m].n+'</b><button class="btn'+(c.on?" on":"")+'" data-am="'+m+'">'+(c.on?"Sí":"No")+'</button></div>';
  if(c.on)h+='<label>Cuándo<select data-amsel="'+m+'">'+AUMD[m].o.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===c.c?" selected":"")+'>'+o[1]+'</option>'}).join("")+'</select></label>';
  h+='</div>'});
 return h+'<div class="dim">La lanza quien tenga su gema, antes que sus habilidades. Reflejos y Foco son manuales. Solo en etapas ya superadas.</div></div>'}
function aumClick(b){var c=aumEdit(b.dataset.am);c.on=c.on?0:1;dirty=true;save();skKey="";render()}
function aumChange(e){var s=e.target.closest("select[data-amsel]");if(!s)return false;aumEdit(s.dataset.amsel).c=s.value;dirty=true;save();skKey="";render();return true}
