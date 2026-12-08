/* Plantilla de carruseles de Instagram: láminas 1080x1350 (4:5, JPEG) con el estilo del juego (Cinzel + VT323, marco oscuro y dorado).
   Uso: NODE_PATH=$(npm root -g) node tools/redes/carrusel.js <spec.json>
   spec.json: {"salida":"src/redes","prefijo":"jue10_c","pie":"Juega gratis · enlace en la bio","laminas":[
     {"titulo":"Elige a tus héroes","texto":"Tres a la vez.","imagen":"ruta/captura.png","ajuste":"contain|cover","pixel":true,"ultima":false} ]}
   - imagen: opcional (si falta, la lámina es solo texto: portada o cierre). ajuste: «cover» recorta, «contain» (por defecto) entra entera.
   - pixel:false suaviza la imagen (para dibujos grandes); por defecto escala sin suavizar (pixel art).
   Salida: <salida>/<prefijo>_1.jpg … _N.jpg. Las rutas son relativas a la carpeta desde donde se ejecuta. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const specF=process.argv[2];if(!specF){console.log('Falta el spec.json');process.exit(1)}
const spec=JSON.parse(fs.readFileSync(specF,'utf8')),fd=path.join(__dirname,'fuentes');
const b64=f=>fs.readFileSync(path.join(fd,f)).toString('base64');
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
const css=`
@font-face{font-family:Cinzel;font-weight:700;src:url(data:font/woff2;base64,${b64('cinzel-latin-700-normal.woff2')})}
@font-face{font-family:Cinzel;font-weight:400;src:url(data:font/woff2;base64,${b64('cinzel-latin-400-normal.woff2')})}
@font-face{font-family:VT323;src:url(data:font/woff2;base64,${b64('vt323-latin-400-normal.woff2')})}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;background:radial-gradient(ellipse at 50% -5%,#1b2a9a 0,#050826 62%);color:#f4f2ff;font-family:VT323,monospace;position:relative;overflow:hidden}
.m1{position:absolute;inset:26px;border:4px solid #ffd86b;border-radius:18px}
.m2{position:absolute;inset:44px;border:2px solid #e9e4ff55;border-radius:12px}
.n{position:absolute;top:70px;right:84px;font-size:40px;color:#9ea8ff}
.t{position:absolute;top:100px;left:90px;right:150px;font:700 62px/1.12 Cinzel,serif;color:#ffd86b;letter-spacing:.03em;text-shadow:0 3px 0 #000a}
.v{position:absolute;left:90px;right:90px;top:300px;height:720px;border:4px solid #e9e4ffcc;border-radius:14px;background:#0b1360;overflow:hidden;display:flex;align-items:center;justify-content:center;box-shadow:0 0 40px #2a3fd088}
.v img{width:100%;height:100%;image-rendering:pixelated}
.sin .v{display:none}
.x{position:absolute;left:96px;right:96px;top:1050px;font-size:58px;line-height:1.08;text-align:center;color:#f4f2ff;text-shadow:0 2px 0 #000a}
.sin .t{top:360px;font-size:84px;text-align:center;left:100px;right:100px}
.sin .x{top:760px;font-size:68px}
.d{position:absolute;bottom:92px;left:0;right:0;text-align:center;font-size:34px;color:#9ea8ff}
.p{position:absolute;bottom:150px;left:0;right:0;display:flex;justify-content:center;gap:14px}
.p i{width:16px;height:16px;border-radius:50%;background:#e9e4ff44}.p i.on{background:#ffd86b}
`;
(async()=>{const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1080,height:1350}});
 fs.mkdirSync(spec.salida,{recursive:true});const N=spec.laminas.length;
 for(let i=0;i<N;i++){const L=spec.laminas[i];let img='';
  if(L.imagen){const ext=path.extname(L.imagen).slice(1).replace('jpg','jpeg'),d=fs.readFileSync(L.imagen).toString('base64');
   img=`<div class="v"><img style="object-fit:${L.ajuste||'contain'};${L.pixel===false?'image-rendering:auto':''}" src="data:image/${ext};base64,${d}"></div>`}
  const dots='<div class="p">'+spec.laminas.map((_,k)=>'<i'+(k===i?' class="on"':'')+'></i>').join('')+'</div>';
  const pie=L.ultima||i===N-1?(spec.pie||'Juega gratis · enlace en la bio'):'Sombra de Ángel: Réquiem';
  await pg.setContent(`<style>${css}</style><body class="${L.imagen?'':'sin'}"><div class="m1"></div><div class="m2"></div><div class="n">${i+1}/${N}</div>
   <div class="t">${esc(L.titulo)}</div>${img}<div class="x">${esc(L.texto)}</div>${dots}<div class="d">${esc(pie)}</div></body>`);
  await pg.evaluate(()=>document.fonts.ready);
  await pg.screenshot({path:path.join(spec.salida,spec.prefijo+'_'+(i+1)+'.jpg'),type:'jpeg',quality:92})}
 await br.close();console.log('OK: '+N+' láminas en '+spec.salida)})();
