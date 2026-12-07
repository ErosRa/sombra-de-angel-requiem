// Reloj del combate, animaciones y efectos visuales. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var ANI=[["lunge","#cfd6e0"],["cast","#a070ff","✦"],["arrow","#6bd06b","➳"],["punch","#ffb060","💥"],["heal","#ff8fb0","💗"],["bash","#c8a24a"],["cast","#ff7a3a","🔥"],["dash","#dfe6f0"],["heal","#9a7aff","♪"],["shot","#ffd24a","•"],["jump","#9ad0ff"],["heal","#9ad0ff","✨"],["dash","#8a2ac0","✴"],["lunge","#ff4a6a","🌹"],["cast","#6ad0e0","🌀"],["punch","#ff6a2a","🔥"],["lunge","#9ab8ff","✨"],["cast","#c8a0ff","⏳"],["lunge","#e8eef8"],["lunge","#ffe14a","⚡"],["lunge","#aef0ff","💫"],["serafiel","#a020ff","🌑"],["heal","#ffb0d0","🌸"],["bash","#aef0ff","🌋"],["lunge","#9a8aff","✦"],["heal","#7be0a0","✚"],["lunge","#6ab4ff","✦"]];
var SK=["Tajo","Magia arcana","Flecha certera","Puñetazo","Sanar","Embestida","Bola de fuego","Doble corte","Canción curativa","Disparo","Salto de Drackan","Luz sagrada","Golpe sombra","Estocada rosa","Invocación","Puño ígneo","Tajo sagrado","Parada temporal","Iaijutsu","Relámpago","Gran tajo","Corte oscuro","Lluvia de flores","Terremoto","Filo del Olvido","Plegaria curativa","Carrera relámpago"];
var arenaKey="",AT=[],eNext=0;
var K={drp:[{transform:"translateY(14px) scale(.3)",opacity:0},{transform:"translateY(-14px) scale(1.3)",opacity:1,offset:.2},{transform:"translateY(-30px) scale(1)",opacity:1,offset:.7},{transform:"translateY(-64px) scale(1)",opacity:0}],slash:[{transform:"rotate(-70deg) scale(.4)",opacity:1},{transform:"rotate(40deg) scale(1.2)",opacity:0}],burst:[{transform:"scale(.3)",opacity:1},{transform:"scale(1.6)",opacity:0}],dmg:[{transform:"translateY(0)",opacity:1},{transform:"translateY(-40px)",opacity:0}],ghost:[{transform:"translateY(0)",opacity:1},{transform:"translateY(-50px) rotate(30deg) scale(.5)",opacity:0}]};
K.fxp=K.dmg;
K.ring=[{transform:"scale(.3)",opacity:.9},{transform:"scale(2.2)",opacity:0}];
K.arc=[{transform:"rotate(-35deg) scaleX(.2)",opacity:1},{transform:"rotate(15deg) scaleX(1)",opacity:1,offset:.5},{transform:"rotate(30deg) scaleX(1.1)",opacity:0}];
K.skill=[{transform:"translateY(0)",opacity:1},{transform:"translateY(-24px)",opacity:0}];
var TCW=null,FRZ=false,BSPD=1,VSLOW=.001,TM={},TMN=0,SPD=1,spdOn=false,GTv=0,GTl=Date.now();
var ITv=0,ITl=Date.now();
function IT(){var n=Date.now();ITv+=(n-ITl)*(SPD<.01?.15:SPD);ITl=n;return ITv} /* reloj de las poses de reposo: con el tiempo parado (menú) sigue lento */
function clkI(e){return inArena(e)?IT():Date.now()}
function GT(){var n=Date.now();GTv+=(n-GTl)*SPD;GTl=n;return GTv}
/* RELOJ DEL COMBATE: ST guarda cada temporizador (TM) con el tiempo de juego que le queda para poder frenarlo o acelerarlo A MITAD (setSpd). Cancelar con STC(id), nunca con clearTimeout. SPD = ritmo visual (BSPD x1/x2, y x VSLOW con el menú de órdenes abierto); BSPD = ritmo de las barras (ver tick). */
function ST(f,ms){var id=++TMN;TM[id]={f:f,rem:ms||0};tmArm(id);return id}
function tmArm(id){var o=TM[id];o.at=Date.now();o.h=setTimeout(function(){delete TM[id];o.f()},o.rem/SPD)}
function STC(id){var o=TM[id];if(o){clearTimeout(o.h);delete TM[id]}}
function setSpd(v){if(v===SPD)return;GT();var old=SPD,n=Date.now(),p=performance.now(),ks=Object.keys(TM);ks.forEach(function(id){var o=TM[id];clearTimeout(o.h);o.rem=Math.max(0,o.rem-(n-o.at)*old)});SPD=v;ks.forEach(tmArm);[CR.win,DG.win,TCW].forEach(function(w){if(w&&w.t>p)w.t=p+(w.t-p)*old/v});syncAnim()} /* las ventanas de crítico, esquiva y tutorial se mueven con el golpe */
function inArena(e){return !!(e&&e.closest&&!e.closest('.nospd')&&(e.closest('#aw')||!e.closest('.panel')))} /* .nospd = ventana que NO debe ir a velocidad x2 aunque cuelgue del body (2026-12-04: perfil de un amigo/ranking, `frView`; antes sus personajes se movían a x2 si tenías la velocidad x2 puesta) */
function clk(e){return inArena(e)?GT():Date.now()}
function syncAnim(){if(SPD===1&&!spdOn)return;document.getAnimations().forEach(function(a){var t=a.effect&&a.effect.target,v=!t||inArena(t)?SPD:1,ef=a.effect,tm=v<.01&&!(a.animationName&&a.animationName.indexOf("tens")===0)&&ef&&ef.getComputedTiming&&ef.getComputedTiming();if(a.animationName&&a.animationName.indexOf("tens")===0)v=1;else if(tm&&tm.iterations===Infinity)v=.15;if(a.playbackRate!==v)a.playbackRate=v});spdOn=SPD!==1}
function fastOk(){return INC?!!((S.inc.done&&S.inc.done[INC.id])||(S.inc.u[INC.id]||0)>0):canLoop()} /* velocidad x2: en etapas libres; en una incursión, solo cuando ya la has superado una vez entera (2026-11-30) */
function spdUpd(){if(S.fast&&!INC&&!canLoop()){S.fast=false;log("Velocidad x2 desactivada: este tramo aún no está superado.")}BSPD=(S.fast&&fastOk())?2:1;setSpd(BSPD*(FRZ||cmdFor!==null&&!hdn()?VSLOW:1)*(busy&&ACTOR==="e"&&EL[0].ICE>0&&!hdn()?ICEM:1))} /* con HIELO el ataque del enemigo se ve en cámara lenta (ICEM = .5; 2026-12-04): se frena todo el combate (animaciones y temporizadores) mientras él actúa; las barras y el reloj del hielo usan BSPD, no SPD, así que no cambian */
function A(el,kf,ms,o){try{var a=el.animate(kf,Object.assign({duration:ms,easing:"ease-out"},o||{}));if(SPD!==1)a.playbackRate=SPD;return a}catch(e){}}
function bob(el,ms){A(el,[{transform:"translateY(0)"},{transform:"translateY(-5px)"}],ms,{iterations:Infinity,direction:"alternate",easing:"ease-in-out"})}
function KF(k,d){
 var N={transform:"none"};
 return {
  lunge:[N,{transform:"translateX("+d+"px) rotate(8deg)",offset:.4},N],
  dash:[N,{transform:"translateX("+(d+30)+"px) skewX(-20deg)",opacity:.7,offset:.5},N],
  punch:[N,{transform:"translateX("+d+"px)",offset:.3},{transform:"translateX("+(d-50)+"px)",offset:.5},{transform:"translateX("+d+"px)",offset:.7},N],
  cast:[N,{transform:"translate("+(d*.3)+"px,-22px) scale(1.15)",offset:.4},N],
  arrow:[N,{transform:"translateX("+(d*.25)+"px)",offset:.35},N],
  shot:[N,{transform:"translateX("+(d*.2)+"px)",offset:.25},{transform:"translateX("+(d*.1)+"px)",offset:.5},N],
  jump:[N,{transform:"translate("+(d*.5)+"px,-100px) rotate(-20deg)",offset:.4},{transform:"translate("+d+"px,0) rotate(40deg)",offset:.7},N],
  heal:[N,{transform:"translateY(-20px) scale(1.2)",offset:.45},N],
  bash:[N,{transform:"translateX("+d+"px) scale(1.12)",offset:.4},N],
  serafiel:[N,{transform:"translateX("+d+"px) scale(1.1)",offset:.35},{transform:"translateX("+d+"px) scale(1.1)",offset:.55},N]
 }[k];
}
/* Caída: el dibujo de pie se cambia por el agachado (`KOI`, `.kox`), que baja con un pequeño golpe contra el suelo. Solo si ya estaba en pie (no al volver a pintar la arena). */
function koFall(x){var i=x.querySelector(".kox");if(i)A(i,[{translate:"-50% -30px",transform:"scale(1.03,1.14)",opacity:0},{translate:"-50% 0",transform:"scale(1.07,.9)",opacity:1,offset:.5},{translate:"-50% 0",transform:"none",opacity:1}],520)}
function hurtAlly(x){if(x.dataset.id==="24"){var gi=x.querySelector(".vp");if(gi){gi.src=VIMG.guard;STC(x._g);x._g=ST(function(){gi.src=VIMG.idle},600)}}
 A(x,[{transform:"none",filter:"none"},{transform:"translateX(-8px)",filter:"brightness(2.2) sepia(1) hue-rotate(-40deg)",offset:.2},{transform:"translateX(5px)",offset:.6},{transform:"none",filter:"none"}],400)}
