// ESCALERA DE EQUIPO: para cada etapa mide cuánto se gana con equipo completo de una rareza y nivel de pieza (los 3 personajes, nivel de personaje = tope real de la etapa).
// Uso: node escalera.js '{"from":31,"to":50,"n":60,"cfg":[[1,15],[2,25],[3,35],[4,50]],"p":{}}'  (cfg = [rareza 0-4, nivel de pieza]; "pasos":1 solo pasos, "conpasos":1 etapas y pasos) · "lv" fuerza nivel de personaje
'use strict';
var C=require('./core.js'),R=require('./prog.js'),P=C.P,J=require('./juego.js')();
var A=JSON.parse(process.argv[2]||'{}'),N=A.n||60,FROM=A.from||31,TO=A.to||50,PC=A.pc===undefined?.85:A.pc,PD=A.pd===undefined?.6:A.pd;
var CFG=A.cfg||[[1,15],[1,20],[2,25],[2,30],[3,35],[3,40],[4,45],[4,50]];
if(A.p)C.setP(A.p);
// PASOS: el paso N·s es la «etapa» N+s/100 (ver core.js). "pasos":1 = solo los pasos del rango · "conpasos":1 = etapas y pasos · si no, solo etapas.
var ALL=[],LST=[];for(var q=1;q<=60;q++){ALL.push(q);for(var w=1;w<=(C.PASOS[q]||[]).length;w++)ALL.push(+(q+w/100).toFixed(2))}
LST=ALL.filter(function(x){var N=Math.floor(x+1e-6),ps=x!==N;return N>=FROM&&N<=TO&&(A.pasos?ps:A.conpasos?true:!ps)});
function prevOf(n){return ALL[ALL.indexOf(n)-1]}
function lab(n){var N=Math.floor(n+1e-6);return N===n?""+n:N+"·"+Math.round((n-N)*100)}
var lvOfStage=J('lvOfStage'),TY=["arma","casco","peto","piernas","botas","guantes","anillo","colgante","pendientes"];
function setFor(id,mix,fill){fill=fill===undefined?1:fill;var m={};R.SLOTS.forEach(function(s){if(Math.random()>=fill)return;var ty=s.indexOf("anillo")===0?"anillo":s,up=Math.random()<mix?"y_":"z_";m[s]=R.rollPiece(ty==="arma"&&id===25?up+"baston":up+ty)});return m}
function mk(n,rar,plv,mix,fill){mix=mix||0;var NN=Math.floor(n+1e-6),BST=NN===n?n-1:NN,LV=A.lv||Math.min(40,lvOfStage(BST));
 TY.forEach(function(y){R.EQ["z_"+y]=[y,rar,plv,1]});R.EQ.z_baston=["baston",rar,plv,1];
 TY.forEach(function(y){R.EQ["y_"+y]=[y,Math.min(4,rar+1),[1,11,21,31,41][Math.min(4,rar+1)],1]});R.EQ.y_baston=["baston",Math.min(4,rar+1),[1,11,21,31,41][Math.min(4,rar+1)],1];
 var G=R.newGame({});G.own={26:{lv:LV,xp:0},24:{lv:LV,xp:0},25:{lv:LV,xp:0}};G.team=[26,24,25];G.best=BST;G.npc=true;
 G.eq=setFor(26,mix,fill);G.eqs={24:setFor(24,mix,fill),25:setFor(25,mix,fill)};G.eqb=R.eqBonusOf(R.SLOTS.map(function(s){return G.eq[s]}));G.eqbs={};
 [24,25].forEach(function(i){G.eqbs[i]=R.eqBonusOf(R.SLOTS.map(function(s){return G.eqs[i][s]}))});
 R.treeAll(G);[['lobo',1600,LV-1],['shinobi',850,LV-1],['jabali',74,1],['murcielago',230,1],['serpiente',100,1],['arana',250,1],['oso',72,1]].forEach(function(k){G.pets[k[0]]={n:k[1],lv:k[2],xp:0}});R.petRecalc(G); // mascotas como el jugador simulado en la 30: solo dos subidas de nivel
 G.gems=[];R.gemEquip(G);return G}
function stock(){return{potion:8,ultra:2,panacea:1,elixir:1,antidote:3,phoenix:2}}
function one(n,c){var G=mk(n,c[0],c[1],c[2],c[3]),g=R.gOf(G),it=stock(),hp=null,yb=null;
 if(A.chain!==0&&n>FROM){var r0=C.fight(g,prevOf(n),{pc:PC,pd:PD,items:it,magic:null,hp:null,yb:null,spd:1,potAt:.3});yb=r0.yb;hp={};G.team.forEach(function(id){var x=r0.hp[id];hp[id]=x<=0?.3:Math.min(1,x+.25)})}
 return C.fight(g,n,{pc:PC,pd:PD,items:it,magic:null,hp:hp,yb:yb,spd:1,potAt:.3}).win}

