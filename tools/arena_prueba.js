// Prueba del combate de la Arena sin navegador: carga el juego REAL, hace fotos de equipo y las enfrenta.
// Uso: node tools/arena_prueba.js [nivel] [combates]. Comprueba que el combate es repetible (misma semilla = mismo combate).
'use strict';
var G=require('./equilibrio/juego.js')(),lv=+process.argv[2]||30,N=+process.argv[3]||200;
G('S=fresh();S.own={26:{lv:'+lv+'},24:{lv:'+lv+'},25:{lv:'+lv+'}};S.team=[26,24,25];S.ar=arnFix()');
var K=G('arnK()'),sim=G('arnSim'),A=G('arnSnap("a")');
function cp(o){return JSON.parse(JSON.stringify(o))}
function sk(T,m){T=cp(T);T.cs.forEach(function(c){c.sk=m[c.id]||[]});return T}
var SK={26:['bleed','venom','shadow'],24:['ult','cross'],25:['bless','prov','heal','rev']};
function serie(a,b,txt){var w=0,ko=0,t=0,n=0,i,r;for(i=1;i<=N;i++){r=sim(a,b,K,i);if(r.win===0)w++;if(r.fin==='ko')ko++;t+=r.t;n+=r.n}
 console.log(txt+': gana el atacante '+Math.round(w/N*100)+' % · por KO '+Math.round(ko/N*100)+' % · '+Math.round(t/N)+' s · '+Math.round(n/N)+' acciones')}
var r1=sim(A,A,K,7),r2=sim(A,A,K,7);
console.log('Repetible:',JSON.stringify(r1)===JSON.stringify(r2)?'SÍ':'NO');
console.log('Stats',JSON.stringify(A.cs.map(function(c){return[c.n,c.s]})));
serie(A,A,'Espejo sin habilidades');
var B=sk(A,SK);serie(B,B,'Espejo con habilidades');
serie(B,A,'Con habilidades contra sin ellas');
var C=cp(B);C.cs.forEach(function(c){c.s.a*=1.2;c.s.h*=1.2});serie(C,B,'+20 % de ataque y vida');
var M=cp(B);M.c.au={26:{m:'mine',r:[{c:'always',s:'shadow'}]}};serie(M,B,'Kuro «Mis prioridades: siempre Sombras»');
var r=sim(B,B,K,3);console.log('Ejemplo:',r.win,r.fin,r.t+' s',r.n+' acciones',JSON.stringify(r.log.slice(0,8)));
