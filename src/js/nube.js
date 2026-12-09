// Reiniciar, exportar/importar y guardado en la nube. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
function evt(k){
 if($("p-battle").hidden)return;
 var foe=TF(),to=C(foe);
 if(k==="win"){dissolveFoe(foe);mk("burst","✨",to,"#ffd86b",600)}
 else [].forEach.call($("allies").children,hurtAlly);
}
function giftStart(){
 if(S.gift2)return;S.gift2=1;if(!S.own[26])S.own[26]={n:1};
 fixTeam();dirty=true;
}
function askConfirm(title,msg,yes,cb){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2 style="color:#ff6a6a">⚠ '+title+'</h2><p>'+msg+'</p><div class="sumrow" style="justify-content:center"><button class="btn" data-y="1" style="border-color:#ff6a6a">'+yes+'</button><button class="btn" data-y="0">Cancelar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;o.remove();if(b.dataset.y==="1")cb()});
 document.body.appendChild(o);
}
function resetAll(){
 STC(victT);vHide();vict=0;
 S=fresh();S.verSeen=VERSION;fkey="";fsKey={};AH={};YB={};TGA={};PSN={};STN={};WEB={};CQ={};TGE=0;BF={};HT={};SHL={};FOT={};TE().ICE=0;PROV=0;LYH=0;TE().BRK=0;PVA=false;REVU=false;busy=false;gen++;lastRes=[];cmdFor=null;partyKey="";arenaKey="";mapKey="";mapCur=0;
 try{localStorage.removeItem("crystal-chronicles")}catch(e){}
 S.gift=1;giftStart();dirty=true;initHP();spawn();closeCmd();$("log").innerHTML="";
 var bt=document.querySelector('.tab[data-p="battle"]');if(bt)bt.click();
 save();render();log("Partida borrada. ¡Empiezas de cero!");askName(true);
}
var SVP="CCI1:";
function svCode(){save();return SVP+btoa(unescape(encodeURIComponent(JSON.stringify(S))))}
function svExport(){
 var t=$("svt"),c=svCode();t.value=c;
 var ok=function(){$("svm").textContent="Código copiado. Pégalo en el otro dispositivo, en la pestaña Partida, y pulsa «Cargar partida»."},
  man=function(){t.focus();t.select();$("svm").textContent="Código listo. Selecciónalo entero y cópialo a mano."};
 try{navigator.clipboard.writeText(c).then(ok,man)}catch(e){man()}
}
function svParse(c){
 c=(c||"").replace(/\s+/g,"");if(c.indexOf(SVP)!==0)return null;
 try{var o=JSON.parse(decodeURIComponent(escape(atob(c.slice(SVP.length)))));return o&&typeof o==="object"&&typeof o.stage==="number"&&o.own&&typeof o.own==="object"?o:null}catch(e){return null}
}
function svImport(){
 var o=svParse($("svt").value);
 if(!o){$("svm").textContent="Ese código no es válido. Copia el código completo desde la pestaña Partida del otro dispositivo.";return}
 askConfirm("¿Cargar esta partida?","Sustituirá la partida de este dispositivo (etapa "+S.stage+") por la del código (etapa "+o.stage+"). No se puede deshacer.","Sí, cargar",function(){S=o;save();location.reload()});
}
/* GUARDADO EN LA NUBE (2026-12-04, Supabase; detalle en docs/progresion/nube.md). Opcional: sin cuenta todo sigue igual (localStorage + código). Con cuenta, la partida `S` se sube a la tabla `saves` (una fila por jugador, protegida por RLS) y se baja en otro dispositivo. `cc-sync` guarda la marca `updated_at` de la última versión de la nube que este dispositivo vio: si al subir ya no coincide, otro dispositivo subió algo → se pregunta qué partida conservar (nunca se pisa en silencio). Las claves de aquí son PÚBLICAS (publishable); la secreta nunca va en el código. */
var SBU="https://pmobltfpdbayvwvrmuhg.supabase.co",SBK="sb_publishable_EaMXlOceZ2T5_IVNZm3H1Q_zhaILDzj",SB=null,CU=null,SYNK="cc-sync",clSync=null,clLast="",clBusy=false,clPause=false,clStarted="",clMt="",clH=null,clT=0,clSig=null;
/* clT = hora (S.t) del último guardado local al arrancar; clSync.lt = la de la última subida/sincronización: si hay menos de 1 minuto de diferencia, aquí solo se jugó el último trocito tras subir y se baja la nube sin preguntar (2026-12-04, segunda corrección: la huella sola casi nunca coincidía porque el juego sigue cambiando hasta cerrar). clH = huella de la partida de este dispositivo nada más arrancar (antes del AFK); clSync.h = huella de la última subida/sincronización: si coinciden, aquí no se ha jugado desde entonces y se baja la nube sin preguntar (2026-12-04) */

