/* Carrusel «Mascotas de la selva» (dom 13): un dibujo por mascota con su pasiva. Uso: NODE_PATH=$(npm root -g) node tools/redes/carrusel_mascotas.js
   Salida: src/redes/dom13_c_N.jpg. Los dibujos salen de src/assets/img recortados y agrandados en $REDES_TMP/bes. */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const TMP=process.env.REDES_TMP||'/tmp/redes_tmp',IMG=path.join(__dirname,'../../src/assets/img'),B=path.join(TMP,'bes'),OUT=path.join(__dirname,'../../src/redes');
fs.mkdirSync(B,{recursive:true});
const M=[['lobo','lobo_i0'],['jabali','jabali_i0'],['murcielago','murcielago_i0'],['serpiente','serpiente2_i0'],['arana','arana_i0'],['oso','oso_i0']];
execFileSync('python3',['-c',"from PIL import Image\nfor n,f in "+JSON.stringify(M)+":\n im=Image.open('"+IMG+"/'+f+'.png').convert('RGBA');im=im.crop(im.getbbox());s=max(1,min(600//im.width,520//im.height))\n"
 +" c=Image.new('RGBA',(640,560),(0,0,0,0));r=im.resize((im.width*s,im.height*s),Image.NEAREST);c.paste(r,((640-r.width)//2,(560-r.height)//2),r);c.save('"+B+"/'+n+'.png')"]);
const I=n=>path.join(B,n+'.png');
const L=[['Cada enemigo, una mascota','Los que derrotas en la selva pueden acompañarte.\nCada una da una ventaja distinta.'],
 ['Lobo','Más ataque para tu héroe.','lobo'],['Jabalí','Más vida (PV).','jabali'],['Murciélago','Más velocidad.','murcielago'],
 ['Serpiente','Más probabilidad de crítico.','serpiente'],['Araña','Más daño de veneno y sangrado.','arana'],['Oso','Más defensa.','oso'],
 ['¿Cuál te llevarías?','Se suben de nivel y de estrellas.\nCuéntanoslo en los comentarios.']];
const spec={salida:OUT,prefijo:'dom13_c',pie:'Juega gratis · enlace en la bio',laminas:L.map(l=>({titulo:l[0],texto:l[1],imagen:l[2]?I(l[2]):undefined,pixel:true}))};
const f=path.join(TMP,'mascotas_spec.json');fs.writeFileSync(f,JSON.stringify(spec));execFileSync('node',[path.join(__dirname,'carrusel.js'),f],{stdio:'inherit'});
