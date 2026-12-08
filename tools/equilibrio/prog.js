// Simulación de una partida completa de un jugador "normal" (copia de las reglas de src/js/).
'use strict';
var C=require('./core.js'),P=C.P,T=require('./tree.js'),K=require('./datos.js').K; // tablas y números: del src/js/ REAL (datos.js); aquí solo FÓRMULAS
/* ---------- EQUIPO (copia de src/js/) ---------- */
var NST=K('NST'),LREF=30,SLF=K('SLF'),SLP=K('SLP'),FLAT=K('FLAT'),PCT=K('PCT'),RNDF=.5,RP=K('RP');
/* PIEZAS Y RECETAS: salen de EQ y RCP del juego (la madera ya viene dentro de las recetas). Pieza del simulador = [tipo, rareza, nivel, 1 si es suelta/de misión]; los bastones son tipo «baston». */
var EQ={},QT=K('QT'),RCP=K('RCP');
(function(g){Object.keys(g).forEach(function(k){var a=g[k];EQ[k]=[/^baston_/.test(k)?'baston':a[1],a[3],a[4],a[5]?1:0]})})(K('EQ'));
/* Nivel máximo por rareza (copia de src/js/): lo fabricado nace en el mínimo; lo demás se queda dentro del rango. */
var RLV=K('RLV'),CRAFTED={};
// PIEZAS SUELTAS POR LOS ENEMIGOS (copia de src/js/ `PZD`/`PZB`/`pzDrops`, 2026-12-04): verde .3 % y azul .06 % en la Selva, morada .05 % en el Clan, jefes ×2 (`PZB`); nacen en el nivel mínimo de su rareza. El juego exige `S.unl.eqp` (primera misión de Orin entregada, etapa 8): aquí `G.best>=8`.
var PZD=K('PZD'),PZB=K('PZB'),PZTY=['arma','baston','casco','peto','piernas','botas','guantes','anillo','colgante','pendientes'];
function pzId(r){var t=PZTY[Math.floor(Math.random()*PZTY.length)];return t==='baston'?'baston_dr'+r:'dr'+r+'_'+t}
function pzDrop(G,f,k,mul){if(G.best<8||f.v)return;(PZD[C.zoneIx(f.n)]||[]).forEach(function(d){var p=d[1]*(f.b?PZB:1)*(mul||1),c=k===1?(Math.random()<p?1:0):binom(k,p),i;for(i=0;i<c;i++)G.bag.push(rollPiece(pzId(d[0])))})}
RCP.forEach(function(r){CRAFTED[r[0]]=1});
Object.keys(EQ).forEach(function(k){var e=EQ[k],r=RLV[e[1]],q=e[3];e[2]=!q&&CRAFTED[k]?r[0]:Math.min(r[1],Math.max(r[0],e[2]))});
var MD=K('MD'),ZD=K('ZD'); // botín por enemigo y piedras: del juego
/* Subir de nivel las piezas equipadas con piedras y oro (copia de src/js/) */
function upgrade(G){var did=true,n=0; /* 2026-12-02: sube también las piezas de Valerius y Lyra, pero Kuro primero (usa lo que sobra) */
 function maps(){return[G.eq].concat(Object.keys(G.eqs).map(function(i){return G.eqs[i]}))}
 while(did&&n++<200){did=false;var low=null,lm=null,ls=null;
  maps().some(function(m){SLOTS.forEach(function(s){var p=m[s];if(p&&p.l<RLV[p.r][1]&&(!low||p.l<low.l)){low=p;lm=m;ls=s}});return !!low});
  if(!low)break;var uc=upCost(low.l),cs=uc.s,cg=uc.g;if((G.mats.piedra_mejora||0)<cs||G.gil<cg)break;G.mats.piedra_mejora-=cs;G.gil-=cg;ac(G,"stUp",cs);ac(G,"gilUp",cg);ac(G,"ups",1);lm[ls]={t:low.t,ty:low.ty,r:low.r,l:low.l+1,s:[[low.s[0][0],fixedVal(low.t,low.l+1)]].concat(low.s.slice(1))}; /* la stat fija sube con el nivel (src/js/ `pstats`) */did=true}
 G.eqb=eqBonusOf(SLOTS.map(function(s){return G.eq[s]}));Object.keys(G.eqs).forEach(function(i){G.eqbs[i]=eqBonusOf(SLOTS.map(function(s){return G.eqs[i][s]}))})}
