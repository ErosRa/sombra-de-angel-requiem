// Copia fiel de las fórmulas de src/js/*.js (2026-11-29, ya con el equilibrio nuevo) para simular sin navegador.
'use strict';
var K=require('./datos.js').K; // tablas y números: salen del src/js/ REAL (ver datos.js); aquí solo quedan las FÓRMULAS
var P = {}; // parámetros modificables (para probar propuestas)
function defaults(){return {
 LVMAX:K('LVMAX'),HIT_REF:K('HIT_REF'),EHIT:K('EHIT'),LYK:K('LYK'),ULTM:K('ULTM'),SHDM:K('SHDM'),SHFLY:K('SHFLY'),QKM:K('QKM'),QKS:K('QKS'),XRM:K('XRM'),BRT:K('BRT'),BRKD:K('BRKD'),PRT:K('PRT'),PRRED:K('PRRED'),FLVMAX:K('FLVMAX'),AFK_SLOW:K('AFK_SLOW'),
 ehpHits:function(L){return 5+Math.min(L,30)/4},
 eAtkF:function(lv,b){return P.EHIT*lvM(lv)*((P.early&&P.early[lv])||1)*Math.min(1,(lv+P.eRampBase)/P.eRamp)*(b?1.1:1)*(1+.5*Math.min(1,Math.max(0,(lv-10)/20)))/3},
 bossHp:K('BHP'),bossLv:2,SLAMK:.6,STUN:3,eRamp:19,eRampBase:4,hHp:1.1,midA:K('MIDA'),midH:K('MIDH'),lateA:K('LATEA'),lateH:K('LATEH'),lateRamp:3,valA:1,valH:1,early:K('EARLY'),bossLvZ:K('BLVZ'),bossHpN:K('BHPN'),bossAtkN:K('BATKN'),nHp:K('NHP'),nAtk:K('NATK'),itemBar:K('IBAR'),dropMul:1,afkReal:true,afkPet:1,pity:true,prisaT:K('HASTE_T'),reflN:K('RFLN'),shT:K('SH_T'),SHM:K('SHM'),RLM:K('RLM'),curaK:K('MGCURA'),iceT:K('ICE_T'),ICEM:K('ICEM'),focN:K('FOC_N'),focP:K('FOC_P'),focCD:K('FOC_CD'), CMDT:K('CMDT'), HASTE:K('HASTE'),HASTE_T:K('HASTE_T'),MGRARE:K('MGRARE'),treePlan:null,
 XLC:K('XLC'),UPG:30,UPGB:1.127,CLK:K('CLK'),CLKB:K('CLKB'),PASOK:K('PASOK'),kLv:function(l){return 4.8+.4*l+(l>=30?P.XLC*(l-29)*(l-29):0)}, xpWin:function(L){return 10*L},
 petS:{lobo:K('PETS').lobo.s,jabali:K('PETS').jabali.s,alfa:K('PETS').alfa.s},
 petU:{n:[K('PETS').lobo.u,K('PETS').lobo.uh],b:[K('PETS').alfa.u,K('PETS').alfa.uh]}, PBASE:K('PBASE'),PB:{lobo:6,jabali:6,alfa:10},PSTEP:K('PSTEP'),
 FRP:K('FRP'),FRLV:K('FRLV'),GEMN:K('GEMN'),FCAP:K('FCAP'),
 DROPS:K('DROPS'),
 rew:function(n,b){return Math.ceil(10*Math.pow(1.08,n-1)*(b?8:1))},
 bossCry:function(n){return 2+Math.floor(n/10)},
}}
P=defaults();
var RB=K('RB'),RF=K('RF');
var CH={24:["Valerius",4,"D"],25:["Lyra",4,"H"],26:["Héroe",4,"D"]};
var CD0=K('CD0'),PC0=K('PC0'),VMIN=K('VMIN'),VMAX=K('VMAX'),RDEF=K('RDEF'),RVEL=K('RVEL');
var FDEF_N=K('FDEF_N'),FDEF_B=K('FDEF_B'),FVEL_N=K('FVEL_N'),FVEL_B=K('FVEL_B');
var SELVA=[5,6,1,7,8,9],FN_N=K('FN_N'),FN_B=K('FN_B'),CLN=K('CLN'),CLG=K('CLG'),CLJ=K('CLJ'); // nombres y etapas del Clan: salen del juego (clan_etapas.js)
function lvM(L){return Math.pow(1.1,L-1)}
function lvOfStage(n){return Math.min(P.FLVMAX,n<=30?n:n<=50?30+Math.ceil((n-30)/2):40+(n-50))}
function zoneIx(n){return n<=30?0:1}
function bossAt(n){return n>30?CLJ[n]!=null:n%10===0} // jefe cada 10 etapas; en el Clan, las de CLJ (src/js/ `bossAt`)
function cpAt(n){return n===5||K('CPORIN')[n]===1||bossAt(n)} // etapas que dan punto de control (las de Orin salen del juego)
// PASOS (src/js/pasos.js): en el simulador el paso N·s es la «etapa» N+s/100 (p. ej. 39.03); nunca es jefe.
var PASOS=K('PASOS');function spl(n){var N=Math.floor(n+1e-6);return[N,Math.round((n-N)*100)]}
function pasoGrp(n){var q=spl(n),g=q[1]&&PASOS[q[0]]&&PASOS[q[0]][q[1]-1];return g?g.slice().sort(function(a,b){return(b===6)-(a===6)}):null}
function foeOf(n){var pg=pasoGrp(n);if(pg){var q=spl(n);return{b:false,k:pg[0],lv:Math.min(P.FLVMAX,lvOfStage(q[0])),n:q[0],s:q[1],name:FN_N[pg[0]]}}
 var b=bossAt(n),z=zoneIx(n),k;
 if(z===0)k=b?(n>=30?4:n>=20?5:3):SELVA[Math.floor((n-1)/5)%SELVA.length];
 else k=b?(CLJ[n]||0):(CLN[n]||[0])[0];
 var lv=Math.min(P.FLVMAX,lvOfStage(n)+(b?(P.bossLvZ?P.bossLvZ[Math.min(z,P.bossLvZ.length-1)]:P.bossLv):0));
 return{b:b,k:k,lv:lv,n:n,name:b?FN_B[k]:FN_N[k]}}
