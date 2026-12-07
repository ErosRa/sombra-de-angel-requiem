// Prepara la función del servidor de la Arena (supabase/functions/arena-combate): copia arena_sim.js y los números del combate (arnK) del juego REAL.
// Hay que volver a ejecutarlo Y volver a subir la función a Supabase cada vez que cambie arena_sim.js o un número del combate (ver docs/progresion/arena.md).
'use strict';
var fs=require('fs'),path=require('path'),G=require('./equilibrio/juego.js')(),d=path.join(__dirname,'..','supabase','functions','arena-combate');
var sim=fs.readFileSync(path.join(__dirname,'..','src','js','arena_sim.js'),'utf8').replace(/\r\n/g,'\n');
fs.writeFileSync(path.join(d,'sim.js'),'// COPIA generada por tools/arena_servidor.js: no editar a mano.\n'+sim+'\nexport { arnSim };\n');
fs.writeFileSync(path.join(d,'k.js'),'// Generado por tools/arena_servidor.js desde el juego (arnK): no editar a mano.\nexport default '+JSON.stringify(G('arnK()'))+';\n');
console.log('Listo: sim.js y k.js en',d);