function stoneL(l){return Math.round(1+.1*l+8*Math.pow(l/50,6))}
function upCost(l){return{s:stoneL(l),g:Math.round(P.UPG*Math.pow(P.UPGB,l))}} // piedras y oro de subir una pieza del nivel l al l+1 (src/js/ `upCost`)
function lvF(l){return l<LREF?l/LREF:Math.pow(1.1,l-LREF)}
function fixedVal(t,l){var e=EQ[t];return Math.max(1,Math.round(FLAT[SLF[e[0]]][e[1]]*lvF(l)))}
function statRange(k,r,l){var p=PCT[k];if(p){var x=p[r]||p[2];return[x[0],x[1]]}var mx=FLAT[k][r]*RNDF;return[Math.max(1,Math.round(mx*.7)),Math.max(1,Math.round(mx))]}
function sPool(ty){var f=SLF[ty],a=SLP[ty].slice();if(a.indexOf(f)<0)a.push(f);return a}
function slotQ(ty){var pool=sPool(ty),q={},tot=0,cs=pool.filter(function(k){return!RP[k]});pool.forEach(function(k){if(RP[k]){q[k]=RP[k];tot+=RP[k]}});cs.forEach(function(k){q[k]=(1-tot)/cs.length});return q}
function pickStats(ty,m){var q=slotQ(ty),ks=Object.keys(q),out=[],i,j,x;for(i=0;i<m;i++){x=Math.random();for(j=0;j<ks.length-1;j++){x-=q[ks[j]];if(x<0)break}out.push(ks[j])}return out}
function rollPiece(t){var e=EQ[t],r=e[1],ty=e[0],l=e[2];var s=pickStats(ty,NST[r]-1).map(function(k){var g=statRange(k,r,l);return[k,Math.round(g[0]+Math.random()*(g[1]-g[0]))]});return{t:t,ty:ty,r:r,l:l,s:[[SLF[ty],fixedVal(t,l)]].concat(s)}}
function eqBonusOf(list){var o=C.eqZero();list.forEach(function(p){if(!p)return;p.s.forEach(function(x){var q=x[0],v=x[1];if(q==="a")o.fa+=v;else if(q==="h")o.fh+=v;else if(q==="pa")o.a+=v/100;else if(q==="ph")o.h+=v/100;else if(q==="d")o.d+=v;else if(q==="v")o.v+=v;else if(q==="c")o.c+=v;else if(q==="pc")o.pc+=v;else if(q==="sa")o.sa+=v})});return o}
var SLOTS=["arma","casco","peto","piernas","botas","guantes","anillo1","anillo2","colgante","pendientes"];
function slotTy(s){return s.indexOf("anillo")===0?"anillo":s}
/* ---------- MASCOTAS ---------- */
var PETS={};/* p = códigos de pasiva (a ataque, h vida, d defensa, v velocidad, c prob. crítico en puntos, t daño de veneno/sangrado); w = pesos (2026-12-01, igual que PETS del juego); g = orden de subestadísticas */
(function(g){Object.keys(g).forEach(function(k){var a=g[k],big=a.u===P.petU.b[0]?1:0; /* pet grande (de jefe) = sube más por nivel; pasivas, pesos y subestadísticas: del juego */
 PETS[k]={p:a.p,w:a.pw||(a.p.length>1?[1,.5]:[1]),g:a.g,b:big};P.petS[k]=a.s;P.PB[k]=a.pb})})(K('PETS'));
function enKey(f){var k=f.k;return f.b?(k===0?"carnicero":k===1?"serpiente_alfa":k===2?"erik":k===3?"alfa":k===4?"bestia":k===5?"jabali_alfa":k===6?"murcielago_alfa":null):(k===5||k===2)?"lobo":k===6?"jabali":k===1?"murcielago":k===7?"serpiente":k===8?"arana":k===9?"oso":k===0?"limo":k===10?"recluta":k===3?"shinobi":k===4?"kusarigama":null}
function petStars(k,n){var s=0;P.petS[k].forEach(function(v){if(n>=v)s++});return s}
function petPct(s,k){return s>0?(k?P.PB[k]:P.PBASE)+P.PSTEP*(s-1):0}
function petN(o){var l=o.lv;return 1+(l>=10)+(l>=20)+(l>=30)}

function newGame(o){o=o||{};return{own:{26:{lv:1,xp:0}},team:[26],eqb:C.eqZero(),eqs:{},eqbs:{},petB:{a:0,h:0},petSub:{a:0,h:0},
 stage:1,best:0,items:{potion:3,ultra:1,panacea:1,elixir:1,antidote:2,phoenix:1},gil:350,cry:3,mats:{wood:0,ore:0},bag:[],eq:{},
 pets:{},petEq:"",farm:{lv:{wood:1,ore:1},xp:{wood:0,ore:0},job:null,store:0,acc:0},gems:[],mg:{},tr:{26:[],24:[],25:[]},tq:{26:[],24:[],25:[]},trB:{},itd:{d:-1,g:{},b:{}},merD:-1,merC:0,q:{},met:false,skill:null,skillPref:o.skill||'bleed',
 clock:0,active:0,log:[],stageInfo:{},kills:0,wipes:0,npc:false,eqq:[]}}
function cp(G){for(var n=G.best;n>0;n--)if(C.cpAt(n))return n;return 0}
function lvMax(G){return Math.max(1,Math.min(P.LVMAX,C.lvOfStage(G.best)+(P.capX||0)))}
function xpNeed(l){return Math.round(P.kLv(l)*P.xpWin(l))}
function xpFor(lv,Le,m){var d=Le-lv;return P.xpWin(Le)*m*(d>=0?Math.min(1.5,1+.1*d):Math.max(.05,1+.15*d))}
function addXp(G,id,x){var o=G.own[id],mx=lvMax(G);if(o.lv>=mx){o.xp=0;return}o.xp+=x;while(o.lv<mx&&o.xp>=xpNeed(o.lv)){o.xp-=xpNeed(o.lv);o.lv++}if(o.lv>=mx)o.xp=0}
function fightTeam(G){return G.team.filter(function(i){return !(i===26&&G.farm.job)})}
function giveXp(G,f,k,tm){var m=f.b?3:1;(tm||fightTeam(G)).forEach(function(id){var t=xpFor(G.own[id].lv,f.lv,m)*k;addXp(G,id,Math.round(t))}); // k puede ser decimal (premio de grupo ×1,25/×1,5)
 petXp(G,f,m,k)}
