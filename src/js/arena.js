/* ARENA (PvP asíncrono, combates automáticos): equipos de defensa y de ataque, cada uno con su FOTO y su propia configuración automática.
   S.ar = {d:{t,pet,c,f}, a:{t,pet,c}}: t = personajes (máx. 3), pet = mascota ("" = la equipada), c = configuración automática
   {au,aui,aum,aiw} (null = aún no tiene: se copia la de la partida), f = foto guardada (solo la defensa; la de ataque se hace al atacar).
   El combate está en arena_sim.js. Nota: docs/progresion/arena.md. */
var ARPOT=3,ARTMAX=40,ARMIN=30,ARDMG=.25; /* pociones virtuales por bando, límite de turnos (1 turno = 3 s de combate), etapa mínima,
 daño entre jugadores (×, para que no caigan de un golpe; las curas van por % de vida y no cambian) */
function arnFix(a){a=a&&typeof a==="object"?a:{};["d","a"].forEach(function(k){var x=a[k]&&typeof a[k]==="object"?a[k]:{};
  a[k]={t:Array.isArray(x.t)?x.t.filter(function(i){return CH[i]}).slice(0,3):[],pet:typeof x.pet==="string"?x.pet:"",
   c:x.c&&typeof x.c==="object"?x.c:null,f:k==="d"&&x.f&&typeof x.f==="object"?x.f:null,up:x.up?1:0}});return a}
/* números del combate de la Arena: salen del juego (no se copian) y se guardan con cada combate para poder repetirlo igual */
function arnK(){var mgr=Object.keys(MG).filter(function(m){return MG[m].r});
 return{v:1,SHDM:SHDM,ULTM:ULTM,XRM:XRM,BRT:BRT,BRKD:BRKD,PRT:PRT,PRRED:PRRED,LYK:LYK,LYHT:LYHT,LYHM:LYHM,LYHP:LYHP,SHM:SHM,SH_T:SH_T,RLM:RLM,
  CURA:MGCURA,ICE_T:ICE_T,ICEM:ICEM,HASTE:HASTE,HASTE_T:HASTE_T,QKM:QKM,QKS:QKS,BUFT:BUFT,IBAR:IBAR,CMDT:CMDT,POT:.35,NPOT:ARPOT,TMAX:ARTMAX,DMG:ARDMG,
  MGR:mgr,AUMG:AUMG.slice()}}
function arnCopy(o){return o===undefined||o===null?null:JSON.parse(JSON.stringify(o))}
/* configuración automática de la partida normal (copia) */
function arnCfgNow(){return{au:arnCopy(S.au)||{},aui:arnCopy(S.aui)||{},aum:arnCopy(S.aum)||{},aiw:arnCopy(S.aiw)||{}}}
function arnCfg(sd){var x=S.ar[sd];if(!x.c)x.c=arnCfgNow();return x.c}
function arnCopyCfg(sd){S.ar[sd].c=arnCfgNow();dirty=true;save()}
/* personajes del equipo: los elegidos que sigan siendo tuyos; si no hay ninguno, el equipo de la partida */
function arnIds(sd){var l=S.ar[sd].t.filter(function(i){return S.own[i]});return l.length?l:team().slice(0,3)}
function arnPet(sd){var k=S.ar[sd].pet,o=k&&S.pets[k];return o&&PETS[k]&&petStars(k,o.n)>0?k:petEqd()}
function arnR(x){return Math.round(x*100)/100}
function arnEq(id){var m=EQM(id),l=[];SLOTS.forEach(function(sl){var p=m[sl[0]];if(p&&EQ[p.t])l.push({s:sl[0],t:p.t,l:p.l,x:arnCopy(p.s)||[]})});return l}
/* FOTO del equipo sd: personajes con sus estadísticas YA calculadas (con la mascota elegida), habilidades, magias, piezas y automático */
function arnSnap(sd){var ids=arnIds(sd),pk=arnPet(sd),old=S.petEq,cs,pb,pw;S.petEq=pk;
 try{cs=ids.map(function(id){var s=st(id);
   return{id:id,n:CH[id][0],lv:S.own[id].lv||1,s:{a:arnR(s.atk),h:arnR(s.hp),d:arnR(s.def),v:arnR(s.vel),c:arnR(s.cd),p:arnR(s.cr),sa:arnR(s.sa||0)},
    ym:ybMax(id),sk:eqSk(id).slice(),mg:magics(id),eq:arnEq(id)}});
  pb=petBonus();pw=ids.length?Math.round(ids.reduce(function(a,i){return a+chPow(i)},0)/ids.length):0}
 finally{S.petEq=old}
 return{v:1,cs:cs,pet:pk?{k:pk,s:petStars(pk,S.pets[pk].n),lv:S.pets[pk].lv||1,r:pb.r,t:pb.t}:null,c:arnCopy(arnCfg(sd)),pw:pw}}
/* ¿la foto de defensa ya no coincide con cómo está el equipo ahora? (punto rojo) */
function arnStale(){var f=S.ar.d.f;return!f||JSON.stringify(f)!==JSON.stringify(arnSnap("d"))}
/* «Actualizar defensa»: nueva foto, se guarda y se sube (si falla, up=0 y se reintenta sola en frPush) */
function arnSaveDef(cb){S.ar.d.f=arnSnap("d");S.ar.d.up=0;dirty=true;save();arnUp(cb)}
/* SERVIDOR (docs/supabase_arena.sql): arena_guardar valida y guarda la defensa; arena_mia da puntos, victorias y si puedes entrar */
var arnSt=null,arnBusy=false;
function arnUp(cb){var f=S.ar.d.f;if(!SB||!CU||!f){if(cb)cb("Entra con tu cuenta (pestaña Partida)");return}arnBusy=true;
 SB.rpc("arena_guardar",{p_def:f}).then(function(r){arnBusy=false;var e=r.error?r.error.message:(r.data&&r.data.error)||null;
  if(!e&&S.ar.d.f===f){S.ar.d.up=1;dirty=true;save()}if(cb)cb(e)},function(){arnBusy=false;if(cb)cb("Sin conexión con la nube")})}
function arnMine(cb){if(!SB||!CU){if(cb)cb(null);return}
 SB.rpc("arena_mia").then(function(r){if(!r.error)arnSt=r.data;if(cb)cb(r.error?null:arnSt)},function(){if(cb)cb(null)})}
function arnSync(){if(S.ar&&S.ar.d.f&&!S.ar.d.up&&!arnBusy&&(S.best|0)>=ARMIN)arnUp()}
/* combate de prueba en local: tu equipo de ataque contra una foto (por defecto, tu propia defensa) */
function arnTest(B,seed){var A=arnSnap("a");return arnSim(A,B||S.ar.d.f||arnSnap("d"),arnK(),seed||1)}
