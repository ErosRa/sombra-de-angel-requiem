// Copia fiel de las fórmulas de src/game.js (2026-11-29, ya con el equilibrio nuevo) para simular sin navegador.
'use strict';
var P = {}; // parámetros modificables (para probar propuestas)
function defaults(){return {
 LVMAX:40,HIT_REF:142,EHIT:40,LYK:.55,ULTM:15,SHDM:1.8,XRM:1.5,BRT:3,BRKD:.75,PRT:2,PRRED:.7,FLVMAX:50,AFK_SLOW:.5,
 ehpHits:function(L){return 5+Math.min(L,30)/4},
 eAtkF:function(lv,b){return P.EHIT*lvM(lv)*((P.early&&P.early[lv])||1)*Math.min(1,(lv+P.eRampBase)/P.eRamp)*(b?1.1:1)*(1+.5*Math.min(1,Math.max(0,(lv-10)/20)))/3},
 bossHp:2.2,bossLv:2,SLAMK:.6,STUN:3,eRamp:19,eRampBase:4,hHp:1.1,midA:1.5,midH:1.3,lateA:1.5,lateH:1.25,lateRamp:3,valA:1,valH:1,early:{2:1.25,3:1.5,4:1.6,5:1.55,6:1.25,7:1.1,8:1.1},bossLvZ:[2,4],bossHpN:{10:.9,20:2,30:1.5,35:1.1,40:1.2,50:1.3},bossAtkN:{20:1.3,30:1.1},nHp:1.35,nAtk:1.6,itemBar:.5,dropMul:1,afkReal:true,afkPet:1,pity:true,prisaT:30,reflN:3,shT:20,SHM:.7,RLM:6,curaK:.45,iceT:12,ICEM:.5,focN:3,focP:80,focCD:100, CMDT:{24:28,25:24,26:20}, HASTE:2,HASTE_T:30,MGRARE:.15,treePlan:null,
 XLC:11.6,UPG:50,UPGB:1.127,CLK:{30:1,31:1.05,35:1.25,39:1.46,40:1.6,45:2.25,49:2.94,50:3.1},CLKB:{35:1.2,40:1.15,50:1.3},kLv:function(l){return 4.8+.4*l+(l>=30?P.XLC*(l-29)*(l-29):0)}, xpWin:function(L){return 10*L},
 petS:{lobo:[30,400,800,1400,2200,3200],jabali:[30,400,800,1400,2200,3200],alfa:[30,400,800,1400,2200,3200]},
 petU:{n:[3,10],b:[6,20]}, PBASE:10,PB:{lobo:6,jabali:6,alfa:10},PSTEP:2,
 FRP:.1,FRLV:8,GEMN:25,FCAP:100,
 DROPS:[["potion",.1],["antidote",.05],["panacea",.025],["ultra",.025],["elixir",.014],["phoenix",.01]],
 rew:function(n,b){return Math.ceil(10*Math.pow(1.08,n-1)*(b?8:1))},
 bossCry:function(n){return 2+Math.floor(n/10)},
}}
P=defaults();
var RB=[[4,30],[7,50],[12,80],[20,130],[35,220]],RF={B:[1,1],T:[.7,1.5],D:[1.35,.75],H:[.6,1.1]};
var CH={24:["Valerius",4,"D"],25:["Lyra",4,"H"],26:["Héroe",4,"D"]};
var CD0=150,PC0=20,VMIN=40,VMAX=200,RDEF={B:6,T:10,D:3,H:4},RVEL={B:100,T:83,D:115,H:94};
var FDEF_N=[.4,.3,.5,.3,.6,.5,1.2,.6,.8,1.5,.3],FDEF_B=[1.3,2,1,1,1.3,1.3,1],FVEL_N=[.9,1.15,1.12,.9,1.1,1.12,.88,1.05,1,.85,1],FVEL_B=[1,.85,1,1.15,1,.92,1.15];
var SELVA=[5,6,1,7,8,9],FN_N=["Limo","Murciélago","Lobo","Bomba","Fantasma","Lobo","Jabalí","Serpiente","Araña","Oso","Recluta"],FN_B=["Dragón","Gólem","Kraken","Lobo alfa","Bestia invocada","Jabalí alfa","Murciélago alfa"];
function lvM(L){return Math.pow(1.1,L-1)}
function lvOfStage(n){return Math.min(P.FLVMAX,n<=30?n:n<=50?30+Math.ceil((n-30)/2):40+(n-50))}
function zoneIx(n){return n<=30?0:1}
function bossAt(n){return n%10===0||n===35} // jefe cada 10 etapas y el Murciélago alfa en la 35 (game.js `bossAt`)
function cpAt(n){return n===5||n===35||n%10===0} // etapas que dan punto de control
function foeOf(n){var b=bossAt(n),z=zoneIx(n),k;
 if(z===0)k=b?(n>=30?4:n>=20?5:3):SELVA[Math.floor((n-1)/5)%SELVA.length];
 else{var m=n-31;k=b?(n===35?6:(n/10-1)%3):[0,10,2,3,4][Math.floor(m/5)%5]}
 var lv=Math.min(P.FLVMAX,lvOfStage(n)+(b?(P.bossLvZ?P.bossLvZ[Math.min(z,P.bossLvZ.length-1)]:P.bossLv):0));
 return{b:b,k:k,lv:lv,n:n,name:b?FN_B[k]:FN_N[k]}}