function petXp(G,f,m,k){var key=G.petEq,o=G.pets[key];if(!o||!petStars(key,o.n))return;if(o.lv>=P.LVMAX)return;
 var d=f.lv-o.lv,t=P.xpWin(f.lv)*m*k*(d>=0?Math.min(1.5,1+.1*d):Math.max(.05,1+.15*d));o.xp+=Math.round(t);while(o.lv<P.LVMAX&&o.xp>=xpNeed(o.lv)){o.xp-=xpNeed(o.lv);o.lv++}}
function petKill(G,f,n,afk){var key=enKey(f);if(!key)return;if(afk)n=Math.floor(n*P.afkPet);var o=G.pets[key]||(G.pets[key]={n:0,lv:1,xp:0});o.n+=n;petRecalc(G)}
function petRecalc(G){var best="",bv=-1;Object.keys(G.pets).forEach(function(k){var s=petStars(k,G.pets[k].n);if(!s)return;var v=petPct(s,k)+(PETS[k].p.indexOf("a")>-1?.5:0);if(v>bv){bv=v;best=k}});
 if(best&&best!==G.petEq){G.petEq=best}
 var a=0,h=0;Object.keys(G.pets).forEach(function(k){var o=G.pets[k];if(!petStars(k,o.n))return;var u=PETS[k].b?P.petU.b:P.petU.n;for(var i=0;i<petN(o);i++){if(PETS[k].g[i]==="a")a+=u[0];else h+=u[1]}});
 G.petSub={a:a,h:h};var pb={a:0,h:0,d:0,v:0,c:0,t:0,r:0,x:0,k:0,s:0};if(G.petEq){var v=petPct(petStars(G.petEq,G.pets[G.petEq].n),G.petEq)/100;PETS[G.petEq].p.split("").forEach(function(c,i){pb[c]+=Math.round(v*PETS[G.petEq].w[i]*1000)/1000})}G.petB=pb}
/* ---------- BOTÍN ---------- */
function matDrops(f){var l=(f.b?MD.b:MD.n)[f.k]||[];return C.zoneIx(f.n)>=1?l.concat(f.b?ZD.b:ZD.n):l}
/* SUERTE GARANTIZADA (copia de src/js/ `matRoll`): material con prob. base < PITY_P suma PITY_ST por cada intento fallido */
var PITY_P=K('PITY_P'),PITY_ST=K('PITY_ST'),PITY_MAX=K('PITY_MAX');
function matRoll(G,id,base,mul){if(base>=PITY_P)return Math.random()<base*mul;var b=G.bpity||(G.bpity={}),f=b[id]||0,hit=Math.random()<Math.min(PITY_MAX,base*mul+PITY_ST*f);if(hit)delete b[id];else b[id]=f+1;return hit}
/* METALES Y MADERAS NOBLES (copia de src/js/nobles.js `nobleRoll`): al recoger el farmeo salen vetas según el nivel de oficio. No se simula el refinado (solo es red de seguridad). */
var NOB=K('NOB'),NOBS={};Object.keys(NOB).forEach(function(j){NOB[j].forEach(function(v){NOBS[v[0]]=[j,v[1],v[2]]})});
function nobleRoll(G,j,n,lv){(NOB[j]||[]).forEach(function(v){if(lv<v[1])return;var c=binom(n,v[2]/100);if(c>0)addMat(G,v[0],c)})}
function addMat(G,k,n){G.mats[k]=(G.mats[k]||0)+n;if(k==="piedra_mejora")ac(G,"stGot",n)}
/* CONTABILIDAD PARA EL ESTUDIO (2026-12-02): G.ac guarda oro y piedras ganados/gastados por fuente (no cambia nada del juego) */
function ac(G,k,v){var a=G.ac||(G.ac={});a[k]=(a[k]||0)+v}
/* LÍMITES DIARIOS DE OBJETOS (copia de src/js/ `ITLIM`, 2026-12-01): [botín al día, compra a Daren al día]; se renuevan a medianoche (día = clock/86400) */
var ITLIM=K('ITLIM');
function itDay(G){var d=Math.floor(G.clock/86400);if(!G.itd||G.itd.d!==d)G.itd={d:d,g:{},b:{}};return G.itd}
function itDropLeft(G,k){return Math.max(0,ITLIM[k][0]-(itDay(G).g[k]||0))}
function itBuyLeft(G,k){return Math.max(0,ITLIM[k][1]-(itDay(G).b[k]||0))}
function itGot(G,k){G.items[k]++;var o=itDay(G);o.g[k]=(o.g[k]||0)+1}
function dropWin(G,f,first,sh,sd){sh=sh||1;sd=sd||1; // sh/sd (2026-12-05): parte del premio de cada enemigo de un grupo (`SH()` = GRPR/n) y probabilidad de sus materiales (`SD()` = GRPD)
 if(first)addMat(G,"piedra_mejora",1); // 1ª victoria contra un jefe: piedra segura
 P.DROPS.forEach(function(d){if(Math.random()<d[1]*P.dropMul*(f.b?3:1)*sh&&itDropLeft(G,d[0])>0){itGot(G,d[0]);f._got=1}});if(f.b&&!f._got&&itDropLeft(G,"ultra")>0)itGot(G,"ultra");
 matDrops(f).forEach(function(d){if(matRoll(G,d[0],d[1],sd))addMat(G,d[0],1)});pzDrop(G,f,1,sh)}
