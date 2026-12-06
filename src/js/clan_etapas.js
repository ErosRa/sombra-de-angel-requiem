// Enemigos de las etapas 31-60 del Clan (plan: docs/progresion/clan_31_60.md). Los usan foeOf (mapa.js) y grpOf (enemigos.js).
/* Etapas normales: lista de tipos (k de FN_N). El primero es el enemigo base de la etapa; con 2 o más sale un grupo (delante el primero). */
var CLN={
 31:[0],
 32:[10,10,10],
 33:[3],
 34:[3,10,10],
 36:[4],
 37:[5,5],
 38:[4,6],
 39:[4,4,5],
 41:[1,1,0],
 42:[8,7],
 43:[0,0,8],
 44:[3,8,1],
 46:[3,3],
 47:[4,3],
 48:[3,3,3],
 49:[4,4,3],
 51:[11],
 52:[11,9],
 53:[11,11],
 54:[11,4,3],
 56:[12],
 57:[2,2],
 58:[12,2,2],
 59:[12,12,2]
};
/* Jefes (todo múltiplo de 5 del Clan): k de FN_B. */
var CLJ={35:6,40:0,45:1,50:2,55:7,60:8};
/* Dibujo provisional (emoji) de los enemigos sin imagen propia: por k de FN_N y de FN_B. */
var CLE_N={4:"⛓️",11:"🤺",12:"🌑"};
var CLE_D={0:"🧑‍🌾"}; /* dibujo del jefe con DISFRAZ (k de FN_B) */
var CLE_B={0:"🔪",1:"🐍",2:"🔱",7:"🍶",8:"🐺"};
