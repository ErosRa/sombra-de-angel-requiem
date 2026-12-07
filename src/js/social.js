// Amigos y chat. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* AMIGOS (2026-12-04; detalle en docs/progresion/social.md y SQL en docs/supabase_amigos.sql). Tablas `profiles` (apodo y etapa públicos, NO la partida) y `friends` (a pide, b acepta). Todo con RLS. «Conectado» sale del canal de presencia «online», que ahora también publica el id de la cuenta. frP: undefined = cargando, null = sin apodo todavía; frL = relaciones ya con apodo y etapa del otro. */
var frP=undefined,frL=[],frOn={},frMsg="",frSt=-1,frPw=-1,frBusy=false,frEdit=false,frN=0,frU="",frTried=0,frBt=-1,frErr="",clOnC=null,clOnS=0,FRRE=/^[A-Za-z0-9_ ÁÉÍÓÚÜÑáéíóúüñ]{3,16}$/;
function frVis(){var p=$("p-fri");return !!p&&!p.hidden}
function frUI(){var b=$("frb");if(!b)return;var h,me=CU&&CU.id;
 if(!SB)h='<p class="dim">Los amigos necesitan la nube, y no está disponible ahora (sin conexión o bloqueada por el navegador).</p>';
 else if(!CU)h='<p class="dim">Para tener amigos entra con tu cuenta (Discord o Google) en la pestaña Partida.</p><div class="sumrow"><button class="btn" data-fr="go">Ir a Partida</button></div>';
 else if(frP===undefined)h=frErr?'<p>No se pudieron cargar los amigos.</p><p class="dim">'+esc(frErr)+'</p><div class="sumrow"><button class="btn" data-fr="re">Reintentar</button></div>':'<p class="dim">Cargando…</p>';
 else if(frP===null||frEdit)h='<p>Elige tu apodo: es el nombre que verán tus amigos (3 a 16 letras, números o espacios).</p><div class="sumrow"><input id="frn" maxlength="16" placeholder="Tu apodo" value="'+esc(frP?frP.nick:cleanName(S.hero||CH[26][0]))+'" autocomplete="off"><button class="btn" data-fr="nick">Guardar</button>'+(frP?'<button class="btn" data-fr="cx">Cancelar</button>':'')+'</div><p class="dim">Tu apodo y tu etapa los pueden ver los demás jugadores con cuenta.</p>';
 else{var rq=frL.filter(function(x){return !x.ok&&!x.mine}),sn=frL.filter(function(x){return !x.ok&&x.mine}),fr=frL.filter(function(x){return x.ok}).sort(function(a,c){return (frOn[c.id]?1:0)-(frOn[a.id]?1:0)||a.nick.localeCompare(c.nick)});
  h='<p>Tu apodo: <b>'+esc(frP.nick)+'</b> <button class="btn" data-fr="chg">Cambiar</button></p><div class="sumrow"><input id="fra" maxlength="16" placeholder="Apodo de tu amigo" autocomplete="off"><button class="btn" data-fr="add">Añadir amigo</button></div>';
  if(rq.length)h+='<h3>Solicitudes para ti</h3>'+rq.map(function(x){return '<div class="frr"><span>'+esc(x.nick)+' · etapa '+x.stage+'</span><span><button class="btn" data-fr="ok:'+x.id+'">✓ Aceptar</button> <button class="btn" data-fr="no:'+x.id+'">✕</button></span></div>'}).join("");
  if(sn.length)h+='<h3>Enviadas</h3>'+sn.map(function(x){return '<div class="frr dim"><span>Esperando a '+esc(x.nick)+'</span><button class="btn" data-fr="no:'+x.id+'">Cancelar</button></div>'}).join("");
  h+='<h3>Amigos ('+fr.length+')</h3>'+(fr.length?fr.map(function(x){return '<div class="frr tap" data-fr="info:'+x.id+'"><span>'+(frOn[x.id]?'🟢':'⚪')+' '+esc(x.nick)+chTag(x.id)+(frUn[x.id]?' <b class="frb">'+frUn[x.id]+"</b>":"")+'</span><span>Etapa '+x.stage+'</span></div>'}).join(""):'<p class="dim">Todavía no tienes amigos. Escribe arriba el apodo de alguien para enviarle una solicitud.</p>')}
 if(frMsg&&CU)h+='<div class="dim" id="frm">'+esc(frMsg)+'</div>';
 var fa=document.activeElement,keep=fa&&fa.id&&b.contains(fa)?{i:fa.id,v:fa.value}:null;
 b.innerHTML=h;if(keep){var el=$(keep.i);if(el){el.value=keep.v;el.focus()}}}
