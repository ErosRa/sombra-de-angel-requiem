/* OBJETOS AUTOMÁTICOS: S.aui[k]={on:0|1,t:umbral %,r:reserva}. Mismo interruptor del automático (solo etapas superadas). Se mira antes que las habilidades. */
var AUIO=["phoenix","panacea","antidote","ultra","potion","elixir"];
var AUID={potion:{on:1,t:40,r:0,ts:[25,40,50,60]},ultra:{on:0,t:25,r:0,ts:[15,25,40]},elixir:{on:0,t:30,r:0,ts:[20,30,40]},antidote:{on:0,r:0},panacea:{on:0,r:0},phoenix:{on:0,r:0}};
var AURES=[0,1,3,5,10];
var AUITX={potion:"Cura si alguien baja de",ultra:"Cura si alguien baja de",elixir:"Si el equipo medio baja de",antidote:"Si alguien está envenenado",panacea:"Si 2+ aliados tienen un estado malo",phoenix:"Si un aliado cae"};
function auiCfg(k){var c=S.aui&&S.aui[k],d=AUID[k],o={on:d.on,t:d.t,r:d.r};if(c){if(c.on!==undefined)o.on=c.on;if(c.t)o.t=c.t;if(c.r!==undefined)o.r=c.r}return o}
function auiEdit(k){S.aui=S.aui||{};return S.aui[k]=auiCfg(k)}
function auiBad(i){return PSN[i]||STN[i]>0||WEB[i]>0}
/* objeto que usaría el automático ahora: {k,t} o null */
function auItem(id0){if(iaMode("i")==="smart")return iaItem(id0);var ids=team().filter(alive),k,c,i,r,low,sum;
 for(i=0;i<AUIO.length;i++){k=AUIO[i];c=auiCfg(k);if(!c.on||(S.items[k]||0)<=c.r)continue;
  if(k==="phoenix"){if(alive(25)&&auCan(25,"rev"))continue;var d=pickTarget(k);if(d!==null&&d!==undefined)return{k:k,t:d};continue}
  if(k==="antidote"){var p=ids.filter(function(x){return PSN[x]});if(p.length)return{k:k,t:p[0]};continue}
  if(k==="panacea"){if(ids.filter(auiBad).length>=2)return{k:k,t:ids.filter(auiBad)[0]};continue}
  if(k==="elixir"){sum=0;ids.forEach(function(x){sum+=AH[x]/mhp(x)});if(ids.length&&sum/ids.length*100<c.t)return{k:k,t:pickTarget(k)};continue}
  low=pickTarget(k);r=low!==null&&low!==undefined?AH[low]/mhp(low)*100:100;if(r<c.t)return{k:k,t:low}}
 return null}
/* Apartado «🎒 Objetos» dentro de Automático */
function auiBlock(){
 var h='<h3 class="skl dsp'+(skOpen.aui?" open":"")+'" data-tg="aui">🎒 Objetos automáticos</h3>';if(!skOpen.aui)return h;h+='<div class="stx aub">'+iaModes("i","Cura con poción cuando un aliado está en apuros; guarda Ultra poción y Elixir para emergencias; quita estados y revive con Fénix si Lyra no puede. No gasta si el enemigo está casi vencido.");if(iaMode("i")==="smart")return h+'</div>';
 AUIO.slice().reverse().forEach(function(k){var c=auiCfg(k),d=AUID[k];
  h+='<div class="aur"><div class="aurh"><span>'+ITEMS[k].i+'</span><b>'+ITEMS[k].n+' <small class="dim">×'+(S.items[k]||0)+'</small></b><button class="btn'+(c.on?" on":"")+'" data-ai="'+k+'" data-ak="on">'+(c.on?"Sí":"No")+'</button></div>';
  if(c.on){h+='<div class="dim">'+AUITX[k]+'</div>';
   if(d.ts)h+='<label>Umbral<select data-aisel="t" data-ai="'+k+'">'+d.ts.map(function(v){return '<option value="'+v+'"'+(v===c.t?" selected":"")+'>'+v+' %</option>'}).join("")+'</select></label>';
   h+='<label>Guardar al menos<select data-aisel="r" data-ai="'+k+'">'+AURES.map(function(v){return '<option value="'+v+'"'+(v===c.r?" selected":"")+'>'+(v?v+" en la mochila":"Ninguno")+'</option>'}).join("")+'</select></label>'}
  h+='</div>'});
 return h+'<div class="dim">Usan el turno de quien tenga la barra amarilla llena, antes que las habilidades. Solo en etapas ya superadas.</div></div>'}
function auiClick(b){var c=auiEdit(b.dataset.ai);c.on=c.on?0:1;dirty=true;save();skKey="";render()}
function auiChange(e){var s=e.target.closest("select[data-aisel]");if(!s)return false;var c=auiEdit(s.dataset.ai);c[s.dataset.aisel]=+s.value;dirty=true;save();skKey="";render();return true}
