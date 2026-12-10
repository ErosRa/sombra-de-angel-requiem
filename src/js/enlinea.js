/* JUGADORES EN LÍNEA: relleno que sube y baja entre EN_MIN y EN_MAX, más los juegos abiertos de verdad (presencia en nube.js). Detalle: docs/progresion/social.md */
var EN_MIN=8,EN_MAX=12,enB=EN_MIN+Math.floor(Math.random()*(EN_MAX-EN_MIN+1)),enReal=0;
function enShow(){var b=$("onl");if(!b)return;if(enReal<1){b.hidden=true;return}$("onln").textContent=enB+enReal;b.hidden=false}
function enSet(n){enReal=n;enShow()}
function enTick(){var d=Math.random()<.5?-1:1;if(enB+d<EN_MIN||enB+d>EN_MAX)d=-d;enB+=d;enShow();setTimeout(enTick,20000+Math.random()*40000)}
function enInfo(){var s=!!(CU&&chSt&&chSt[CU.id]);popup("<h2>🟢 Jugadores en línea</h2><p>Ahora mismo: <b>"+(enB+enReal)+"</b></p>"+(s?"<p>Reales: <b>"+enReal+"</b> · Relleno: <b>"+enB+"</b></p>":""))}
setTimeout(enTick,20000+Math.random()*40000);