function frLoad(){if(!SB||!CU||frBusy)return;frBusy=true;var me=CU.id;
 SB.from("profiles").select("nick,stage").eq("user_id",me).maybeSingle().then(function(r){
  if(r.error)throw r.error;frP=r.data||null;if(frP)frSt=frP.stage;
  var pre=Promise.resolve();
  /* APODO AUTOMÁTICO (2026-12-04, pedido del usuario): sin apodo todavía, se usa el nombre del protagonista; si ya lo tiene otra persona o no vale, se pide uno (con ese nombre ya escrito). Solo se intenta una vez por sesión. */
  if(!frP&&!frTried){frTried=1;var nk=cleanName(S.hero||CH[26][0]);
   if(FRRE.test(nk))pre=SB.from("profiles").upsert({user_id:me,nick:nk,stage:S.stage|0,updated_at:new Date().toISOString()}).then(function(q){if(q.error)frMsg=/no permitido/.test(q.error.message)?"El nombre de tu protagonista no está permitido como apodo: elige otro.":q.error.code==="23505"?"El nombre de tu protagonista («"+nk+"») ya lo usa otra persona: elige otro apodo.":"No se pudo crear tu apodo: "+q.error.message;else{frP={nick:nk,stage:S.stage|0};frSt=S.stage|0;frMsg="✓ Tu apodo es «"+nk+"», el nombre de tu protagonista. Puedes cambiarlo cuando quieras."}});
   else frMsg="El nombre de tu protagonista no sirve como apodo (3 a 16 letras, números o espacios): elige uno."}
  return pre.then(function(){return SB.from("friends").select("a,b,status")}).then(function(f){
   if(f.error)throw f.error;var rows=f.data||[],ids=rows.map(function(x){return x.a===me?x.b:x.a});
   if(!ids.length){frL=[];return}
   return SB.from("profiles").select("user_id,nick,stage").in("user_id",ids).then(function(p){
    if(p.error)throw p.error;var m={};(p.data||[]).forEach(function(x){m[x.user_id]=x});
    frL=rows.map(function(x){var id=x.a===me?x.b:x.a,q=m[id]||{};return {id:id,nick:q.nick||"?",stage:q.stage|0,ok:x.status==="ok",mine:x.a===me}})})})
 }).then(function(){frBusy=false;frN=frL.filter(function(x){return !x.ok&&!x.mine}).length;frPush();frErr="";frUI();chUI();if(mkVis())mkRender();render()},function(e){frBusy=false;frErr=String(e&&e.message||e||"error desconocido");frUI()})}
function frPush(){if(!SB||!CU||!frP)return;var bt=S.best|0,pw=teamPow()|0;if(frBt!==bt||frPw!==pw){frBt=bt;frPw=pw;SB.from("profiles").update({best:bt,power:pw}).eq("user_id",CU.id).then(function(){})} /* etapa más alta superada: el servidor la usa para abrir el mercado (profiles.best, ver supabase_mercado.sql); si la columna aún no existe el error se ignora */
 var sn="";try{sn=JSON.stringify(frSnap())}catch(e){}if(sn&&sn!==frSn){frSn=sn;SB.from("profile_public").upsert({user_id:CU.id,data:JSON.parse(sn),updated_at:new Date().toISOString()}).then(function(){},function(){})} /* foto del perfil para los amigos (equipo, mascotas, estadísticas); si la tabla aún no existe, el error se ignora */
 if(frSt===(S.stage|0))return;frSt=S.stage|0;SB.from("profiles").update({stage:frSt,updated_at:new Date().toISOString()}).eq("user_id",CU.id).then(function(){})}
function frFin(ok,t){frMsg=ok?t:"No se pudo: "+t;frUI()}
function frAccept(id){SB.from("friends").update({status:"ok"}).eq("a",id).eq("b",CU.id).then(function(r){frMsg=r.error?"No se pudo aceptar: "+r.error.message:"✓ Ahora sois amigos.";frLoad();frUI()})}
function frDel(id){var me=CU.id;SB.from("friends").delete().or("and(a.eq."+me+",b.eq."+id+"),and(a.eq."+id+",b.eq."+me+")").then(function(r){frMsg=r.error?"No se pudo: "+r.error.message:"✓ Hecho.";frLoad();frUI()})}
function frNick(){var v=($("frn").value||"").trim().replace(/\s+/g," ");
 if(!FRRE.test(v)){frMsg="El apodo debe tener de 3 a 16 letras, números, espacios o _.";frUI();return}
 SB.from("profiles").upsert({user_id:CU.id,nick:v,stage:S.stage|0,updated_at:new Date().toISOString()}).then(function(r){
  if(r.error){frMsg=r.error.code==="23505"?"Ese apodo ya está cogido, prueba otro.":/no permitido/.test(r.error.message)?"Ese apodo no está permitido, elige otro.":"No se pudo guardar: "+r.error.message;frUI();return}
  frP={nick:v,stage:S.stage|0};frSt=S.stage|0;frEdit=false;frMsg="✓ Apodo guardado.";frUI();frLoad()})}