function binom(k,p){if(k<=60){var n=0;for(var i=0;i<k;i++)if(Math.random()<p)n++;return n}var g=Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());return Math.max(0,Math.round(k*p+Math.sqrt(k*p*(1-p))*g))}
/* ---------- MISIONES DE ORIN ---------- */
var QS=K('QS').filter(function(q){return /^err/.test(q.id)}); // las 6 misiones de Orin (err1-err6), tal como están en el juego
var SLE=["arma","casco","peto","piernas","botas","guantes","anillo","anillo","colgante","pendientes"];
function qPick(G,tier,n){var g=G.eqq,out=[];for(var i=0;i<n;i++){var free=SLE.slice(),ty;g.forEach(function(h){var ix=free.indexOf(h.t);if(ix>-1)free.splice(ix,1)});
 if(free.length)ty=free[Math.floor(Math.random()*free.length)];else{var low=Math.min.apply(null,g.map(function(h){return h.k})),m=g.filter(function(h){return h.k===low}),pk=m[Math.floor(Math.random()*m.length)];ty=pk.t;g.splice(g.indexOf(pk),1)}
 g.push({t:ty,k:tier});out.push(ty)}return out}
function qCur(G){for(var i=0;i<QS.length;i++){var o=G.q[QS[i].id];if(!o||o.st<3)return{q:QS[i],o:o,i:i}}return null}
var QMS=K('QMS');
function qCount(G,n,k){var c=qCur(G);if(c&&c.o&&c.o.st===1&&C.zoneIx(n)===0&&n>=(QMS[c.q.id]||0)){c.o.n+=k;if(c.o.n>=c.q.goal)c.o.st=2}}
function orinMeet(G,n){ // en una pelea en la etapa n: ¿Orin aparece y hace algo?
 if(!G.met){if(n===5){G.met=true;G.q.err1={st:1,n:0};note(G,"conoce a Orin");return true}return false}
 var c=qCur(G);if(!c)return false;
 if(c.o&&c.o.st===2&&n===c.q.dv){c.o.st=3;G.gil+=0;G.cry+=c.q.cry;qPick(G,c.q.tier,c.q.pcs).forEach(function(ty){G.bag.push(rollPiece("q"+c.q.tier+"_"+ty))});
  var nx=QS[c.i+1];if(nx)G.q[nx.id]={st:1,n:0};note(G,"entrega "+c.q.id);equipBest(G);return true}
 return false}
/* ---------- PUNTUACIÓN Y EQUIPAR ---------- */
function heroScore(G,eqb){var save=G.eqb;G.eqb=eqb;var s=C.st(G,26);G.eqb=save;var L=C.lvOfStage(G.best+1);
 var atk=s.atk*(1+s.cr/100*.6*.55*s.cd/100)*(s.vel/115),ehp=s.hp/(1-C.dred(s.def,L));return atk*ehp}
/* EQUIPO PARA TODOS (2026-12-02, copia de src/js/ «EQUIPO POR PERSONAJE»): piezas COMPARTIDAS; Kuro elige primero (como antes), luego Valerius (espadas, como Kuro) y Lyra (bastón) con lo que sobra. Valerius puntúa como el héroe; Lyra por vida, defensa, velocidad y sanación (no crítica). Lyra recibe gratis un Bastón de entrenamiento al desbloquearla (`giveStaff`). */
function slotOk(id,s,p){var ty=slotTy(s);return ty==="arma"?p.ty===(id===25?"baston":"arma"):p.ty===ty}
function charScore(G,id,eqb){var sv=id===26?G.eqb:G.eqbs[id];if(id===26)G.eqb=eqb;else G.eqbs[id]=eqb;var s=C.st(G,id);if(id===26)G.eqb=sv;else G.eqbs[id]=sv;var L=C.lvOfStage(G.best+1),ehp=s.hp/(1-C.dred(s.def,L));
 return id===25?s.atk*(1+s.sa/100)*ehp*(s.vel/115):s.atk*(1+s.cr/100*.6*.55*s.cd/100)*(s.vel/115)*ehp}