function wingImg(){
 var cv=document.createElement("canvas");cv.width=32;cv.height=20;var x=cv.getContext("2d");
 for(var y=0;y<18;y++){var l=Math.max(0,14-Math.floor(Math.abs(y-5)*1.1));
  x.fillStyle=y%3===0?"#7a2ac0":"#2a1a3a";x.fillRect(14-l,y,l,1);x.fillRect(18,y,l,1);
  x.fillStyle="#cfc6ff";x.fillRect(14-l,y,1,1);x.fillRect(17+l,y,1,1)}
 return fin(cv);
}
function arena(){
 var ids=team(),Wa=$("arena").offsetWidth||560,gz=(ZN[INC?INC.zone:zoneIx(S.stage)]||ZN[0]).gnd||46,grp=EL.length>1,key=ids.join(",")+"|"+Wa+"|"+gz+"|"+(grp?1:0);if(key===arenaKey)return;arenaKey=key;
 /* Colocación: se ordenan de delante a atrás (con 3, el protagonista va en medio), juntos pero sin tocarse y
    pegados a la izquierda, lejos del enemigo. Si no caben (móvil), se encogen todos a la vez. */
 var n=ids.length,SC=[[1],[1,.88],[1,.9,.8]][Math.max(0,Math.min(2,n-1))],BT=[[14],[12,Math.round(gz*.65)],[12,Math.round(12+(gz-12)/2),gz]][Math.max(0,Math.min(2,n-1))],
  VW={26:89,24:88,25:75},PD={24:25},sl=ids.map(function(_,i){return i});
 if(n===3&&ids[0]===26)sl=[1,0,2]; /* el protagonista, en medio de los otros dos */
 var GAP=4,R=Wa-24-120-14,need=0,k,f,cur,P=[],oR=ALLYR,VR={26:88,24:112,25:75},VB={24:92},VL={26:1,24:25,25:4};ALLYR=0; /* VR/VL: borde derecho/izquierdo VISIBLE de la imagen en reposo (px a escala 1 desde el left del aliado; medidos en el navegador 2026-12-05); antes ALLYR se calculaba con VW y quedaba ~50 px corto con Valerius */
 { /* ESCALA (2026-12-05): con UN enemigo, la escala que antes tenían con grupo; con GRUPO, un 15 % menos (x.85); fila pegada a la izquierda y casi tocándose (solape <=8 % del ancho visible) en ambos casos; antes: con un enemigo, hueco fijo GAP y escala menor que con grupo (al revés de lo pedido); ALLYR = borde del CUERPO (VB: Valerius sin espada) */
  var ww=[],tt=0,ps=6;for(k=0;k<n;k++){id=ids[sl.indexOf(k)];ww[k]=((VR[id]||VW[id]||88)-(VL[id]||0))*SC[k]}
  for(k=n-1;k>=0;k--)tt+=ww[k]*(k<n-1?.9:1);
  f=Math.max(.6,Math.min(1,(R-8)/tt))*(grp?.85:1);
  var f0=f,cap=1e9,fq=!grp&&EL[0]&&EL[0].f&&enSp(EL[0].f.k,EL[0].f.b);if(fq)cap=Wa-24-fq.w*.135*(Wa>=480?10:7)*(fq.m||1)+4; /* UN enemigo grande (oso): los aliados no pasan del borde izquierdo de su dibujo (minimo x.6) */
  for(var pass=0;pass<2;pass++){ALLYR=0;ps=6;
  for(k=n-1;k>=0;k--){var j=sl.indexOf(k),id=ids[j],sf=SC[k]*f,w=(VW[id]||88)*sf;
   P[j]=[Math.round(ps-(VL[id]||0)*sf),BT[k],+sf.toFixed(3),Math.round(w*1.25),[1,.93,.86][k]];ALLYR=Math.max(ALLYR,P[j][0]+(VB[id]||VR[id]||VW[id]||88)*sf);ps+=ww[k]*f*.9}
  if(pass||ALLYR<=cap)break;f=Math.max(.6,f0*.92,f*(cap-6)/(ALLYR-6))} /* suelo f0*.92: con UN enemigo nunca más pequeños que con grupo (f0*.85); 2026-12-05 el usuario los veía más pequeños con 1 enemigo porque este tope los encogía hasta x0,6 */
 }
 if(oR!==ALLYR&&EL.length>1){foeKey="";setFoe();foeSlots()} /* los enemigos en grupo se recolocan según el sitio que dejan los aliados */
 $("allies").innerHTML=ids.map(function(id,i){return '<div class="ally" data-i="'+i+'" data-id="'+id+'" style="--sc:'+P[i][2]+';--vw:'+P[i][3]+'px;--dk:'+P[i][4]+';left:'+P[i][0]+'px;bottom:'+P[i][1]+'px;z-index:'+(9-sl[i])+'">'+art(id)+(KOI[id]?'<img class="kox k'+id+'" alt="" src="'+KOI[id]+'">':'')+'</div>'}).join("");
 [].forEach.call($("allies").children,function(el,i){el.style.position="absolute";el.style.left=P[i][0]+"px";el.style.bottom=P[i][1]+"px";el.style.zIndex=9-sl[i]});
 [].forEach.call($("allies").children,function(el,i){if(ids[i]===21)el.insertAdjacentHTML("afterbegin",'<img class="wing" alt="" src="'+wingImg()+'">')});
}
var arK=1;
function fitArena(){
 var aw=$("aw"),ar=$("arena"),W=aw.clientWidth;if(!W)return;
 var k=W>560?Math.min(W/560,1.75):1,w=k>1?560:W,tf=k>1?"scale("+k+")":"none",hh=Math.round(300*k)+"px",lf=Math.max(0,Math.round((W-w*k)/2))+"px";
 if(ar.style.width!==w+"px")ar.style.width=w+"px";
 if(ar.style.transform!==tf)ar.style.transform=tf;
 if(ar.style.left!==lf)ar.style.left=lf;
 if(aw.style.height!==hh)aw.style.height=hh;
 arK=k;
}
function C(el){var ar=$("arena"),a=ar.getBoundingClientRect(),r=el.getBoundingClientRect(),k=(a.width/ar.offsetWidth)||1;
 if(el.id==="foe"){var im=el.firstChild,sp=im&&im.dataset&&im.dataset.sp?EN[im.dataset.sp]:null; /* EN[x].cx/.cy (opcionales): centro del CUERPO en px del lienzo; el aro de crítico y los golpes salen ahí y no en el centro de la imagen (la Bestia tiene un lienzo muy ancho) */
  if(sp&&sp.cx!==undefined){var ir=im.getBoundingClientRect();return{x:(ir.left-a.left+sp.cx*ir.width/sp.w)/k,y:(ir.top-a.top+sp.cy*ir.height/sp.h)/k}}}
 return{x:(r.left-a.left+r.width/2)/k,y:(r.top-a.top+r.height/2)/k}}
