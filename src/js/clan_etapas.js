// Enemigos de las etapas 31-60 del Clan (plan: docs/progresion/clan_31_60.md). Los usan foeOf (mapa.js) y grpOf (enemigos.js).
/* Etapas normales: lista de tipos (k de FN_N). El primero es el enemigo base de la etapa; con 2 o más sale un grupo (delante el primero). */
var CLN={
 31:[0],
 32:[10,10,10],
 33:[3],
 34:[3,10,10],
 36:[4],
 37:[11],
 38:[4,4],
 39:[11,4,4],
 41:[12],
 42:[13],
 43:[0,0,12],
 44:[12,12,13],
 46:[14],
 47:[3,3],
 48:[14,3,11],
 49:[14,14,3],
 51:[15],
 52:[15,14],
 53:[15,15],
 54:[15,14,3],
 56:[16],
 57:[2,2],
 58:[16,2,2],
 59:[16,16,2]
};
/* Jefes (todo múltiplo de 5 del Clan): k de FN_B. */
var CLJ={35:6,40:0,45:1,50:2,55:7,60:8};
/* Dibujo provisional (emoji) de los enemigos sin imagen propia: por k de FN_N y de FN_B. */
var CLE_N={3:"🥷",4:"🦹",11:"⛓️",12:"⚱️",13:"👤",14:"🛡️",15:"🤺",16:"🌑"};
var CLE_B={0:"🔪",1:"🐍",2:"🔱",7:"🍶",8:"🐺"};