function clanK(n){var T=P.CLK;if(!T||n<=10)return 1;var q=spl(n);if(q[1]&&P.PASOK[q[0]]&&P.PASOK[q[0]][q[1]-1])return P.PASOK[q[0]][q[1]-1];var ks=Object.keys(T).map(Number).sort(function(a,b){return a-b}),i,k=T[ks[ks.length-1]];for(i=1;i<ks.length;i++)if(n<=ks[i]){var a=ks[i-1],b=ks[i];k=T[a]+(T[b]-T[a])*(n-a)/(b-a);break}return k*(bossAt(n)&&P.CLKB?(P.CLKB[n]||1):1)} // FUERZA DEL CLAN (src/js/ `clanK`)
/* ---------- GRUPOS Y RASGOS (2026-12-05, fase E; copia de src/js/ `GRPS`/`grpOf`/`TRAIT`/`grpEq`; comprobar.js lo vigila) ---------- */
var GRPK=K('GRPK'),HUNT1=K('HUNT1'),GRPH=K('GRPH'),GRPA=K('GRPA'),GRPR=K('GRPR'),GRPD=K('GRPD'),GRPS=K('GRPS');
var TRAIT=K('TRAIT'),CORAZA=K('CORAZA'),CHUPA=K('CHUPA'),GRAVE=K('GRAVE'),VENF=K('VENF'),WEBN=K('WEBN'),FURH=K('FURH'),FURA=K('FURA'),FURV=K('FURV'),AFK_BAT=K('AFK_BAT'),AFK_JAB=K('AFK_JAB'),AFK_OSO=K('AFK_OSO'),AFK_VEN=K('AFK_VEN'),AFK_DIV=K('AFK_DIV'),AFK_CMP=K('AFK_CMP'),DIVH=K('DIVH'),DIVSZ=K('DIVSZ'),CMPA=K('CMPA'),CAMA=K('CAMA'),CAMN=K('CAMN'),CADP=K('CADP'),CADT=K('CADT'),CARP=K('CARP'),CART=K('CART'),CARM=K('CARM'),MUDH=K('MUDH'),MUDR=K('MUDR'),CONM=K('CONM'),CONT=K('CONT'),ERKR=K('ERKR'),ERKH=K('ERKH'),ERKV=K('ERKV'),ERKL=K('ERKL'),ERKM=K('ERKM'),ERKT=K('ERKT'),ERKD=K('ERKD'); // ERK*: jefe Erik (erik.js); // CAD*: rasgo Cadena; CAR*: jefe Carnicero (carnicero.js)
function grpOf(n){if(P.noGrp)return[];var pg=pasoGrp(n);if(pg)return pg.length>1?pg:[];var l=GRPS[n],f;if(n>30&&CLG[n])return CLG[n].slice();if(l)return l.slice().sort(function(a,b){return(b===6)-(a===6)});if(n>30&&CLN[n]&&CLN[n].length>1&&!foeOf(n).b)return CLN[n].slice();return[]}
function velN(k){return k>=100?velB(k-100):Math.max(VMIN,Math.min(VMAX,94*(FVEL_N[k]||1)))}
function velB(k){return Math.max(VMIN,Math.min(VMAX,94*(FVEL_B[k]||1)*1.14))} // jefe (copia de `foeVelOf`)
function grpEq(n){var g=grpOf(n),m=g.length,hh,aa,vb,cum=0,sum=0,h,a,o,f0=foeOf(n);if(m<2)return{h:!f0.b&&!f0.v&&TRAIT[f0.k]==='div'?AFK_DIV:1,a:1};hh=GRPH[m-1];aa=GRPA[m-1];vb=foeOf(n).b?velB(foeOf(n).k):velN(foeOf(n).k);
 o=g.map(function(k,i){return{k:k,i:i}}).sort(function(x,y){var p=function(k){return TRAIT[k]==="chupa"?2:TRAIT[k]==="coraza"?1:0};return p(y.k)-p(x.k)||x.i-y.i});
 o.forEach(function(e){cum+=hh;sum+=aa*velN(e.k)/vb*cum});
 h=m*hh;a=sum/h;h*=GRPK[n]||1;a*=GRPK[n]||1;
 if(g.some(function(k){return TRAIT[k]==="chupa"}))h*=AFK_BAT;if(g.some(function(k){return TRAIT[k]==="coraza"}))h*=AFK_JAB;
 h*=1+(AFK_DIV-1)*g.filter(function(k){return TRAIT[k]==="div"}).length/m;if(g.some(function(k){return TRAIT[k]==="compa"}))a*=AFK_CMP;
 if(g.some(function(k){return TRAIT[k]==="furia"}))a*=AFK_OSO;if(g.some(function(k){return TRAIT[k]==="veneno"||TRAIT[k]==="tela"}))a*=AFK_VEN;
 return{h:h,a:a}}