function frAdd(){var v=($("fra").value||"").trim();if(v.length<3){frMsg="Escribe el apodo completo de tu amigo.";frUI();return}
 SB.from("profiles").select("user_id,nick,stage").ilike("nick",v.replace(/[\\%_]/g,"\\$&")).maybeSingle().then(function(r){
  if(r.error||!r.data){frMsg="No hay nadie con ese apodo.";frUI();return}
  var u=r.data;if(u.user_id===CU.id){frMsg="Ese apodo es el tuyo 🙂";frUI();return}
  frReq(u.user_id,u.nick)})}
function frReq(uid,nick){var ex=frL.filter(function(x){return x.id===uid})[0];
 if(ex){if(!ex.ok&&!ex.mine){frAccept(uid);return}frMsg=ex.ok?"Ya sois amigos.":"Ya le enviaste una solicitud.";frUI();return}
 SB.from("friends").insert({a:CU.id,b:uid,status:"pending"}).then(function(r2){frMsg=r2.error?"No se pudo enviar: "+r2.error.message:"✓ Solicitud enviada a "+nick+".";frLoad();frUI()})}
function frCard(id){var x=frL.filter(function(y){return y.id===id})[0];if(!x)return;
 var o=document.createElement("div"),un=frUn[id]||0;o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+esc(x.nick)+chTag(id)+'</h2><p>Etapa '+x.stage+'<br>'+(frOn[id]?'🟢 Conectado ahora':'⚪ No conectado')+'</p><div class="frm"><button class="btn" data-k="w">💬 Susurrar'+(un?' <b class="frb">'+un+'</b>':"")+'</button><button class="btn" data-k="c">👀 Personajes y equipo</button><button class="btn" data-k="p">🐾 Mascotas</button></div><div class="sumrow" style="justify-content:center"><button class="btn" data-k="del" style="border-color:#ff6a6a">Quitar de amigos</button><button class="btn" data-k="x">Cerrar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}var k=b.dataset.k;o.remove();
  if(k==="w")frWhisper(id);else if(k==="c")frView(id,"c");else if(k==="p")frView(id,"p");
  else if(k==="del")askConfirm("¿Quitar a "+esc(x.nick)+" de tus amigos?","Dejaréis de ser amigos. Para volver a serlo hay que enviar otra solicitud.","Sí, quitar",function(){frDel(id)})});
 document.body.appendChild(o)}
function frClick(e){var b=e.target.closest("[data-fr]");if(!b||!SB)return;var k=b.dataset.fr;
 if(k==="go")goPanel("save");
 else if(k==="re"){frErr="";frUI();frLoad()}
 else if(!CU)return;
 else if(k==="nick")frNick();else if(k==="add")frAdd();
 else if(k==="chg"){frEdit=true;frMsg="";frUI()}else if(k==="cx"){frEdit=false;frMsg="";frUI()}
 else if(k.indexOf("ok:")===0)frAccept(k.slice(3));
 else if(k.indexOf("no:")===0)frDel(k.slice(3));
 else if(k.indexOf("info:")===0)frCard(k.slice(5))}