var NAMES=["blanca","verde","azul","morada","dorada"];
var head="etapa      ";if(!A.cal&&!A.pow)CFG.forEach(function(c){head+=(NAMES[c[0]][0]+c[1]+"      ").slice(0,7)});if(!A.cal&&!A.pow)console.log(head);
if(!A.cal&&!A.pow)LST.forEach(function(n){var f=C.foeStats(n),row=((lab(n)+(f.b?"J":" "))+" Nv"+f.lv+"        ").slice(0,11),pw=[];
 CFG.forEach(function(c){var w=0,G0=null;for(var i=0;i<N;i++){var G=mk(n,c[0],c[1],c[2],c[3]);if(!G0)G0=G;var r=C.fight(R.gOf(G),n,{pc:PC,pd:PD,items:stock(),magic:null,hp:null,yb:null,spd:1,potAt:.3});if(r.win)w++}
  row+=((Math.round(w/N*100)+"%      ")).slice(0,7)});
 console.log(row)})
// MODO ESCALERA: node escalera.js '{"lad":1,"n":60}' → por etapa: gana con el equipo OBJETIVO de esa etapa (T[n]) y con el de 4 etapas antes / 4 después
if(A.lad){
 var T=require('./objetivo_equipo.js');
 function win(n,c){var w=0;for(var i=0;i<N;i++){if(one(n,c))w++}return Math.round(w/N*100)}
 console.log('etapa      objetivo      antes(-4)  objetivo  después(+4)');
 LST.forEach(function(n,i){var f=C.foeStats(n),t=T[n],a=T[LST[Math.max(0,i-4)]],b=T[LST[Math.min(LST.length-1,i+4)]];
  console.log(((lab(n)+(f.b?"J":" "))+" Nv"+f.lv+"      ").slice(0,12)+(NAMES[t[0]][0]+t[1]+(t[2]?"+"+t[2]:"")+"          ").slice(0,12)+(win(n,a)+"%        ").slice(0,11)+(win(n,t)+"%        ").slice(0,10)+win(n,b)+"%")})
}

// MODO CALIBRAR: node escalera.js '{"cal":1,"n":150,"objN":.75,"objB":.6}' → multiplicador de fuerza del Clan por etapa con el que el equipo objetivo gana el objetivo
if(A.cal){var T2=require('./objetivo_equipo.js'),OBJN=A.objN||.75,OBJB=A.objB||.6,out={};
 function win2(n,c){var w=0;for(var i=0;i<N;i++){if(one(n,c))w++}return w/N}
 C.P.CLKB={};var base=Object.assign({},C.P.CLK);
 function setK(n,m){var N=Math.floor(n+1e-6);if(N===n){base[n]=m;C.P.CLK=Object.assign({},base)}else C.P.PASOK[N][Math.round((n-N)*100)-1]=m} // un paso calibra su PASOK
 LST.forEach(function(n){var f=C.foeStats(n),lo=.3,hi=14,ob=f.b?OBJB:OBJN;
  for(var it=0;it<10;it++){var m=Math.sqrt(lo*hi);setK(n,m);if(win2(n,T2[n])>ob)lo=m;else hi=m}
  setK(n,Math.sqrt(lo*hi));out[n]=+Math.sqrt(lo*hi).toFixed(2);
  console.log(lab(n)+(f.b?"J":" "),"CLK",out[n],"| gana",Math.round(win2(n,T2[n])*100)+"%")})
 console.log(JSON.stringify(out))}
// MODO PODER: node escalera.js '{"pow":1}' → poder de equipo del equipo objetivo de cada etapa (media de 20 muestras)
if(A.pow){var T3=require('./objetivo_equipo.js'),o={};LST.forEach(function(n){var t=T3[n],s=0,e=0;for(var i=0;i<20;i++){var G=mk(n,t[0],t[1],t[2],t[3]);s+=R.teamPow(G);e+=R.eqPow(G,26)}o[n]=Math.round(s/20);console.log(lab(n),'poder',o[n],'(equipo del protagonista',Math.round(e/20)+') | recomendado actual',Math.floor(n+1e-6)===n?R.recPow(n):'-')});console.log(JSON.stringify(o))}
