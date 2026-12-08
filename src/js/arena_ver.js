/* ARENA: ver un combate. arnPlay abre la repetición (arena_rep.js) en un marco con ✕, x2 y Saltar; arnEnd pone el resultado. */
var arnPl=null;
var ARHEAL={cura:1,pocion:1,plegaria:1};
/* abre la repetición: el combate de las etapas en un marco aparte (arena_rep.js) con ✕, x2 y Saltar; al acabar, el resultado */
var arnRepData=null;
function arnPlay(c){if(!c||!c.log||arnPl)return;var P;arnRepData=c;
 P=arnPl={c:c,end:false,o:document.createElement("div")};P.o.className="ovl nospd arpo";
 P.o.innerHTML='<div class="win arrp"><button class="xcl" data-k="x" aria-label="Cerrar">✕</button><h2>'+esc(c.yo?c.d_nick||"Tú":c.a_nick||"Tú")+
  ' <small>vs</small> '+esc(c.yo?c.a_nick||"?":c.d_nick||"?")+'</h2><iframe class="arfr" src="index.html?arnrep=1" title="Combate"></iframe>'+
  '<p class="arlg dim">'+(arnSame(c)?"":"(Repetición aproximada: el combate se hizo con otra versión del juego)")+'</p>'+
  '<div class="sumrow arct" style="justify-content:center"><button class="btn" data-k="sp">x2</button>'+
  '<button class="btn" data-k="sk">⏭️ Saltar</button></div></div>';
 P.o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===P.o&&P.end)arnStop();return}var k=b.dataset.k,w=arnRepWin();
  if(k==="x")arnStop();else if(k==="sp"){P.sp=!P.sp;b.classList.toggle("on",P.sp);if(w&&w.rpSpeed)w.rpSpeed(P.sp)}else if(k==="sk"){
  if(w&&w.rpSkip)w.rpSkip();else arnEnd()}});
 document.body.appendChild(P.o)}
function arnRepWin(){var f=arnPl&&arnPl.o.querySelector("iframe");return f&&f.contentWindow}
function arnRepEnd(){arnEnd()}
function arnStop(){var P=arnPl;if(!P)return;P.o.remove();arnPl=null;arnRepData=null;if(P.c.yo&&!P.c.visto){arnSeen();arnHt=0;arnGlow()}if(arnVis())arnUI()}
function arnEnd(){var P=arnPl;if(!P||P.end)return;P.end=true;clearInterval(P.iv);var c=P.c,yo=c.yo|0,w=c.res&&c.res.win===yo,p=yo?c.pts_d|0:c.pts_a|0;
 P.o.querySelector(".arlg").innerHTML='<b class="'+(w?"arg":"arr")+'" style="font-size:22px">'+(w?"🏆 ¡Victoria!":"💀 Derrota")+'</b><br>'+
  (c.res&&c.res.fin==="tiempo"?"Se acabó el tiempo: gana quien tiene más vida en total.":"Por KO.")+'<br>🏅 '+(p>0?"+":p<0?"−":"±")+Math.abs(p)+' puntos';
 P.o.querySelector(".arct").innerHTML='<button class="btn" data-k="x">Cerrar</button>'}
