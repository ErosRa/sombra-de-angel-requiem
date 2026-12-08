/* Historia de Instagram (1080x1920) a partir de una imagen de carrusel: fondo desenfocado, imagen enmarcada en dorado,
   título arriba y «Juega gratis · enlace en la bio» abajo. Uso: node tools/redes/historia.js entrada.jpg salida.jpg */
const {chromium}=require('playwright'),fs=require('fs');
const {FUENTES}=require('./lib.js');
const [ent,sal]=process.argv.slice(2);
if(!ent||!sal){console.log('Uso: node tools/redes/historia.js entrada.jpg salida.jpg');process.exit(1)}
const u='data:image/jpeg;base64,'+fs.readFileSync(ent).toString('base64');
const html=`<style>${FUENTES}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;background:#05071f}
.bg{position:absolute;inset:-80px;background:url(${u}) center/cover;filter:blur(38px) brightness(.45) saturate(1.2)}
.ft{position:absolute;left:0;top:330px;width:1080px;height:1350px;background:url(${u});border-top:5px solid #e8c36a;border-bottom:5px solid #e8c36a;box-shadow:0 0 60px #000}
.top{position:absolute;top:130px;left:0;right:0;text-align:center;font:700 54px/1.15 Cinzel,serif;color:#ffe9a8;letter-spacing:.06em;text-shadow:0 4px 0 #000}
.top small{display:block;font:400 44px VT323,monospace;color:#bcc6ff;letter-spacing:.2em;margin-top:6px}
.bot{position:absolute;bottom:130px;left:0;right:0;text-align:center}
.pil{display:inline-block;padding:26px 60px;border-radius:70px;background:#0b1470;border:5px solid #e8c36a;font:700 56px Cinzel,serif;color:#fff;box-shadow:0 0 40px #000a}
.bot div{margin-top:26px;font:400 50px VT323,monospace;color:#ffe9a8;letter-spacing:.12em;text-shadow:0 3px 0 #000}
</style><div class="bg"></div><div class="ft"></div>
<div class="top">SOMBRA DE ÁNGEL<small>RÉQUIEM · RPG EN PIXEL ART</small></div>
<div class="bot"><span class="pil">▶ Juega gratis</span><div>ENLACE EN LA BIO</div></div>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.setContent(html);await p.waitForTimeout(500);await p.screenshot({path:sal,type:'jpeg',quality:92});await b.close()})();