function mk(cls,txt,pos,col,dur){
 var s=document.createElement("span");s.className=cls;if(txt&&txt.indexOf("<img")>-1)s.innerHTML=txt;else s.textContent=txt||"";s.style.left=pos.x+"px";s.style.top=pos.y+"px";
 if(col)s.style.setProperty("--c",col);$("fx").appendChild(s);
 var k=K[cls.split(" ")[0]];if(k)A(s,k,dur||700,{fill:"forwards"});
 ST(function(){s.remove()},dur||700);return s;
}
function foeHurt(){var fo=TF(),fi=fo.firstChild;if(fo.dataset.v&&fi&&fi.tagName==="IMG"){fi.src=VIMG.guard;STC(foeHurt.t);foeHurt.t=ST(function(){fi.src=VIMG.idle},450)}
 A(TF(),[{transform:"none",filter:"none"},{transform:"translateX(10px)",filter:"brightness(2.5)",offset:.25},{transform:"translateX(-6px)",offset:.6},{transform:"none",filter:"none"}],300)}
function impact(kind,col,par,dmg){
 var to=C(TF());foeHurt();
 if(kind==="skb"||kind==="skv"){skHit(kind,to,col,+par);mk("dmg","-"+fmt(dmg),{x:to.x+Math.random()*40-20,y:to.y-40},null,800);return}
 if(kind==="lunge"||kind==="bash"||kind==="dash"||kind==="jump")mk("slash","",to,col,400);
 else mk("burst",kind==="punch"?"💥":par,to,col,500);
 mk("dmg","-"+fmt(dmg),{x:to.x+Math.random()*40-20,y:to.y-40},null,800);
}
var vict=0,victT=0,buffUntil=0,eUltBusy=false,ultBusy=false,CD=30,UH={u1:125.7,u1b:125.7,u2:125.7,u3:125.7,u4:125.7,u5:125.7,u6:125.7,ua:125.7,uf:125.7};
/* Efecto del golpe final: tres tamaños de media luna con estrella, en fondo negro mezclado con 'screen' (el negro no se ve) */
/* Chispas que salen disparadas de un punto de impacto */
function sparks(x,y,n,col){for(var i=0;i<n;i++)(function(){var e=document.createElement("span"),an=Math.random()*6.283,d=34+Math.random()*70;e.className="spk";e.style.cssText="left:"+x+"px;top:"+y+"px;"+(col?"box-shadow:0 0 8px "+col:"");$("fx").appendChild(e);
 A(e,[{transform:"translate(0,0) scale(1.2)",opacity:1},{transform:"translate("+Math.cos(an)*d+"px,"+Math.sin(an)*d*.8+"px) scale(.2)",opacity:0}],320+Math.random()*260,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},640)})()}
/* El enemigo sale empujado hacia atrás por el golpe */
function foeKnock(px){A(TF(),[{transform:"none"},{transform:"translateX("+px+"px) scale(.9,1.08)",offset:.22},{transform:"translateX("+px*.35+"px)",offset:.6},{transform:"none"}],400)}
/* Imagen fantasma del sprite del ataque final (estela del lanzamiento) */
function ghostSp(sp){var f=$("fx"),fr=f.getBoundingClientRect(),k=(fr.width/f.offsetWidth)||1,r=sp.getBoundingClientRect(),g=document.createElement("img");
 g.src=sp.src;g.className="us gh2";g.style.cssText="left:"+(r.left+r.width/2-fr.left)/k+"px;top:"+(r.top+r.height/2-fr.top)/k+"px;height:"+r.height/k+"px";f.insertBefore(g,sp);
 A(g,[{opacity:.6},{opacity:0}],280,{fill:"forwards"});ST(function(){g.remove()},320)}
/* Efectos de impulso del ataque final: onda en el suelo, bocanadas de energía, motas que suben y líneas de velocidad */
function puffs(x,y,n,z,dir){for(var i=0;i<n;i++)(function(i){var e=document.createElement("span"),sz=(14+Math.random()*14)*z,dx=dir?dir*(20+Math.random()*50)*z:(i%2?1:-1)*(16+Math.random()*44)*z,dy=-(4+Math.random()*16)*z;
 e.className="pfv";e.style.cssText="left:"+x+"px;top:"+y+"px;width:"+sz+"px;height:"+sz+"px";$("fx").appendChild(e);
 A(e,[{transform:"translate(0,0) scale(.4)",opacity:.85},{transform:"translate("+dx+"px,"+dy+"px) scale(1.6)",opacity:0}],420+Math.random()*260,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},720)})(i)}
function groundFx(x,y,z){var r=document.createElement("span");r.className="gring";r.style.cssText="left:"+x+"px;top:"+y+"px;width:"+26*z+"px;height:"+10*z+"px";$("fx").appendChild(r);
 A(r,[{transform:"scale(.3)",opacity:.95},{transform:"scale(4.4)",opacity:0}],540,{easing:"ease-out",fill:"forwards"});ST(function(){r.remove()},580);puffs(x,y,7,z)}
function motes(x,y,z,ms){var t0=Date.now(),iv=setInterval(function(){if(Date.now()-t0>ms/SPD){clearInterval(iv);return}
 var e=document.createElement("span");e.className="mote";e.style.cssText="left:"+(x+(Math.random()-.5)*46*z)+"px;top:"+y+"px";$("fx").appendChild(e);
 A(e,[{transform:"translateY(0)",opacity:.9},{transform:"translateY("+-(50+Math.random()*70)*z+"px)",opacity:0}],520+Math.random()*300,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},900)},42)}
