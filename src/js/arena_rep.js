/* ARENA: REPETICIÓN con la pantalla de combate de las etapas. Se abre el juego en un marco aparte (index.html?arnrep=1, modo solo mirar:
   no guarda nada) y se reproduce el registro del servidor con las animaciones de siempre. El bando que actúa se dibuja como «tu equipo»
   (#allies, izquierda) y el otro en espejo a la derecha (#arnop); si actúa el rival, se le da la vuelta a toda la escena (scale -1 1),
   así cada uno lanza sus animaciones reales hacia el otro. Los números y la vida salen del registro, no del motor. Nota: docs/progresion/arena.md. */
var ARNREP=String(typeof location!=="undefined"&&location.search||"").indexOf("arnrep")>-1,ARR=null;
/* acción del registro → animación del juego */
var ARMG={cura:1,escudo:1,relampago:1,hielo:1,prisa:1};
function rpF(sd){return ARR.F.filter(function(f){return f.sd===sd})}
function rpOf(id,sd){return ARR.F.filter(function(f){return f.id===id&&f.sd===sd})[0]}
function rpInit(){var P=parent,c=P.arnRepData;if(!c)return;
 document.body.classList.add("arnrep");var aw=$("aw");document.body.insertBefore(aw,document.body.firstChild);
 ARR={c:c,yo:c.yo|0,F:[],i:0,side:-1,flip:false,act:[],atk:{},heal:{},te:null,tgEl:null,stop:false,P:P,lg:[]};
 [c.a_foto,c.d_foto].forEach(function(T,sd){(T&&T.cs||[]).forEach(function(x){ARR.F.push({i:ARR.F.length,sd:sd,id:x.id,s:x.s,hp:x.s.h,mx:x.s.h})})});
 rpHooks();fitArena=rpFit;var ar=$("arena"),z=ZN[1];ar.style.background="transparent";ar.style.border="0";
 /* el fondo va en #aw, que NO se gira con la escena */
 aw.style.backgroundImage='url("'+z.bg+'")';aw.style.backgroundSize="cover";aw.style.backgroundPosition="center bottom";aw.style.overflow="hidden";
 ar.insertAdjacentHTML("beforeend",'<div class="arnop" id="arnop"></div>');ar.insertBefore($("arnop"),$("fx"));
 fitArena();window.addEventListener("resize",function(){fitArena();if(ARR.side>-1){var s=ARR.side;ARR.side=-1;rpLay(s)}});
 ARR.li=0;ARR.W=[];try{arnSim(c.a_foto,c.d_foto,c.k,c.seed,ARR.W)}catch(e){}if(ARR.W.length!==c.log.length)ARR.W=null;
 rpLay(ARR.yo);ARR.groups=rpGroups(c.log);ST(rpNext,700)}
/* la escena se dibuja siempre a 560 px (como en PC, caben los dos equipos) y se encoge entera al ancho del marco */
function rpFit(){var aw=$("aw"),ar=$("arena"),W=aw.clientWidth||560,k=W/560;ar.style.width="560px";ar.style.left="0";
 aw.style.height=Math.round(300*k)+"px";arK=k;if(ARR)ARR.k=k;rpFlip()}
/* el giro va en transform: las sacudidas animan "translate" y no deben borrarlo */
function rpFlip(){var ar=$("arena"),k=ARR&&ARR.k||arK||1;ar.classList.toggle("flp",!!(ARR&&ARR.flip));ar.style.transform=ARR&&ARR.flip?"translateX("+560*k+"px) scale("+(-k)+","+k+")":"scale("+k+")"}
/* el motor del juego mira variables globales: aquí se cambian por las de la repetición */
function rpHooks(){var oC=C,oMk=mk;
 save=fightSave=fightClear=function(){};log=function(){};critArm=function(){};applyFoeSkill=function(){};foeDown=function(){};camMiss=function(){return false};
 critRoll=function(){return false};foeRed=function(){return 0};bm=function(){return 1};shMul=function(){return 1};cz=erkRed=function(){return 1};
 render=rpBars;team=function(){return ARR.act.map(function(f){return f.id})};
 st=function(id){var f=rpOf(id,ARR.side)||{s:{a:1,h:1,d:0,v:100,c:0,p:0,sa:0},mx:1},s=f.s;
  return{atk:ARR.atk[id]!==undefined?ARR.atk[id]:s.a,hp:f.mx,heal:id===25,def:s.d,vel:s.v,cd:s.c,cr:0,sa:s.sa||0}};
 TF=function(){return ARR.tgEl||$("foe")};TE=function(){return ARR.te||{hp:1,f:{name:"",lv:1},FB:[],FP:0,BRK:0}};eMax=function(){return ARR.te?ARR.te.mx:1};
 hitFoe=function(d,kind,col,par){impact(kind,col,par,d);rpBars()};dealFoe=function(){rpBars()};
 healNow=function(id,h){var v=ARR.heal[id]||0;ARR.heal[id]=0;if(v>0){var e=elOf(id);if(e){var p=C(e);oMk("dmg g","+"+fmt(v),{x:p.x,y:p.y-40},"#7be0a0",
  800)}}return v};
 applyItem=function(){};groundFoes=function(){return ARR.te?[ARR.te]:[]};
 C=function(el){var p=oC(el);if(ARR&&ARR.flip)p.x=$("arena").offsetWidth-p.x;return p};
 mk=function(cls,txt,pos,col,dur){var s=oMk(cls,txt,pos,col,dur);if(ARR&&ARR.flip&&s)s.style.scale="-1 1";return s}}
