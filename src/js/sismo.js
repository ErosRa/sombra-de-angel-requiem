/* ESPADA SÍSMICA (Valerius; red de Valerius, nodo «quake»): clava la espada en el suelo y el terremoto golpea a TODOS los enemigos terrestres (no a los voladores).
   Cuesta 3 segmentos (skCost 1,5; hace falta algún nodo de barra), solo se puede lanzar con 2 o más terrestres vivos.
   Daño por enemigo = ataque normal × QKM (defensa del enemigo incluida) y la barra de turno de cada golpeado retrocede QKS. */
var QKM=2.5,QKS=.4,QKCOL="#a58bff";
function foeAir(e){var f=e&&e.f,q=f&&enSp(f.k,f.b);return !!(q&&q.fly)||!!(f&&((f.k===1&&!f.b)||(f.k===6&&f.b)))}
function groundFoes(){return EL.filter(function(e){return e.hp>0&&!foeAir(e)})}
function quakeOk(id){return id===24&&!!S.own[24]&&vSk().indexOf("quake")>-1&&groundFoes().length>=2}
function quakeGo(id,done){
 var el=elOf(id),tg=groundFoes(),raw=st(id).atk*3*bm(id),nm=VSK.quake.n,col=QKCOL,P=600,k;
 function hit(e,fx){var i=EL.indexOf(e);if(i<0||e.hp<=0||vict)return;TI=i;var d=raw*QKM*(1-foeRed(id));if(fx)hitFoe(d,"dash",col,"✦");else dealFoe(d);e.tg-=QKS}
 log(CH[id][0]+" usa "+nm+".");
 if(hdn()||!el){tg.forEach(function(e){hit(e,false)});if(!vict)autoT();done();return}
 var from=C(el),z=zf(el),vp=el.querySelector(".vp"),N0={transform:"none"},fy=from.y+el.offsetHeight/2-3,up=-85*z,sh=[{translate:"0 0"}];
 var os=tg.map(function(e){var s=slotEl(EL.indexOf(e)),p=C(s);return{e:e,s:s,x:p.x,y:p.y+s.offsetHeight*.38,d:Math.abs(p.x-from.x)}}).sort(function(a,b){return a.d-b.d});
 actFx(el,P+1800);
 skCharge(el,z,col,"cross",P,nm);
 vp.style.filter="drop-shadow(0 0 3px "+col+")";A(vp,[{filter:"drop-shadow(0 0 2px "+col+")"},{filter:"drop-shadow(0 0 14px "+col+") brightness(1.35)"}],P,{fill:"forwards",easing:"ease-in"});
 A(el,[{transform:"translate(0,0)"},{transform:"translate(-1.5px,1px)",offset:.2},{transform:"translate(1.5px,1px)",offset:.4},{transform:"translate(-2px,2px)",offset:.6},{transform:"translate(2px,2px)",offset:.8},{transform:"translate(0,2px)"}],P);
 /* salta recto hacia arriba, se queda un instante y cae */
 ST(function(){vp.getAnimations().forEach(function(x){x.cancel()});vp.style.filter="";vp.src=VIMG.atk;dust(el,6);skRing(from.x,fy,1.4*z,col,400);
  A(el,[N0,{transform:"translateY("+up+"px)",offset:.5,easing:"ease-in"},{transform:"translateY("+up+"px)",offset:.62,easing:"ease-in"},N0],520,{easing:"ease-out"})},P);
 /* 1.er golpe: clava la espada (golpe seco, polvo y anillos en el suelo) */
 ST(function(){vp.src=VIMG.atk2;dustAt(from.x,fy,16,z);skRing(from.x,fy,2.6*z,col,650);skRing(from.x,fy,1.6*z,"#ffffff",450);sparks(from.x,fy-10,14,col);
  skAura(from.x,fy,220*z,60*z,col,600,.8);A($("arena"),[{translate:"0 0"},{translate:"0 5px"},{translate:"0 -2px"},{translate:"0 0"}],240);buzz(60)},P+520);
 /* el terremoto: grietas hasta cada enemigo terrestre y temblor largo de la arena */
 ST(function(){for(k=1;k<=8;k++)sh.push({translate:(k%2?-1:1)*(9-k)+"px "+(k%2?2:-2)+"px"});sh.push({translate:"0 0"});A($("arena"),sh,950);buzz([30,20,40,20,60,20,40]);
  os.forEach(function(o,i){var ang=Math.atan2(o.y-fy,o.x-from.x)*180/Math.PI,len=Math.hypot(o.x-from.x,o.y-fy);skGash(from.x+10,fy,ang,len,col,i*40,8);skGash(from.x+10,fy,ang,len*.92,"#ffffff",i*40+30,3)})},P+600);
 /* cada enemigo terrestre: la onda llega, sube rocas y polvo, da un salto y recibe el daño (uno tras otro, el más cercano primero) */
 os.forEach(function(o,i){ST(function(){var e=o.e;if(EL.indexOf(e)<0||e.hp<=0||vict)return;
  skRing(o.x,o.y,2,col,520);dustAt(o.x,o.y,10,1);skDrops(o.x,o.y,"#cdbfff",8,"ember",1.1);sparks(o.x,o.y,8,col);
  hit(e,true);A(o.s,[{translate:"0 0"},{translate:"0 -26px",offset:.35},{translate:"0 0"}],420);mk("fxp","💫",{x:o.x,y:Math.max(50,o.y-95)},col,900);buzz(25)},P+680+Math.min(o.d,500)*.4+i*80)});
 ST(function(){vp.src=VIMG.idle;if(!vict)autoT()},P+1500);
 ST(done,P+1750)}