function streak(sp,z){var f=$("fx"),fr=f.getBoundingClientRect(),k=(fr.width/f.offsetWidth)||1,r=sp.getBoundingClientRect(),e=document.createElement("span"),w=(60+Math.random()*60)*z;
 e.className="spd";e.style.cssText="left:"+((r.left+r.width*.35-fr.left)/k-w)+"px;top:"+((r.top+r.height*(.25+Math.random()*.5)-fr.top)/k)+"px;width:"+w+"px";f.insertBefore(e,sp);
 A(e,[{transform:"translateX(0) scaleX(1)",opacity:.85},{transform:"translateX(-34px) scaleX(.3)",opacity:0}],260,{fill:"forwards"});ST(function(){e.remove()},300)}
function buzz(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
function ultFx(x,y,n){var i,H=VEF.map(function(v){return v[1]*(n===1?.36:.38)});n=n||3;
 for(i=0;i<n;i++)(function(i){ST(function(){var im=document.createElement("img");im.src=VEF[n===1?1:i][0];im.className="ui";im.style.cssText="left:"+x+"px;top:"+y+"px;height:"+H[n===1?1:i]+"px;mix-blend-mode:screen";$("fx").appendChild(im);
  A(im,i<2||n===1?[{transform:"scale(.7)",opacity:0},{transform:"scale(1)",opacity:1,offset:.5},{transform:"scale(1.08)",opacity:0}]:[{transform:"scale(.8)",opacity:0},{transform:"scale(1.05)",opacity:1,offset:.25},{transform:"scale(1.12)",opacity:1,offset:.7},{transform:"scale(1.25)",opacity:0}],i<2||n===1?(n===1?260:170):900,{fill:"forwards"});ST(function(){im.remove()},i<2||n===1?300:950)},i*110)})(i)}
function ult(done){
 var vi=team().indexOf(24),el=$("allies").children[vi];if(vi<0||!el){if(done)done();return}
 ultBusy=true;
 var fx=$("fx"),from=C(el),to=C(TF()),uz=zf(el),dim=document.createElement("div"),sp=document.createElement("img");
 el.style.visibility="hidden";
 dim.style.cssText="position:absolute;inset:0;background:rgba(10,0,30,.65)";fx.appendChild(dim);A(dim,[{opacity:0},{opacity:1}],400,{fill:"forwards"});
 sp.className="us";fx.appendChild(sp);
 function pose(k,x,y){sp.src=VIMG[k];sp.style.height=(UH[k]*1.15*uz)+"px";sp.style.left=x+"px";sp.style.top=y+"px"}
 var hx=to.x-85-reach(),lift=34*uz,feetY=from.y+el.offsetHeight/2-3,gl=null,dmg=st(24).atk*ULTM*bm(24)*(1-foeRed(24))*cz(TE()),d1=dmg*.3,d2=dmg*.7;
 pose("u1",from.x,from.y);
 mk("skill","Ataque final: Filo del Olvido",{x:Math.max(110,from.x+60),y:30},"#9a8aff",2600);
 var T=[
  [0,function(){A(sp,[{transform:"scale(1)"},{transform:"scale(1.1)"},{transform:"scale(1)"}],500);mk("ring","",from,"#9a8aff",600)}],
  [300,function(){pose("u1b",from.x,from.y)}],
  [550,function(){pose("u2",from.x,from.y);A(sp,[{transform:"scale(1)"},{transform:"scale(1.06)"}],550,{fill:"forwards"});mk("ring","",from,"#d8b04a",700)}],
  [1100,function(){ /* se eleva en vertical, sin avanzar */
   sp.getAnimations().forEach(function(x){x.cancel()});pose("u2",from.x,from.y);dust(el,6);
   groundFx(from.x,feetY,uz);motes(from.x,feetY-4*uz,uz,520);
   gl=document.createElement("span");gl.className="hglow";gl.style.cssText="left:"+from.x+"px;top:"+feetY+"px;width:"+78*uz+"px;height:"+24*uz+"px";fx.insertBefore(gl,sp);
   A(gl,[{opacity:.55,transform:"scale(.7)"},{opacity:1,transform:"scale(1)"}],300,{fill:"forwards"});
   A(sp,[{top:from.y+"px"},{top:(from.y-lift)+"px"}],250,{easing:"ease-out",fill:"forwards"});
   ST(function(){A(sp,[{top:(from.y-lift)+"px"},{top:(from.y-lift-5*uz)+"px"},{top:(from.y-lift)+"px"}],420,{easing:"ease-in-out"})},260)}],
  [1480,function(){ /* se lanza recto y rapido, con estela, la espada como un pinchazo */
   sp.getAnimations().forEach(function(x){x.cancel()});pose("u3",from.x,from.y-lift);
   if(gl){var g0=gl;A(g0,[{opacity:1},{opacity:0}],200,{fill:"forwards"});ST(function(){g0.remove()},220);gl=null}
   puffs(from.x-10*uz,from.y-lift+10*uz,6,uz,-1);groundFx(from.x,feetY,uz*.7);
   A(sp,[{left:from.x+"px",transform:"scale(.93,1.05)"},{left:from.x+(hx-from.x)*.25+"px",transform:"scale(1.1,.97)",offset:.25},{left:hx+"px",transform:"none"}],200,{easing:"cubic-bezier(.45,0,.9,.55)",fill:"forwards"});
   for(var t=0;t<=170;t+=34)ST(function(){ghostSp(sp);streak(sp,uz)},t)}],
  [1700,function(){ /* primer impacto: el choque */
   sp.getAnimations().forEach(function(x){x.cancel()});pose("u3",hx,from.y-lift);
   TE().cam=false;TE().hp=Math.max(1,TE().hp-d1);mk("dmg","-"+fmt(d1),{x:to.x+14,y:Math.max(40,to.y-50)},null,900);foeHurt();foeKnock(26);
   mk("ring","",{x:to.x-35,y:to.y},"#ffffff",380);mk("slash","",to,"#cfd6ff",400);ultFx(to.x-30,to.y,1);sparks(to.x-35,to.y,12,"#b99aff");
   var f1=document.createElement("div");f1.style.cssText="position:absolute;inset:0;background:#fff";fx.appendChild(f1);A(f1,[{opacity:.65},{opacity:0}],160);ST(function(){f1.remove()},160);
   A($("arena"),[{translate:"0 0"},{translate:"-6px 3px"},{translate:"6px -3px"},{translate:"-4px 2px"},{translate:"2px -1px"},{translate:"0 0"}],280);buzz(40);render()}],
  [1920,function(){pose("u4",hx,from.y)}],
  [2050,function(){pose("u5",hx,from.y);mk("arc","",{x:to.x-30,y:to.y},"#9a8aff",500)}],
  [2180,function(){pose("u6",hx,from.y);mk("arc","",{x:to.x,y:to.y-10},"#d8b04a",500)}],
  [2330,function(){ /* segundo impacto: el fuerte */
   ultFx(to.x,to.y+10);
   mk("ring","",{x:to.x-20,y:to.y},"#ffffff",450);ST(function(){mk("ring","",{x:to.x-20,y:to.y},"#9a8aff",550)},90);sparks(to.x-20,to.y,22,"#b99aff");
   var fl=document.createElement("div");fl.style.cssText="position:absolute;inset:0;background:#fff";fx.appendChild(fl);A(fl,[{opacity:.95},{opacity:0}],380);ST(function(){fl.remove()},380);
   A($("arena"),[{translate:"0 0"},{translate:"-9px 4px"},{translate:"9px -4px"},{translate:"-6px 3px"},{translate:"0 0"}],350,{iterations:2});
   TE().hp-=d2;mk("dmg big","-"+fmt(d2),{x:to.x,y:Math.max(40,to.y-80)},null,1100);foeHurt();foeKnock(36);render();buzz([60,30,70]);
   if(TE().hp<=0)ST(function(){if(TE().hp<=0&&!vict)foeDown()},800) /* el cartel de victoria espera a que acabe el efecto */
  }],
  [3500,function(){pose("ua",hx,from.y)}],
  [3900,function(){pose("uf",from.x,from.y)}],
  [4450,function(){sp.remove();A(dim,[{opacity:1},{opacity:0}],300);ST(function(){dim.remove()},300);el.style.visibility="";ultBusy=false;if(done)done()}]
 ];
 T.forEach(function(t){ST(t[1],t[0])});
}
/* Escala de un aliado respecto al tamaño con el que se dibujaron sus animaciones (protagonista 140, Lyra 114, Valerius 130): así las poses de correr, golpear y curar miden lo mismo que el personaje quieto en su sitio */
function zf(el){var v=el&&el.querySelector&&el.querySelector(".vp");if(!v||!v.offsetHeight)return 1;return v.offsetHeight/(v.classList.contains("ln")?140:v.classList.contains("ly")?114:130)}
function valSlash(el,vi,flip){
 var z=zf(el),done=false,ks=["a","b","c"],ims=null;
 /* los 3 dibujos se decodifican ANTES de esconder el de reposo y se cambian mostrando/ocultando (2026-12-01: antes cambiaba `src` y Valerius «desaparecía» un instante al atacar) */
 imgSet(ks.map(function(k){return VX[k].u}),function(l){if(!done)ims=l});
 function place(k){var p=VX[ks[k]],im=ims[k];im.style.imageRendering="";im.style.height=p.h*(flip?1.6:.86)*z+"px";im.style.transform=flip?"translateX(-"+(100-p.ax)+"%) scaleX(-1)":"translateX(-"+p.ax+"%)"}
 function show(k){if(!ims||!el.isConnected)return;ims.forEach(function(im,i){im.style.visibility=i===k?"":"hidden"})}
 ST(function(){if(!el.isConnected||!ims)return;ims.forEach(function(im,k){place(k);el.appendChild(im)});show(0);vi.style.visibility="hidden"},195);
 ST(function(){show(1)},325);
 ST(function(){show(2)},480);
 ST(function(){done=true;if(ims)ims.forEach(function(im){im.remove()});vi.style.visibility=""},700);
}
function eUltGo(cb){
 var foe=$("foe"),al=$("allies").children;if(!al.length||!foe.dataset.v)return;
 TE().ult=true;eUltBusy=true;
 var st0=S.stage,fx=$("fx"),from=C(foe),front=C(al[0]),tx=0,i;
 for(i=0;i<al.length;i++)tx+=C(al[i]).x;tx/=al.length;
 var uz=1,to={x:tx,y:front.y},hx=front.x+85,dim=document.createElement("div"),sp=document.createElement("img");
 dim.style.cssText="position:absolute;inset:0;background:rgba(40,0,10,.6)";fx.appendChild(dim);A(dim,[{opacity:0},{opacity:1}],400,{fill:"forwards"});
 sp.className="us";sp.style.scale="-1 1";sp.style.filter="drop-shadow(0 0 8px #ff4a6a)";fx.appendChild(sp);
 foe.style.visibility="hidden";
 function pose(k,x,y){sp.src=VIMG[k];sp.style.height=(UH[k]*1.15*uz)+"px";sp.style.left=x+"px";sp.style.top=y+"px"}
 function done(){sp.remove();A(dim,[{opacity:1},{opacity:0}],300);ST(function(){dim.remove()},300);foe.style.visibility=vict?"hidden":"";eUltBusy=false;if(cb)cb()}
 function ok(){if(S.stage!==st0||TE().hp<=0||!eUltBusy){if(eUltBusy)done();return false}return true}
 pose("u1",from.x,from.y);
 mk("skill","¡Valerius: Filo del Olvido!",{x:Math.max(40,$("arena").clientWidth/2-140),y:30},"#ff4a6a",2600);
 var T=[
  [0,function(){A(sp,[{transform:"scale(1)"},{transform:"scale(1.1)"},{transform:"scale(1)"}],500);mk("ring","",from,"#ff4a6a",600)}],
  [550,function(){pose("u2",from.x,from.y);A(sp,[{transform:"scale(1)"},{transform:"scale(1.15)"}],600,{fill:"forwards"});mk("ring","",from,"#d8b04a",700)}],
  [1200,function(){sp.getAnimations().forEach(function(x){x.cancel()});pose("u3",from.x,from.y);A(sp,[{left:from.x+"px",top:from.y+"px"},{left:hx+"px",top:to.y+"px"}],330,{easing:"ease-in",fill:"forwards"})}],
  [1550,function(){sp.getAnimations().forEach(function(x){x.cancel()});pose("u4",hx,to.y)}],
  [1700,function(){pose("u5",hx,to.y);mk("arc","",{x:to.x+30,y:to.y},"#ff4a6a",500)}],
  [1850,function(){pose("u6",hx,to.y);mk("arc","",{x:to.x,y:to.y-10},"#d8b04a",500)}],
  [2050,function(){
   ultFx(to.x,to.y+10);
   var fl=document.createElement("div");fl.style.cssText="position:absolute;inset:0;background:#fff";fx.appendChild(fl);A(fl,[{opacity:.9},{opacity:0}],350);ST(function(){fl.remove()},350);
   A($("arena"),[{translate:"0 0"},{translate:"-7px 3px"},{translate:"7px -3px"},{translate:"-4px 2px"},{translate:"0 0"}],350,{iterations:2});
   [].forEach.call($("allies").children,function(x){var id=+x.dataset.id;if(!alive(id))return;dealAlly(id,Math.min(mhp(id)*.35,AH[id]*.7))});
   mk("dmg big","-"+fmt(tstats().hp*.2),{x:to.x,y:Math.max(40,to.y-80)},null,1100);render();
  }],
  [3150,function(){pose("ua",hx,to.y)}],
  [3550,function(){pose("uf",from.x,from.y)}],
  [4100,function(){if(eUltBusy)done()}]
 ];
 T.forEach(function(t){ST(function(){if(ok())t[1]()},t[0])});
 ST(function(){if(eUltBusy)done()},4300);
}
/* Efectos de Lyra (curación en verde, bendición en dorado: todo dibujado por el juego, sin imágenes) */
function fxEl(cls,x,y,css){var e=document.createElement("span");e.className=cls;e.style.cssText="left:"+x+"px;top:"+y+"px;"+(css||"");$("fx").appendChild(e);return e}
function fxGo(e,k,ms){A(e,k,ms,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},ms+40)}
function plusFx(x,y,w){var e=fxEl("lyp",x,y,"width:"+w+"px;height:"+w+"px");e.appendChild(document.createElement("b"));
 fxGo(e,[{transform:"translateY(0) scale(.4)",opacity:0},{transform:"translateY(-12px) scale(1)",opacity:1,offset:.25},{transform:"translateY(-30px) scale(1)",opacity:1,offset:.75},{transform:"translateY(-44px) scale(.8)",opacity:0}],1000)}
