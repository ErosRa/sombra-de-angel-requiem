// EQUIPO OBJETIVO por etapa del Clan (los 3 personajes): [rareza 0-4, nivel de pieza, fracción de piezas de la rareza siguiente, fracción de huecos con pieza]
var T={31:[1,17,0,.85],32:[1,19],33:[1,20,.25],34:[1,20,.6],35:[2,24],36:[2,25],37:[2,26],38:[2,27],39:[2,29],40:[3,33],41:[3,34],42:[3,35],43:[3,37],44:[3,38],45:[3,40],
 46:[3,40,.3],47:[3,40,.55],48:[3,40,.85],49:[4,44],50:[4,48],
 51:[4,48],52:[4,48],53:[4,49],54:[4,49],55:[4,49],56:[4,49],57:[4,50],58:[4,50],59:[4,50],60:[4,50]}
// Selva 11-29: piezas blancas (Nv10) al principio, verdes (Nv11-20) y algo de azul al final; los huecos con pieza suben poco a poco
for(var n=11;n<=29;n++){var fill=.3+(n-10)*.0063;
 if(n<=15)T[n]=[0,10,(n-10)/5*.5,fill];else if(n<=24)T[n]=[1,11+Math.round((n-16)/8*9),(n-16)/8*.3,fill];else T[n]=[1,20,.3+(n-24)/5*.3,fill]}
module.exports=T;