function clanK(n){var T=P.CLK;if(!T||n<=30)return 1;var ks=Object.keys(T).map(Number).sort(function(a,b){return a-b}),i,k=T[ks[ks.length-1]];for(i=1;i<ks.length;i++)if(n<=ks[i]){var a=ks[i-1],b=ks[i];k=T[a]+(T[b]-T[a])*(n-a)/(b-a);break}return k*(bossAt(n)&&P.CLKB?(P.CLKB[n]||1):1)} // FUERZA DEL CLAN (game.js `clanK`)
/* ---------- GRUPOS Y RASGOS (2026-12-05, fase E; copia de game.js `GRPS`/`grpOf`/`TRAIT`/`grpEq`; comprobar.js lo vigila) ---------- */
var GRPK={28:.95,29:.8},HUNT1=.5,GRPH=[1,.6,.45],GRPA=[1,.72,.55],GRPR=[1,1.25,1.5],GRPD=[1,.6,.5],GRPS={8:[6,5],9:[6,5],12:[1,5],13:[1,5],14:[1,6],15:[1,1,5],17:[7,1],18:[7,6],19:[7,5,1],22:[8,5],23:[8,7],24:[8,8],25:[8,6,1],27:[9,1],28:[9,8],29:[9,5,7]};
var TRAIT={5:"caza",2:"caza",6:"coraza",1:"chupa",7:"veneno",8:"tela",9:"furia"},CORAZA=.7,CHUPA=.5,VENF=1.5,WEBN=2,FURH=.5,FURA=1.5,FURV=1.25,AFK_BAT=1.15,AFK_JAB=1.1,AFK_OSO=1.15,AFK_VEN=1.1;
function grpOf(n){if(P.noGrp)return[];var l=GRPS[n],f;if(l)return l.slice().sort(function(a,b){return(b===6)-(a===6)});if(n>30){f=foeOf(n);if(f.k===10&&!f.b)return[10,10,10]}return[]}
function velN(k){return Math.max(VMIN,Math.min(VMAX,94*(FVEL_N[k]||1)))}
function grpEq(n){var g=grpOf(n),m=g.length,hh,aa,vb,cum=0,sum=0,h,a,o;if(m<2)return{h:1,a:1};hh=GRPH[m-1];aa=GRPA[m-1];vb=velN(foeOf(n).k);
 o=g.map(function(k,i){return{k:k,i:i}}).sort(function(x,y){var p=function(k){return TRAIT[k]==="chupa"?2:TRAIT[k]==="coraza"?1:0};return p(y.k)-p(x.k)||x.i-y.i});
 o.forEach(function(e){cum+=hh;sum+=aa*velN(e.k)/vb*cum});
 h=m*hh;a=sum/h;h*=GRPK[n]||1;a*=GRPK[n]||1;
 if(g.some(function(k){return TRAIT[k]==="chupa"}))h*=AFK_BAT;if(g.some(function(k){return TRAIT[k]==="coraza"}))h*=AFK_JAB;
 if(g.some(function(k){return TRAIT[k]==="furia"}))a*=AFK_OSO;if(g.some(function(k){return TRAIT[k]==="veneno"||TRAIT[k]==="tela"}))a*=AFK_VEN;
 return{h:h,a:a}}