function lyGlow(x,y,w,h,ms,peak,gold){fxGo(fxEl(gold?"lyg lyo":"lyg",x,y,"width:"+w+"px;height:"+h+"px"),[{transform:"scale(.4)",opacity:0},{transform:"scale(1)",opacity:1,offset:peak||.5},{transform:"scale(1.15)",opacity:0}],ms)}
function lyRing(x,y,z,gold){fxGo(fxEl(gold?"gring lyr lyo":"gring lyr",x,y,"width:"+30*z+"px;height:"+11*z+"px"),[{transform:"scale(.3)",opacity:1},{transform:"scale(4.6)",opacity:0}],620)}
function lyMotes(x,y,z,n,gap,gold){for(var i=0;i<n;i++)(function(i){ST(function(){var dx=(Math.random()-.5)*90*z;
 fxGo(fxEl(gold?"mote lym lyo":"mote lym",x+dx,y-Math.random()*8),[{transform:"translate(0,0)",opacity:0},{opacity:1,offset:.25},{transform:"translate("+-dx*.55+"px,"+-(45+Math.random()*75)*z+"px)",opacity:0}],520+Math.random()*320)},i*gap)})(i)}
var LS=.88,BLCD=30,BLDUR=10;
function lyMake(p,el){
 var z=zf(el),LZ=LS*z,im=document.createElement("img"),off=(LY.iax/100-.5)*LY.iw*LZ;im.className="vx";im.alt="";im.style.imageRendering="auto";
 im.src=p.u;im.style.height=(p.h*LZ)+"px";im.style.left="calc(50% + "+off+"px)";im.style.bottom=(-(p.bo||0)*LZ)+"px";im.style.transform="translateX(-"+p.ax+"%)";return im;
}
function lyPose(el,vi,k){var im=lyMake(typeof k==="string"?LY[k]:k,el);el.appendChild(im);vi.style.visibility="hidden";return im}
function lyEnd(el,vi){[].forEach.call(el.querySelectorAll(".vx"),function(x){x.remove()});vi.style.visibility="";el._ly=false}
/* Curación: se prepara, se agacha cargando energía, se levanta y alza el bastón (ahí llega la cura en tres pulsos) */
function lyraHeal(el,vi,from,al,done){
 var col="#7be0a0",F=LY.heal,cur,ids=allyEls(),z=zf(el),LZ=LS*z,fy=from.y+el.offsetHeight/2-4;el._ly=true;
 function at(t,f){ST(function(){if(el.isConnected)f()},t)}
 function sw(k){var n=lyPose(el,vi,F[k]);if(cur)cur.remove();cur=n}
 /* punta del bastón en cada pose: (rx,ry) = posición dentro del dibujo, de 0 a 1 */
 function tip(k,rx,ry){var p=F[k],h=p.h*LZ,w=h*307/498;return{x:from.x+(LY.iax/100-.5)*LY.iw*LZ+(rx-p.ax/100)*w,y:fy+4-h*(1-ry)}}
 mk("skill","Plegaria curativa",{x:Math.max(70,from.x),y:from.y-85},col,2000);
 sw(0);
 at(220,function(){sw(1);var c=tip(1,.89,.76);dust(el,4);lyGlow(from.x,fy,130*z,40*z,950,.8);lyGlow(c.x,c.y,44*z,44*z,730,.85);lyMotes(from.x,fy,z,16,42)});
 at(950,function(){sw(2);lyRing(from.x,fy,z);lyMotes(from.x,fy,z,6,25)});
 at(1130,function(){sw(3);var c=tip(3,.86,.05);lyGlow(c.x,c.y,110*z,110*z,750,.2);sparks(c.x,c.y,16,col);lyRing(from.x,fy,z*1.3);
  lyGlow(from.x,fy-70*z,90*z,190*z,950,.3);lyGlow(from.x,fy,170*z,52*z,1000,.2);buzz(25)});
 [1200,1450,1700].forEach(function(t,i){at(t,function(){
  ids.forEach(function(x,j){var id=+x.dataset.id;if(!alive(id))return;var g=healNow(id,lyHeal()/3),p=C(x),b=p.y+x.offsetHeight/2-4;if(g>.5)mk("dmg g","+"+fmt(g),{x:p.x+(i-1)*14,y:p.y-40-i*6},null,900);
   ST(function(){plusFx(p.x+(Math.random()-.5)*44,p.y-5-Math.random()*30,(i===1?22:16)*z);if(i===0){lyGlow(p.x,b,100*z,32*z,800,.3);lyMotes(p.x,b,z,5,60)}},j*90)});
  plusFx(from.x+(i-1)*34*z,from.y-35*z-i*10,20*z);
  ids.forEach(function(x){A(x,[{filter:"none"},{filter:"drop-shadow(0 0 10px "+col+") brightness(1.3)"},{filter:"none"}],600)});
  render();
 })});
 at(2150,function(){sw(0)});
 ST(function(){lyEnd(el,vi);if(done)done()},2350);
}
/* Bendición: se concentra (luz dorada), sale su primer plano, apunta con el bastón y suelta la bendición sobre el equipo */
function lyraBuff(el,vi,from,al,done){
 var col="#ffd870",fx=$("fx"),z=zf(el),LZ=LS*z,fy=from.y+el.offsetHeight/2-4,P=LY.buff,cur;el._ly=true;actFx(el,2250);
 function at(t,f){ST(function(){if(el.isConnected)f()},t)}
 mk("skill","Bendición celestial",{x:Math.max(70,from.x),y:from.y-85},col,1900);
 lyGlow(from.x,fy,140*z,44*z,1100,.8,1);lyMotes(from.x,fy,z,18,48,1);
 at(220,function(){
  var band=fxEl("lyband",0,92),ci=document.createElement("img");ci.src=LY.bust;ci.className="lyc";ci.style.left=(fx.clientWidth/2)+"px";fx.appendChild(ci);
  fxGo(band,[{transform:"translateY(-50%) scaleY(0)",opacity:0},{transform:"translateY(-50%) scaleY(1)",opacity:1,offset:.18},{transform:"translateY(-50%) scaleY(1)",opacity:1,offset:.82},{transform:"translateY(-50%) scaleY(0)",opacity:0}],920);
  A(ci,[{transform:"translateX(-90px)",opacity:0},{transform:"translateX(-8px)",opacity:1,offset:.22},{transform:"translateX(10px)",opacity:1,offset:.8},{transform:"translateX(90px)",opacity:0}],920,{fill:"forwards"});
  ST(function(){ci.remove()},940)});
 /* punta del cristal en la pose de apuntar */
 function tip(){var h=P.h*LZ,w=h*377/347;return{x:from.x+(LY.iax/100-.5)*LY.iw*LZ+(.93-P.ax/100)*w,y:fy+4-h*(1-.23)}}
 at(1100,function(){cur=lyPose(el,vi,P);dust(el,5);var c=tip();lyGlow(c.x,c.y,50*z,50*z,420,.8,1)});
 at(1350,function(){var c=tip();lyGlow(c.x,c.y,130*z,130*z,650,.15,1);sparks(c.x,c.y,18,col);lyRing(from.x,fy,z*1.3,1);
  fxGo(fxEl("lypulse",c.x,c.y,"width:"+40*z+"px;height:"+40*z+"px"),[{transform:"scale(.2)",opacity:1},{transform:"scale(7)",opacity:0}],700);buzz(25)});
 at(1470,function(){
  bless();log("Bendición celestial: +30% de ataque durante "+BUFT+" turnos de cada uno.");
  [].forEach.call(al,function(x,j){ST(function(){if(!x.isConnected)return;var p=C(x),b=p.y+x.offsetHeight/2-4;lyRing(p.x,b,z,1);lyGlow(p.x,b-55*z,60*z,150*z,850,.3,1);lyGlow(p.x,b,100*z,32*z,850,.3,1);lyMotes(p.x,b,z,9,40,1);
   mk("fxp","⚔ +30%",{x:p.x,y:p.y-30},col,1000);A(x,[{filter:"none"},{filter:"drop-shadow(0 0 12px "+col+") brightness(1.4)"},{filter:"none"}],800)},j*90)});
  render();
 });
 at(1950,function(){if(cur)cur.remove();vi.style.visibility=""});
 ST(function(){lyEnd(el,vi);if(done)done()},2250);
}
/* Nubecita de polvo en los pies de un aliado (al arrancar y al frenar una carrera) */
function dust(el,n){var c=C(el);dustAt(c.x,c.y+el.offsetHeight/2-3,n,zf(el))}
function dustAt(x,y,n,sc){var i; /* nube de polvo en un punto (la usa también el aterrizaje de la Araña) */
 for(i=0;i<(n||5);i++){var d=document.createElement("span"),sz=(9+Math.random()*9)*sc,dir=i%2?1:-1,dxx=dir*(8+Math.random()*22)*sc;
  d.className="dst";d.style.cssText="width:"+sz+"px;height:"+sz+"px;left:"+(x+dir*4)+"px;top:"+y+"px";$("fx").appendChild(d);
  A(d,[{transform:"translate(0,0) scale(.4)",opacity:.85},{transform:"translate("+dxx+"px,"+(-6-Math.random()*10)+"px) scale(1.5)",opacity:0}],420+Math.random()*220,{fill:"forwards",easing:"ease-out"});
  (function(d){ST(function(){d.remove()},700)})(d)}}
