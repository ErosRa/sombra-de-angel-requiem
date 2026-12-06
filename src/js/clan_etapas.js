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
 51:[3,4], /* duelo en la arena */
 52:[9,6], /* fieras sueltas */
 53:[4,4,3],
 54:[9,5,5],
 55:[9,4,3], /* gran final de la arena (sin jefe) */
 56:[9,8],
 57:[4,4,7],
 58:[9,3,1],
 59:[9,9,4]
};
/* Jefes del Clan (también puntos de control): k de FN_B. */
var CLJ={35:6,40:0,45:1,50:2,60:2};
/* Jefes con escolta: lista de grupo de la etapa; un número >= 100 es el JEFE de k-100 (60: Erik con un Shinobi y un Kusarigama). */
var CLG={60:[102,3,4]};
/* Dibujo provisional (emoji) de los enemigos sin imagen propia: por k de FN_N y de FN_B. APARTADO (no salen): Oscuro (FN_N 11), Lobo de la noche roja (FN_N 2) y Nika (FN_B 7). */
var CLE_N={11:"🌑"};
var CLE_B={2:"🔱",7:"🐺"};