function giveStaff(G){if(!G.own[25])return;var has=G.bag.some(function(p){return p.ty==="baston"})||Object.keys(G.eqs).some(function(i){return SLOTS.some(function(s){var p=G.eqs[i][s];return p&&p.ty==="baston"})});if(!has)G.bag.push(rollPiece("baston_ent"))}
function equipBest(G){ // greedy: por cada hueco, la pieza que más sube la puntuación (primero Kuro, luego Valerius y Lyra con lo que sobra)
 giveStaff(G);
 var pool=G.bag.concat(SLOTS.map(function(s){return G.eq[s]}).filter(Boolean));Object.keys(G.eqs).forEach(function(i){SLOTS.forEach(function(s){if(G.eqs[i][s])pool.push(G.eqs[i][s])})});
 var taken=[],maps={};
 [26,24,25].forEach(function(id){if(!G.own[id])return;var eq={};
  for(var pass=0;pass<2;pass++)SLOTS.forEach(function(s){var best=eq[s]||null,bs=-1;
   pool.forEach(function(p){if(!slotOk(id,s,p)||taken.indexOf(p)>-1)return;var used=SLOTS.some(function(z){return z!==s&&eq[z]===p});if(used)return;var tmp=Object.assign({},eq);tmp[s]=p;var sc=charScore(G,id,eqBonusOf(SLOTS.map(function(z){return tmp[z]})));if(sc>bs){bs=sc;best=p}});
   if(best)eq[s]=best});
  SLOTS.forEach(function(s){if(eq[s])taken.push(eq[s])});maps[id]=eq});
 G.eq=maps[26]||{};G.eqs={};G.eqbs={};[24,25].forEach(function(id){if(maps[id]){G.eqs[id]=maps[id];G.eqbs[id]=eqBonusOf(SLOTS.map(function(s){return maps[id][s]}))}});
 G.bag=pool.filter(function(p){return taken.indexOf(p)<0});G.eqb=eqBonusOf(SLOTS.map(function(s){return G.eq[s]}))}
/* DESTRUIR SOBRANTES (2026-12-02, copia de src/js/): lo que queda en la bolsa tras repartir el equipo se destruye: DSTONE[rareza] + la mitad de las piedras gastadas en subirla (el simulador no sube piezas que luego sobren, así que casi siempre es solo lo base). */
var DSTONE=K('DSTONE');
function destroySpare(G){var t=0;G.bag=G.bag.filter(function(p){if(p.r>=4)return true;var sp=0;for(var l=EQ[p.t][2];l<p.l;l++)sp+=stoneL(l);t+=DSTONE[p.r]+Math.floor(sp/2);return false});G.mats.piedra_mejora=(G.mats.piedra_mejora||0)+t;ac(G,"stDestroy",t)}
function canCraft(G,c){return Object.keys(c).every(function(m){return (G.mats[m]||0)>=c[m]})}
function expPiece(t){var e=EQ[t];return{t:t,ty:e[0],r:e[1],l:e[2],s:[[SLF[e[0]],fixedVal(t,e[2])]]}}
var SFUSE=K('SFUSE'); // 50 Acero del Clan = 1 Sello del Clan (src/js/ `sealFuse`)
function fuseFor(G,c){var need=(c.sello_clan||0)-(G.mats.sello_clan||0);if(need<=0)return;var k=Math.min(need,Math.floor(((G.mats.acero_clan||0)-(c.acero_clan||0))/SFUSE));if(k>0){G.mats.acero_clan-=k*SFUSE;G.mats.sello_clan=(G.mats.sello_clan||0)+k}}
function wantRecipes(G){ // recetas que mejorarían el hueco de ALGÚN personaje (estimadas solo con la stat fija; 2026-12-02: antes solo el protagonista)
 var ids=[26,24,25].filter(function(i){return G.own[i]}),base={};ids.forEach(function(i){base[i]=charScore(G,i,i===26?G.eqb:(G.eqbs[i]||C.eqZero()))});var out=[];
 RCP.slice().sort(function(a,b){return EQ[b[0]][2]-EQ[a[0]][2]||EQ[b[0]][1]-EQ[a[0]][1]}).forEach(function(rc){var e=EQ[rc[0]],ty=e[0],xp=expPiece(rc[0]);
  ids.some(function(id){var cur=id===26?G.eq:(G.eqs[id]||{}),slots=ty==="anillo"?["anillo1","anillo2"]:[ty==="baston"?"arma":ty];return slots.some(function(s){if(!slotOk(id,s,xp))return false;var tmp=Object.assign({},cur);tmp[s]=xp;var sc=charScore(G,id,eqBonusOf(SLOTS.map(function(z){return tmp[z]})));if(sc>base[id]*1.0005||(cur[s]&&cur[s].r<xp.r)){out.push(rc);return true}})})});return out}