/* Imagen fantasma tras un aliado que se mueve rápido (rastro del dash de Valerius) */
function ghost(el,col,dr){var ar=$("arena"),L=$("ghl"),im=[].slice.call(el.querySelectorAll("img.vp,img.vx,img[data-sp]")).filter(function(x){return getComputedStyle(x).visibility!=="hidden"}).pop();
 if(!im)return;if(!L){L=document.createElement("div");L.id="ghl";L.style.cssText="position:absolute;inset:0;pointer-events:none";ar.insertBefore(L,ar.firstChild)}
 var a=L.getBoundingClientRect(),k=(a.width/L.offsetWidth)||1,r=im.getBoundingClientRect(),g=document.createElement("img");
 g.src=im.src;g.className="gh";g.style.cssText="left:"+(r.left-a.left)/k+"px;top:"+(r.top-a.top)/k+"px;width:"+r.width/k+"px;height:"+r.height/k+"px";
 if(col)g.style.filter="drop-shadow(0 0 7px "+col+") brightness(1.4) saturate(1.4)";L.appendChild(g);A(g,[{opacity:col?.65:.5,transform:"none"},{opacity:0,transform:"translateX("+(dr||-12)+"px)"}],340,{fill:"forwards"});
 ST(function(){g.remove()},380)}
