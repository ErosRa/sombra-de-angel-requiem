/* Aviso «Desliza para ver más» automático en TODA ventana larga (.win.long) cuando hay contenido por debajo. */
function dzMore(w){var m=w.querySelector(".dzm")||(w.classList.contains("invsc")&&w.parentNode.querySelector(".dzm"));if(!m)return;if(m)m.style.visibility=w.scrollHeight>w.clientHeight+4&&w.scrollTop+w.clientHeight<w.scrollHeight-6?"visible":"hidden"}
function dzInit(w){if(w.dataset.dz)return;w.dataset.dz="1";var m=document.createElement("div");m.className="dzm";m.setAttribute("aria-hidden","true");m.textContent="▼ Desliza para ver más";
 if(w.classList.contains("invsc")){m.className+=" dza";w.parentNode.appendChild(m)}else{var l=w.children.length>1&&w.lastElementChild;if(l)w.insertBefore(m,l);else w.appendChild(m)}w.addEventListener("scroll",function(){dzMore(w)});setTimeout(function(){dzMore(w)},60)}
function dzScan(){var a=document.querySelectorAll(".ovl .win.long:not([data-dz]),.invsc:not([data-dz])"),i;for(i=0;i<a.length;i++)dzInit(a[i])}
new MutationObserver(dzScan).observe(document.body,{childList:true,subtree:true});