/* PODER DE EQUIPO (copia de src/js/ `pPow`/`chPow`/`teamPow`/`recPow`, 2026-12-02) */
var PWP=K('PWP'),PWREC=K('PWREC'),TRPW=K('TRPW'),LVPW=K('LVPW'); /* 2026-12-02: el poder suma equipo + árbol + nivel; recomendado total medido con recal.js (copia de src/js/) */
function ipol(T,n){var ks=Object.keys(T).map(Number).sort(function(a,b){return a-b}),i;if(n<=ks[0])return T[ks[0]];for(i=1;i<ks.length;i++)if(n<=ks[i]){var a=ks[i-1],b=ks[i];return T[a]+(T[b]-T[a])*(n-a)/(b-a)}return T[ks[ks.length-1]]}
function trPow(G,id){return G.own[id]&&T.TRG[id]&&G.tr?TRPW*T.spent(G,id):0}
function lvPow(G,id){return G.own[id]?LVPW*(G.own[id].lv||1):0}
function pPow(p){return Math.round(PWP[p.r]*lvF(p.l||1))}
function eqPow(G,id){var m=id===26?G.eq:(G.eqs[id]||{}),t=0;SLOTS.forEach(function(s){if(m[s])t+=pPow(m[s])});return t}
var PETPW=K('PETPW'),PETPQ=K('PETPQ'); /* copia de src/js/ `petPow` (2026-12-05) */
function petPow(G,id){if(!G.own[id])return 0;var pb=Object.assign({a:0,h:0,d:0,v:0,c:0,t:0,r:0},G.petB||{}),ps=G.petSub||{a:0,h:0},s=C.st(G,id),xa=s.atk/(1+pb.a)-ps.a,xh=s.hp/(1+pb.h)-ps.h,w=PETPW*(pb.a+pb.h+pb.d+pb.v)+PETPQ*(pb.c+pb.t+pb.r)+PETPW*((xa>0?ps.a/xa:0)+(xh>0?ps.h/xh:0));return Math.round((eqPow(G,id)+trPow(G,id)+lvPow(G,id))*w)}
function chPow(G,id){return eqPow(G,id)+trPow(G,id)+lvPow(G,id)+petPow(G,id)}
function teamPow(G){var ids=G.team.filter(function(i){return G.own[i]});return ids.length?Math.round(ids.reduce(function(a,i){return a+chPow(G,i)},0)/ids.length):0}
function recPow(n){return Math.round(n>60?PWREC[60]*Math.pow(1.04,n-60):ipol(PWREC,n))}
/* FARMEAR A PROPÓSITO (2026-12-02, pedido del usuario; DECISIÓN DEL JUGADOR SIMULADO, no del juego): busca la receta deseada más alta a la que le falte un material de enemigo y la etapa ya superada que mejor lo da (la más alta; las de jefe solo si es material de jefe). Madera y mineral salen del farmeo; los Sellos, de fundir Acero (cuenta como 50 de Acero). Devuelve {m, n, r} o null. */
function farmPlan(G){var w=wantRecipes(G).filter(function(rc){return !(EQ[rc[0]][2]>30&&C.zoneIx(G.best+1)<1)}),pick=null;
 for(var i=0;i<w.length;i++){var c=w[i][1],miss=[],cost=0,ok=true;Object.keys(c).forEach(function(m){if(m==="ore"||m==="wood"||m==="sello_clan"||NOBS[m])return;var have=G.mats[m]||0,need=c[m];if(m==="acero_clan")need+=Math.max(0,(c.sello_clan||0)-(G.mats.sello_clan||0))*SFUSE;if(have<need){var n=farmStage(G,m);if(!n){ok=false;return}miss.push([m,n]);cost+=(need-have)/farmP(n,m)}});
  if(!ok||!miss.length)continue;if(!pick||cost<pick.cost)pick={cost:cost,m:miss[0][0],n:miss[0][1],r:w[i][0]}} // la receta que antes se completa (antes: la de más rareza aunque pidiera un 4 % de un jefe)
 return pick?{m:pick.m,n:pick.n,r:pick.r}:null}
function farmP(n,m){var f=C.foeStats(n),p=0,bs=f.b?1/40:1,gl=C.grpOf(n),gd=gl.length>1?C.GR.GRPD[gl.length-1]:1;(gl.length?gl:[f.k]).forEach(function(kk){matDrops(Object.assign({},f,{k:kk})).forEach(function(d){if(d[0]===m)p+=d[1]*gd})});return Math.max(p*bs,1e-4)} // botín de jefe: el AFK no lo da, solo a mano (÷40)
function farmStage(G,m){var best=0,bp=0,bb=0;for(var n=1;n<=G.best;n++){var f=C.foeStats(n),p=0,gl=C.grpOf(n),gd=gl.length>1?C.GR.GRPD[gl.length-1]:1;(gl.length?gl:[f.k]).forEach(function(kk){matDrops(Object.assign({},f,{k:kk})).forEach(function(d){if(d[0]===m)p+=d[1]*gd})}); // con grupo: suma de cada enemigo ×GRPD
 if(p<=0)continue;if(f.b){bb=n;continue}if(n>=best){best=n;bp=p}}return best||bb||null}
function crafting0(G){var did=true,n=0;while(did&&n<20){did=false;n++;var w=wantRecipes(G);for(var i=0;i<w.length;i++){fuseFor(G,w[i][1]);if(canCraft(G,w[i][1])){Object.keys(w[i][1]).forEach(function(m){G.mats[m]-=w[i][1][m]});G.bag.push(rollPiece(w[i][0]));if(w[i][0]==="katana_colmillo"&&G.q.tut1&&G.q.tut1.st===1)G.q.tut1.st=2;note(G,"fabrica "+w[i][0]);equipBest(G);did=true;break}}}
 if(G.q.tut1&&G.q.tut1.st===2){G.q.tut1.st=3;G.gil+=1000;ac(G,"gilQuest",1000);G.cry+=3;G.bag.push(rollPiece(Math.random()<.5?"anillo_plata":"pend_jade"));equipBest(G)}}