function trail(el,t0,t1,col,dr){for(var t=t0;t<t1;t+=38)ST(function(){if(el.isConnected)ghost(el,col,dr)},t)} /* dr = hacia dónde se desliza la copia (px); los ENEMIGOS la usan con EN[x].trl (copias teñidas que se quedan atrás al saltar) */
function clawFx(x,y,col){[-16,0,16].forEach(function(o,i){ST(function(){var e=fxEl("claw",x+o,y+i*3-4,"--c:"+col);fxGo(e,[{transform:"rotate(-28deg) scaleY(0)",opacity:1},{transform:"rotate(-28deg) scaleY(1)",opacity:1,offset:.3},{transform:"rotate(-28deg) scaleY(1)",opacity:.85,offset:.6},{transform:"rotate(-28deg) scaleY(1)",opacity:0}],420)},i*55)})} /* EN[x].claw: tres zarpazos paralelos sobre el aliado (lobo) */
/* ---- Efectos de las habilidades del protagonista (sangrado = rojo, veneno = verde). Todo por código, sin imágenes. ---- */
function skAura(x,y,w,h,col,ms,a){fxGo(fxEl("skg",x,y,"width:"+w+"px;height:"+h+"px;background:radial-gradient(ellipse at center,"+col+" 0,"+col+"00 68%)"),[{transform:"scale(.5)",opacity:0},{transform:"scale(1)",opacity:a||.8,offset:.45},{transform:"scale(1.25)",opacity:0}],ms)}
function skRing(x,y,z,col,ms,inward){var e=fxEl("gring",x,y,"width:"+34*z+"px;height:"+12*z+"px;border-color:"+col+";box-shadow:0 0 10px "+col+",inset 0 0 8px "+col+"66");
 fxGo(e,inward?[{transform:"scale(4.6)",opacity:0},{transform:"scale(.5)",opacity:1}]:[{transform:"scale(.4)",opacity:1},{transform:"scale(4.6)",opacity:0}],ms)}
/* ASTILLAS DE MADERA (2026-12-05, recluta musaäshi): trocitos alargados y marrones que salen despedidos, giran y caen al suelo; `n` astillas desde (x,y). */
function splintFx(x,y,n){var cols=["#c79a5b","#a8763e","#e0b878","#7a5530"];for(var i=0;i<n;i++)(function(i){var an=-Math.PI*(.1+Math.random()*.8),d=40+Math.random()*70,e=fxEl("skd",x,y,"width:"+(2+Math.random()*2)+"px;height:"+(8+Math.random()*9)+"px;border-radius:1px;background:"+cols[i%4]+";box-shadow:none");
 fxGo(e,[{transform:"translate(0,0) rotate(0deg)",opacity:1},{transform:"translate("+(Math.cos(an)*d).toFixed(0)+"px,"+(Math.sin(an)*d-18).toFixed(0)+"px) rotate("+(Math.random()*540-270).toFixed(0)+"deg)",opacity:1,offset:.45},{transform:"translate("+(Math.cos(an)*d*1.25).toFixed(0)+"px,"+(Math.abs(Math.sin(an))*10+26).toFixed(0)+"px) rotate("+(Math.random()*720-360).toFixed(0)+"deg)",opacity:0}],620+Math.random()*320)})(i)}
/* Gotas: "blood" salen despedidas y caen; "bub" burbujas huecas que suben; "ember" motas que suben */
function skDrops(x,y,col,n,kind,z){z=z||1;for(var i=0;i<n;i++)(function(i){ST(function(){
 var e=document.createElement("span"),sz=(kind==="bub"?7+Math.random()*7:3+Math.random()*4)*z,dx=(Math.random()-.5)*(kind==="ember"?40:110)*z;
 e.className="skd"+(kind==="bub"?" bub":"");e.style.cssText="left:"+x+"px;top:"+y+"px;width:"+sz+"px;height:"+sz+"px;"+(kind==="bub"?"border-color:"+col+";box-shadow:0 0 6px "+col:"background:"+col+";box-shadow:0 0 6px "+col);$("fx").appendChild(e);
 var k=kind==="blood"?[{transform:"translate(0,0)",opacity:1},{transform:"translate("+dx*.6+"px,"+-(14+Math.random()*28)*z+"px)",opacity:1,offset:.4},{transform:"translate("+dx+"px,"+(26+Math.random()*26)*z+"px)",opacity:0}]
  :[{transform:"translate(0,0) scale(.6)",opacity:.9},{transform:"translate("+dx*.5+"px,"+-(34+Math.random()*50)*z+"px) scale(1.1)",opacity:0}];
 A(e,k,kind==="blood"?520+Math.random()*240:700+Math.random()*400,{easing:"ease-out",fill:"forwards"});ST(function(){e.remove()},1300)},i*(kind==="blood"?8:35))})(i)}
