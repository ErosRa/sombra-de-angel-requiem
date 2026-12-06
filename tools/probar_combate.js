/* Prueba de combate en el navegador SIN pantallas que estorben (nombre del protagonista, tutoriales forzados).
   Uso (con el servidor en marcha: python3 -m http.server 8080 -d src):
     NODE_PATH=$(npm root -g) node tools/probar_combate.js <etapa> [carpeta_salida]
   Mete una partida con hero:"Kuro" y TODOS los tutoriales a 2 (se sacan de `S.tutXxx` de src/js/*.js), pulsa «Toca para empezar» y «Continuar»,
   y vigila #foe: apunta cada cambio de dibujo/posición del enemigo mientras ataca y guarda hasta 14 capturas (h0..h13.png) del momento del ataque. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const stage=+process.argv[2]||31,out=process.argv[3]||'.';
const src=require('./archivos_juego.js').partes().map(p=>p.texto).join('\n');
const save={hero:'Kuro',stage:stage,best:stage,trSeen:{prey:1,caza:1,coraza:1,chupa:1,veneno:1,tela:1,furia:1,div:1,compa:1,cam:1}}; /* trSeen: carteles de rasgos de enemigos (trIntro) ya vistos; si no, paran el combate (2026-12-05) */
(src.match(/S\.tut[A-Za-z]*/g)||[]).forEach(k=>save[k.slice(2)]=2);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:420,height:800}});
p.on('pageerror',e=>console.log('ERROR',e.message));
await p.addInitScript(T=>localStorage.setItem('crystal-chronicles',JSON.stringify(T)),save);
await p.goto('http://localhost:8080/');await p.waitForTimeout(1200);
await p.mouse.click(210,400);await p.waitForTimeout(1500);   /* «Toca para empezar» */
await p.mouse.click(210,378);await p.waitForTimeout(1500);   /* «Continuar» */
let shots=0,last='';
for(let i=0;i<260;i++){
 const r=await p.evaluate(()=>{var f=document.getElementById('foe');if(!f||!f.firstChild)return null;var im=f.firstChild,b=f.getBoundingClientRect();return{a:im.dataset.atk||'',s:(im.getAttribute('src')||'').split('/').pop(),x:Math.round(b.left),y:Math.round(b.top)}});
 if(r&&r.a!==''){const k=r.s+r.x+r.y;if(k!==last){last=k;console.log(r.s+' x'+r.x+' y'+r.y);if(shots<14)await p.screenshot({path:path.join(out,'h'+(shots++)+'.png'),clip:{x:0,y:330,width:420,height:300}})}}
 await p.waitForTimeout(25)}
await b.close()})()
