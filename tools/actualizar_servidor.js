// COMANDO ÚNICO para poner el servidor (Supabase) al día con el juego. Ejecutar tras añadir o cambiar piezas, materiales, objetos, magias,
// habilidades, personajes o números/reglas del combate de la Arena:   node tools/actualizar_servidor.js
// Hace: (1) docs/supabase_claves_mercado.sql (lo que existe: mercado y Arena), (2) docs/supabase_arena_listas.sql (personajes, habilidades,
// huecos, nivel máximo… que acepta la Arena), (3) docs/supabase_actualizar.sql = 1 + 2 juntos (lo ÚNICO que hay que ejecutar en Supabase),
// (4) la función del servidor de la Arena (supabase/functions/arena-combate: sim.js y k.js) y avisa si hay que volver a desplegarla.
// Tras desplegarla: node tools/actualizar_servidor.js --desplegado   (apunta qué versión está subida). Nota: docs/progresion/arena.md.
'use strict';
var fs=require('fs'),path=require('path'),crypto=require('crypto'),cp=require('child_process'),root=path.join(__dirname,'..');
var fn=path.join(root,'supabase','functions','arena-combate'),marca=path.join(fn,'desplegado.txt');
function huella(){return crypto.createHash('sha1').update(['index.ts','sim.js','k.js'].map(function(n){return fs.readFileSync(path.join(fn,n),'utf8')}).join('\n')).digest('hex')}
if(process.argv[2]==='--desplegado'){fs.writeFileSync(marca,huella()+'\n');console.log('Apuntado: la función arena-combate subida es la versión actual.');process.exit(0)}
// 1) claves del mercado
cp.execFileSync('node',[path.join(__dirname,'claves_mercado.js')],{stdio:'inherit'});
// 2) listas de la Arena, leídas del juego REAL
var G=require('./equilibrio/juego.js')();
var L={ids:G('EQC').slice(),sk:[].concat(Object.keys(G('HSK')),Object.keys(G('VSK')),Object.keys(G('LSK'))),slots:G('SLOTS').map(function(s){return s[0]}),
 lvmax:G('LVMAX'),tr:G('TREQ'),gems:2}; /* gems: huecos de gema por personaje (fijo a 2 en gemEquip) */
var listas="-- LISTAS DE LA ARENA (generado por tools/actualizar_servidor.js; NO editar a mano). Las usa arena_valida (docs/supabase_arena.sql).\n"+
 "create or replace function public.arena_lista() returns jsonb language sql immutable as $$ select '"+JSON.stringify(L).replace(/'/g,"''")+"'::jsonb $$;\n"+
 "revoke execute on function public.arena_lista() from public, anon, authenticated;\n";
fs.writeFileSync(path.join(root,'docs','supabase_arena_listas.sql'),listas);
// 3) todo junto
var todo="-- PUESTA AL DÍA DEL SERVIDOR (generado por tools/actualizar_servidor.js; NO editar a mano). Ejecutar ENTERO en Supabase (SQL Editor o conector).\n"+
 "-- Se puede ejecutar más de una vez. Necesita antitrampas y arena ya creados.\n\n"+fs.readFileSync(path.join(root,'docs','supabase_claves_mercado.sql'),'utf8')+"\n"+listas;
fs.writeFileSync(path.join(root,'docs','supabase_actualizar.sql'),todo);
// 4) función de la Arena
cp.execFileSync('node',[path.join(__dirname,'arena_servidor.js')],{stdio:'inherit'});
var sub=fs.existsSync(marca)?fs.readFileSync(marca,'utf8').trim():'';
console.log('\n1) Ejecutar en Supabase: docs/supabase_actualizar.sql');
console.log(sub===huella()?'2) Función arena-combate: SIN cambios, no hace falta desplegarla.'
 :'2) Función arena-combate: HA CAMBIADO → desplegarla (index.ts, sim.js, k.js) y luego: node tools/actualizar_servidor.js --desplegado');