function crafting(G){if(!G.npc)return;crafting0(G);craftStaff(G)} // el Taller se abre en el Clan (tras la 30, al conocer a Daren): antes el jugador simulado fabricaba ya en la Selva (corregido 2026-12-04)
function craftStaff(G){ // Lyra: fabrica el mejor bastón que pueda pagar y que supere al que tiene (2026-12-02)
 if(!G.own[25])return;RCP.forEach(function(r){if(EQ[r[0]][0]==='baston')fuseFor(G,r[1])});var cur=0;G.bag.concat(Object.keys(G.eqs).map(function(i){return G.eqs[i].arma}).filter(Boolean)).forEach(function(p){if(p.ty==="baston")cur=Math.max(cur,p.l)});
 RCP.filter(function(r){return EQ[r[0]][0]==="baston"&&EQ[r[0]][2]>cur&&canCraft(G,r[1])&&!(EQ[r[0]][2]>30&&C.zoneIx(G.best+1)<1)}).sort(function(a,b){return EQ[b[0]][2]-EQ[a[0]][2]}).slice(0,1).forEach(function(r){Object.keys(r[1]).forEach(function(m){G.mats[m]-=r[1][m]});G.bag.push(rollPiece(r[0]));note(G,"fabrica "+r[0]);equipBest(G)})}
function oreNeed(G){var n=0,w=0,nu=0,nw=0;wantRecipes(G).forEach(function(rc){if(EQ[rc[0]][2]>30&&C.zoneIx(G.best+1)<1)return;n+=rc[1].ore||0;w+=rc[1].wood||0;Object.keys(rc[1]).forEach(function(m){var v=NOBS[m];if(!v)return;var u=Math.max(0,rc[1][m]-(G.mats[m]||0))*100/v[2];if(v[0]==='ore')nu=Math.max(nu,u);else nw=Math.max(nw,u)})});return{ore:Math.max(0,n-G.mats.ore)+nu,wood:Math.max(0,w-G.mats.wood)+nw}}
/* ---------- VENDER MATERIALES (src/js/ `MAT[k][2]`, `MER`, `sellMat`; 2026-12-02) ----------
 Precios de venta y oro máximo diario de Daren (se renueva a medianoche). DECISIÓN DEL JUGADOR (no del juego): vende lo que NO necesita para las recetas que le interesan (las que mejoran su equipo y los bastones), lo más caro primero; solo a Daren (Orin aparece al azar, no se cuenta). */
var MATP={},DAREN_MAX=K('MER').daren.max;(function(m){Object.keys(m).forEach(function(k){if(m[k][2]>0)MATP[k]=m[k][2]})})(K('MAT')); // precio de venta de cada material (MAT[k][2])
function sellSurplus(G){
 if(!G.npc)return;var d=Math.floor(G.clock/86400);if(G.merD!==d){G.merD=d;G.merC=DAREN_MAX}
 var need={};wantRecipes(G).concat(RCP.filter(function(r){return EQ[r[0]][0]==="baston"})).forEach(function(rc){Object.keys(rc[1]).forEach(function(m){need[m]=Math.max(need[m]||0,rc[1][m])})});
 need.acero_clan=(need.acero_clan||0)+SFUSE*2;need.sello_clan=Math.max(need.sello_clan||0,3); // reserva para fundir sellos
 Object.keys(MATP).sort(function(a,b){return MATP[b]-MATP[a]}).forEach(function(m){var sur=(G.mats[m]||0)-(need[m]||0),k=Math.min(sur,Math.floor(G.merC/MATP[m]));if(k>0){G.mats[m]-=k;G.gil+=k*MATP[m];ac(G,"gilSell",k*MATP[m]);G.merC-=k*MATP[m]}})}
/* ---------- INVOCAR ---------- */
/* ÁRBOL DE HABILIDADES (tree.js, copia fiel de la red del juego): el jugador gasta sus puntos (2 por nivel) en las metas de P.treePlan y luego en estadísticas */
function treeAll(G){T.init(G);[26,24,25].forEach(function(i){if(G.own[i]){T.spend(G,i,P.treePlan);G.trB[i]=T.bonus(G,i)}})}
/* g = lo que necesita core.fight (estadísticas de combate) */
function gOf(G,tm){return{own:G.own,team:tm||G.team,eqb:G.eqb,eqbs:G.eqbs,petB:G.petB,petSub:G.petSub,trB:G.trB,tq:G.tq}}
function summon(G){while(G.cry>=3){G.cry-=3;var mis=[24,25].filter(function(x){return !G.own[x]}),id=(P.pity&&mis.length)?mis[Math.floor(Math.random()*mis.length)]:(Math.random()<.5?24:25),o=G.own[id];
 if(!o){G.own[id]={lv:Math.max(1,G.own[26].lv-2),xp:0};G.team.push(id);note(G,"invoca "+C.CH[id][0]);treeAll(G)}}}