function grpR(n){var m=grpOf(n).length;return m?GRPR[m-1]:1}
function foeStats(n,nb){var f=foeOf(n),vn=n;n=Math.floor(n+1e-6);if(nb){f.b=false;f.lv=Math.min(P.FLVMAX,lvOfStage(n))} // nb: enemigo NORMAL de una etapa de jefe (escolta de Erik en la 60)
 
 f.max=P.HIT_REF*P.ehpHits(f.lv)*lvM(f.lv)*(f.b?P.bossHp*((P.bossHpN&&P.bossHpN[n])||1):P.nHp);
 f.hit=P.eAtkF(f.lv,f.b)*3*(f.b?1:P.nAtk);
 if(n>10&&!f.b){var w=Math.min(1,(n-10)/3),late=n>30;if(late&&P.lateRamp){var u=Math.min(1,(n-30)/P.lateRamp);f.hit*=P.midA+(P.lateA-P.midA)*u;f.max*=P.midH+(P.lateH-P.midH)*u}else{f.hit*=1+((late?P.lateA:P.midA)-1)*w;f.max*=1+((late?P.lateH:P.midH)-1)*w}} // dificultad extra a partir de la etapa 11 (ya hay 3 personajes); entra poco a poco
 var ck=clanK(vn);f.max*=ck;f.hit*=ck;if(f.b&&P.bossAtkN&&P.bossAtkN[n])f.hit*=P.bossAtkN[n];
 f.def=(f.b?FDEF_B[f.k]:FDEF_N[f.k])*(6+f.lv);
 f.vel=Math.max(VMIN,Math.min(VMAX,94*(f.b?(FVEL_B[f.k]||1)*1.14:FVEL_N[f.k]||1)));
 f.poison=(!f.b&&f.k===7)||(f.b&&(f.k===4||f.k===1)); // 2026-12-05: en la Selva solo envenena la serpiente (k7) (antes también murciélago k1 y araña k8); copia de `poisoners()`
 f.tr=f.b?'':(TRAIT[f.k]||''); // rasgo del enemigo normal (src/js/ `trOf`)
 return f}