/* grupos de sucesos: un turno = los del mismo luchador en el mismo instante; el daño por sangrado/veneno va aparte */
function rpGroups(L){var g=[],cur=null;L.forEach(function(x){if(x[2]==="dot"||!cur||cur[0][0]!==x[0]||cur[0][1]!==x[1]||cur[0][2]==="dot"){cur=[x];g.push(cur)}
 else cur.push(x)});return g}
/* coloca la escena con el bando sd actuando (a la izquierda del dibujo) */
function rpLay(sd){if(ARR.side===sd)return;var ar=$("arena"),W=ar.offsetWidth,op=[],o=1-sd;
 ARR.act=rpF(o);arenaKey="";arena();allyEls().forEach(function(el){op.push({id:+el.dataset.id,st:el.getAttribute("style"),h:el.innerHTML,l:el.offsetLeft,
  w:el.offsetWidth})});
 ARR.act=rpF(sd);arenaKey="";arena();
 $("arnop").innerHTML=op.map(function(x){return'<div class="ally arrm" data-id="'+x.id+'" style="'+x.st+'">'+x.h+'</div>'}).join("");
 [].forEach.call($("arnop").children,function(el,i){el.style.left=(W-4-op[i].l-op[i].w)+"px"});
 ARR.side=sd;ARR.flip=sd!==ARR.yo;rpFlip();rpBars()}
function rpEl(f){if(!f)return null;var box=f.sd===ARR.side?$("allies"):$("arnop");return box.querySelector('[data-id="'+f.id+'"]')}
/* barras de vida encima de cada uno (simétricas: se ven igual con la escena girada) y caídos */
function rpBars(){if(!ARR)return;ARR.F.forEach(function(f){var e=rpEl(f);if(!e)return;var b=e.querySelector(".arhb");
 if(!b){e.insertAdjacentHTML("beforeend",'<span class="arhb'+(f.sd===ARR.yo?"":" rv")+'"><i></i></span>');b=e.querySelector(".arhb")}
 b.firstChild.style.width=Math.max(0,f.hp/f.mx*100)+"%";var k=f.hp<=0,was=e._k;e._k=k;e.classList.toggle("ko",k);if(k&&was===false)koFall(e);rpSt(f,e)})}
/* barras azul (turno) y amarilla (habilidades) y estados encima de la cabeza, como en la partida (rehecho con la misma semilla) */
function rpSt(f,e){var w=ARR.W&&ARR.W[ARR.li-1],z=w&&w[f.i],q=e.querySelector(".arbb");if(!q){e.querySelector(".arhb").insertAdjacentHTML("afterend",
  '<span class="arbb"><i></i></span><span class="aryb"><i></i></span>');q=e.querySelector(".arbb")}
 if(!z||f.hp<=0){q.firstChild.style.width="0";q.nextSibling.firstChild.style.width="0";putBadges(e,[]);return}
 var y=q.nextSibling;q.firstChild.style.width=Math.min(100,z[0]*100)+"%";y.firstChild.style.width=Math.min(100,z[1]/z[2]*100)+"%";y.style.setProperty("--n",Math.round(z[2]*2));
 var l=[];if(z[8]>0)l.push([ic("st_bleed"),"d",z[8],""]);if(z[7]>0)l.push([ic("st_poison"),"d",z[7],""]);if(z[9]>0)l.push([ic("defbreak")||"💢","d",z[9],""]);
 if(z[6]>0)l.push([ic("ice"),"d",Math.ceil(z[6]),""]);if(z[3]>0)l.push([ic("bless"),"g",z[3],""]);if(z[4]>0)l.push([ic("haste"),"g",Math.ceil(z[4]),""]);
 if(z[5]>0)l.push([ic("st_shield"),"g",Math.ceil(z[5]),""]);if(z[10]>0)l.push([ic("st_taunt"),"g pv",z[10],""]);putBadges(e,l)}
