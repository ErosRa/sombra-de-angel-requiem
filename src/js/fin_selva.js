/* FIN DE LA SELVA: cartel de gracias la primera vez que cae la Bestia (etapa 30); al pulsar sigue a la etapa 31, donde sale la guía de Daren. El combate sigue en pausa (`vict`). */
function selvaFin(cb){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>🏆 '+FIN_SELVA.t+'</h2>'+FIN_SELVA.p.map(function(x){return '<p>'+x+'</p>'}).join("")+'<p style="text-align:center"><button class="btn">'+FIN_SELVA.b+'</button></p></div>';
 o.addEventListener("click",function(e){if(!e.target.closest("button"))return;o.remove();S.loop=false;S.lpR=0;cb()});
 document.body.appendChild(o);var w=o.firstChild;if(w)A(w,[{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],380)}