/* CHAT GENERAL (2026-12-04; detalle en docs/progresion/social.md, SQL en docs/supabase_chat.sql). Tabla `chat` (id, user_id, nick, msg ≤200, created_at) con RLS: la leen todos los jugadores con cuenta y cada uno solo escribe con SU apodo (`profiles`) y borra lo suyo; un disparador limita a 1 mensaje cada 2 s. Llegan en tiempo real (canal de cambios de Supabase) y, por si falla, se recargan cada 10 s con la pestaña abierta. Silenciar a alguien es solo local (`S.mute`). */
var chM=[],chCh=null,chBusy=false,chErr="",chSt={}; /* chSt = quién lleva etiqueta de desarrollador (tabla `staff`, la cargan todos al entrar; solo se edita desde el panel de Supabase) */
function devOk(){var h=location.hostname;return h==="localhost"||h==="127.0.0.1"||!!(CU&&chSt[CU.id])}
function chStaff(){if(!SB||!CU)return;SB.from("staff").select("user_id,titulo").then(function(r){if(r.error)return;chSt={};(r.data||[]).forEach(function(x){chSt[x.user_id]=x.titulo||"Desarrollador"});chUI();frUI();render()},function(){})}
function chTag(id){return chSt[id]?' <span class="chdev">🛠️ '+esc(chSt[id])+"</span>":""}
function chVis(){var p=$("p-chat");return !!p&&!p.hidden}
function chMute(){return S.mute||(S.mute={})}
function chHora(d){try{return new Date(d).toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"})}catch(e){return ""}}
function chUI(){chDraw("ch");chDraw("cw")}
function chDraw(q){var l=$(q+"l");if(!l)return;var n=$(q+"n"),f=$(q+"f"),me=CU&&CU.id,nm=Object.keys(chMute()).length,t="",show=false;
 if(!SB)t="El chat necesita la nube, y no está disponible ahora (sin conexión o bloqueada por el navegador).";
 else if(!CU)t="Entra con tu cuenta (Discord o Google) en la pestaña Partida para chatear.";
 else if(frP===undefined)t="Cargando…";
 else if(!frP)t="Para escribir necesitas un apodo. Elígelo en la pestaña Amigos.";
 else show=true;
 n.innerHTML=(t?esc(t):"")+(!SB||!CU||frP===undefined?"":(!frP?' <button class="btn" data-ch="fri">Ir a Amigos</button>':""))+(chErr?'<div class="dim">'+esc(chErr)+'</div>':"")+(show&&nm?'<div class="dim">Silenciados: '+nm+' <button class="btn" data-ch="unmute">Quitar silencios</button></div>':"");
 f.hidden=!show;
 var near=l.scrollHeight-l.scrollTop-l.clientHeight<60,mu=chMute(),rows=chM.filter(function(m){return !mu[m.user_id]});
 l.innerHTML=rows.length?rows.map(function(m){return '<div class="chr'+(m.user_id===me?" me":"")+(chSt[m.user_id]?" dev":"")+'" data-ch="m:'+m.id+'"><b>'+esc(m.nick)+'</b>'+chTag(m.user_id)+' <span class="dim">'+chHora(m.created_at)+'</span><div>'+esc(m.msg)+'</div></div>'}).join(""):'<p class="dim">'+(CU?"Todavía no hay mensajes. ¡Escribe el primero!":"")+'</p>';
 if(near)l.scrollTop=l.scrollHeight}
function chLoad(){if(!SB||!CU)return;
 SB.from("chat").select("id,user_id,nick,msg,created_at").order("id",{ascending:false}).limit(50).then(function(r){
  if(r.error){chErr="No se pudo leer el chat: "+r.error.message;chUI();return}
  var first=!chM.length;chM=(r.data||[]).reverse();if(chErr.indexOf("leer")>-1)chErr="";chUI();if(first)["chl","cwl"].forEach(function(k){var l=$(k);if(l)l.scrollTop=l.scrollHeight})},function(){})}
function chSub(){if(chCh||!SB||!CU)return;
 chCh=SB.channel("chat-live").on("postgres_changes",{event:"INSERT",schema:"public",table:"chat"},function(p){var m=p.new;if(m&&!chM.some(function(x){return x.id===m.id})){chM.push(m);if(chM.length>80)chM.shift();if(CU&&m.user_id!==CU.id&&!chMute()[m.user_id]&&!chSeen())chUnread++;chUI();chwBadge()}})
  .on("postgres_changes",{event:"DELETE",schema:"public",table:"chat"},function(p){var id=p.old&&p.old.id;if(id==null)return;chM=chM.filter(function(x){return x.id!==id});chUI()}).subscribe()}
function chSend(q){var i=$(q==="cw"?"cwi":"chi"),v=(i.value||"").replace(/\s+/g," ").trim().slice(0,200);if(!v||!frP||chBusy||!CU)return;chBusy=true;
 SB.from("chat").insert({nick:frP.nick,msg:v}).select("id,user_id,nick,msg,created_at").then(function(r){chBusy=false;
  if(r.error){chErr=/Espera/.test(r.error.message)?"Espera un momento antes de enviar otro mensaje.":/no permitido/.test(r.error.message)?"Ese mensaje contiene palabras no permitidas.":"No se pudo enviar: "+r.error.message;chUI();return}
  chErr="";i.value="";var m=r.data&&r.data[0];if(m&&!chM.some(function(x){return x.id===m.id}))chM.push(m);chUI();["chl","cwl"].forEach(function(k){var l=$(k);if(l)l.scrollTop=l.scrollHeight})},function(){chBusy=false;chErr="Sin conexión con la nube.";chUI()})}
function chCard(id){var m=chM.filter(function(x){return String(x.id)===id})[0];if(!m||!CU)return;
 var mine=m.user_id===CU.id,mu=!!chMute()[m.user_id],fr=frL.some(function(x){return x.id===m.user_id}),
  o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+esc(m.nick)+'</h2><p class="dim">'+esc(m.msg)+'</p><div class="sumrow" style="justify-content:center">'+(mine?'<button class="btn" data-k="del" style="border-color:#ff6a6a">Borrar mi mensaje</button>':(fr?'<button class="btn" data-k="fr">👤 Ver amigo</button>':'<button class="btn" data-k="add">Añadir amigo</button>')+'<button class="btn" data-k="mute">'+(mu?"Quitar silencio":"Silenciar")+'</button>')+'<button class="btn" data-k="x">Cerrar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}var k=b.dataset.k;o.remove();
  if(k==="del")SB.from("chat").delete().eq("id",m.id).then(function(r){if(r.error){chErr="No se pudo borrar: "+r.error.message}else chM=chM.filter(function(x){return x.id!==m.id});chUI()});
  else if(k==="add"){frReq(m.user_id,m.nick);chErr="✓ Solicitud enviada a "+m.nick+" (mira la pestaña Amigos).";chUI()}
  else if(k==="fr")frCard(m.user_id);
  else if(k==="mute"){var q=chMute();if(q[m.user_id])delete q[m.user_id];else q[m.user_id]=1;save();chUI()}});
 document.body.appendChild(o)}
