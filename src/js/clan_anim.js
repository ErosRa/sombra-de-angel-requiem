// Ataques de la Kusarigama «guadaña y cadena» y del Carnicero «se quita el disfraz» (dibujos en `EN`, sin hit/dur/t: los fijan estas funciones).
// Los usa enemyTurn (magias.js): emoT() da [duración, ms del golpe, 0, tiempos de las 4 poses] y emoAtk() mueve y pone los efectos (true si lo ha hecho).
function emoKind(){var e=TE(),f=e&&e.f;if(!f||INC||f.v)return"";return f.b?(isCar(e)?"car":""):f.k===4?"kus":""}
function emoT(){var k=emoKind();if(k==="kus")return[760,430,0,[0,150,330,520]];if(k==="car")return TE().rv?[1500,1000,0,[]]:[800,450,0,[0,200,410,650]];return[450,250]}
function emoBar(x,y,ang,w,h,bg,ms,d){ST(function(){var r="rotate("+ang+"deg)",e=fxEl("silk",x-w/2,y,"width:"+w+"px;height:"+h+"px;transform-origin:50% 50%;background:"+bg);
 fxGo(e,[{transform:r+" scaleX(0)",opacity:1},{transform:r+" scaleX(1)",opacity:1,offset:.35},{transform:r+" scaleX(1)",opacity:0}],ms)},d||0)}
function emoAtk(foe,vic,g,dur){var k=emoKind(),e=TE(),H,p0,p1,gdx,hit;if(!k)return false;hit=emoT()[1];H=hit/dur;p0=C(foe);p1=C(vic);gdx=Math.max(50,Math.min(300,p0.x-p1.x-40));
 if(k==="kus"){ /* se queda en su sitio: gira la cadena (anillos), corta con la guadaña (arco) y la cadena envuelve al aliado */
  A(foe,[{transform:"none"},{transform:"translate(6px,0)",offset:.25},{transform:"translate(-12px,0)",offset:H},{transform:"translate(-8px,0)",offset:H+.12},{transform:"none"}],dur);
  ST(function(){if(g!==gen)return;var a=C(foe),b=C(vic),dx=b.x-a.x,dy=b.y-a.y,r="rotate("+Math.atan2(dy,dx)*180/Math.PI+"deg)",
   ch=fxEl("silk",a.x,a.y-10,"width:"+Math.hypot(dx,dy)+"px;height:6px;background:repeating-linear-gradient(90deg,#d5dbe6 0 7px,#566274 7px 11px)");
   fxGo(ch,[{transform:r+" scaleX(0)",opacity:1},{transform:r+" scaleX(1)",opacity:1,offset:.3},{transform:r+" scaleX(1)",opacity:1,offset:.75},{transform:r+" scaleX(1)",opacity:0}],520);
   mk("ring","",{x:b.x,y:b.y},"#8d99ab",560);mk("burst","⛓️",{x:b.x,y:b.y-10},"#cfd8e6",700)},hit);
  ST(function(){if(g!==gen)return;var q=C(vic);mk("slash","",{x:q.x,y:q.y-6},"#cfd8e6",400);buzz([20,15,20])},hit+90);
  return true}
 var x2=e.x2;e.x2=0;
 var lunge=[{transform:"none"},{transform:"translate(8px,0) scale(1.05,.92)",offset:.2*dur/dur},{transform:"translate(-"+gdx+"px,0) scale(1.1) rotate(-8deg)",offset:H,easing:"cubic-bezier(.2,.9,.3,1)"},{transform:"translate(-"+gdx+"px,0) scale(1.05) rotate(3deg)",offset:Math.min(.95,H+.15)},{transform:"none"}];
 if(e.rv){e.rv=0; /* se quita el disfraz: se endereza, tira el sombrero, cambia de dibujo entre humo y se lanza */
  lunge=[{transform:"none"},{transform:"translate(0,-4px) scale(1,1.08)",offset:.12},{transform:"translate(0,-4px) scale(1,1.08)",offset:.36}].concat(lunge.slice(1).map(function(q,i){return i===0?{transform:q.transform,offset:.5}:q}));
  ST(function(){if(g!==gen)return;e.mask=false;foeKey="";setFoe();var fr=foe.getBoundingClientRect(),ar=$("arena").getBoundingClientRect(),kk=(ar.width/$("arena").offsetWidth)||1,c=C(foe);
   dustAt(c.x,(fr.bottom-ar.top)/kk-14,10,1.5);mk("fxp","👒",{x:c.x+10,y:Math.max(45,c.y-80)},"#ffe2b0",1000);
   var wn=foe.firstChild,sa=EN.carnicero.a;if(wn){wn.dataset.atk=1;[[0,0],[1,150],[2,410],[3,650]].forEach(function(q){ST(function(){if(g===gen&&wn.isConnected)wn.src=sa[q[0]]},q[1])});ST(function(){delete wn.dataset.atk},dur-550)}
   carSay(e,"🎭 ¡Era él!","#ff4a3a",1500);log("¡Era él! "+CARF.rev);A($("arena"),[{translate:"0 0"},{translate:"-3px 2px"},{translate:"3px -2px"},{translate:"0 0"}],300);buzz([30,20,40])},550)}
 A(foe,lunge,dur);
 ST(function(){if(g!==gen)return;var q=C(vic),a=x2?40:-40,bg="linear-gradient(90deg,rgba(255,255,255,0),#fff 50%,rgba(255,255,255,0))";
  emoBar(q.x,q.y,a,86,5,bg,360,0);skDrops(q.x,q.y,"#b01818",8,"blood");buzz([25,15,35])},hit);
 return true}
