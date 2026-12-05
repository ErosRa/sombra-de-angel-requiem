/* Genera docs/supabase_claves_mercado.sql: la lista de piezas, materiales, objetos y gemas que EXISTEN en el juego, para que el servidor
   (tabla market_keys, ver docs/supabase_antitrampas.sql) deje venderlas en el mercado. Ejecutar con: node tools/claves_mercado.js
   Carga src/sprites.js y los src/js/*.js (en el orden de index.html) en un `vm` con un `document` falso hasta la función mkInfo y vuelca EQ, RLV, NST, MAT, ITEMS y MG.
   Se para al llegar al archivo src/js/mercado.js (tras las tablas). Si se renombra o se mueve, cambiar PARADA. */
var fs=require('fs'),vm=require('vm'),path=require('path'),root=path.join(__dirname,'..');
var ps=require('./archivos_juego.js').partes(),PARADA='js/mercado.js',k=ps.findIndex(function(p){return p.nombre===PARADA});
if(k<0)throw new Error('no se encuentra '+PARADA);
ps=ps.slice(0,k);ps.push({nombre:'tablas',texto:'globalThis.__T={EQ:EQ,RLV:RLV,NST:NST,MAT:MAT,ITEMS:ITEMS,MG:MG};throw new Error("STOP");'});
function P(){return new Proxy(function(){},{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return 0};if(k==='length')return 0;if(k==='then')return undefined;return P()},apply:function(){return P()},construct:function(){return P()},set:function(){return true}})}
var ctx={console:console,document:P(),window:P(),navigator:P(),location:{hostname:'x',search:'',hash:''},localStorage:{getItem:function(){return null},setItem:function(){},removeItem:function(){}},setTimeout:function(){return 0},setInterval:function(){return 0},requestAnimationFrame:function(){return 0},Image:function(){return P()},Audio:function(){return P()},matchMedia:function(){return P()}};
ctx.globalThis=ctx;vm.createContext(ctx);
try{vm.runInContext(fs.readFileSync(path.join(root,'src/sprites.js'),'utf8'),ctx);ps.forEach(function(p){vm.runInContext(p.texto,ctx,{filename:p.nombre})})}catch(e){if(e.message!=='STOP')throw e}
var T=ctx.__T;if(!T)throw new Error('no se pudieron leer las tablas');
var rows=[],q=function(s){return "'"+String(s).replace(/'/g,"''")+"'"};
Object.keys(T.EQ).forEach(function(k){var r=T.EQ[k][3],l=T.RLV[r];rows.push("('eq',"+q(k)+","+r+","+l[0]+","+l[1]+","+(T.NST[r]-1)+")")});
Object.keys(T.MAT).forEach(function(k){rows.push("('mat',"+q(k)+",null,null,null,null)")});
Object.keys(T.ITEMS).forEach(function(k){rows.push("('item',"+q(k)+",null,null,null,null)")});
Object.keys(T.MG).forEach(function(k){rows.push("('gem',"+q(k)+",null,null,null,null)")});
var out="-- CLAVES DEL MERCADO (generado por tools/claves_mercado.js; NO editar a mano). Pegar ENTERO en Supabase > SQL Editor > Run cada vez que se añadan piezas, materiales, objetos o magias nuevas al juego.\n-- Necesita supabase_antitrampas.sql. Se puede ejecutar más de una vez.\ninsert into public.market_keys (kind, key, rar, lmin, lmax, nst) values\n  "+rows.join(",\n  ")+"\non conflict (kind, key) do update set rar = excluded.rar, lmin = excluded.lmin, lmax = excluded.lmax, nst = excluded.nst;\n";
fs.writeFileSync(path.join(root,'docs/supabase_claves_mercado.sql'),out);console.log(rows.length+' claves escritas en docs/supabase_claves_mercado.sql');
