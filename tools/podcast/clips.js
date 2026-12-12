/* Clips del juego para el vídeo del podcast (540x960 → 1080x1920). Servidor: python3 -m http.server 8080 -d src
   Uso: NODE_PATH=$(npm root -g) node tools/podcast/clips.js <carpeta_salida> [nombre|todos] */
const {abrir,fuerte,mp4}=require('../redes/lib.js'),fs=require('fs'),path=require('path');
const OUT=process.argv[2]||'/tmp/podcast_clips',TMP=path.join(OUT,'webm');fs.mkdirSync(TMP,{recursive:true});
const esp=(p,ms)=>p.waitForTimeout(ms);
const clic=(p,sel,t)=>p.evaluate(([s,t])=>{const e=[...document.querySelectorAll(s)].filter(e=>e.offsetParent&&(e.textContent.trim().replace(/^\S+\s/,'')===t||e.textContent.trim()===t))[0];
 if(e)(e.closest('button')||e).click();return!!e},[sel,t]);
const ir=(p,e)=>p.evaluate(e=>{document.getElementById('sn').value=e;document.getElementById('sgo').click()},e);
const cerrar=p=>p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/Entendido|Cerrar|Aceptar|Continuar/.test(b.textContent)).forEach(b=>b.click()));
const tab=async(p,t)=>{await clic(p,'.tl',t);await esp(p,900)};
async function grabar(nombre,etapa,accion,dur,o){o=o||{};const g=await abrir({video:TMP,save:o.save});const p=g.p;await fuerte(p,etapa);await esp(p,3300);await cerrar(p);await p.evaluate(()=>setInterval(()=>[...document.querySelectorAll('button')]
  .filter(b=>b.offsetParent&&/^(Entendido|Continuar)$/.test(b.textContent.trim())).forEach(b=>b.click()),250));
 if(o.pre)await o.pre(p);await esp(p,o.espera||1500);const ini=g.seg();await accion(p);await esp(p,dur*1000);
 await g.ctx.close();const w=await p.video().path();mp4(w,path.join(OUT,nombre+'.mp4'),{ss:ini,t:dur+(o.extra||0)});await g.b.close();console.log('OK',nombre)}
/* lanza una magia o habilidad con la barra amarilla llena */
const cola=(id,q)=>p=>p.evaluate(([id,q])=>{YB[id]=3;if(q.t==='magic'){const m0=magics;magics=i=>{const l=m0(i);return i===id&&l.indexOf(q.m)<0?l.concat(q.m):l}}
 if(q.t==='skill'&&q.s==='kuro')q.s=kuroSk()[0];CQ[id]=q;render()},[id,q]);
const C={
 menu:()=>grabar('menu',45,async p=>{await esp(p,600);await p.evaluate(()=>openCmd(26));await esp(p,1800);await p.click('#cmd [data-a=magic]');
  await esp(p,1500);await p.click('#cmd [data-m=relampago]');await esp(p,900);const e=await p.$('[data-a=et]');if(e)await e.click()},9),
 combate:()=>grabar('combate',35,p=>p.evaluate(()=>{S.auto=true;render()}),9),
 rapido:()=>grabar('rapido',35,p=>p.evaluate(()=>{S.auto=true;S.fast=true;render()}),8),
 hielo:()=>grabar('hielo',45,cola(26,{t:'magic',m:'hielo'}),6),
 relampago:()=>grabar('relampago',45,cola(26,{t:'magic',m:'relampago'}),6),
 escudo:()=>grabar('escudo',45,cola(25,{t:'magic',m:'escudo'}),6),
 cura:()=>grabar('cura',45,cola(25,{t:'magic',m:'cura',tg:26}),6,{pre:p=>p.evaluate(()=>{AH[26]=Math.round(mhp(26)*.3);render()})}),
 lyra:()=>grabar('lyra',45,cola(25,{t:'skill',s:'heal'}),6,{pre:p=>p.evaluate(()=>{AH[26]=Math.round(mhp(26)*.4);AH[24]=Math.round(mhp(24)*.5);render()})}),
 provocar:()=>grabar('provocar',45,cola(25,{t:'skill',s:'pv'}),6),
 valerius:()=>grabar('valerius',45,cola(24,{t:'skill',s:'ult'}),8),
 quebrantador:()=>grabar('quebrantador',45,cola(24,{t:'skill',s:'cross'}),6),
 kuro:()=>grabar('kuro',45,cola(26,{t:'skill',s:'kuro'}),6),
 selva:()=>grabar('selva',3,p=>p.evaluate(()=>{S.auto=true;render()}),8),
 loboalfa:()=>grabar('loboalfa',10,p=>p.evaluate(()=>{S.auto=true;render()}),8),
 bestia:()=>grabar('bestia',30,p=>p.evaluate(()=>{S.auto=true;render()}),9),
 orin:()=>grabar('orin',4,async p=>{await p.evaluate(()=>{S.mt=0});await ir(p,5)},9,{espera:800}),
 clan:()=>grabar('clan',34,p=>p.evaluate(()=>{S.auto=true;render()}),8),
 carnicero:()=>grabar('carnicero',40,p=>p.evaluate(()=>{S.auto=true;render()}),8),
 erik:()=>grabar('erik',50,p=>p.evaluate(()=>{S.auto=true;render()}),9),
 cofre:()=>grabar('cofre',12,async p=>{await p.evaluate(()=>chestEvent());await esp(p,2200);await p.mouse.click(270,480)},5),
 arbol:()=>grabar('arbol',35,async p=>{await tab(p,'Personajes');await clic(p,'button','Habilidades')},5),
 magias:()=>grabar('magias',35,async p=>{await tab(p,'Personajes');await clic(p,'button','Magias')},5),
 mascotas:()=>grabar('mascotas',35,async p=>{await tab(p,'Personajes');await clic(p,'button','Mascotas')},5),
 taller:()=>grabar('taller',35,async p=>{await tab(p,'Fabricar');await clic(p,'button','Taller')},5),
 farmeo:()=>grabar('farmeo',35,async p=>{await tab(p,'Fabricar');await clic(p,'button','Farmeo');await esp(p,500);await p.evaluate(()=>{try{farmAssign(0,26)}catch(e){};render()})},6),
 mochila:()=>grabar('mochila',35,async p=>{await tab(p,'Mochila')},5),
 invocar:()=>grabar('invocar',35,async p=>{await tab(p,'Obtener');await clic(p,'button','Invocar');await esp(p,700);await p.evaluate(()=>{S.cry+=30;var b=document.getElementById('sc');if(b)b.click()})},6),
};
(async()=>{const k=process.argv[3]||'todos';for(const n of (k==='todos'?Object.keys(C):k.split(',')))try{await C[n]()}catch(e){console.log('FALLO',n,e.message)}})();
