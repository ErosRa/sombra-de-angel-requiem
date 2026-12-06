// GLOBO DE DIÁLOGO: lo que dice un enemigo, jefe o personaje en combate sale SIEMPRE en un globo sobre él (no como texto suelto).
// globo(elemento, texto, ms): sobre el elemento (p. ej. slotEl(0)); se mantiene dentro de la arena y se quita solo. Sin efecto en combate oculto.
function globo(el,txt,ms){if(hdn()||!el)return;var ar=$("arena"),b=document.createElement("div"),r,a,k,cx,aw,bw,bh,x;if(!ar)return;
 Array.prototype.forEach.call(ar.querySelectorAll(".dlg"),function(o){o.remove()});b.className="dlg";b.textContent=txt;ar.appendChild(b);r=el.getBoundingClientRect();a=ar.getBoundingClientRect();k=a.width/ar.offsetWidth||1;
 cx=(r.left+r.width/2-a.left)/k;aw=ar.clientWidth;bw=b.offsetWidth;bh=b.offsetHeight;x=Math.min(Math.max(cx,bw/2+6),aw-bw/2-6);
 b.style.left=x+"px";b.style.top=Math.max(4,(r.top-a.top)/k-96-bh)+"px";b.style.setProperty("--tx",Math.max(-bw/2+14,Math.min(bw/2-14,cx-x))+"px");
 A(b,[{opacity:0,transform:"translateX(-50%) scale(.6)"},{opacity:1,transform:"translateX(-50%) scale(1)",offset:.15},{opacity:1,transform:"translateX(-50%) scale(1)",offset:.85},{opacity:0,transform:"translateX(-50%) scale(1)"}],ms||1800,{fill:"forwards"});
 ST(function(){b.remove()},(ms||1800)+80)}
