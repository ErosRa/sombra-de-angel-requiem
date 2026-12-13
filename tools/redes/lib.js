/* Ayudas para grabar el juego (clips de Reels y capturas de carruseles). Servidor: python3 -m http.server 8080 -d src
   abrir(opts): abre el juego a 540x960 con partida de prueba (héroe Kuro, tutoriales y carteles ya vistos), pulsa «Toca para empezar» y «Continuar».
   fuerte(p,etapa): deja a los 3 héroes (Kuro, Lyra, Valerius) al máximo, con el set legendario puesto, todo desbloqueado y en la etapa dada. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const fd=path.join(__dirname,'fuentes'),b64=f=>fs.readFileSync(path.join(fd,f)).toString('base64');
const FUENTES=`@font-face{font-family:Cinzel;font-weight:700;src:url(data:font/woff2;base64,${b64('cinzel-latin-700-normal.woff2')})}
@font-face{font-family:VT323;src:url(data:font/woff2;base64,${b64('vt323-latin-400-normal.woff2')})}`;
async function abrir(o){o=o||{};const t0=Date.now();const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:540,height:960},
  deviceScaleFactor:o.dsf||1,recordVideo:o.video?{dir:o.video,size:{width:540,height:960}}:undefined}),p=await ctx.newPage();
 const src=require('../archivos_juego.js').partes().map(x=>x.texto).join('\n');
 const save=Object.assign({hero:'Kuro',stage:1,best:1,cineB:2,compAcero:1,trSeen:{prey:1,caza:1,coraza:1,chupa:1,veneno:1,tela:1,furia:1,div:1,compa:1,cam:1}},o.save||{});
 (src.match(/S\.tut[A-Za-z]*/g)||[]).forEach(k=>{if(save[k.slice(2)]===undefined)save[k.slice(2)]=2});
 p.on('pageerror',e=>console.log('ERROR',e.message));
 await p.addInitScript(T=>{if(!localStorage.getItem('crystal-chronicles'))localStorage.setItem('crystal-chronicles',JSON.stringify(T))},save);
 await p.goto('http://localhost:8080/');await p.addStyleTag({content:FUENTES+'#taphint,.taphint{display:none!important}'});await p.waitForTimeout(o.espera||1200);
 if(!o.titulo){await p.mouse.click(270,480);await p.waitForTimeout(1500);await p.mouse.click(270,450);await p.waitForTimeout(1500)}
 return{p,b,ctx,t0,seg:()=>(Date.now()-t0)/1000}}
async function fuerte(p,etapa){await p.evaluate(e=>{
  [26,25,24].forEach(function(id){if(!S.own[id])S.own[id]={n:1}});S.team=[26,25,24];
  Object.keys(S.own).forEach(function(k){S.own[k].lv=LVMAX;S.own[k].xp=0});
  S.hero='Kuro';Object.keys(LKT).forEach(function(q){S.unl[LKT[q][0]]=1});S.tutBag=2;
  [26,25,24].forEach(function(id){document.querySelector('#tsets button[data-ts="4"][data-mx="1"]').click();invChar=id;S.bag.slice().forEach(function(pc){if(bagIx(pc.u)>=0&&canUse(id,pc))eqPut(pc.u,true)})});
  document.getElementById('tska').click();document.getElementById('tpe').click();Object.keys(MG).forEach(function(m){S.gems.push({u:++S.gnu,m:m})});
  [26,25,24].forEach(function(id,i){S.gs[id]=[0,0];var g=S.gems.filter(function(x){return x.m==='relampago'})[0];if(!g)return;if(i===0)gemEquip(id,g.u);
   var h=S.gems.filter(function(x){return gemOwner(x.u)===null&&x.m!=='relampago'})[i];if(h)gemEquip(id,h.u)});
  S.gil+=50000;team().forEach(function(id){AH[id]=mhp(id)});S.cry+=30;dirty=true;initHP();document.getElementById('sn').value=e||1;document.getElementById('sgo').click();render()},etapa);
 await p.waitForTimeout(800)}
