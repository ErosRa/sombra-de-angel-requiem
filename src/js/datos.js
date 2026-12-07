// Rarezas, pixel-art de los personajes, tablas de enemigos y su dibujo. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* Se usan al cargar los demás archivos, por eso van los primeros. */
function ic(id,c){var u=IC[id];return u?'<img class="ic'+(c?" "+c:"")+'" src="'+u+'" alt="">':""}
var RN=["Común","Poco común","Raro","Épico","Legendario"];
var RB=[[4,30],[7,50],[12,80],[20,130],[35,220]];
var RF={B:[1,1],T:[.7,1.5],D:[1.35,.75],H:[.6,1.1]};
var RW=[60,25,10,4,1];
var CH=[];
CH[24]=["Valerius","#d8dbe8|#f2c9a0|#2a3560|#d8b04a|long|katana|#9a8aff|#5a2a6a",4,"D"];
CH[26]=["Kuro","#1a1a24|#e0b090|#1a1a24|#d8b04a|short|katana|#6ab4ff",4,"D"];
CH[25]=["Lyra la celestial","#2a3a8a|#f2c9a0|#2a3a8a|#d8b04a|long|staff|#7be0a0",4,"H"];

var SC={},EC={};
function fin(cv){
 var x=cv.getContext("2d"),w=cv.width,h=cv.height,a=x.getImageData(0,0,w,h).data,o=[],i,y,u;
 for(i=0;i<w*h;i++)o[i]=a[i*4+3]>128;
 x.setTransform(1,0,0,1,0,0);x.fillStyle="#140c28";
 for(y=0;y<h;y++)for(u=0;u<w;u++){i=y*w+u;if(o[i])continue;
  if((u>0&&o[i-1])||(u<w-1&&o[i+1])||(y>0&&o[i-w])||(y<h-1&&o[i+w]))x.fillRect(u,y,1,1)}
 return cv.toDataURL();
}
function pic(k,r){
 var key=k+r;
 if(!SC[key]){
  var p=k.split("|"),cv=document.createElement("canvas");cv.width=cv.height=18;var x=cv.getContext("2d");x.translate(1,1);
  var R=function(a,b,w,h,c){x.fillStyle=c;x.fillRect(a,b,w,h)};
  var H=p[0],Sk=p[1],O=p[2],A=p[3],st=p[4],W=p[5].split(","),C=p[6],D="#2a2438";
  if(r===4){R(2,1,12,14,"rgba(255,226,120,.28)");R(1,3,14,10,"rgba(255,226,120,.28)")}
  if(r>=2)R(3,7,10,8,p[7]||A);
  if(st==="long"){R(4,2,1,8,H);R(11,2,1,8,H)}
  R(5,12,2,3,D);R(9,12,2,3,D);R(5,15,3,1,A);R(8,15,3,1,A);
  R(4,7,8,5,O);R(4,7,1,5,"rgba(255,255,255,.2)");R(11,7,1,5,"rgba(0,0,0,.28)");R(4,11,8,1,A);R(3,8,1,3,O);R(12,8,1,3,O);R(3,11,1,1,Sk);R(12,11,1,1,Sk);
  if(r>=3){R(3,7,2,2,A);R(11,7,2,2,A)}
  R(5,2,6,5,Sk);R(7,6,2,1,"rgba(150,60,60,.6)");
  if(st==="short"||st==="long"){R(5,1,6,2,H);R(6,1,2,1,"rgba(255,255,255,.35)")}
  if(st==="spiky"){R(5,1,6,2,H);R(4,0,2,2,H);R(7,0,2,1,H);R(10,0,2,2,H);R(5,1,1,1,"rgba(255,255,255,.35)")}
  if(st==="hood"){R(4,1,8,3,O);R(4,4,1,3,O);R(11,4,1,3,O)}
  if(st==="helm"){R(5,1,6,3,"#b8bfd0");R(4,2,1,4,"#b8bfd0");R(11,2,1,4,"#b8bfd0");R(7,0,2,1,A);R(5,1,6,1,"rgba(255,255,255,.35)")}
  if(st==="hat"){R(3,2,10,1,O);R(5,0,6,2,O);R(5,0,6,1,"rgba(255,255,255,.25)")}
  R(6,4,1,1,"#111");R(9,4,1,1,"#111");
  W.forEach(function(w){
   if(w==="sword")R(13,1,1,10,C),R(12,10,3,1,A);
   if(w==="bigsword")R(13,0,2,11,C),R(12,10,4,1,A);
   if(w==="katana")R(14,0,1,12,C),R(13,11,3,1,A);
   if(w==="spear")R(14,0,1,15,"#8a5a2b"),R(13,0,3,2,C);
   if(w==="staff")R(14,2,1,12,"#8a5a2b"),R(13,0,3,3,C);
   if(w==="dagger")R(13,8,1,3,C);
   if(w==="bow")R(13,3,2,1,"#8a5a2b"),R(13,10,2,1,"#8a5a2b"),R(13,4,1,6,"#8a5a2b"),R(14,4,1,6,"#ddd");
   if(w==="book")R(12,8,3,3,C);
   if(w==="shield")R(0,7,4,5,C),R(1,8,2,3,A);
   if(w==="gun")R(12,9,4,2,"#555"),R(15,9,1,2,C);
   if(w==="fist")R(11,10,3,3,A),R(2,10,3,3,A);
  });
  SC[key]=fin(cv);
 }
 return '<img class="px" alt="" src="'+SC[key]+'">';
}
function enemyImg(k,bs){ /* dibujo provisional: el emoji de CLE_N/CLE_B (clan_etapas.js) pintado en un canvas */
 var key=k+(bs?"b":"");
 if(!EC[key]){var cv=document.createElement("canvas"),x;cv.width=cv.height=96;x=cv.getContext("2d");x.font="76px sans-serif";x.textAlign="center";x.textBaseline="middle";
  x.fillText((bs?CLE_B:CLE_N)[k]||"👾",48,52);EC[key]=cv.toDataURL()}
 return '<img src="'+EC[key]+'" alt="enemigo">'
}
var foeKey="";
function enKey(k,b){return b?(k===0?"carnicero":k===1?"serpiente_alfa":k===2?"erik":k===3?"alfa":k===4?"bestia":k===5?"jabali_alfa":k===6?"murcielago_alfa":null):(k===5||k===2)?"lobo":k===6?"jabali":k===1?"murcielago":k===7?"serpiente":k===8?"arana":k===9?"oso":k===0?"limo":k===10?"recluta":k===3?"shinobi":k===4?"kusarigama":null}
function reach(){var f=TF(),im=f&&f.firstChild,s=im&&im.dataset&&im.dataset.sp?EN[im.dataset.sp]:null;return s&&s.r?s.r*($("arena").clientWidth>=480?10:7)/7:0}
function enSp(k,b){var n=enKey(k,b);return n?EN[n]:null}
var ESEQ=[0,1,2,3,2,1];
function enAnim(){[0,1,2].forEach(function(i){var fo=i?$("foe"+i):$("foe"),e=EL[i],im=fo&&fo.firstChild;if(!e||!im||!im.dataset||!im.dataset.sp||im.dataset.atk)return;
 var u=EN[im.dataset.sp].i[ESEQ[Math.floor((IT()+i*170)/((EN[im.dataset.sp].ts||220)*(e.ICE>0?1/ICEM:1)))%ESEQ.length]];if(im.getAttribute("src")!==u)im.src=u})}
