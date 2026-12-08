/* Capturas del juego para los carruseles de la semana 1 (2x, recortadas). Uso: NODE_PATH=$(npm root -g) node tools/redes/capturas_semana1.js
   Salida: $REDES_TMP/caps/<nombre>.png (por defecto /tmp/redes_tmp/caps). Servidor en marcha en el puerto 8080. */
const {abrir,fuerte}=require('./lib.js'),fs=require('fs'),path=require('path');
const D=path.join(process.env.REDES_TMP||'/tmp/redes_tmp','caps');fs.mkdirSync(D,{recursive:true});
const clic=(p,sel,t)=>p.evaluate(([s,t])=>{const e=[...document.querySelectorAll(s)].filter(e=>e.offsetParent&&e.textContent.trim().replace(/^\S+\s/,'')===t||e.offsetParent&&e.textContent.trim()===t)[0];if(e)(e.closest('button')||e).click();return!!e},[sel,t]);
const cards=[[120,780],[296,780],[430,780]];
(async()=>{const {p,b}=await abrir({dsf:2}),esp=ms=>p.waitForTimeout(ms);
 const cap=async(n,x,y,w,h)=>{await p.screenshot({path:path.join(D,n+'.png'),clip:{x,y,width:w,height:h}})};
 const ir=async e=>{await p.evaluate(e=>{document.getElementById('sn').value=e;document.getElementById('sgo').click()},e);await esp(1100)};
 const tab=async t=>{await clic(p,'.tl',t);await esp(900)};
 await fuerte(p,12);await ir(12);await cap('selva',0,100,540,432);
 await ir(30);await cap('bestia',0,100,540,432);
 await ir(35);await cap('clan',0,100,540,432);await cap('cartas',0,560,540,340);
 for(let h=0;h<3;h++){await p.mouse.click(...cards[h]);await esp(500);await p.mouse.click(270,640);await esp(600);await cap('sk'+h,0,480,540,360);await p.mouse.click(270,810);await esp(400);await p.mouse.click(270,810);await esp(400)}
 await p.mouse.click(...cards[0]);await esp(500);await p.mouse.click(270,755);await esp(600);await cap('magiamenu',0,480,540,360);await p.mouse.click(270,810);await esp(300);
 await tab('Personajes');await cap('stats',0,60,540,440);
 await clic(p,'button','Habilidades');await esp(800);await cap('arbol',0,60,540,640);
 await clic(p,'button','Magias');await esp(800);await cap('magias',0,60,540,500);
 await clic(p,'button','Mascotas');await esp(800);await cap('mascotas',0,60,540,420);
 await tab('Fabricar');await clic(p,'button','Taller');await esp(800);await cap('taller',0,60,540,640);
 await tab('Mochila');await esp(800);await cap('mochila',0,60,540,700);
 await tab('Obtener');await esp(800);await cap('coleccion',0,60,540,520);
 await b.close();console.log('OK capturas')})();
