// DATOS DEL JUEGO REAL (2026-12-05): core.js, prog.js y tree.js leen de aquí las tablas y números de src/game.js (ya NO se copian a mano).
// K('NOMBRE') devuelve una COPIA (para poder tocarla sin estropear el juego cargado) de cualquier variable del game.js.
'use strict';
var J=require('./juego.js')();
function K(n){return JSON.parse(JSON.stringify(J(n)))}
module.exports={K:K,J:J};