function nameFit(f){var en=f.querySelector(".ename"),ar=$("arena"),r,a,k; /* el cartel de nombre no se sale por el borde derecho de la arena */
 if(!en||!ar)return;en.style.marginLeft="0";r=en.getBoundingClientRect();a=ar.getBoundingClientRect();k=a.width/ar.offsetWidth||1;if(r.right>a.right)en.style.marginLeft=-((r.right-a.right)/k+4)+"px"}
function setFoe(){
 var F=grpOn()&&EL[0].f||curFoe(),v=F.v,b=F.b,k=F.k,cyc=F.cyc,sc=($("arena").clientWidth>=480?10:7)*gsc()*(F.sz||1),ds=!!(TE()&&TE().mask),eb=isErk(TE())&&!TE().msk,key=v+"|"+b+"|"+k+"|"+cyc+"|"+sc+"|"+ds+"|"+eb,lbl=fLbl(ds?Object.assign({},F,{name:"Aldeano afligido"}):F);
 var f=$("foe");
 if(key===foeKey){var en=f.querySelector(".ename");if(en&&en.textContent!==lbl)en.textContent=lbl;nameFit(f);return}foeKey=key;
 var im;f.dataset.v=v?"1":"";if(v){f.innerHTML='<img src="'+VIMG.idle+'" alt="Valerius">';im=f.firstChild;im.style.scale="-1 1"}else{var spk=ds?"aldeano":eb?"erik_rot":enKey(k,b),sp=spk?EN[spk]:null;f.innerHTML=sp?'<img src="'+sp.i[0]+'" alt="'+F.name+'" data-sp="'+spk+'">':enemyImg(k,b);im=f.firstChild}
 if(v){im.style.width="auto";im.style.height=(sc>=10?210:150)+"px"}else{var sp2=sp;im.style.width=(sp2?sp2.w*.135*sc*(sp2.m||1):(b?18:14)*sc)+"px";im.style.height="auto";if(sp2&&sp2.ox)im.style.marginRight=(-sp2.ox*.135*sc*(sp2.m||1))+"px"}im.style.filter="hue-rotate("+cyc*55+"deg) "+((im.dataset.sp==="alfa"||im.dataset.sp==="jabali_alfa"||im.dataset.sp==="murcielago_alfa"||im.dataset.sp==="serpiente_alfa"||im.dataset.sp==="bestia")?"drop-shadow(0 0 9px rgba(150,70,255,.95)) drop-shadow(0 0 3px rgba(255,60,60,.7))":"drop-shadow(0 0 5px rgba(255,255,255,.6))")+" drop-shadow(0 6px 0 #0006)";if(!im.dataset.sp)bob(im,1300);if((im.dataset.sp||"").slice(-4)==="alfa"){var hb="hue-rotate("+cyc*55+"deg) ";A(im,[{filter:hb+"drop-shadow(0 0 8px rgba(150,70,255,.9)) drop-shadow(0 0 3px rgba(255,60,60,.6)) drop-shadow(0 6px 0 #0006)"},{filter:hb+"drop-shadow(0 0 17px rgba(170,90,255,1)) drop-shadow(0 0 6px rgba(255,60,60,.95)) drop-shadow(0 6px 0 #0006)"}],1500,{iterations:Infinity,direction:"alternate",easing:"ease-in-out"})} /* aura del alfa que PULSA (2026-11-30) */f.insertAdjacentHTML("beforeend",'<span class="ename">'+lbl+'</span>');if(sp2&&sp2.lx!==undefined){var en2=f.lastChild,uu=.135*sc*(sp2.m||1);en2.style.top=(sp2.h*uu-272)+"px";en2.style.left=sp2.lx*uu+"px"} /* EN[x].lx (+.h = alto del lienzo), opcionales: el cartel del nombre va arriba del todo de la arena (6 px; arena de 300 de alto, enemigo a 22 del suelo) y a lx px del borde izquierdo del lienzo; la Bestia es tan alta que el cartel normal (encima de la imagen) se salía por arriba */
 nameFit(f)}