function foeGroup(n){var f=foeStats(n),g=grpOf(n),m=g.length; // lista de enemigos del combate (1 si va solo), cada uno con sus números (src/js/ `foeList` + `eMaxOf`/`eAtkOf` con gh/ga)
 if(!m)return[f];return g.map(function(k){var bs=k>=100,fb=bs?f:(f.b?foeStats(n,1):f),e=Object.assign({},fb,{k:bs?k-100:k,name:bs?FN_B[k-100]:FN_N[k]});e.max=fb.max*GRPH[m-1]*(GRPK[n]||1);e.hit=fb.hit*GRPA[m-1]*(GRPK[n]||1);
  e.def=(bs?FDEF_B[k-100]:FDEF_N[k])*(6+fb.lv);e.vel=velN(k);e.poison=bs?(k-100===4||k-100===1):k===7;e.tr=bs?'':(TRAIT[k]||'');return e})}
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
function fight(G,n,opt){var hmul=1+((G.petB&&G.petB.r)||0); /* pasiva del Limo: curación recibida (copia de hmul() de src/js/) */
 var fl=foeGroup(n),f=fl[0],team=G.team.slice(),A={},t=0,used={},busy=0,ACT=null,PV=0,spd=opt.spd||1,limit=900,
  E=fl.map(function(q,i){return{f:q,hp:q.max,max:q.max,tg:-.3*i,ICE:0,FB:[],FP:0,BRK:0,slam:0,fury:false,tr:q.tr||'',cam:q.tr==='cam'?CAMN:0,sur:q.tr==='cam',dis:!!(q.b&&q.k===0),dt:0,mc:0,mu:0,cn:0,msk:!!(q.b&&q.k===2),ek:0}}),CMPN=0; // un objeto por enemigo (src/js/ `newE`); barras de turno escalonadas: el 2.º -.3 y el 3.º -.6
 team.forEach(function(id){var s=st(G,id);A[id]={id:id,s:s,hp:s.hp*((opt.hp&&opt.hp[id]!==undefined)?opt.hp[id]:1),TGA:Math.random()*.35,YB:(opt.yb&&opt.yb[id]!==undefined)?opt.yb[id]:.35,BF:0,HT:0,PSN:false,WEB:0,RFL:0,red:dred(s.def,f.lv),ym:1+.5*((G.trB&&G.trB[id])||TR0).seg}});
 var items=opt.items||{};
 function alive(a){return a.hp>0}
 function al(){return team.map(function(i){return A[i]}).filter(alive)}
 function liveE(){return E.filter(alive)}
 function bm(a){return a.BF>0?1.3:1}
 function hurtFrac(){var m=1,w=null;al().forEach(function(a){var r=a.hp/a.s.hp;if(r<m){m=r;w=a}});return{m:m,w:w}}
 function done(){return !liveE().length||!al().length}
 function cz(e){return e.tr!=='coraza'&&E.some(function(o){return o!==e&&o.hp>0&&o.tr==='coraza'})?CORAZA:1} // Coraza de la manada
 function dmg(e,x,dot){if(!dot&&e.cam>0){e.cam--;return}e.hp-=x*cz(e)*(e.msk?ERKR:1);if(e.hp<=0)fall(e);else if(e.msk&&e.hp<=e.max*ERKH){e.msk=false;e.dk=1} /* Máscara de Erik: -40 % de daño hasta el 50 % (sin contar críticos) */ if(e.hp<=0);else if(e.f.b&&e.f.k===1&&!e.mu&&e.hp<=e.max*MUDH){e.mu=1;e.hp=Math.min(e.max,e.hp+e.max*MUDR);e.ICE=0;e.FB=[];e.FP=0;e.BRK=0}} /* Muda de la Serpiente alfa (jefe 45) */ // golpe (el 1.º contra el camuflaje falla) o sangrado/veneno (dot)
 function fall(e){if(e.dead)return;e.dead=1;if(e.tr==='compa')CMPN++;if(e.tr==='div'&&!e.lm){var o=E.filter(function(q){return q!==e&&q.hp>0}).length,n=Math.max(1,Math.min(2,3-o)),i,q; // División (src/js/ `splitFoe`)
  for(i=0;i<n;i++){q=Object.assign({},e.f,{max:e.f.max*DIVH});E.push({f:q,hp:q.max,max:q.max,tg:0,ICE:0,FB:[],FP:0,BRK:0,slam:0,fury:false,tr:'',lm:1})}}}
 function tgt(){var best=null,pr=function(e){return e.tr==='chupa'?2:e.tr==='coraza'?1:0}; // objetivo automático (src/js/ `autoT`): murciélago > jabalí > el de menos vida (empate: el primero)
  E.forEach(function(e){if(e.hp>0&&(!best||pr(e)>pr(best)||(pr(e)===pr(best)&&e.hp<best.hp)))best=e});return best||E[0]}
 function fr(a,e){return dred(e.f.def*(e.BRK>0?1-P.BRKD:1),G.own[a.id].lv)} // defensa del enemigo (rota por el Golpe quebrantador: baja un 75 %)
 function eq(id){if(G.tq&&G.tq[id])return G.tq[id];return id===26?(opt.skill?[opt.skill]:[]):id===24?['ult']:id===25?(G.own[25].lv>=10?['bless','prov']:['bless']):[]} // habilidades EQUIPADAS (máx. 4); sin G.tq (scripts sueltos como magias.js) = lo que traía el juego antes del árbol
 function skCost(id,s){if(s==='quake')return 1.5;return(s==='cross'||s==='prov'||s==='heal'||s==='bleed'||s==='venom')?P.itemBar:1} // Golpe quebrantador, Provocar, sangrado y veneno: 1 segmento; el resto, la barra entera
 function lyraSolo(){return !al().some(function(x){return x.id!==25})}
 function autoSkill(a,T){ // lo que lanzaría el combate AUTOMÁTICO «Inteligente» del juego (auPick/auCan/kKey/vKey/lKey)
  var l=eq(a.id),i;
  if(a.id===26){var o=f.b?['venom','shadow','bleed']:['bleed','shadow','venom'];o=o.filter(function(k){return l.indexOf(k)>-1});
   for(i=0;i<o.length;i++)if(!(o[i]==='venom'&&T.FP>1))return o[i];return null}
  if(a.id===24){if(l.indexOf('quake')>-1&&a.ym>=1.5&&E.filter(function(e){return e.hp>0&&!((e.f.k===1&&!e.f.b)||(e.f.k===6&&e.f.b))}).length>=2)return a.YB>=1.5?'quake':null; // Inteligente: con 2+ terrestres espera a los 3 segmentos
   if(opt.vCross&&l.indexOf('cross')>-1&&T.BRK<=0&&a.YB<1)return 'cross'; // opción: jugador que usa el Golpe quebrantador a mano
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
  var eStep=function(e){return dt/(300/(e.f.vel*(e.fury?FURV:1)*(e.f.b&&e.f.k===2&&!e.msk?ERKV:1)))*(e.ICE>0?P.ICEM:1)};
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
   dmg(e,tot,true);if(e.hp<=0)continue;
   if(e.BRK>0)e.BRK--;var pva=PV>0&&A[25]&&alive(A[25]);if(pva)PV--; // Provocar (Lyra, si la lleva equipada): el enemigo va a por ella y recibe un 30 % menos (PRRED)
   if(e.dis){if(e.hp>e.max*(1-CARP)&&e.dt<CART){e.dt++;busy=.9;continue}e.dis=false;e.sur=true} // Disfraz del Carnicero: no ataca hasta perder el 15 % o 2 turnos; luego su 1.er golpe es por sorpresa
   if(E.length===1&&ef.b&&ef.k===4){var rr=e.hp/e.max,nd=e.slam<1&&rr<=.5?1:e.slam<2&&rr<=.25?(e.slam?2:1):0;if(nd){e.slam=nd;al().forEach(function(x){x.hp=Math.max(0,x.hp-ef.hit*(e.FP>0?.9:1)*(1-x.red)*(x.SH>0?P.SHM:1)*(pva&&x.id===25?P.PRRED:1)*P.SLAMK)});var vv=al();if(vv.length)vv[Math.floor(Math.random()*vv.length)].STN=P.STUN;busy=3;continue}} // Caída del cielo + aturdido
   var L=al();var v=pva?A[25]:e.tr==='caza'&&(E.length>1||Math.random()<HUNT1)?L.slice().sort(function(a,b){return a.hp/a.s.hp-b.hp/b.s.hp})[0]:L[Math.floor(Math.random()*L.length)]; // Cazador (lobo): muerde al de menos vida; Provocar manda
   var d=ef.hit*(e.FP>0?.9:1)*(e.fury?FURA:1)*(e.tr==='compa'?1+CMPA*CMPN:1)*(e.sur?CAMA:1)*(1-v.red)*(v.SH>0?P.SHM:1)*(pva&&v.id===25?P.PRRED:1),dg=v.RFL>0;
   if(e.dk){e.dk=0;al().forEach(function(x){x.DT=ERKD});busy=1.2;continue} // El poder de la oscuridad: cada aliado vivo muere en ERKD turnos suyos
   var erk=ef.b&&ef.k===2,tajo=erk&&++e.ek%ERKM===0; /* Erik: Tajo en X (×1,5 al de más vida, envenena) cada ERKM; si no, Lanza (ERKL al objetivo y al de al lado) */
   if(tajo&&!pva){v=L.slice().sort(function(a,b){return b.hp-a.hp})[0];d=ef.hit*ERKT*(1-v.red)*(v.SH>0?P.SHM:1)}else if(erk)d*=ERKL;
   var cs=ef.b&&ef.k===1&&++e.cn%CONM===0; // Constricción de la Serpiente alfa: cada CONM-ésimo ataque aturde si acierta
   if(dg&&Math.random()<(opt.pd||0)){}else{var h0=v.hp;v.hp=Math.max(0,v.hp-d);var dd=h0-v.hp,vf=e.tr==='veneno'||(ef.b&&ef.k===1);
    if(v.hp>0&&ef.poison&&(!v.PSN||(vf&&v.PSN<VENF))&&(vf||Math.random()<.4))v.PSN=vf?VENF:true; // Veneno fuerte (serpiente): siempre y pega ×1,5; el resto 40 %
    if(e.tr==='chupa'&&dd>0){var hb=null;E.forEach(function(o){if(o.hp>0&&(!hb||o.hp/o.max<hb.hp/hb.max))hb=o});if(hb&&hb.hp<hb.max)hb.hp+=Math.min(hb.max-hb.hp,hb.max*CHUPA*(hb.FB.length?GRAVE:1))} // Chupasangre
    if(e.tr==='tela'&&v.hp>0)v.WEB=WEBN; // Telaraña
    if(e.tr==='cadena'&&v.hp>0&&!(v.STN>0)&&Math.random()<CADP)v.STN=CADT; // Cadena: aturde
    if(cs&&v.hp>0)v.STN=Math.max(v.STN||0,CONT);
    if(tajo&&v.hp>0&&!v.PSN)v.PSN=true;
    if(erk&&!tajo&&L.length>1){var nb=L[(L.indexOf(v)+1)%L.length];nb.hp=Math.max(0,nb.hp-ef.hit*ERKL*(1-nb.red)*(nb.SH>0?P.SHM:1));if(nb.hp<=0){nb.PSN=false;nb.WEB=0;if(nb.id===25)PV=0}}
    if(v.hp<=0){v.PSN=false;v.WEB=0;if(v.id===25)PV=0}}
   if(ef.b&&ef.k===0&&++e.mc%CARM===0&&v.hp>0&&!(dg&&Math.random()<(opt.pd||0))){v.hp=Math.max(0,v.hp-d/(e.sur?CAMA:1));if(v.hp<=0){v.PSN=false;v.WEB=0;if(v.id===25)PV=0}} // Machetazo: 2.º golpe seguido
   e.sur=false;team.forEach(function(i){if(A[i].RFL>0)A[i].RFL--});
   busy=.56+(dg?.7:0);continue}
  if(!bi)continue;
  var a=bi;a.TGA=0;ACT=a.id;if(a.DT>0&&--a.DT===0){a.hp=0;a.PSN=false;a.WEB=0;a.DX=1;if(a.id===25)PV=0;busy=.42;continue} if(a.WEB>0)a.WEB--; // Telaraña: cada turno suyo baja 1
  var T=tgt();
  var stunned=a.STN>0;
  if(a.PSN){a.hp=Math.max(1,a.hp-Math.max(1,Math.floor(a.s.hp*.07*(a.PSN>1?a.PSN:1))))}
  if(stunned){a.STN--;if(a.STN>0&&items.panacea>0&&a.YB>=P.itemBar){items.panacea--;used.panacea=(used.panacea||0)+1;a.YB-=P.itemBar;a.STN=0}busy=.42;continue}
  var act='atk',pk=null,ib=a.YB>=P.itemBar,h=hurtFrac(),dead=team.map(function(i){return A[i]}).filter(function(x){return x.hp<=0&&!x.DX}),wb=null;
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
  else if(act==='cure'){var k2=items.antidote>0?'antidote':'panacea';items[k2]--;used[k2]=(used[k2]||0)+1;a.YB=Math.max(0,a.YB-P.itemBar);a.PSN=false;if(k2==='panacea')al().forEach(function(x){x.PSN=false;x.WEB=0;x.STN=0});dur=1}
  else if(act==='cureweb'){items.panacea--;used.panacea=(used.panacea||0)+1;a.YB=Math.max(0,a.YB-P.itemBar);al().forEach(function(x){x.PSN=false;x.WEB=0;x.STN=0});dur=1}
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
   else if(pk==='shadow'){dmg(T,raw*P.SHDM*((T.f.k===1&&!T.f.b)||(T.f.k===6&&T.f.b)?P.SHFLY:1));dur=1.7} // Sombras: ×3 que IGNORA la defensa (el doble a voladores)
   else if(pk==='quake'){E.forEach(function(e){if(e.hp>0&&!((e.f.k===1&&!e.f.b)||(e.f.k===6&&e.f.b))){dmg(e,raw*P.QKM*(1-fr(a,e)));e.tg-=P.QKS}});dur=2.35} // Espada sísmica: a cada enemigo terrestre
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
module.exports={PASOS:PASOS,P:P,defaults:defaults,setP:function(o){Object.assign(P,o)},resetP:function(){var d=defaults();Object.keys(P).forEach(function(k){delete P[k]});Object.assign(P,d)},
 lvM:lvM,clanK:clanK,bossAt:bossAt,cpAt:cpAt,lvOfStage:lvOfStage,foeOf:foeOf,foeStats:foeStats,foeGroup:foeGroup,grpOf:grpOf,grpEq:grpEq,grpR:grpR,GR:{GRPK:GRPK,HUNT1:HUNT1,GRPH:GRPH,GRPA:GRPA,GRPR:GRPR,GRPD:GRPD,GRPS:GRPS,CLN:CLN,CLG:CLG,CLJ:CLJ,FN_N:FN_N,FN_B:FN_B,TRAIT:TRAIT,CORAZA:CORAZA,CHUPA:CHUPA,GRAVE:GRAVE,VENF:VENF,WEBN:WEBN,FURH:FURH,FURA:FURA,FURV:FURV,AFK_BAT:AFK_BAT,AFK_JAB:AFK_JAB,AFK_OSO:AFK_OSO,AFK_VEN:AFK_VEN,AFK_DIV:AFK_DIV,AFK_CMP:AFK_CMP,DIVH:DIVH,DIVSZ:DIVSZ,CMPA:CMPA,CAMA:CAMA,CAMN:CAMN,CADP:CADP,CADT:CADT,CARP:CARP,CART:CART,CARM:CARM,MUDH:MUDH,MUDR:MUDR,CONM:CONM,CONT:CONT,ERKR:ERKR,ERKH:ERKH,ERKV:ERKV,ERKL:ERKL,ERKM:ERKM,ERKT:ERKT,ERKD:ERKD},st:st,fight:fight,dred:dred,eqZero:eqZero,zoneIx:zoneIx,CH:CH};
