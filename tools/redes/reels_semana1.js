/* Reels de la semana 1 (10-15 dic). Uso (servidor en marcha): NODE_PATH=$(npm root -g) node tools/redes/reels_semana1.js <jue10|vie11|sab12|dom13|lun14|mar15|todos>
   Graba el juego con Playwright (partida de prueba fuerte, ver lib.js), pone rótulos y convierte a 1080x1920 en src/redes/. */
const {abrir,fuerte,rotulo,mp4}=require('./lib.js'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const OUT=path.join(__dirname,'../../src/redes'),TMP=process.env.REDES_TMP||'/tmp/redes_tmp';fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(TMP,{recursive:true});
const esp=(p,ms)=>p.waitForTimeout(ms);
async function fin(o,nombre,opt){await o.ctx.close();const w=await o.p.video().path();mp4(w,path.join(OUT,nombre),opt);await o.b.close();console.log('OK',nombre)}
const R={
 async jue10(){const o=await abrir({video:TMP,titulo:true,espera:1500});const p=o.p;
  await rotulo(p,'JUEGO GRATIS',{pos:'top',ms:2600,grande:1});await esp(p,2800);await p.mouse.click(270,480);
  await rotulo(p,'SIN INSTALAR',{pos:'top',ms:2400,grande:1});await esp(p,1800);await p.mouse.click(270,450);
  await esp(p,700);await rotulo(p,'ABRE LA WEB Y PELEA',{pos:'top',ms:3600,grande:1});await esp(p,6500);
  await rotulo(p,'Enlace en la bio',{pos:'bot',ms:2500});await esp(p,2600);await fin(o,'jue10_reel.mp4',{ss:0.3,musica:1,t:13})},
 async vie11(){const o=await abrir({video:TMP}),p=o.p;await fuerte(p,35);
  await p.evaluate(()=>{S.auto=true;S.fast=true;window.__c=[];critRoll=function(id){return critReady()&&id===26};var f=showCrit;showCrit=function(){__c.push(Date.now());return f.apply(this,arguments)};render()});
  const ini=o.seg();await rotulo(p,'GOLPE CRÍTICO',{pos:'top',grande:1,ms:9000});const t1=Date.now();let tap=0,n=0;
  while(Date.now()-t1<13000){const d=await p.evaluate(()=>{var r=document.querySelector('.crcue');if(!r)return null;var b=r.getBoundingClientRect();return[parseFloat(r.style.animationDuration)/SPD,b.x+b.width/2,b.y+b.height/2]});
   if(d&&Date.now()-tap>1500){tap=Date.now();await esp(p,Math.max(0,d[0]-110));await p.mouse.click(d[1],d[2])}await esp(p,30)}
  const cs=await p.evaluate(()=>__c);const tc=cs.length?(cs[0]-o.t0)/1000:ini+6;console.log('crit en',tc);
  await rotulo(p,'Juega gratis · enlace en la bio',{pos:'bot',ms:2500});await esp(p,2600);
  await fin(o,'vie11_reel.mp4',{ss:ini+0.2,lento:[tc-0.7,tc+0.6,3.5],t:13,musica:1})},
 async sab12(){const o=await abrir({video:TMP}),p=o.p;await fuerte(p,29);const ini=o.seg();
  await rotulo(p,'Algo se acerca…',{pos:'top',grande:1,ms:3500});await esp(p,2500);
  await p.evaluate(()=>{document.getElementById('sn').value=30;document.getElementById('sgo').click()});await esp(p,1500);
  await rotulo(p,'LA BESTIA',{pos:'top',grande:1,ms:5000});await esp(p,4500);await rotulo(p,'¿Sobrevivirás?',{pos:'bot',ms:3000,grande:1});await esp(p,3000);
  await fin(o,'sab12_reel.mp4',{ss:ini+0.2,t:12,musica:1})},
 async lun14(){const o=await abrir({video:TMP}),p=o.p;await fuerte(p,12);await esp(p,500);
  await rotulo(p,'Un cofre en mitad del camino',{pos:'top',ms:3600});const ini=o.seg();await p.evaluate(()=>chestEvent());await esp(p,2200);
  await rotulo(p,'¿Qué habrá dentro?',{pos:'bot',ms:3200,grande:1});await p.mouse.click(270,480);await esp(p,3600);
  await fin(o,'lun14_reel.mp4',{ss:ini,t:6.8,musica:1})},
 async mar15(){const o=await abrir({video:TMP}),p=o.p;await fuerte(p,35);
  await p.evaluate(()=>{document.getElementById('tge').click();document.getElementById('tge').click()});await esp(p,2500);const ini=o.seg();
  await rotulo(p,'RELÁMPAGO',{pos:'top',grande:1,ms:8000});await esp(p,1200);
  await p.mouse.click(120,780);await esp(p,500);await p.mouse.click(270,755);await esp(p,600);await p.mouse.click(270,590);await esp(p,400);await p.mouse.click(400,420);
  await esp(p,4500);await rotulo(p,'Un rayo que ignora la defensa',{pos:'bot',ms:3500});await esp(p,3600);
  await fin(o,'mar15_reel.mp4',{ss:ini+0.2,t:12,musica:1})},
 async dom13(){const {chromium}=require('playwright'),{FUENTES}=require('./lib.js');
  const logo='data:image/webp;base64,'+fs.readFileSync(path.join(__dirname,'../../src/assets/img/logo_sombra_requiem.webp')).toString('base64');
  const T=['Todo empezó como un\njuego de infancia.','De aquel juego nació\nuna novela:\nSombra de ángel.','Y ahora esa historia es\nun juego que puedes abrir\nen el móvil.',null];
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
  for(let i=0;i<4;i++){const h=T[i]?'<div class="t">'+T[i].replace(/\n/g,'<br>')+'</div>':'<img src="'+logo+'"><div class="t s">Gratis · en el navegador<br>Enlace en la bio</div>';
   await p.setContent('<style>'+FUENTES+'body{margin:0;width:1080px;height:1920px;background:radial-gradient(ellipse at 50% 30%,#1b2a9a 0,#050826 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Cinzel,serif}'
    +'.t{color:#f4f2ff;font:700 74px/1.3 Cinzel,serif;text-align:center;text-shadow:0 4px 0 #000a;padding:0 80px}.s{color:#ffd86b;font-size:58px;margin-top:60px}img{width:960px}</style>'+h);
   await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(TMP,'tj'+i+'.png')})}
  await b.close();const a=['-y'];for(let i=0;i<4;i++)a.push('-loop','1','-t',i===3?'4':'3','-i',path.join(TMP,'tj'+i+'.png'));
  a.push('-ss','10.6','-i',path.join(__dirname,'../../src/assets/audio/titulo_requiem.mp3'),'-filter_complex',
   [0,1,2,3].map(i=>'['+i+':v]fps=30,format=yuv420p,fade=t=in:st=0:d=0.5,fade=t=out:st='+(i===3?3.4:2.5)+':d=0.5[v'+i+']').join(';')+';[v0][v1][v2][v3]concat=n=4:v=1[v]',
   '-map','[v]','-map','4:a','-c:a','aac','-af','volume=0.6,afade=t=out:st=12:d=1','-shortest','-c:v','libx264','-crf','18',path.join(OUT,'dom13_reel.mp4'));
  execFileSync('ffmpeg',a,{stdio:'ignore'});console.log('OK dom13_reel.mp4')}
};
(async()=>{const k=process.argv[2]||'todos';for(const n of (k==='todos'?Object.keys(R):[k]))await R[n]()})();