/* Dibujo de los enemigos EXTRA (#foe1, #foe2) y de las barras/cartel de objetivo de todos cuando hay más de uno. Los extras de momento solo son normales (sin aura de jefe). */
function fLbl(f){return grpOn()?f.name+" · Nv "+f.lv:f.name+"\nNv "+f.lv} /* con grupo el cartel va en UNA línea pequeña (2026-12-05; antes: dos líneas grandes) */
function drawX(el,f,sc){var sp=enSp(f.k,f.b);el.innerHTML=sp?'<img src="'+sp.i[0]+'" alt="'+f.name+'" data-sp="'+enKey(f.k,f.b)+'">':enemyImg(f.k,f.b);var im=el.firstChild;
 im.style.width=(sp?sp.w*.135*sc*(sp.m||1):(f.b?18:14)*sc)+"px";im.style.height="auto";if(sp&&sp.ox)im.style.marginRight=(-sp.ox*.135*sc*(sp.m||1))+"px";
 im.style.filter="hue-rotate("+f.cyc*55+"deg) drop-shadow(0 0 5px rgba(255,255,255,.6)) drop-shadow(0 6px 0 #0006)";if(!im.dataset.sp)bob(im,1300);
 el.insertAdjacentHTML("beforeend",'<span class="ename">'+fLbl(f)+'</span>')}
function foeSlots(){var n=EL.length,lead=$("foe"),ar=$("arena"),i,e,el,hb,key,sc,L,pp,en;
 if(!lead||!ar)return;
 if(n<2){lead.style.right="";lead.style.left="";lead.style.zIndex="";lead.style.bottom="";lead.classList.remove("air");lead.classList.remove("tgt");hb=lead.querySelector(".ehm");if(hb)hb.remove();for(i=1;i<3;i++){el=$("foe"+i);if(el)el.style.visibility="hidden"}return}
 L=foeLay();
 for(i=0;i<3;i++){e=EL[i];el=i<n?slotEl(i):$("foe"+i);if(!el)continue;
  if(!e||(i>0&&(e.hp<=0||lose))){el.style.visibility="hidden";el.classList.remove("tgt");continue}
  sc=L.b*L.m[i]*(e.f.sz||1);
  if(i>0){el.style.visibility="";key=e.f.k+"|"+e.f.b+"|"+e.f.cyc+"|"+sc+"|"+e.f.lv;if(el.dataset.key!==key){el.dataset.key=key;drawX(el,e.f,sc)}}
  el.style.right="auto";el.style.left=L.x[i]+"px";el.style.zIndex=L.z[i];el.style.bottom=L.bt[i]+"px";el.classList.toggle("air",!!L.fl[i]);
  en=el.querySelector(".ename");if(en){en.style.marginLeft="";var cx=el.offsetLeft+el.offsetWidth/2,hw=en.offsetWidth/2,sh=0;if(cx+hw>ar.clientWidth-3)sh=ar.clientWidth-3-cx-hw;else if(cx-hw<L.lx)sh=L.lx-(cx-hw);if(sh)en.style.marginLeft=Math.round(sh)+"px"} /* el cartel de nombre no pasa de la línea del 50 % ni del borde derecho */
  hb=el.querySelector(".ehm");if(!hb){el.insertAdjacentHTML("beforeend",'<span class="ehm"><i></i></span>');hb=el.querySelector(".ehm")}
  hb.firstChild.style.width=Math.max(0,e.hp/eMaxE(e)*100)+"%";el.classList.toggle("tgt",i===TI&&vis1(L)&&!vict)}}
function vis1(L){return L.vis.length>1}
