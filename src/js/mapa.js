// Mapa de etapas. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var FN_N=["Limo","Murciélago","Lobo de la noche roja","Shinobi musaäshi","Guerrero de la kusarigama","Lobo","Jabalí","Serpiente","Araña","Oso","Recluta","Oscuro del Lobo"];
var FN_B=["El Carnicero de Lunín","Serpiente alfa","Erik, hijo de Ivar","Lobo alfa","Bestia invocada","Jabalí alfa","Murciélago alfa","Nika"];
var LASTST=60 /* ÚLTIMA ETAPA del juego (orden del usuario, 2026-12-05: «el juego termina ahora mismo en las 60»; no hay más etapas hasta que él lo diga) */,SELVA=[5,6,1,7,8,9];
function foeOf(n,s){if(s>0&&pasoGrp(n,s))return pasoFoe(n,s);var v=VAL_ON&&n%15===5,b=bossAt(n)&&!v,z=zoneIx(n),k,cyc=0;
 if(z===0)k=b?(n>=30?4:n>=20?5:3):SELVA[Math.floor((n-1)/5)%SELVA.length];
 else k=b?(CLJ[n]||0):(CLN[n]||[0])[0];
 return{v:v,b:b,k:k,cyc:cyc,n:n,lv:Math.min(FLVMAX,lvOfStage(n)+(v?3:b?BLVZ[Math.min(z,BLVZ.length-1)]:0)),name:v?"Valerius":b?FN_B[k]:FN_N[k]}}
var mapKey="",mapCells=[],mapUser=0,mapDrag=null;
function mapIc(i,f){return f.v?'<img src="'+VIMG.idle+'" alt="" style="height:46px">':enSp(f.k,f.b)?'<img src="'+enSp(f.k,f.b).i[0]+'" alt="" class="'+(f.b?"big":"")+'" style="width:'+(f.b?66:44)+'px;height:'+(f.b?48:32)+'px;object-fit:contain">':enemyImg(f.k,f.b).replace("<img",'<img style="height:'+(f.b?40:32)+'px;filter:hue-rotate('+f.cyc*55+'deg)"')}
/* MAPA CON GRUPOS (2026-12-05, pedido del usuario: «que en el mapa se vean los enemigos a los que te vas a enfrentar»): si la etapa lleva grupo (`grpOf`), la casilla enseña un dibujo pequeño de CADA enemigo (solapados, el de delante a la izquierda) y el nombre del primero con «+N». Antes: solo el enemigo base de la etapa, así que una etapa con araña, oso y murciélago parecía solo «Araña». */
function mapGrp(i,f,s){var g=f.v||(f.b&&!CLG[i])?[]:grpOf(i,s); /* los jefes con escolta (60) también enseñan a su grupo */return g.length>1?g:null}
function mapIcG(i,f,g){return'<span class="mgrp g'+g.length+'">'+g.map(function(k){return mapIc(i,k>=100?Object.assign({},f,{k:k-100,b:true}):Object.assign({},f,{k:k,b:false}))}).join("")+'</span>'}
/* Casilla del mapa: la etapa i (s=0) o su paso i·s (casilla más estrecha, sin nombre). data-n = posición n*100+s. */
function mapCell(i,s,first){var f=foeOf(i,s),g=mapGrp(i,f,s),cp=!s&&cpAt(i);
 return'<div class="mn'+(s?" mp":"")+(f.b?" boss":"")+(f.v?" vboss":"")+(first?" zst":"")+(cp?" cpt":"")+'" data-n="'+px(i,s)+'">'+(cp?'<span class="mflag">🚩</span>':"")+'<div class="mnum">'+pxTxt(px(i,s))+'</div><div class="mic">'+(g?mapIcG(i,f,g):mapIc(i,f))+'</div><div class="mnm">'+(g?(g[0]>=100?FN_B[g[0]-100]:FN_N[g[0]])+' +'+(g.length-1):f.name)+'</div></div>'}
