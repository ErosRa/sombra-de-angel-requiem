// Carga el juego REAL (src/js/*.js) (sin navegador, con un DOM falso) y deja leer cualquier variable del juego: G('MIDA'), G('RCP')…
// Sirve para comprobar que el simulador usa EXACTAMENTE los mismos números y tablas que el juego (ver comprobar.js).
'use strict';
var fs=require('fs'),vm=require('vm'),path=require('path'),AJ=require('../archivos_juego.js');
function fake(){var f=function(){return fake()};return new Proxy(f,{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return 0};if(k==='length')return 0;if(k==='then')return undefined;if(k==='style'||k==='dataset'||k==='classList')return fake();return fake()},set:function(){return true},apply:function(){return fake()},construct:function(){return fake()},has:function(){return true}})}
function load(){
 // game.js ya no existe: son los archivos de src/js/ (orden de index.html), cada uno como script suelto en el mismo ámbito global; init() no se ejecuta
 var ps=AJ.sinInit(AJ.partes(),"globalThis.__G=function(n){return eval(n)};");
 var doc=fake(),ctx={document:doc,window:null,navigator:{userAgent:'node',vibrate:function(){}},localStorage:{getItem:function(){return null},setItem:function(){}},Image:function(){return fake()},performance:{now:function(){return Date.now()}},
  console:console,setTimeout:function(){return 0},setInterval:function(){return 0},clearTimeout:function(){},clearInterval:function(){},requestAnimationFrame:function(){return 0},addEventListener:function(){},matchMedia:function(){return{matches:false,addEventListener:function(){}}},Math:Math,JSON:JSON,Date:Date,Object:Object,Array:Array,String:String,Number:Number,parseFloat:parseFloat,parseInt:parseInt,isNaN:isNaN,Promise:Promise,Set:Set,Map:Map,Error:Error,RegExp:RegExp,AudioContext:function(){return fake()},MutationObserver:function(){return{observe:function(){},disconnect:function(){}}},screen:{},location:{href:''},Audio:function(){return fake()}};
 ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
 var sp=path.join(__dirname,'..','..','src','sprites.js');if(fs.existsSync(sp))vm.runInContext(fs.readFileSync(sp,'utf8'),ctx,{filename:'sprites.js'});
 var tx=path.join(__dirname,'..','..','src','textos.js');if(fs.existsSync(tx))vm.runInContext(fs.readFileSync(tx,'utf8'),ctx,{filename:'textos.js'});
 ps.forEach(function(p){vm.runInContext(p.texto,ctx,{filename:p.nombre})});
 if(!ctx.__G)throw new Error('el juego no llegó al final (el DOM falso no bastó)');
 return ctx.__G}
module.exports=load;
if(require.main===module){var G=load();console.log('NHP',G('NHP'),'MIDA',G('MIDA'),'ULTM',G('ULTM'),'SHM',G('SHM'),'PRRED',G('PRRED'),'RCP',G('RCP').length)}