function clMark(u,at,h,lt){clSync={u:u,at:at,h:h==null?null:h,lt:lt==null?null:lt};try{localStorage.setItem(SYNK,JSON.stringify(clSync))}catch(e){}}
function clMsg(t){clMt=t;var m=$("clm");if(m)m.textContent=t}
function clHash(s){var h=5381,i=0;for(;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return h}
function clStr(){var t=S.t;S.t=0;var j=JSON.stringify(S);S.t=t;return j}
function clName(){var m=(CU&&CU.user_metadata)||{};return (m.custom_claims&&m.custom_claims.global_name)||m.full_name||m.name||m.user_name||"tu cuenta"}
function clHora(d){try{return new Date(d).toLocaleString("es-ES",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch(e){return ""}}
function clUI(){clUI0();var m=$("clm");if(m&&clMt)m.textContent=clMt}
function clUI0(){var b=$("cloud");if(!b)return;
 if(!SB){b.innerHTML='<p class="dim">La nube no está disponible ahora (sin conexión o bloqueada por el navegador). Puedes usar el código de abajo.</p>';return}
 if(!CU){b.innerHTML='<p class="dim">Entra con tu cuenta y tu partida se guarda sola en la nube. En otro dispositivo, entra con la misma cuenta y sigue donde lo dejaste.</p><div class="sumrow"><button class="btn" data-cl="in:discord">Entrar con Discord</button><button class="btn" data-cl="in:google">Entrar con Google</button></div><div class="dim" id="clm"></div><p class="dim">Privacidad: al entrar, tu partida se guarda en un servidor externo (Supabase) ligada a tu cuenta; solo tú puedes leerla. El creador del juego puede ver en un panel el nombre y, si tu cuenta lo tiene, el correo de quien ha entrado. Es opcional.</p><p class="dim"><a href="privacidad.html" target="_blank" rel="noopener">Política de privacidad</a> · <a href="condiciones.html" target="_blank" rel="noopener">Condiciones de uso</a></p>';return}
 b.innerHTML='<p>☁ Conectado como <b>'+esc(clName())+'</b>. Tu partida se sube sola cada 20 segundos si hay cambios.</p><div class="sumrow"><button class="btn" data-cl="up">Subir ahora</button><button class="btn" data-cl="down">Bajar de la nube</button><button class="btn" data-cl="out">Salir</button></div><div class="sumrow"><button class="btn" data-cl="del">Borrar mi partida de la nube</button></div><div class="dim" id="clm"></div><p class="dim"><a href="privacidad.html" target="_blank" rel="noopener">Política de privacidad</a> · <a href="condiciones.html" target="_blank" rel="noopener">Condiciones de uso</a></p>'}
function clOk(o){return o&&typeof o==="object"&&typeof o.stage==="number"&&o.own&&typeof o.own==="object"}
function clTake(c){STC(victT);S=c.data;clNoSave=true;try{localStorage.setItem("crystal-chronicles",JSON.stringify(S))}catch(e){}fightClear();clMark(CU.id,c.updated_at,null,c.data&&c.data.t);try{sessionStorage.setItem("ccNube","1")}catch(e){}location.reload()} /* se escribe la partida de la nube TAL CUAL (con su S.t) para que al recargar el juego calcule el AFK desde la última vez que se jugó en el otro dispositivo; antes: save() le ponía la hora de ahora y ese AFK se perdía; y se borra el combate guardado, que era del otro juego */
function clAsk(c){
 clPause=true;
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>☁ ¿Qué partida conservas?</h2><p>La nube y este dispositivo tienen partidas distintas. La que no elijas se pierde.</p><p><b>Nube:</b> etapa '+(c.stage|0)+' · '+clHora(c.updated_at)+'<br><b>Este dispositivo:</b> etapa '+(S.stage|0)+' · '+clHora(S.t)+'</p><div class="sumrow" style="justify-content:center"><button class="btn" data-k="cloud">Usar la de la nube</button><button class="btn" data-k="local" style="border-color:#ff6a6a">Usar la de este dispositivo</button><button class="btn" data-k="later">Decidir luego</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var k=b.dataset.k;o.remove();
  if(k==="cloud"){if(clOk(c.data))clTake(c);else{clPause=false;clMsg("La partida de la nube está dañada; no se ha cambiado nada.")}}
  else if(k==="local"){clPause=false;clUp("force",true)}
  else clMsg("Sincronización en pausa hasta que recargues el juego.")});
 document.body.appendChild(o);
}
function clUp(mode,manual){
 if(!SB||!CU||clPause||clBusy)return;
 if(!mode){if(!clSync||clSync.u!==CU.id)return;mode="upd"}
 save();var s=clStr();if(!manual&&mode==="upd"&&s===clLast)return;
 clBusy=true;var at=new Date().toISOString(),T=SB.from("saves"),q,
  fin=function(r){clBusy=false;
   if(r.error&&r.error.code==="23505"||(mode==="upd"&&!r.error&&(!r.data||!r.data.length))){clStarted="";clStart();return}
   if(r.error){clMsg("No se pudo subir: "+r.error.message);return}
   var u=Array.isArray(r.data)?r.data[0]:r.data;clMark(CU.id,u.updated_at,clHash(s),S.t);clLast=s;clMsg("✓ Subida a la nube ("+clHora(u.updated_at)+").");try{frPush()}catch(e){}};
 if(mode==="ins")q=T.insert({user_id:CU.id,data:S,stage:S.stage|0,updated_at:at}).select("updated_at");
 else if(mode==="force")q=T.upsert({user_id:CU.id,data:S,stage:S.stage|0,updated_at:at}).select("updated_at");
 else q=T.update({data:S,stage:S.stage|0,updated_at:at}).eq("user_id",CU.id).eq("updated_at",clSync.at).select("updated_at");
 q.then(fin,function(e){clBusy=false;clMsg("Sin conexión con la nube; se reintentará.")});
}
function clStart(){
 if(!SB||!CU||clStarted===CU.id)return;clStarted=CU.id;clMsg("Comprobando la nube…");
 SB.from("saves").select("data,stage,updated_at").eq("user_id",CU.id).maybeSingle().then(function(r){
  if(r.error){clStarted="";clMsg("No se pudo leer la nube: "+r.error.message);return}
  var c=r.data;
  if(!c){clUp("ins",true);return}
  if(clSync&&clSync.u===CU.id&&clSync.at===c.updated_at&&((clSync.h!=null&&clSync.h===clH)||(clSync.lt!=null&&clT-clSync.lt<60000))){clMsg("✓ Sincronizado con la nube.");return} /* 2026-12-04: «sincronizado» SOLO si este dispositivo tampoco cambió desde la última subida; antes bastaba que la nube no hubiera cambiado, y una partida NUEVA hecha sin sesión se subía encima de la de la nube */
  if(clSync&&clSync.u===CU.id&&clOk(c.data)&&((clSync.h!=null&&clSync.h===clH)||(clSync.lt!=null&&clT-clSync.lt<60000))){clTake(c);return} /* este dispositivo no ha cambiado desde la última sincronización y la nube es más nueva: se baja sola */
  if(clSync&&clSync.u===CU.id&&clSync.at===c.updated_at&&(S.stage|0)>=(c.stage|0)&&(S.hero||S.kills)){clUp("upd",true);return} /* la nube no cambió desde mi última subida y este dispositivo avanzó: se sube sola, sin preguntar */
  if(!S.hero&&S.stage<=1&&!S.kills&&clOk(c.data)){clTake(c);return}
  clAsk(c)},function(){clStarted="";clMsg("Sin conexión con la nube.")});
}
function clInit(){
 var pk=$("p-rank");if(pk)pk.addEventListener("click",rkClick);var pa=$("p-arena");if(pa){pa.addEventListener("click",arnClick);pa.addEventListener("change",arnChange)}var pf=$("p-fri");if(pf){pf.addEventListener("click",frClick);pf.addEventListener("keydown",function(e){if(e.key!=="Enter"||!SB||!CU)return;if(e.target.id==="frn")frNick();else if(e.target.id==="fra")frAdd()})}frUI();var pc=$("p-chat");if(pc){pc.addEventListener("click",chClick);pc.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="chi")chSend("ch")})}var cw=$("chw");if(cw){cw.addEventListener("click",function(e){chwClick(e);chClick(e)});cw.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="cwi")chSend("cw")})}document.addEventListener("click",function(e){if(window.innerWidth>=760||!chwOn()||!chwOpen())return;if(e.target.closest("#chw,.ovl"))return;chwSet(false)},true);var pm=$("p-mkt");if(pm){pm.addEventListener("click",mkClick);pm.addEventListener("input",function(e){if(e.target.id==="mkq"){mkQ=e.target.value;mkRender()}})}chUI();chwShow();mkRender();
 try{if(sessionStorage.getItem("ccNube")){sessionStorage.removeItem("ccNube");clMt="✓ Partida actualizada desde la nube.";log("☁ Partida actualizada desde la nube.")}}catch(e){}
 var L=window.supabase;if(!L||!L.createClient){clUI();return}
 try{SB=L.createClient(SBU,SBK,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(e){SB=null;clUI();return}
 visitaRegistrar();
 /* CONTADOR DE JUGADORES (2026-12-04): canal «online» de Supabase con presencia; cada pestaña abierta es una conexión con clave al azar y SIN datos (no se sabe quién es). Cuenta todos los juegos abiertos, hayan entrado o no con cuenta. Si falla, el contador queda oculto. */
 try{var onK="p"+Math.random().toString(36).slice(2,10),onC=SB.channel("online",{config:{presence:{key:onK}}});
  onC.on("presence",{event:"sync"},function(){var ps=onC.presenceState(),n=Object.keys(ps).length,b=$("onl");frOn={};Object.keys(ps).forEach(function(k){(ps[k]||[]).forEach(function(m){if(m&&m.u)frOn[m.u]=1})});if(frVis())frUI();if(!b)return;$("onln").textContent=n;b.hidden=n<1});
  clOnC=onC;onC.subscribe(function(st){if(st==="SUBSCRIBED"){clOnS=1;onC.track({o:1,u:CU?CU.id:null})}})}catch(e){}
 SB.auth.onAuthStateChange(function(ev,s){setTimeout(function(){CU=s&&s.user||null;if(!CU)clStarted="";var nu=CU?CU.id:"";if(nu!==frU){frU=nu;frTried=0;frBt=-1;frPw=-1;frSn="";frUn={};frCv=null;frP=undefined;frL=[];frN=0;frMsg="";frEdit=false}if(clOnC&&clOnS)try{clOnC.track({o:1,u:nu||null})}catch(e){}if(!CU&&chCh){try{SB.removeChannel(chCh)}catch(e){}chCh=null;chM=[]}if(!CU&&frWCh){try{SB.removeChannel(frWCh)}catch(e){}frWCh=null}clUI();frUI();if(!CU){mkL=[];mkMine=[];mkG=0}chUI();chwShow();mkRender();rkUI();if(CU){clStart();frLoad();chSub();chStaff();mkWallet();frWSub();frUnLoad()}},0)});
 setInterval(function(){try{clUp()}catch(e){}},20000);
 /* SUBIDA AL INSTANTE EN CAMBIOS IMPORTANTES (2026-12-04, pedido del usuario: dejar farmeando algo, cerrar y no esperar 20 s): cada 1,5 s se mira una firma de lo importante (etapa, mascota, bucle, ruta, equipo, farmeo elegido, equipo puesto); si cambia, se sube sin esperar al reloj de 20 s. */
 setInterval(function(){try{if(!CU||!clSync||clBusy||clPause)return;var g=JSON.stringify([S.stage,S.sub,S.petEq,S.loop,S.lpR,S.route,S.team,S.farm&&S.farm.wood&&S.farm.wood.id,S.farm&&S.farm.ore&&S.farm.ore.id,S.eq]);if(g===clSig)return;var f=clSig===null;clSig=g;if(!f)clUp()}catch(e){}},1500);
 setInterval(function(){try{if(CU&&!document.hidden){frLoad();frUnLoad()}}catch(e){}},45000);
 setInterval(function(){try{if(CU&&chSeen()&&!document.hidden)chLoad()}catch(e){}},10000);
 setInterval(function(){try{if(CU)mkWallet()}catch(e){}},45000);setInterval(function(){try{if(CU&&mkVis()&&!document.hidden)mkLoad()}catch(e){}},20000);
 document.addEventListener("visibilitychange",function(){if(document.hidden)try{clUp()}catch(e){}});window.addEventListener("pagehide",function(){try{clUp()}catch(e){}});
 $("cloud").addEventListener("click",function(e){var b=e.target.closest("button[data-cl]");if(!b||!SB)return;var k=b.dataset.cl;
  if(k.indexOf("in:")===0){save();clMsg("Abriendo el inicio de sesión…");SB.auth.signInWithOAuth({provider:k.slice(3),options:{redirectTo:location.origin+location.pathname}})}
  else if(k==="up"){if(!CU)return;if(!clSync||clSync.u!==CU.id){clStarted="";clStart()}else clUp("upd",true)}
  else if(k==="down"){if(!CU)return;SB.from("saves").select("data,stage,updated_at").eq("user_id",CU.id).maybeSingle().then(function(r){
    if(r.error||!r.data||!clOk(r.data.data)){clMsg(r.error?"No se pudo leer la nube.":"Todavía no hay partida en la nube.");return}
    askConfirm("¿Bajar la partida de la nube?","Sustituirá la de este dispositivo (etapa "+S.stage+") por la de la nube (etapa "+(r.data.stage|0)+", "+clHora(r.data.updated_at)+"). No se puede deshacer.","Sí, bajar",function(){clTake(r.data)})})}
  else if(k==="del"){if(!CU)return;askConfirm("¿Borrar tu partida de la nube?","Se borra la copia de la nube (la de este dispositivo no se toca). Después puedes volver a subirla con «Subir ahora». Tu cuenta sigue existiendo: para borrarla del todo, escribe a kenshiin en Discord.","Sí, borrar",function(){SB.from("saves").delete().eq("user_id",CU.id).then(function(r){if(r.error){clMsg("No se pudo borrar: "+r.error.message);return}clSync=null;clLast="";try{localStorage.removeItem(SYNK)}catch(e){}clStarted="";clMsg("✓ Partida borrada de la nube.")})})}
  else if(k==="out"){SB.auth.signOut({scope:"local"})}});
 clUI();
}