function buildMap(){
 var m=$("map"),W=m.clientWidth||360,end=LASTST,key=W+"|"+end;
 if(key!==mapKey){
  var h="",z,a,e,i,s,cw=Math.floor(W/7);mapKey=key;m.style.setProperty("--cw",cw+"px");
  for(z=0;z<ZN.length;z++){
   a=zoneStart(z);e=ZN[z].len?a+ZN[z].len-1:end;if(a>end)break;e=Math.min(e,end);
   h+='<div class="mz" style="--zc:'+ZN[z].c+'"><div class="mzn"><span>'+ZN[z].n+'</span><small>etapas '+a+(ZN[z].len?'–'+(a+ZN[z].len-1):'+')+'</small></div><div class="mzr">';
   for(i=a;i<=e;i++){h+=mapCell(i,0,i===a);for(s=1;s<=pasoN(i);s++)h+=mapCell(i,s,false)}
   h+='</div></div>';
  }
  h+='<div class="mz" style="--zc:#777"><div class="mzn"><span>Próximamente</span><small>más etapas</small></div><div class="mzr"><div class="mn" style="opacity:.6;pointer-events:none"><div class="mnum">🚧</div><div class="mic">❓</div><div class="mnm">¿Qué vendrá?</div></div></div></div>';
  m.innerHTML=h;mapCells=[].slice.call(m.querySelectorAll(".mn"));mapCur=0;
 }
 var cur=null,ch=false;m.classList.toggle("rsel",!!RSEL);
 mapCells.forEach(function(c){
 var n=+c.dataset.n,sb=pxS(n),u=n===pxNow(),ok=n<=pxBest(),p=ok&&(n<pxNow()||(u&&!!vict)),nb=pxNext(pxBest());
  c.classList.toggle("new",n===nb);c.classList.toggle("lock",n>nb); /* mapa: ✔ = superada · NUEVA = la primera sin superar (habilidades a mano) · 🔒 = aún no alcanzada */
  c.classList.toggle("past",p);var q=c.querySelector(".mnum"),tx=(ok?(sb?"✔":"✔ "):"")+pxTxt(n);if(q.textContent!==tx)q.textContent=tx;
  c.classList.toggle("cur",u);if(u)cur=c;c.classList.toggle("gdc",n===100&&!!gcur()&&gcur()[0]==="map");
  c.classList.toggle("go",(n<=pxCp()||(!RSEL&&canGo(n)))&&(!u||!!RSEL));c.classList.toggle("rt",!RSEL&&rtOn()&&S.route.indexOf(n)>=0);c.classList.toggle("rs",!!RSEL&&RSEL.indexOf(n)>=0);
  if(c.classList.contains("cpt"))c.classList.toggle("cpg",n<=pxBest());
 });
 if(cur&&mapCur!==pxNow()){var first=!mapCur;mapCur=pxNow();
  if(first||Date.now()-mapUser>5000){var x=cur.offsetLeft+cur.offsetWidth/2-m.clientWidth/2;if(first)m.scrollLeft=x;else m.scrollTo({left:x,behavior:"smooth"})}}
}
var mapCur=0;
function vHide(){var d=$("vict");if(d)d.remove()}
function vShow(g,c,it,cpn,dur){
 if($("p-battle").hidden)return;vHide();
 var d=document.createElement("div");d.id="vict";d.className="vict";
 var pc=S.sub?pasoCartel():null;d.innerHTML='<div class="vt">'+(pc?pc.t:"¡VICTORIA!")+'</div><div class="vs">'+(pc?pc.s:"Etapa "+S.stage+" superada")+'</div><div class="vr">+'+fmt(g)+' ryo'+(c?' · +'+c+' cristales':'')+'</div>'+(it?'<div class="vr" style="color:#ffd870;font-size:14px">Botín: '+it+'</div>':'')+(cpn?'<div class="vr" style="color:#7be0a0;margin-top:6px">🚩 ¡PUNTO DE CONTROL!</div><div class="vr" style="color:#bfe8cf;font-size:14px;padding:0 14px">Si caes, reaparecerás en la etapa '+pxTxt(pxNext(pxNow()))+'. Puedes repetir en bucle cualquier etapa anterior (◀ y «Repetir etapa») para conseguir ryo, nivel y experiencia.</div>':'');if(cpn)d.style.animationDuration=dur+"ms";
 $("arena").appendChild(d);syncAnim();
 [].forEach.call($("allies").children,function(x,i){if(!alive(+x.dataset.id))return; /* los caídos se quedan de rodillas: solo celebra el que sigue en pie */ A(x,[{transform:"none"},{transform:"translateY(-16px)"},{transform:"none"}],420,{delay:i*110+250,iterations:2})});
}
function dissolveFoe(foe){
 var im=foe.querySelector("img"),ar=$("arena");if(!im)return;
 var a=ar.getBoundingClientRect(),r=im.getBoundingClientRect(),kz=(a.width/ar.offsetWidth)||1,w=Math.round(r.width/kz),h=Math.round(r.height/kz);
 if(w<4||h<4){foe.style.visibility="hidden";return}
 var ox=(r.left-a.left)/kz,oy=(r.top-a.top)/kz,cv=document.createElement("canvas"),cx=cv.getContext("2d"),d,P=[],x,y,i,st=w>150?5:4;
 cv.width=w;cv.height=h;
 try{
  var hf=/hue-rotate\([^)]*\)/.exec(im.style.filter||"");if(hf)cx.filter=hf[0];
  if(im.style.scale==="-1 1"){cx.translate(w,0);cx.scale(-1,1)}
  cx.drawImage(im,0,0,w,h);d=cx.getImageData(0,0,w,h).data;
 }catch(e){foe.style.visibility="hidden";return}
 for(y=0;y<h;y+=st)for(x=0;x<w;x+=st){i=(y*w+x)*4;if(d[i+3]>60)P.push({x:x,y:y,c:[d[i],d[i+1],d[i+2]],dx:(Math.random()-.25)*46,dy:-(26+Math.random()*100),dl:60+Math.random()*320+(x/w)*260,l:650+Math.random()*650,s:st-1+(Math.random()<.25?1:0)})}
 foe.style.visibility="hidden";
 var pc=document.createElement("canvas");pc.width=ar.clientWidth;pc.height=ar.clientHeight;pc.style.cssText="position:absolute;left:0;top:0;pointer-events:none;z-index:4";
 ar.appendChild(pc);var g=pc.getContext("2d"),t0=GT();
 (function fr(now){
  var t=GT()-t0,alive=0,k,p,u,al,flash;g.clearRect(0,0,pc.width,pc.height);
  flash=t<140?(1-t/140):0;
  for(k=0;k<P.length;k++){
   p=P[k];u=(t-p.dl)/p.l;if(u>=1)continue;alive++;
   al=u<0?1:1-u;u=Math.max(0,u);
   g.globalAlpha=al;
   g.fillStyle="rgb("+Math.min(255,p.c[0]+flash*200)+","+Math.min(255,p.c[1]+flash*200)+","+Math.min(255,p.c[2]+flash*200)+")";
   if(u>0.55&&(k%5===0))g.fillStyle="#ffe9a8";
   g.fillRect(ox+p.x+p.dx*u,oy+p.y+p.dy*u+26*u*u,p.s*(1-u*.4),p.s*(1-u*.4));
  }
  g.globalAlpha=1;
  if(alive&&t<2600)requestAnimationFrame(fr);else pc.remove();
 })(t0);
}