function grpR(n){var m=grpOf(n).length;return m?GRPR[m-1]:1}
function foeStats(n){var f=foeOf(n);
 f.max=P.HIT_REF*P.ehpHits(f.lv)*lvM(f.lv)*(f.b?P.bossHp*((P.bossHpN&&P.bossHpN[n])||1):P.nHp);
 f.hit=P.eAtkF(f.lv,f.b)*3*(f.b?1:P.nAtk);
 if(n>10&&!f.b){var w=Math.min(1,(n-10)/3),late=n>30;if(late&&P.lateRamp){var u=Math.min(1,(n-30)/P.lateRamp);f.hit*=P.midA+(P.lateA-P.midA)*u;f.max*=P.midH+(P.lateH-P.midH)*u}else{f.hit*=1+((late?P.lateA:P.midA)-1)*w;f.max*=1+((late?P.lateH:P.midH)-1)*w}} // dificultad extra a partir de la etapa 11 (ya hay 3 personajes); entra poco a poco
 var ck=clanK(n);f.max*=ck;f.hit*=ck;if(f.b&&P.bossAtkN&&P.bossAtkN[n])f.hit*=P.bossAtkN[n];
 f.def=(f.b?FDEF_B[f.k]:FDEF_N[f.k])*(6+f.lv);
 f.vel=Math.max(VMIN,Math.min(VMAX,94*(f.b?(FVEL_B[f.k]||1)*1.14:FVEL_N[f.k]||1)));
 f.poison=(!f.b&&(f.k===4||f.k===7))||(f.b&&(f.k===2||f.k===4)); // 2026-12-05: en la Selva solo envenena la serpiente (k7) (antes también murciélago k1 y araña k8); copia de `poisoners()`
 f.tr=f.b?'':(TRAIT[f.k]||''); // rasgo del enemigo normal (game.js `trOf`)
 return f}
function foeGroup(n){var f=foeStats(n),g=grpOf(n),m=g.length; // lista de enemigos del combate (1 si va solo), cada uno con sus números (game.js `foeList` + `eMaxOf`/`eAtkOf` con gh/ga)
 if(!m)return[f];return g.map(function(k){var e=Object.assign({},f,{k:k,name:FN_N[k]});e.max=f.max*GRPH[m-1]*(GRPK[n]||1);e.hit=f.hit*GRPA[m-1]*(GRPK[n]||1);e.def=FDEF_N[k]*(6+f.lv);e.vel=velN(k);e.poison=k===4||k===7;e.tr=TRAIT[k]||'';return e})}
function dred(def,L){return Math.min(.75,Math.max(0,def)/(Math.max(0,def)+100+8*L))}
// G = estado de progreso: own{id:{lv}}, eq bonus, pets
var TR0={a:0,h:0,d:0,v:0,c:0,pc:0,seg:0}; // bonificación del árbol de habilidades (tree.js); G.trB[id]
function eqZero(){return{a:0,h:0,fa:0,fh:0,d:0,v:0,c:0,pc:0,sa:0}}
function st(G,id){var o=G.own[id],c=CH[id],m=lvM(o.lv),f=RF[c[2]],b=RB[c[1]];
 var q=id===26?G.eqb:(G.eqbs&&G.eqbs[id])||eqZero(),fh=c[2]==="H"?P.hHp:f[1],pb=Object.assign({a:0,h:0,d:0,v:0,c:0,t:0},G.petB||{}),ps=G.petSub||{a:0,h:0},tr=(G.trB&&G.trB[id])||TR0;
 return{atk:(b[0]*f[0]*(id===24?P.valA:1)*m*(1+q.a)+ps.a+q.fa+tr.a)*(1+pb.a),hp:(b[1]*fh*(id===24?P.valH:1)*m*(1+q.h)+ps.h+q.fh+tr.h)*(1+pb.h),
  def:(RDEF[c[2]]+c[1]*1.5+(o.lv-1)*.1+q.d+tr.d)*(1+pb.d),vel:Math.max(VMIN,Math.min(VMAX,(RVEL[c[2]]+q.v+tr.v)*(1+pb.v))),cd:CD0+q.c+tr.c,cr:Math.min(100,PC0+q.pc+pb.c*100+tr.pc),sa:q.sa||0}}