/* ---------- FARMEO ---------- */
var JB={wood:K('JOBS').wood.base,ore:K('JOBS').ore.base}; /* copia de JOBS[j].base de src/js/ (nerfeado el 2026-12-05) */
function fNeed(l){return Math.round(20*Math.pow(1.25,l-1))}
var FCAPS=K('FCAPS'),FUPO=K('FUPO'),FUPM=K('FUPM'); /* almacén del farmeo (src/js/farmeo.js): capacidad por nivel y coste de ampliar */
function fcapOf(G,j){return FCAPS[Math.min(FCAPS.length-1,(G.fcap&&G.fcap[j])|0)]}
/* DECISIÓN DEL JUGADOR: amplía el almacén de los dos oficios en cuanto tiene el doble del ryo que cuesta (y el material) */
function farmUp(G){G.fcap=G.fcap||{wood:0,ore:0};['wood','ore'].forEach(function(j){var lv=G.fcap[j]|0;while(lv<FCAPS.length-1&&G.gil>=FUPO[lv+1]*2&&(G.mats[j]||0)>=FUPM[lv+1]){G.gil-=FUPO[lv+1];G.mats[j]-=FUPM[lv+1];ac(G,"gilFarm",FUPO[lv+1]);lv++;G.fcap[j]=lv}})}
function farmFor(G,sec){var F=G.farm,j=F.job;if(!j)return;var rate=JB[j]*(1+.12*(F.lv[j]-1)),n=Math.min(fcapOf(G,j)-F.store,Math.floor(sec*rate));if(n<=0)return;F.store+=n;
 for(var i=0;i<n;i++){if(j==="ore"&&F.lv.ore>=P.FRLV&&Math.random()<P.FRP)addMat(G,"esquirla",1);F.xp[j]++;if(F.lv[j]<15&&F.xp[j]>=fNeed(F.lv[j])){F.xp[j]-=fNeed(F.lv[j]);F.lv[j]++}}}
function collect(G){var F=G.farm;if(F.job&&F.store){addMat(G,F.job,F.store);nobleRoll(G,F.job,F.store,F.lv[F.job]);F.store=0}
 while((G.mats.esquirla||0)>=P.GEMN){G.mats.esquirla-=P.GEMN;var ra=Math.random()<P.MGRARE,ks=ra?["prisa","reflejos"]:["cura","escudo","relampago","hielo","foco"];G.gems.push(ks[Math.floor(Math.random()*ks.length)]);note(G,"gema "+G.gems[G.gems.length-1])}gemEquip(G)}
/* GEMAS EQUIPADAS: 2 huecos por personaje (`gemEquip` del juego). DECISIÓN DEL JUGADOR (no del juego): las mejores primero (según magias.js: Reflejos > Prisa ≈ Escudo > Hielo > Relámpago > Foco) y por orden Kuro, Valerius, Lyra. */
var GVAL=["reflejos","prisa","escudo","hielo","relampago","foco","cura"];
function gemEquip(G){var sl=[];[26,24,25].forEach(function(i){if(G.own[i]){sl.push(i);sl.push(i)}});G.mg={};var gs=G.gems.slice().sort(function(a,b){return GVAL.indexOf(a)-GVAL.indexOf(b)});gs.forEach(function(g,ix){var id=sl[ix];if(id===undefined)return;(G.mg[id]=G.mg[id]||[]).push(g)})}
function note(G,t){G.log.push([G.clock,G.active,G.best,t])}
function setFlat(m){['a','h','d'].forEach(function(k){FLAT[k]=FLAT[k].map(function(v,i){return Math.round(v*m[i])})})}
module.exports={wantRecipes:wantRecipes,farmUp:farmUp,fcapOf:fcapOf,FCAPS:FCAPS,FUPO:FUPO,FUPM:FUPM,NOB:NOB,PITY_P:PITY_P,PITY_ST:PITY_ST,PITY_MAX:PITY_MAX,PZD:PZD,PZB:PZB,pzDrop:pzDrop,farmPlan:farmPlan,farmStage:farmStage,teamPow:teamPow,chPow:chPow,recPow:recPow,eqPow:eqPow,trPow:trPow,TRPW:TRPW,LVPW:LVPW,lvPow:lvPow,pPow:pPow,PWREC:PWREC,PWP:PWP,ac:ac,stoneL:stoneL,upCost:upCost,lvF:lvF,fixedVal:fixedVal,statRange:statRange,PCT:PCT,SLP:SLP,SLF:SLF,RP:RP,NST:NST,QT:QT,DSTONE:DSTONE,RLV:RLV,MATP:MATP,SFUSE:SFUSE,ITLIM:ITLIM,DAREN_MAX:DAREN_MAX,treeAll:treeAll,gOf:gOf,gemEquip:gemEquip,sellSurplus:sellSurplus,itBuyLeft:itBuyLeft,itDay:itDay,MD:MD,ZD:ZD,RCP:RCP,PETS:PETS,upgrade:upgrade,setFlat:setFlat,FLAT:FLAT,newGame:newGame,cp:cp,lvMax:lvMax,giveXp:giveXp,petKill:petKill,petRecalc:petRecalc,dropWin:dropWin,matDrops:matDrops,addMat:addMat,binom:binom,
 JB:JB,qCount:qCount,qCur:qCur,orinMeet:orinMeet,equipBest:equipBest,destroySpare:destroySpare,crafting:crafting,oreNeed:oreNeed,summon:summon,farmFor:farmFor,collect:collect,note:note,fightTeam:fightTeam,
 heroScore:heroScore,rollPiece:rollPiece,EQ:EQ,eqBonusOf:eqBonusOf,SLOTS:SLOTS,petStars:petStars,QS:QS};
