/* Reel «Así empezó esto» (dom 13): letra arriba, clip del juego en marco dorado abajo, logo con el negro quitado al final.
   Uso (servidor en marcha): NODE_PATH=$(npm root -g) node tools/redes/reel_dom13.js   Salida: src/redes/dom13_reel.mp4 */
const {abrir,fuerte,FUENTES}=require('./lib.js'),{chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const OUT=path.join(__dirname,'../../src/redes'),TMP=process.env.REDES_TMP||'/tmp/redes_tmp',ASSET=path.join(__dirname,'../../src/assets');
const TXT=['Todo empezó como un\njuego de infancia.','De aquel juego nació\nuna novela:\nSombra de ángel.','Y ahora esa historia es\nun juego que puedes\nabrir en el móvil.'];
const ETAPAS=[15,35,30],DUR=[3.6,3.6,3.6,4.2];
function logoSinFondo(){const f=path.join(TMP,'logo_alfa.png');
 execFileSync('python3',['-c',"from PIL import Image;import numpy as np;a=np.array(Image.open('"+path.join(ASSET,'img/logo_sombra_requiem.webp')+"').convert('RGB')).astype(float);"
  +"m=a.max(axis=2);al=np.clip((m-6)/45,0,1)*255;Image.fromarray(np.dstack([a.astype('uint8'),al.astype('uint8')]),'RGBA').save('"+f+"')"]);return f}
async function grabar(){const o=await abrir({video:TMP+'/clips'}),p=o.p,esp=ms=>p.waitForTimeout(ms);const ini=[];
 await fuerte(p,ETAPAS[0]);await p.evaluate(()=>{S.auto=true;S.fast=true;render()});
 for(let i=0;i<3;i++){if(i)await p.evaluate(e=>{document.getElementById('sn').value=e;document.getElementById('sgo').click()},ETAPAS[i]);
  await esp(700);ini.push(o.seg());await esp(3800)}
 await o.ctx.close();const w=await p.video().path();await o.b.close();return{w,ini}}
async function fondos(){const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
 const logo='data:image/png;base64,'+fs.readFileSync(logoSinFondo()).toString('base64'),css='<style>'+FUENTES+'body{margin:0;width:1080px;height:1920px;background:radial-gradient(ellipse at 50% 25%,#12196a 0,#03051a 60%,#000 100%);font-family:Cinzel,serif;position:relative}'
  +'.t{position:absolute;left:0;right:0;top:150px;height:640px;display:flex;align-items:center;justify-content:center;text-align:center;color:#f4f2ff;font:700 80px/1.3 Cinzel,serif;text-shadow:0 4px 0 #000,0 0 24px #000}'
  +'.m{position:absolute;left:48px;top:892px;width:984px;height:732px;box-sizing:border-box;border:8px solid #ffd86b;border-radius:14px;box-shadow:0 0 40px #ffd86b55}'
  +'img{position:absolute;left:40px;top:480px;width:1000px;filter:drop-shadow(0 0 40px #6a5bff88)}.s{position:absolute;left:0;right:0;top:1180px;text-align:center;color:#ffd86b;font:700 62px/1.4 Cinzel,serif;text-shadow:0 3px 0 #000}</style>';
 for(let i=0;i<4;i++){await p.setContent(css+(i<3?'<div class="t">'+TXT[i].replace(/\n/g,'<br>')+'</div><div class="m"></div>'
   :'<img src="'+logo+'"><div class="s">Gratis · en el navegador<br>Enlace en la bio</div>'));
  await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:path.join(TMP,'dom13_bg'+i+'.png')})}
 await b.close()}
async function hacer(){fs.mkdirSync(TMP+'/clips',{recursive:true});const g=await grabar();await fondos();const a=['-y'];
 for(let i=0;i<4;i++)a.push('-loop','1','-t',String(DUR[i]),'-i',path.join(TMP,'dom13_bg'+i+'.png'));
 for(let i=0;i<3;i++)a.push('-ss',String(g.ini[i]),'-t',String(DUR[i]),'-i',g.w);
 a.push('-ss','10.6','-i',path.join(ASSET,'audio/titulo_requiem.mp3'));const f=[];
 for(let i=0;i<3;i++)f.push('[0'.replace('0',String(4+i))+':v]crop=484:358:28:302,scale=968:716:flags=neighbor,fps=30[c'+i+']',
  '['+i+':v]fps=30,format=yuv420p[b'+i+']','[b'+i+'][c'+i+']overlay=56:900,fade=t=in:st=0:d=0.35,fade=t=out:st='+(DUR[i]-0.35)+':d=0.35[v'+i+']');
 f.push('[3:v]fps=30,format=yuv420p,fade=t=in:st=0:d=0.5,fade=t=out:st='+(DUR[3]-0.6)+':d=0.6[v3]','[v0][v1][v2][v3]concat=n=4:v=1[v]');
 a.push('-filter_complex',f.join(';'),'-map','[v]','-map','7:a','-c:a','aac','-b:a','128k','-af','volume=0.6,afade=t=in:d=0.5,afade=t=out:st=14:d=1.1','-shortest',
  '-c:v','libx264','-crf','18','-pix_fmt','yuv420p',path.join(OUT,'dom13_reel.mp4'));
 execFileSync('ffmpeg',a,{stdio:'inherit'});console.log('OK dom13_reel.mp4')}
module.exports=hacer;if(require.main===module)hacer();