/* vida tras un grupo de sucesos (manda el registro) */
function rpApply(G){G.forEach(function(x){var a=ARR.F[x[1]],v=ARR.F[x[3]],k=x[2],d=x[4]|0;
 if(k==="rev")ARR.F.forEach(function(f){if(a&&f.sd===a.sd&&f.hp<=0)f.hp=f.mx});
 else if(v&&d)v.hp=ARHEAL[k]?Math.min(v.mx,v.hp+d):Math.max(0,v.hp-d)})}
/* vida exacta del combate rehecho (el registro va redondeado: restando, a veces quedaba un pelín y no caía) */
function rpHp(){var w=ARR.W&&ARR.W[ARR.li-1];ARR.F.forEach(function(f){if(w&&w[f.i])f.hp=w[f.i][11];if(f.hp<1)f.hp=0})}
function rpNext(){if(!ARR||ARR.stop)return;var G=ARR.groups[ARR.i++];if(!G){rpEnd();return}var x=G[0],a=ARR.F[x[1]],gap=SPD>1?150:300,ok=false;
 var t0=Date.now(),fin=function(){if(ok)return;ok=true;ARR.lg.push(x[2]+":"+(Date.now()-t0));rpApply(G);ARR.li+=G.length;rpHp();rpBars();ST(rpNext,gap)};
 try{rpDo(G,a,fin)}catch(e){ARR.lg.push("ERROR "+x[2]+": "+e.message);console.error("arena rep",e);fin()}
 ST(fin,9000)}
function rpDo(G,a,done){var x=G[0],k=x[2],v=ARR.F[x[3]],d=x[4]|0,id=a.id,T=0,M;
 rpLay(a.sd);ARR.act.forEach(function(f){AH[f.id]=f.hp;YB[f.id]=1;BF[f.id]=0});
 G.forEach(function(y){if(y[2]!=="plegaria"&&ARHEAL[y[2]]===undefined&&y[3]>-1&&ARR.F[y[3]].sd!==a.sd)T=Math.max(T,y[4]|0)});
 var tg=v&&v.sd!==a.sd?v:G.map(function(y){return ARR.F[y[3]]}).filter(function(f){return f&&f.sd!==a.sd})[0]||rpF(1-a.sd).filter(function(f){
  return f.hp>0})[0];
 ARR.tgEl=rpEl(tg);ARR.te=tg?{hp:tg.hp,mx:tg.mx,f:{name:"",lv:1,k:"",b:0,cyc:0},FB:[],FP:0,BRK:0,ICE:0,cam:0}:null;EL=ARR.te?[ARR.te]:EL;TI=0;
 ARR.heal={};G.forEach(function(y){if(ARHEAL[y[2]]){var f=ARR.F[y[3]];if(f)ARR.heal[f.id]=(ARR.heal[f.id]||0)+(y[4]|0)}});
 M={ult:ULTM,cross:3*XRM,quake:3*QKM,relampago:RLM}[k]||3;ARR.atk={};ARR.atk[id]=T/M;
 if(k==="dot"){var e=rpEl(a);if(e){var p=C(e);mk("dmg r","-"+fmt(d),{x:p.x,y:p.y-40},"#c070ff",800);A(e,[{filter:"none"},{
  filter:"hue-rotate(80deg) brightness(1.3)"},{filter:"none"}],500)}
  ST(done,550);return}
 if(k==="nada"){var e2=rpEl(a);if(e2){var p2=C(e2);mk("skill","Sin fuerzas",{x:Math.max(70,p2.x),y:p2.y-85},"#9aa7ff",1200)}ST(done,700);return}
 if(x[5]&&ARR.tgEl){var pc=C(ARR.tgEl);ST(function(){mk("fxp","¡Crítico!",{x:pc.x,y:Math.max(40,pc.y-80)},"#ffd86b",900)},350)}
 if(k==="atk"||k==="plegaria"){basicAttack(id,done);return}
 if(k==="bleed"||k==="venom"||k==="shadow"){basicAttack(26,done,HSK[k]);return}
 if(k==="ult"||k==="bless"){useSkill(id,done,k);return}
 if(k==="cross"){crossCut(id,done);return}if(k==="quake"){quakeGo(id,done);return}if(k==="prov"){provoke(id,done);return}
 if(k==="heal"){lyraHealBuff(id,done);return}if(k==="rev"){revive(id,done);return}
 if(k==="pocion"){useItem(id,{t:"item",i:"potion",tg:v?v.id:id},done);return}
 if(ARMG[k]){castMagic(id,k,done,v&&v.sd===a.sd?v.id:undefined);return}
 done()}
function rpSkip(){if(!ARR)return;ARR.stop=true;while(ARR.i<ARR.groups.length)rpApply(ARR.groups[ARR.i++]);ARR.li=ARR.c.log.length;rpHp();rpBars();rpEnd()}
function rpSpeed(x2){setSpd(x2?2:1)}
function rpEnd(){if(ARR.ended)return;ARR.ended=true;try{ARR.P.arnRepEnd()}catch(e){}}