/* rotulo(p,texto,{pos:'top|mid|bot',ms,grande}): texto grande encima del juego (sale en el vídeo). */
async function rotulo(p,texto,o){o=o||{};await p.evaluate(([t,o])=>{var d=document.createElement('div');d.className='rot';
  d.style.cssText='position:fixed;left:14px;right:14px;text-align:center;pointer-events:none;z-index:99999;font:700 '+(o.grande?44:32)+'px/1.1 Cinzel,serif;color:#ffd86b;text-shadow:0 3px 0 #000,0 0 14px #000;padding:10px 8px;'
   +'background:#050826cc;border:2px solid #ffd86b;border-radius:12px;'+(o.pos==='bot'?'bottom:24px':o.pos==='mid'?'top:42%':'top:70px');
  d.textContent=t;document.body.appendChild(d);if(o.ms)setTimeout(function(){d.remove()},o.ms)},[texto,o])}
/* mp4(webm,salida,{ss,t,filtro,musica}): convierte el vídeo grabado a 1080x1920 H.264 (sin suavizar el pixel art); ss = segundo donde empieza, t = duración. */
function mp4(webm,salida,o){o=o||{};const {execFileSync}=require('child_process');
 if(o.lento)return lento(webm,salida,o);
 const a=['-y','-ss',String(o.ss||0)].concat(o.t?['-t',String(o.t)]:[],['-i',webm]);
 if(o.musica)a.push('-ss','10.6','-i',path.join(__dirname,'../../src/assets/audio/titulo_requiem.mp3'));
 a.push('-vf',(o.filtro?o.filtro+',':'')+'scale=1080:1920:flags=neighbor,fps=30,format=yuv420p','-c:v','libx264','-crf','18','-preset','medium');
 if(o.musica)a.push('-map','0:v','-map','1:a','-c:a','aac','-b:a','128k','-af','afade=t=in:d=0.5,afade=t=out:st='+Math.max(0,(o.t||10)-1)+':d=1,volume=0.6','-shortest');else a.push('-an');
 a.push(salida);execFileSync('ffmpeg',a,{stdio:'ignore'})}
/* lento: o.lento=[t1,t2,factor] ralentiza ese tramo (con temblor) del vídeo, tiempos en segundos del vídeo original. */
function lento(webm,salida,o){const {execFileSync}=require('child_process');const [t1,t2,k]=o.lento,S='scale=1080:1920:flags=neighbor,fps=30,setsar=1';
 const fc='[0:v]split=3[a][b][c];[a]trim='+o.ss+':'+t1+',setpts=PTS-STARTPTS,'+S+'[a1];'
  +'[b]trim='+t1+':'+t2+',setpts=(PTS-STARTPTS)*'+k+',crop=iw-14:ih-24:x=\'7+7*sin(t*70)\':y=\'12+12*cos(t*53)\','+S+'[b1];'
  +'[c]trim='+t2+(o.t?':'+(o.ss+o.t):'')+',setpts=PTS-STARTPTS,'+S+'[c1];[a1][b1][c1]concat=n=3:v=1[v]';
 const a=['-y','-i',webm];if(o.musica)a.push('-ss','10.6','-i',path.join(__dirname,'../../src/assets/audio/titulo_requiem.mp3'));
 a.push('-filter_complex',fc,'-map','[v]');if(o.musica)a.push('-map','1:a','-c:a','aac','-b:a','128k','-af','volume=0.6,afade=t=out:st=11:d=1','-shortest');else a.push('-an');
 a.push('-c:v','libx264','-crf','18','-pix_fmt','yuv420p',salida);execFileSync('ffmpeg',a,{stdio:'ignore'})}
module.exports={abrir,fuerte,rotulo,mp4,FUENTES};
