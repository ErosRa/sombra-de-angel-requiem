// EQUIPO OBJETIVO por etapa del Clan (los 3 personajes): [rareza 0-4, nivel de pieza, fracción de piezas de la rareza siguiente, fracción de huecos con pieza]
var T={31:[1,17,0,.85],32:[1,19],33:[1,20,.25],34:[1,20,.6],35:[2,24],36:[2,25],37:[2,26],38:[2,27],39:[2,29],40:[3,33],41:[3,34],42:[3,35],43:[3,37],44:[3,38],45:[3,40],
 46:[3,40,.3],47:[3,40,.55],48:[3,40,.85],49:[4,44],50:[4,48],
 51:[4,48],52:[4,48],53:[4,49],54:[4,49],55:[4,49],56:[4,49],57:[4,50],58:[4,50],59:[4,50],60:[4,50]}
// Selva 11-29: piezas blancas (Nv10) al principio, verdes (Nv11-20) y algo de azul al final; los huecos con pieza suben poco a poco
for(var n=11;n<=29;n++){var fill=.3+(n-10)*.0063;
 if(n<=15)T[n]=[0,10,(n-10)/5*.5,fill];else if(n<=24)T[n]=[1,11+Math.round((n-16)/8*9),(n-16)/8*.3,fill];else T[n]=[1,20,.3+(n-24)/5*.3,fill]}
// PASOS (src/js/pasos.js): equipo a medio camino entre la etapa N y la N+1. Clave = N+s/100 (39.03 = paso 39·3). La etapa 30 (Bestia) no tiene equipo: se usa el de la 29.
// Misma rareza: nivel de pieza, fracción de la rareza siguiente y de huecos con pieza se reparten entre T[N] y T[N+1]. Si cambia la rareza: piezas de N un nivel más (tope de su rareza) y fracción de la siguiente de T[N] a .9.
var m0,PASOS=require('./core.js').PASOS,CAP=[10,20,30,40,50];
Object.keys(PASOS).forEach(function(k){var N=+k,t=PASOS[N].length,a=T[N]||T[N-1],b=T[N+1],s,u,r,l,m,f;
 for(s=1;s<=t;s++){u=s/(t+1);m0=a[2]||0;
  if(a[0]===b[0]){l=Math.round(a[1]+(b[1]-a[1])*u);m=m0+((b[2]||0)-m0)*u;f=a[3]===undefined&&b[3]===undefined?undefined:(a[3]===undefined?1:a[3])+((b[3]===undefined?1:b[3])-(a[3]===undefined?1:a[3]))*u}
  else{l=Math.min(CAP[a[0]],a[1]+1);m=m0+(.9-m0)*(t>1?(s-1)/(t-1):.5);f=a[3]}
  T[+(N+s/100).toFixed(2)]=[a[0],l,+m.toFixed(3)].concat(f===undefined?[]:[+f.toFixed(3)])}});
module.exports=T;