function chClick(e){var b=e.target.closest("[data-ch]");if(!b)return;var k=b.dataset.ch;
 if(k==="fri")goPanel("fri");else if(k==="send")chSend("ch");else if(k==="sendw")chSend("cw");
 else if(k==="unmute"){S.mute={};save();chUI()}
 else if(k.indexOf("m:")===0)chCard(k.slice(2))}
/* CHAT EN LA PANTALLA PRINCIPAL (2026-12-04, pedido del usuario): `#chw` es un chat flotante (mismos mensajes que la pestaña Chat, otros ids `cw*`) que solo se ve en la pestaña Batalla y con cuenta. Cerrado = botón redondo 💬 (con globito rojo de mensajes nuevos); abierto = panelito pequeño con ✕ y ⤢ (abre la pestaña Chat grande). En pantalla ancha (≥1100 px) empieza abierto; en móvil, cerrado. Lo que elija el jugador se recuerda (`cc-chw`). En móvil, pulsar fuera lo cierra (regla de tarjetas flotantes); en ancha no, para que se quede visible. */
var chwO=null,chUnread=0;
function chwOpen(){return chwO===null?window.innerWidth>=1100:chwO}
function chwOn(){var w=$("chw");return !!w&&!w.hidden}
function chSeen(){return chVis()||(chwOn()&&chwOpen())}
function chwBadge(){var u=$("chwu");if(!u)return;u.hidden=!chUnread||chwOpen();u.textContent=chUnread>9?"9+":chUnread;chLit()}
function chLit(){var t=tabEl("chat"),b=$("chwb");if(b)b.classList.toggle("glow",chUnread>0);if(t){t.classList.toggle("glow",chUnread>0);syncNav()}} /* iconos del chat iluminados mientras haya mensajes sin leer (pestaña, grupo Social y botón flotante) */
function chwShow(){var w=$("chw"),pb=$("p-battle");if(!w||!pb)return;var on=!!CU&&!pb.hidden;w.hidden=!on;if(!on)return;var o=chwOpen();$("chwp").hidden=!o;$("chwb").hidden=o;if(o){chUnread=0;chUI();var l=$("cwl");if(l)l.scrollTop=l.scrollHeight}chwBadge()}
function chwSet(o){chwO=o;try{localStorage.setItem("cc-chw",o?"1":"0")}catch(e){}chwShow();if(o)chLoad()}
function chwClick(e){var b=e.target.closest("[data-cw]");if(!b)return;var k=b.dataset.cw;if(k==="tog")chwSet(!chwOpen());else if(k==="big")goPanel("chat")}
