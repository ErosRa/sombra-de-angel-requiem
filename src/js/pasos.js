// Pasos: etapas intermedias del Clan (docs/progresion/pasos.md). Un paso «39·3» está entre la etapa 39 y la 40; S.stage y S.best siguen siendo etapas.
/* PASOS = {etapa: [grupo de cada paso]}; cada grupo = lista de k de FN_N (máx. 3). */
var PASOS={
 31:[[10,10]],
 34:[[3,3],[1,1,1]],
 39:[[4],[3,4],[6,6],[5,5,6],[4,4],[3,3,4],[4,4,4]],
 42:[[7,7]],
 44:[[7,8,8]],
 45:[[8,8]],
 46:[[3,1,1]],
 47:[[4,4]],
 48:[[4,3],[4,4],[3,3,7],[4,3,3]],
 49:[[4,4],[3,4,8],[4,4,7],[4,4,4]]};
/* PASOP = poder recomendado de cada paso (reparto geométrico entre PWREC[N] y PWREC[N+1]). */
var PASOP={
 31:[666],
 34:[912,967],
 39:[1265,1351,1442,1539,1644,1755,1873],
 42:[2530],
 44:[3231],
 45:[3763],
 46:[4292],
 47:[4820],
 48:[5425,5782,6162,6568],
 49:[7524,8088,8694,9345]};
/* PASOK = fuerza (CLK) de cada paso: con el equipo objetivo del paso (tools/equilibrio/objetivo_equipo.js) se gana ~75 %
   (escalera.js «cal» con "pasos":1, pc .65, pd .5, n 300). Salen algo irregulares porque cada paso lleva un grupo distinto. */
var PASOK={
 31:[1.28],
 34:[1.2,1.6],
 39:[1.77,1.43,1.96,1.6,1.73,1.9,2.08],
 42:[1.85],
 44:[1.91],
 45:[2.58],
 46:[3.23],
 47:[3.28],
 48:[3.23,3.36,2.36,3.07],
 49:[4.2,3.84,3.29,4.47]};
/* POSICIÓN = n*100+s (s=0: la etapa entera; s>=1: paso n·s). Se ordenan como números. S.sub = paso actual; S.bsub = pasos superados tras S.best. */
function pasoN(n){var l=PASOS[n];return l?l.length:0}
function pasoGrp(n,s){var l=PASOS[n];return l&&s>0&&l[s-1]?l[s-1]:null}
function px(n,s){return n*100+(s||0)}
function pxN(p){return Math.floor(p/100)}
function pxS(p){return p%100}
function pxNow(){return px(S.stage,S.sub)}
function pxBest(){return px(S.best,S.bsub)}
function pxMax(){return px(LASTST,pasoN(LASTST))}
function pxNext(p){return pxS(p)<pasoN(pxN(p))?p+1:px(pxN(p)+1,0)}
function pxPrev(p){return pxS(p)>0?p-1:pxN(p)>1?px(pxN(p)-1,pasoN(pxN(p)-1)):p}
function pxLastStep(){for(var n=S.best;n>0;n--){var k=n===S.best?S.bsub:pasoN(n);if(k>0)return px(n,k)}return 0}
function pxCp(){return Math.max(px(cp(),0),pxLastStep())} /* último punto de control: el último paso (.1, .2…) superado cuenta, aunque ya hayas superado etapas más allá */
function pxSet(p){S.stage=pxN(p);S.sub=pxS(p)}
function pxTxt(p){return pxN(p)+(pxS(p)?"·"+pxS(p):"")}
function pxOk(p){var n=pxN(p),s=pxS(p);return n>=1&&n<=LASTST&&s>=0&&s<=pasoN(n)}
/* Enemigo del paso: normal (nunca jefe), nivel de la etapa N. Con varios, `k` es el primero (el jabalí delante). */
function pasoGrpL(n,s){var g=pasoGrp(n,s);return g&&g.length>1?g.slice().sort(function(a,b){return(b===6)-(a===6)}):[]}
function pasoFoe(n,s){var g=pasoGrp(n,s).slice().sort(function(a,b){return(b===6)-(a===6)}),k=g[0];
 return{v:false,b:false,k:k,cyc:0,n:n,s:s,lv:Math.min(FLVMAX,lvOfStage(n)),name:FN_N[k]}}
function pasoK(f){return PASOK[f.n]&&PASOK[f.n][f.s-1]||1}
/* Texto de la meta del tramo: «al jefe» si la etapa siguiente es jefe. */
function pasoMeta(n){return bossAt(n+1)?"al jefe":"a la "+(n+1)}
/* Barrita fina bajo el poder: pasos superados del tramo (solo mientras quedan pasos). */
function pasoBar(){var n=S.stage,t=pasoN(n),s=S.sub,i,b="";if(INC||!t||s>=t)return "";for(i=1;i<=t;i++)b+=i<=s?"▓":"░";return"<small>"+b+" "+pasoMeta(n)+"</small>"}
/* Cartel corto al superar un paso. */
function pasoCartel(){var n=S.stage,s=S.sub,t=pasoN(n);return{t:"¡Paso "+n+"·"+s+"!",s:s<t?"Camino "+pasoMeta(n)+": "+s+"/"+t:"¡Último paso! Sigue la etapa "+(n+1)}}
/* Al cargar: deja S.sub y S.bsub en valores válidos. Las etapas anteriores a S.best cuentan como superadas solas; quien luchaba la etapa que sigue a una con pasos pasa al primer paso. */
function pasoFix(){S.sub=Math.max(0,Math.min(pasoN(S.stage),S.sub|0));S.bsub=Math.max(0,Math.min(pasoN(S.best),S.bsub|0));
 if(pxNow()>pxNext(pxBest()))pxSet(pxNext(pxBest()));
 S.route=S.route.map(function(v){return v<100?v*100:v}).filter(function(v){return pxOk(v)&&v>=100&&v<=pxCp()});if(!S.route.length)S.lpR=0}