/* Tajo: barra fina con núcleo blanco que se estira de golpe */
function skGash(x,y,ang,len,col,delay,th){ST(function(){var e=fxEl("skx",x,y,"width:"+len+"px;height:"+(th||5)+"px;background:linear-gradient(90deg,"+col+"00,"+col+" 25%,#fff 50%,"+col+" 75%,"+col+"00);box-shadow:0 0 10px "+col+";rotate:"+ang+"deg");
 fxGo(e,[{transform:"scaleX(.1)",opacity:1},{transform:"scaleX(1)",opacity:1,offset:.3},{transform:"scaleX(1.05) scaleY(.5)",opacity:0}],420)},delay)}
/* Carga antes del golpe: el aura crece, anillos de energía se cierran sobre los pies y suben motas */
function skCharge(el,z,col,k,ms,nm){
 var c=C(el),fy=c.y+el.offsetHeight/2-3,bub=k==="venom";
 mk("skill",nm||(bub?"Estocada venenosa":"Tajo sangrante"),{x:Math.max(70,c.x),y:c.y-el.offsetHeight/2-14},col,Math.min(1500,ms+500));
 skAura(c.x,c.y,120*z,170*z,col,ms+160,.75);
 [0,.35].forEach(function(f){ST(function(){skRing(c.x,fy,z*1.2,col,ms*.7,true)},ms*f)});
 skDrops(c.x,fy,col,Math.round(ms/60),bub?"bub":"ember",z);
 ST(function(){skRing(c.x,fy,z*1.6,col,520,false);sparks(c.x,fy-20*z,10,col)},ms-20);
}
/* Impactos: n=1 primer golpe, n=2 golpe fuerte */
function skHit(kind,to,col,n){
 var z=1,bl=kind==="skb";
 if(bl){
  if(n===1){skGash(to.x,to.y,-38,120,col,0);skGash(to.x,to.y,38,120,col,70);skDrops(to.x,to.y,col,10,"blood");sparks(to.x,to.y,6,col);buzz(14)}
  else{skGash(to.x,to.y,-8,170,col,0,7);skGash(to.x,to.y,60,110,col,60);skDrops(to.x,to.y,col,18,"blood");sparks(to.x,to.y,12,col);skAura(to.x,to.y,150,110,col,520,.55);skRing(to.x,to.y+34,1.5,col,520);foeKnock(18);buzz(28)}
 }else{
  if(n===1){skGash(to.x,to.y-8,-62,70,col,0,4);skGash(to.x+10,to.y-8,-62,70,col,40,4);skRing(to.x,to.y+30,1.1,col,480);skDrops(to.x,to.y+10,col,9,"bub");buzz(14)}
  else{skAura(to.x,to.y,170,130,col,700,.6);skRing(to.x,to.y+34,1.7,col,600);skDrops(to.x,to.y+14,col,16,"bub",1.2);skDrops(to.x,to.y,col,6,"blood");sparks(to.x,to.y,8,col);foeKnock(14);buzz(28)}
 }
}
function leonRun(el,vi,dx,hit1,hit2,o){
 var z=zf(el),zs=z*140/118.3, /* zs: tamaño de los dibujos de carrera/ataque (`LN`, medidos para 118,3 de alto): igualado al del protagonista parado (126 px); antes usaban `z` y se veía ~16 % más pequeño al correr y atacar (arreglado el 2026-11-30) */ im=document.createElement("img"),im2=null,P=o?o.pre:0,off=(LN.iax/100-.5)*LN.iw*zs,idx=0,tm=0,a1,a2,T=[];
 el._ln=true;im.className="vx";im.alt="";im.style.imageRendering="auto";im.style.left="calc(50% + "+off+"px)";im.style.bottom="0px";
 function at(t,f){T.push(ST(function(){if(el.isConnected)f()},t+P))}
 function runF(flip){im.style.height=LN.rh*zs+"px";im.style.bottom="0px";im.style.left="calc(50% + "+off+"px)";im.src=LN.run[idx%6];idx++;im.style.transform=flip?"translateX(-"+(100-LN.ax)+"%) scaleX(-1)":"translateX(-"+LN.ax+"%)"}
 function cyc(flip){clearInterval(tm);runF(flip);var lt=GT();tm=setInterval(function(){if(!el.isConnected){clearInterval(tm);return}if(GT()-lt>=62){lt=GT();runF(flip)}},20)}
 /* En las habilidades, los fotogramas con el arco azul del tajo se superponen con una copia teñida (solo la zona del arco, para no teñir la cara). */
 function atkF(i){var f=LN.atk[i];im.src=f.u;im.style.height=f.h*zs+"px";im.style.bottom=(-f.bo*zs)+"px";im.style.left="calc(50% + "+(off+LN.atx[i]*zs)+"px)";im.style.transform="translateX(-"+f.ax+"%)";
  if(im2){if(i===3||i===4){im2.style.cssText=im.style.cssText;im2.src=f.u;im2.style.filter=o.hue;im2.style.clipPath="inset(24% 0 0 60%)";im2.style.display=""}else im2.style.display="none"}}
 function go(){cyc(false);dust(el,o?8:4);if(o){trail(el,0,360,o.col);buzz(12)}a1=el.animate([{transform:"none"},{transform:"translateX("+dx+"px)"}],{duration:o?300:360,easing:"cubic-bezier(.3,.05,.5,1)",fill:"forwards"})}
 el.appendChild(im);vi.style.visibility="hidden";
 if(o){im2=document.createElement("img");im2.className="vx";im2.alt="";im2.style.display="none";el.appendChild(im2)}
 if(P){atkF(2);im.style.filter="drop-shadow(0 0 3px "+o.col+")";A(im,[{filter:"drop-shadow(0 0 2px "+o.col+")"},{filter:"drop-shadow(0 0 14px "+o.col+") brightness(1.35)"}],P,{fill:"forwards",easing:"ease-in"});
  A(el,[{transform:"translate(0,0)"},{transform:"translate(-1.5px,1px)",offset:.2},{transform:"translate(1.5px,1px)",offset:.4},{transform:"translate(-2px,2px)",offset:.6},{transform:"translate(2px,2px)",offset:.8},{transform:"translate(0,2px)"}],P);
  skCharge(el,z,o.col,o.k,P);ST(go,P)}
 else go();
 at(370,function(){clearInterval(tm);atkF(0);dust(el,6)});
 at(440,function(){atkF(1)});
 at(510,function(){atkF(2)});
 at(620,function(){atkF(3);hit1()});
 at(710,function(){atkF(4);hit2()});
 at(800,function(){atkF(5)});
 at(960,function(){dust(el,4);cyc(true);a1.cancel();a2=el.animate([{transform:"translateX("+dx+"px)"},{transform:"none"}],{duration:330,easing:"ease-in-out",fill:"forwards"})});
 ST(function(){T.forEach(STC);clearInterval(tm);im.remove();if(im2)im2.remove();vi.style.visibility="";if(a2)a2.cancel();else if(a1)a1.cancel();el._ln=false;dust(el,5)},1300+P);
}
function bm(id){return BF[id]>0?1.3:1}
function bless(){team().forEach(function(i){if(alive(i))BF[i]=BUFT+(i===25?1:0)})}