/* ---------- COMBATE ----------
 opt: {skill:'bleed'|'venom'|null, pc: acierto de críticos (0-1), pd: acierto de esquivas, items:{...} (se gastan), magic:{id:[...]},
  hp:{id:fracción inicial}, yb:{id}, spd:1|2, potAt: umbral para usar poción}
 Devuelve {win, t (s reales), hp:{id:frac}, yb, used:{}} */
function fight(G,n,opt){var hmul=1+((G.petB&&G.petB.r)||0); /* pasiva del Limo: curación recibida (copia de hmul() de game.js) */
 var fl=foeGroup(n),f=fl[0],team=G.team.slice(),A={},t=0,used={},busy=0,ACT=null,PV=0,spd=opt.spd||1,limit=900,
  E=fl.map(function(q,i){return{f:q,hp:q.max,max:q.max,tg:-.3*i,ICE:0,FB:[],FP:0,BRK:0,slam:0,fury:false,tr:q.tr||''}}); // un objeto por enemigo (game.js `newE`); barras de turno escalonadas: el 2.º -.3 y el 3.º -.6
 team.forEach(function(id){var s=st(G,id);A[id]={id:id,s:s,hp:s.hp*((opt.hp&&opt.hp[id]!==undefined)?opt.hp[id]:1),TGA:Math.random()*.35,YB:(opt.yb&&opt.yb[id]!==undefined)?opt.yb[id]:.35,BF:0,HT:0,PSN:false,WEB:0,RFL:0,red:dred(s.def,f.lv),ym:1+.5*((G.trB&&G.trB[id])||TR0).seg}});
 var items=opt.items||{};
 function alive(a){return a.hp>0}
 function al(){return team.map(function(i){return A[i]}).filter(alive)}
 function liveE(){return E.filter(alive)}
 function bm(a){return a.BF>0?1.3:1}
 function hurtFrac(){var m=1,w=null;al().forEach(function(a){var r=a.hp/a.s.hp;if(r<m){m=r;w=a}});return{m:m,w:w}}
 function done(){return !liveE().length||!al().length}
 function cz(e){return e.tr!=='coraza'&&E.some(function(o){return o!==e&&o.hp>0&&o.tr==='coraza'})?CORAZA:1} // Coraza de la manada
 function dmg(e,x){e.hp-=x*cz(e)}
 function tgt(){var best=null,pr=function(e){return e.tr==='chupa'?2:e.tr==='coraza'?1:0}; // objetivo automático (game.js `autoT`): murciélago > jabalí > el de menos vida (empate: el primero)
  E.forEach(function(e){if(e.hp>0&&(!best||pr(e)>pr(best)||(pr(e)===pr(best)&&e.hp<best.hp)))best=e});return best||E[0]}
 function fr(a,e){return dred(e.f.def*(e.BRK>0?1-P.BRKD:1),G.own[a.id].lv)} // defensa del enemigo (rota por el Golpe quebrantador: baja un 75 %)
 function eq(id){if(G.tq&&G.tq[id])return G.tq[id];return id===26?(opt.skill?[opt.skill]:[]):id===24?['ult']:id===25?(G.own[25].lv>=10?['bless','prov']:['bless']):[]} // habilidades EQUIPADAS (máx. 4); sin G.tq (scripts sueltos como magias.js) = lo que traía el juego antes del árbol
 function skCost(id,s){return(s==='cross'||s==='prov')?P.itemBar:1} // Golpe quebrantador y Provocar: 1 segmento; el resto, la barra entera
 function lyraSolo(){return !al().some(function(x){return x.id!==25})}
 function autoSkill(a,T){ // lo que lanzaría el combate AUTOMÁTICO «Inteligente» del juego (auPick/auCan/kKey/vKey/lKey)
  var l=eq(a.id),i;
  if(a.id===26){var o=f.b?['venom','shadow','bleed']:['bleed','shadow','venom'];o=o.filter(function(k){return l.indexOf(k)>-1});
   for(i=0;i<o.length;i++)if(!(o[i]==='venom'&&T.FP>1))return o[i];return null}
  if(a.id===24){if(opt.vCross&&l.indexOf('cross')>-1&&T.BRK<=0&&a.YB<1)return 'cross'; // opción: jugador que usa el Golpe quebrantador a mano
   var vk=l.indexOf('ult')>-1?'ult':l[0]||null;return vk&&!(vk==='cross'&&T.BRK>0)?vk:null}
  if(a.id===25){if(l.indexOf('prov')>-1&&PV<=0&&!lyraSolo()&&a.hp/a.s.hp>.5&&al().some(function(x){return x.id!==25&&x.hp/x.s.hp<.5}))return 'prov';
   return l.indexOf('bless')>-1&&!lyraSolo()&&!al().every(function(x){return x.BF>1})?'bless':null}
  return null}
 function magicPick(a,rare,T){ // magia equipada que se puede lanzar ahora (comunes: media barra; raras: barra entera)
  var ms=(opt.magic&&opt.magic[a.id])||[],i,m;
  for(i=0;i<ms.length;i++){m=ms[i];var r=(m==='prisa'||m==='reflejos');if(r!==rare)continue;
   if(m==='relampago'||(m==='escudo'&&!al().some(function(x){return x.SH>0}))||(m==='hielo'&&T.ICE<=0)||(m==='foco'&&!al().some(function(x){return x.FT>0})&&!(opt.focOnce&&opt._fo))||(m==='prisa'&&!opt._mused)||(m==='reflejos'&&!al().some(function(x){return x.RFL>0})))return m}
  return null}
 var dt=.1;
 while(!done()&&t<limit){
  // carga barra amarilla siempre (también durante animaciones)
  al().forEach(function(a){a.YB=Math.min(a.ym,a.YB+dt/(P.CMDT[a.id]||24)*(a.HT>0?P.HASTE:1));if(a.HT>0)a.HT=Math.max(0,a.HT-dt);if(a.SH>0)a.SH=Math.max(0,a.SH-dt)});E.forEach(function(e){if(e.ICE>0)e.ICE=Math.max(0,e.ICE-dt)});
  E.forEach(function(e){if(e.hp>0&&!e.fury&&e.tr==='furia'&&e.hp<e.max*FURH)e.fury=true}); // Furia del Oso: bajo el 50 % de vida
  t+=dt/spd;
  var tcz=function(a){return dt/(300/a.s.vel)*(a.WEB>0?.5:1)}; // Telaraña: la barra del aliado enredado carga a la mitad
  var eStep=function(e){return dt/(300/(e.f.vel*(e.fury?FURV:1)))*(e.ICE>0?P.ICEM:1)};
  if(busy>0){busy-=dt; // 2026-12-01: las barras siguen llenándose mientras otro actúa (como en el juego); no sube la de quien actúa (ACT)
   al().forEach(function(a){if(ACT!==a.id)a.TGA+=tcz(a)});if(ACT!=='e')E.forEach(function(e){if(e.hp>0)e.tg+=eStep(e)});continue}
  var bi=null,bv=.9999;
  al().forEach(function(a){a.TGA+=tcz(a);if(a.TGA>bv){bv=a.TGA;bi=a}});
  E.forEach(function(e){if(e.hp>0)e.tg+=eStep(e)});
  var be=null,ev=bv;E.forEach(function(e){if(e.hp>0&&e.tg>ev){ev=e.tg;be=e}});
  if(be){ // turno de ese enemigo
   var e=be,ef=e.f;e.tg=0;ACT='e';
   var tot=0,ptx=1+((G.petB&&G.petB.t)||0);e.FB.forEach(function(b){tot+=b.d;b.t--});e.FB=e.FB.filter(function(b){return b.t>0});tot*=ptx; // pasiva de la Araña: más daño de sangrado y veneno
   if(e.FP>0){tot+=e.max*.03*(ef.b?.5:1)*ptx;e.FP--}
   dmg(e,tot);if(e.hp<=0)continue;
   if(e.BRK>0)e.BRK--;var pva=PV>0&&A[25]&&alive(A[25]);if(pva)PV--; // Provocar (Lyra, si la lleva equipada): el enemigo va a por ella y recibe un 30 % menos (PRRED)
   if(E.length===1&&ef.b&&ef.k===4){var rr=e.hp/e.max,nd=e.slam<1&&rr<=.5?1:e.slam<2&&rr<=.25?(e.slam?2:1):0;if(nd){e.slam=nd;al().forEach(function(x){x.hp=Math.max(0,x.hp-ef.hit*(e.FP>0?.9:1)*(1-x.red)*(x.SH>0?P.SHM:1)*(pva&&x.id===25?P.PRRED:1)*P.SLAMK)});var vv=al();if(vv.length)vv[Math.floor(Math.random()*vv.length)].STN=P.STUN;busy=3;continue}} // Caída del cielo + aturdido
   var L=al();var v=pva?A[25]:e.tr==='caza'&&(E.length>1||Math.random()<HUNT1)?L.slice().sort(function(a,b){return a.hp/a.s.hp-b.hp/b.s.hp})[0]:L[Math.floor(Math.random()*L.length)]; // Cazador (lobo): muerde al de menos vida; Provocar manda
   var d=ef.hit*(e.FP>0?.9:1)*(e.fury?FURA:1)*(1-v.red)*(v.SH>0?P.SHM:1)*(pva&&v.id===25?P.PRRED:1),dg=v.RFL>0;
   if(dg&&Math.random()<(opt.pd||0)){}else{var h0=v.hp;v.hp=Math.max(0,v.hp-d);var dd=h0-v.hp,vf=e.tr==='veneno';
    if(v.hp>0&&ef.poison&&(!v.PSN||(vf&&v.PSN<VENF))&&(vf||Math.random()<.4))v.PSN=vf?VENF:true; // Veneno fuerte (serpiente): siempre y pega ×1,5; el resto 40 %
    if(e.tr==='chupa'&&dd>0){var hb=null;E.forEach(function(o){if(o.hp>0&&(!hb||o.hp/o.max<hb.hp/hb.max))hb=o});if(hb&&hb.hp<hb.max)hb.hp+=Math.min(hb.max-hb.hp,dd*CHUPA)} // Chupasangre
    if(e.tr==='tela'&&v.hp>0)v.WEB=WEBN; // Telaraña
    if(v.hp<=0){v.PSN=false;v.WEB=0;if(v.id===25)PV=0}}
   team.forEach(function(i){if(A[i].RFL>0)A[i].RFL--});
   busy=.56+(dg?.7:0);continue}
  if(!bi)continue;
  var a=bi;a.TGA=0;ACT=a.id;if(a.WEB>0)a.WEB--; // Telaraña: cada turno suyo baja 1
  var T=tgt();
  var stunned=a.STN>0;
  if(a.PSN){a.hp=Math.max(1,a.hp-Math.max(1,Math.floor(a.s.hp*.07*(a.PSN>1?a.PSN:1))))}
  if(stunned){a.STN--;if(a.STN>0&&items.panacea>0&&a.YB>=P.itemBar){items.panacea--;used.panacea=(used.panacea||0)+1;a.YB-=P.itemBar;a.STN=0}busy=.42;continue}
  var act='atk',pk=null,ib=a.YB>=P.itemBar,h=hurtFrac(),dead=team.map(function(i){return A[i]}).filter(function(x){return x.hp<=0}),wb=null;
  al().forEach(function(x){if(!wb&&x.WEB>0)wb=x});
  // decisión del jugador (primero objetos y magias comunes, luego la barra entera: magia rara o habilidad automática)
  if(ib&&dead.length&&items.phoenix>0)act='phoenix';
  else if(ib&&h.m<(opt.curaAt||.55)&&((opt.magic&&opt.magic[a.id])||[]).indexOf('cura')>-1&&!(h.m<.15&&items.ultra>0)){act='magic';pk='cura'} // CURA (2026-12-04): magia común que no gasta objetos; el jugador la lanza en cuanto alguien baja del 55 % de vida (antes que la poción, que sale por debajo del 30 %); si alguien está casi muerto (<15 %) y hay poción ultra, se prefiere esa
  else if(ib&&h.m<(opt.potAt||.3)&&(items.ultra>0||items.potion>0||items.elixir>0))act='heal';
  else if(ib&&a.PSN&&a.hp/a.s.hp<.6&&(items.antidote>0||items.panacea>0))act='cure';
  else if(ib&&wb&&items.panacea>0)act='cureweb'; // 2026-12-05: la Panacea también quita la Telaraña (a un aliado enredado)
  else if(ib&&(pk=magicPick(a,false,T)))act='magic'; // magia COMÚN (media barra): se vuelve a lanzar cuando se acaba su efecto (Relámpago, en cuanto hay media barra)
  else if(ib&&!opt.idle){ // opt.idle = no se toca nada: sin habilidades (en el juego no salen solas con el combate automático apagado)
   if(a.YB>=1&&(pk=magicPick(a,true,T)))act='magic'; // las RARAS gastan la barra entera
   else if((pk=autoSkill(a,T))&&a.YB>=skCost(a.id,pk))act='skill'; else pk=null;
  }
  var dur=0;
  if(act==='phoenix'){items.phoenix--;used.phoenix=(used.phoenix||0)+1;a.YB=Math.max(0,a.YB-P.itemBar);var dd2=dead[0];dd2.hp=Math.ceil(dd2.s.hp*.3);dd2.TGA=0;dur=1}
  else if(act==='heal'){var k=h.m<.15&&items.ultra>0?'ultra':items.potion>0?'potion':items.ultra>0?'ultra':'elixir';items[k]--;used[k]=(used[k]||0)+1;a.YB=Math.max(0,a.YB-P.itemBar);var w=h.w;
   if(k==='potion')w.hp=Math.min(w.s.hp,w.hp+w.s.hp*.35*hmul);else if(k==='ultra')w.hp=Math.min(w.s.hp,w.hp+w.s.hp*.8*hmul);else{w.hp=w.s.hp;w.YB=w.ym}dur=1}
  else if(act==='cure'){var k2=items.antidote>0?'antidote':'panacea';items[k2]--;used[k2]=(used[k2]||0)+1;a.YB=Math.max(0,a.YB-P.itemBar);a.PSN=false;if(k2==='panacea')a.WEB=0;dur=1}
  else if(act==='cureweb'){items.panacea--;used.panacea=(used.panacea||0)+1;a.YB=Math.max(0,a.YB-P.itemBar);wb.WEB=0;dur=1}
  else if(act==='magic'){var m=pk;a.YB=Math.max(0,a.YB-((m==='prisa'||m==='reflejos')?1:P.itemBar)); // comunes = media barra, raras = entera (resta, no pone a 0: con segmentos extra sobra barra)
   if(m==='cura'){var w2=h.w;if(w2)w2.hp=Math.min(w2.s.hp,w2.hp+w2.s.hp*P.curaK*hmul)}
   if(m==='escudo')al().forEach(function(x){x.SH=P.shT});
   if(m==='relampago')dmg(T,a.s.atk*bm(a)*P.RLM); // ignora la defensa del enemigo
   if(m==='hielo')T.ICE=P.iceT;
   if(m==='foco')opt._fo=1;
   if(m==='foco')al().forEach(function(x){x.FT=P.focN+(x===a?1:0)}); // 3 turnos de cada personaje (el que lanza gasta este turno)
   if(m==='prisa')al().forEach(function(x){x.HT=P.prisaT});
   if(m==='reflejos')al().forEach(function(x){x.RFL=P.reflN});
   if(m==='prisa')opt._mused=1; // Prisa: una vez por combate (luego las barras van a habilidades)
   dur=1}
  else if(act==='skill'){a.YB=Math.max(0,a.YB-skCost(a.id,pk));
   var raw=a.s.atk*3*bm(a);
   if(pk==='bleed'){dmg(T,raw*(1-fr(a,T)));if(T.FB.length>=4)T.FB.shift();T.FB.push({t:3,d:raw*.5});dur=1.95}
   else if(pk==='venom'){dmg(T,raw*(1-fr(a,T)));T.FP=5;dur=1.95}
   else if(pk==='shadow'){dmg(T,raw*P.SHDM);dur=1.25} // Sombras: ×1,8 que IGNORA la defensa
   else if(pk==='ult'){dmg(T,a.s.atk*P.ULTM*bm(a)*(1-fr(a,T)));dur=4.45}
   else if(pk==='cross'){dmg(T,raw*P.XRM*(1-fr(a,T)));if(T.hp>0)T.BRK=P.BRT;dur=1.61} // Golpe quebrantador: la defensa del enemigo baja un 75 % (BRK = turnos enemigos que quedan)
   else if(pk==='bless'){al().forEach(function(x){x.BF=3+(x.id===25?1:0)});dur=2.25}
   else if(pk==='prov'){PV=P.PRT;dur=1.15}}
  else { // ataque normal
   var solo=a.id===25&&al().length===1;if(a.id===25){if(solo){dur=0}else if(h.m<.97){al().forEach(function(x){x.hp=Math.min(x.s.hp,x.hp+a.s.atk*P.LYK*(1+(a.s.sa||0)/100)*hmul)});dur=2.35}else{a.TGA=.55;dur=0}}
   else{var raw2=a.s.atk*3*bm(a),b2=raw2*(1-fr(a,T)),pre=0;
    var fo=a.FT>0;if(Math.random()*100<(fo?Math.max(P.focP,a.s.cr):a.s.cr)){pre=.43;if(Math.random()<(opt.pc||0))b2+=b2*.55*((a.s.cd+(fo?P.focCD:0))/100)}
    dmg(T,b2);dur=(a.id===26?1.33:.76)+pre}
  }
  if(a.BF>0)a.BF--;if(a.FT>0)a.FT--;
  busy=dur;
 }
 var win=!liveE().length,hp={},yb={};
 team.forEach(function(i){hp[i]=A[i].hp/A[i].s.hp;yb[i]=A[i].YB});
 if(win)t+=(f.b&&opt.newcp?4.2:1.8)/spd + (team.indexOf(24)>-1?0:0);
 return{win:win,t:t,hp:hp,yb:yb,used:used,poisoned:team.filter(function(i){return A[i].PSN})}
}
module.exports={P:P,defaults:defaults,setP:function(o){Object.assign(P,o)},resetP:function(){var d=defaults();Object.keys(P).forEach(function(k){delete P[k]});Object.assign(P,d)},
 lvM:lvM,clanK:clanK,bossAt:bossAt,cpAt:cpAt,lvOfStage:lvOfStage,foeOf:foeOf,foeStats:foeStats,foeGroup:foeGroup,grpOf:grpOf,grpEq:grpEq,grpR:grpR,GR:{GRPK:GRPK,HUNT1:HUNT1,GRPH:GRPH,GRPA:GRPA,GRPR:GRPR,GRPD:GRPD,GRPS:GRPS,TRAIT:TRAIT,CORAZA:CORAZA,CHUPA:CHUPA,VENF:VENF,WEBN:WEBN,FURH:FURH,FURA:FURA,FURV:FURV,AFK_BAT:AFK_BAT,AFK_JAB:AFK_JAB,AFK_OSO:AFK_OSO,AFK_VEN:AFK_VEN},st:st,fight:fight,dred:dred,eqZero:eqZero,zoneIx:zoneIx,CH:CH};
