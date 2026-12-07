// Ranking, perfil de amigos y susurros. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* RANKING (2026-12-04, pendiente nº 27; SQL en docs/supabase_ranking.sql). Pestaña «Ranking» del grupo Social: dos listas, 🏔️ Etapa más alta (`profiles.best`) y 💪 Poder (`profiles.power` = `teamPow()`), top 50 más tu posición, con filtro «Solo mis amigos» y un interruptor para ocultarte (`profiles.oculto`). Las listas las da el servidor (`ranking_top`, `ranking_mi`), que ya quita bloqueados, ocultos y cuentas nuevas de menos de 24 h, y recorta las subidas demasiado rápidas. Tocar a alguien: si es amigo, su tarjeta de amigo; si no, una tarjeta con 👀 Personajes y equipo, 🐾 Mascotas y ➕ Añadir amigo (el perfil de quien sale en el ranking lo puede ver cualquiera). */
var rkK="best",rkAm=false,rkL=[],rkMe=null,rkErr="",rkLd=false,rkMsg="";
function rkVis(){var p=$("p-rank");return !!p&&!p.hidden}
function rkLoad(){if(!SB||!CU){rkUI();return}if(rkLd)return;rkLd=true;var k=rkK;rkErr="";rkUI();
 SB.rpc("ranking_top",{p_kind:k,p_amigos:rkAm}).then(function(a){if(a.error)throw a.error;if(k!==rkK){rkLd=false;return rkLoad()}rkL=a.data||[];return SB.rpc("ranking_mi",{p_kind:k})}).then(function(b){
  if(!b)return;if(b.error)throw b.error;var d=Array.isArray(b.data)?b.data[0]:b.data;rkMe=d||null;rkLd=false;rkUI()},function(e){rkLd=false;rkErr=String(e&&e.message||e);rkUI()})}
function rkUI(){var b=$("rkb");if(!b)return;var h,me=CU&&CU.id;
 if(!SB)h='<p class="dim">El ranking necesita la nube, y no está disponible ahora (sin conexión o bloqueada por el navegador).</p>';
 else if(!CU)h='<p class="dim">Para salir en el ranking entra con tu cuenta (Discord o Google) en la pestaña Partida.</p><div class="sumrow"><button class="btn" data-rk="go">Ir a Partida</button></div>';
 else if(frP===null)h='<p class="dim">Primero elige tu apodo en la pestaña Amigos: es el nombre con el que sales en el ranking.</p><div class="sumrow"><button class="btn" data-rk="fri">Ir a Amigos</button></div>';
 else{h='<div class="bgtabs"><button class="bgt'+(rkK==="best"?" on":"")+'" data-rk="k:best">🏔️ Etapa más alta</button><button class="bgt'+(rkK==="pow"?" on":"")+'" data-rk="k:pow">💪 Poder</button></div><div class="sumrow"><button class="btn'+(rkAm?" on":"")+'" data-rk="am">'+(rkAm?"✓ ":"")+'Solo mis amigos</button><button class="btn" data-rk="re">🔄 Actualizar</button></div>';
  if(rkErr)h+='<p>No se pudo cargar el ranking.</p><p class="dim">'+esc(rkErr)+'</p>';
  else if(rkLd&&!rkL.length)h+='<p class="dim">Cargando…</p>';
  else{var fid={};frL.forEach(function(x){if(x.ok)fid[x.id]=1});
   if(rkMe)h+='<div class="frr" style="border-color:var(--gold)"><span>'+(rkMe.oculto?'🙈 Estás oculto: nadie te ve en la lista.':(rkMe.pos?'Tu puesto: <b>#'+rkMe.pos+'</b> de '+rkMe.total:'Todavía no sales en la lista (las cuentas nuevas aparecen a las 24 h).'))+'</span><span><b>'+fmt(+rkMe.valor)+'</b></span></div>';
   h+=rkL.length?rkL.map(function(r){var mine=r.user_id===me,m=r.pos<=3?["🥇","🥈","🥉"][r.pos-1]:"#"+r.pos;return '<div class="frr tap'+(mine?" rkme":"")+'" data-rk="p:'+r.user_id+'"><span>'+m+' '+esc(r.nick)+chTag(r.user_id)+(fid[r.user_id]?' 🤝':'')+'</span><b>'+fmt(+r.valor)+'</b></div>'}).join(""):'<p class="dim">'+(rkAm?"Ninguno de tus amigos sale todavía.":"Todavía no hay nadie en el ranking.")+'</p>';
   h+='<div class="sumrow" style="justify-content:center"><button class="btn" data-rk="hide">'+(rkMe&&rkMe.oculto?"👁️ Volver a aparecer en el ranking":"🙈 Ocultarme del ranking")+'</button></div>'}}
 if(rkMsg&&CU)h+='<div class="dim">'+esc(rkMsg)+'</div>';
 b.innerHTML=h}
function rkCard(id){var r=rkL.filter(function(x){return x.user_id===id})[0];if(!r)return;
 if(frL.some(function(x){return x.id===id&&x.ok})){frCard(id);return}
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><h2>'+esc(r.nick)+chTag(id)+'</h2><p>'+(rkK==="pow"?"💪 Poder <b>":"🏔️ Etapa más alta <b>")+fmt(+r.valor)+'</b> · Puesto #'+r.pos+'</p><div class="frm"><button class="btn" data-k="c">👀 Personajes y equipo</button><button class="btn" data-k="p">🐾 Mascotas</button>'+(id===CU.id?'':'<button class="btn" data-k="add">➕ Añadir amigo</button>')+'</div><div class="sumrow" style="justify-content:center"><button class="btn" data-k="x">Cerrar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}var k=b.dataset.k;o.remove();
  if(k==="c")frView(id,"c",r.nick);else if(k==="p")frView(id,"p",r.nick);
  else if(k==="add"){frReq(id,r.nick);rkMsg="✓ Solicitud enviada a "+r.nick+" (mira la pestaña Amigos).";rkUI()}});
 document.body.appendChild(o)}
function rkHide(){var v=!(rkMe&&rkMe.oculto);SB.from("profiles").update({oculto:v}).eq("user_id",CU.id).then(function(r){rkMsg=r.error?"No se pudo cambiar: "+r.error.message:(v?"🙈 Ya no sales en el ranking (tus amigos siguen viendo tu perfil).":"👁️ Vuelves a salir en el ranking.");rkLoad()},function(){rkMsg="Sin conexión con la nube.";rkUI()})}
function rkClick(e){var b=e.target.closest("[data-rk]");if(!b)return;var k=b.dataset.rk;
 if(k==="go")goPanel("save");else if(k==="fri")goPanel("fri");
 else if(!CU)return;
 else if(k.indexOf("k:")===0){rkK=k.slice(2);rkL=[];rkMsg="";rkLoad()}
 else if(k==="am"){rkAm=!rkAm;rkMsg="";rkL=[];rkLoad()}
 else if(k==="re"){rkMsg="";rkLoad()}
 else if(k==="hide")rkHide();
 else if(k.indexOf("p:")===0)rkCard(k.slice(2))}
/* PERFIL DE AMIGOS Y SUSURROS (2026-12-04, pedido del usuario: «chafardear a tu amigo al 100 %»; SQL en docs/supabase_social.sql). Tocar un amigo abre su tarjeta: 💬 Susurrar (mensajes privados solo entre amigos, en directo, con globito de no leídos), 👀 Personajes y equipo y 🐾 Mascotas. El perfil es una FOTO (`frSnap`) que el juego de cada uno calcula y sube a `profile_public` (la leen solo sus amigos): nivel y estadísticas de cada personaje, cada pieza equipada con su nivel y estadísticas, y las mascotas desbloqueadas con estrellas, nivel y si van equipadas. Son textos ya calculados, así que se ve igual aunque las versiones del juego sean distintas. */
var frPP={},frUn={},frCv=null,frWCh=null,frSn="";
function frUnT(){var n=0,k;for(k in frUn)n+=frUn[k];return n}
function frSnap(){var cs=[],ps=[];
 EQC.forEach(function(id){if(!S.own[id])return;var sx=stBreak(id),m=EQM(id),eq=[];
  SLOTS.forEach(function(sl){var p=m[sl[0]];if(p&&EQ[p.t])eq.push({s:sl[0],k:p.t,n:EQ[p.t][0],r:EQ[p.t][3],l:p.l,t:eqStat(p)})});
  cs.push({id:id,n:CH[id][0],lv:S.own[id].lv||1,a:Math.round(sx.a.tot),h:Math.round(sx.h.tot),d:Math.round(sx.d.tot),v:Math.round(sx.v.tot),c:Math.round(sx.c.tot),p:Math.round(sx.p.tot),sa:Math.round(sx.sa.tot),b:eqTxt(eqBonus(id)),eq:eq})});
 PKEYS.forEach(function(k){var o=S.pets[k];if(!o||!PETS[k])return;var s=petStars(k,o.n);if(s<1)return;var one=petOne(k);ps.push({k:k,s:s,lv:o.lv||1,e:S.petEq===k?1:0,p:petTxt(k,s,1),a:one.a,h:one.h})});
 return{v:1,stage:S.stage|0,best:S.best|0,hero:CH[26][0],cs:cs,ps:ps}}
function frUnLoad(){if(!SB||!CU)return;SB.from("whispers").select("from_id").eq("to_id",CU.id).eq("read",false).limit(300).then(function(r){if(r.error)return;frUn={};(r.data||[]).forEach(function(x){frUn[x.from_id]=(frUn[x.from_id]||0)+1});frUI();render()},function(){})}
function frWSub(){if(frWCh||!SB||!CU)return;var me=CU.id;
 frWCh=SB.channel("whispers-"+me.slice(0,8)).on("postgres_changes",{event:"INSERT",schema:"public",table:"whispers",filter:"to_id=eq."+me},function(p){var m=p.new;if(!m)return;
  if(frCv&&frCv.id===m.from_id){frCv.m.push(m);frCvDraw();SB.rpc("whisper_read",{p_from:m.from_id}).then(function(){},function(){})}
  else{frUn[m.from_id]=(frUn[m.from_id]||0)+1;var x=frL.filter(function(y){return y.id===m.from_id})[0];log("💬 Susurro de "+(x?x.nick:m.from_nick)+": "+m.msg);frUI();render()}}).subscribe()}
function frCvDraw(){if(!frCv)return;var l=$("wsl");if(!l)return;var me=CU.id,near=l.scrollHeight-l.scrollTop-l.clientHeight<60;
 l.innerHTML=frCv.m.length?frCv.m.map(function(m){var mi=m.from_id===me;return '<div class="chr'+(mi?" me":"")+'"><b>'+(mi?"Tú":esc(frCv.nick))+'</b> <span class="dim">'+chHora(m.created_at)+'</span><div>'+esc(m.msg)+'</div></div>'}).join(""):'<p class="dim">Todavía no os habéis susurrado. ¡Escribe el primero!</p>';
 var e=$("wse");if(e)e.textContent=frCv.err||"";if(near||frCv.first){l.scrollTop=l.scrollHeight;frCv.first=false}}
function frSendW(){var i=$("wsi"),v=i?(i.value||"").replace(/\s+/g," ").trim().slice(0,200):"";if(!v||!frCv||!frP||frCv.busy)return;frCv.busy=true;var c=frCv;
 SB.from("whispers").insert({from_nick:frP.nick,to_id:c.id,msg:v}).select("id,from_id,to_id,msg,created_at").then(function(r){c.busy=false;
  if(r.error){c.err=/Espera/.test(r.error.message)?"Espera un momento antes de enviar otro susurro.":/no permitido/.test(r.error.message)?"Ese mensaje contiene palabras no permitidas.":"No se pudo enviar: "+r.error.message;frCvDraw();return}
  c.err="";if(i)i.value="";var m=r.data&&r.data[0];if(m&&!c.m.some(function(x){return x.id===m.id}))c.m.push(m);c.first=true;frCvDraw()},function(){c.busy=false;c.err="Sin conexión con la nube.";frCvDraw()})}
function frWhisper(id){var x=frL.filter(function(y){return y.id===id})[0];if(!x||!CU)return;var me=CU.id,o=document.createElement("div");o.className="ovl";
 frCv={id:id,nick:x.nick,m:[],err:"",busy:false,first:true};
 o.innerHTML='<div class="win long"><h2>💬 '+esc(x.nick)+chTag(id)+'</h2><div class="chl" id="wsl" style="height:34vh"></div><div class="dim" id="wse"></div><div class="sumrow"><input class="mki" id="wsi" maxlength="200" placeholder="Susurro para '+esc(x.nick)+'" autocomplete="off"><button class="btn" data-w="send">Enviar</button></div><div class="sumrow" style="justify-content:center"><button class="btn" data-w="back">◀ Volver</button><button class="btn" data-w="x">Cerrar</button></div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("[data-w]");if(!b){if(e.target===o){o.remove();frCv=null}return}var k=b.dataset.w;if(k==="send"){frSendW();return}o.remove();frCv=null;if(k==="back")frCard(id)});
 o.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="wsi")frSendW()});
 document.body.appendChild(o);frCvDraw();
 SB.from("whispers").select("id,from_id,to_id,msg,created_at").or("and(from_id.eq."+me+",to_id.eq."+id+"),and(from_id.eq."+id+",to_id.eq."+me+")").order("id",{ascending:false}).limit(50).then(function(r){
  if(!frCv||frCv.id!==id)return;if(r.error){frCv.err="No se pudo leer: "+r.error.message;frCvDraw();return}
  var nw=frCv.m.filter(function(m){return !(r.data||[]).some(function(z){return z.id===m.id})});frCv.m=(r.data||[]).reverse().concat(nw);frCv.first=true;frCvDraw()},function(){});
 frUn[id]=0;SB.rpc("whisper_read",{p_from:id}).then(function(){frUI();render()},function(){})}
function frKey(p){if(p.k&&EQ[p.k])return p.k;return Object.keys(EQ).filter(function(k){return EQ[k][0]===p.n})[0]||null}
/* Muñeco del amigo: igual que el de la Mochila (`.doll`, `.slot`, `.sl-<hueco>`), pero con los datos de su foto; el icono sale de la tabla `EQ` de ESTE juego (nunca se pinta HTML que venga de otro jugador). */
function frDoll(c,sel){var h='<div class="doll"><img class="dfig'+(c.id===24?" vai":c.id===25?" ly":" fh")+'" alt="" src="'+(c.id===24?VIDLE[0]:c.id===25?LY.f[0]:HE.idle[0])+'"><div class="eqg">';
 SLOTS.forEach(function(sl){var p=c.eq.filter(function(q){return q.s===sl[0]})[0],k=p&&frKey(p),e=k&&EQ[k];
  h+='<button class="slot sl-'+sl[0]+(e?" full":"")+(sel===sl[0]?" on":"")+'" data-v="s:'+sl[0]+'"'+(p?' style="--c:var(--r'+(p.r|0)+')"':"")+'>'+(p?lvTag(p.l|0):"")+'<span class="ci">'+(e?e[2]:p?"❔":sl[2])+'</span><span class="cn">'+(p?esc(p.n):sl[1])+'</span></button>'});
 return h+'</div></div><div class="frr dim" id="frdt">'+frDet(c,sel)+'</div>'}
function frDet(c,sel){var p=sel&&c.eq.filter(function(q){return q.s===sel})[0],sl=SLOTS.filter(function(x){return x[0]===sel})[0];
 return p?'<span><b style="color:var(--r'+(p.r|0)+')">'+esc(p.n)+'</b> <span class="dim">Nv '+(p.l|0)+'</span><br>'+esc(p.t)+'</span>':(sl?'<span>'+sl[2]+' '+sl[1]+': vacío</span>':'<span>Toca una pieza para ver sus datos.</span>')}
function frView(id,kind,nick){var x=frL.filter(function(y){return y.id===id})[0]||(nick?{nick:nick}:null);if(!x||!CU)return;var o=document.createElement("div"),d=null,ci=0,sl="";o.className="ovl nospd";
 o.innerHTML='<div class="win long"><h2>'+esc(x.nick)+chTag(id)+'</h2><p class="dim">Cargando…</p></div>';
 function draw(){var h='<button class="xcl" data-v="x" aria-label="Cerrar">✕</button><h2>'+esc(x.nick)+chTag(id)+'</h2>';
  if(!d){h+='<p class="dim">Todavía no hay datos de este jugador: tiene que abrir el juego con la versión nueva y haber entrado con su cuenta (y, si no es tu amigo, no estar oculto del ranking).</p>'}
  else{h+='<p class="dim">Etapa '+(d.stage|0)+' (máx. '+(d.best|0)+')</p><div class="bgtabs"><button class="bgt'+(kind==="c"?" on":"")+'" data-v="tc">👤 Personajes</button><button class="bgt'+(kind==="p"?" on":"")+'" data-v="tp">🐾 Mascotas</button></div>';
   if(kind==="c"){var cs=d.cs||[];if(ci>=cs.length)ci=0;
    if(!cs.length)h+='<p class="dim">No tiene personajes todavía.</p>';
    else{var c=cs[ci];h+='<div class="bgchips">'+cs.map(function(q,i){return '<button class="bgc'+(i===ci?" on":"")+'" data-v="c:'+i+'">'+esc(q.n.split(" ")[0])+'</button>'}).join("")+'</div>'+
     '<h3>'+esc(c.n)+' · Nv '+(c.lv|0)+'</h3><div class="frr dim"><span>⚔️ Ataque <b>'+fmt(c.a)+'</b> · ❤️ Vida <b>'+fmt(c.h)+'</b> · 🛡️ Defensa <b>'+fmt(c.d)+'</b><br>💨 Velocidad <b>'+fmt(c.v)+'</b> · 🎯 Crítico <b>'+c.p+'%</b> · 💥 Daño crít. <b>'+c.c+'%</b>'+(c.sa?' · 💗 Sanación <b>'+c.sa+'%</b>':"")+'</span></div>'+
     '<p class="dim">Bonificación del equipo: '+esc(c.b||"ninguna")+'</p>'+frDoll(c,sl)}}
   else{var ps=(d.ps||[]).filter(function(q){return PETS[q.k]}).sort(function(a,b){return (b.e|0)-(a.e|0)||b.s-a.s});
    h+=ps.length?'<p class="dim">Desbloqueadas: '+ps.length+'</p>'+ps.map(function(q){var P=PETS[q.k],i,st="";for(i=0;i<P.s.length;i++)st+=i<q.s?"★":"☆";
     return '<div class="frr'+(q.e?" tap":"")+'" style="'+(q.e?"border-color:var(--gold)":"")+'"><span style="display:flex;align-items:center;gap:8px">'+(EN[q.k]?'<img src="'+EN[q.k].i[0]+'" alt="" style="width:44px;height:44px;object-fit:contain">':"")+'<span><b>'+esc(P.n)+'</b> '+st+' <span class="dim">Nv '+(q.lv|0)+'</span>'+(q.e?' ⭐ <b>Equipada</b>':"")+'<br><small class="dim">'+esc(q.p||"")+((q.a||q.h)?" · Sub: "+(q.a?"+"+q.a+" ataque":"")+(q.a&&q.h?" y ":"")+(q.h?"+"+q.h+" vida":""):"")+'</small></span></span></div>'}).join(""):'<p class="dim">No tiene mascotas desbloqueadas.</p>'}}
  h+='<div class="sumrow" style="justify-content:center"><button class="btn" data-v="back">◀ Volver</button></div>';
  o.firstChild.innerHTML=h}
 o.addEventListener("click",function(e){var b=e.target.closest("[data-v]");if(!b){if(e.target===o)o.remove();return}var k=b.dataset.v;
  if(k==="x")o.remove();else if(k==="back"){o.remove();if(frL.some(function(y){return y.id===id}))frCard(id);else rkCard(id)}else if(k==="tc"){kind="c";draw()}else if(k==="tp"){kind="p";draw()}else if(k.indexOf("c:")===0){ci=+k.slice(2);sl="";draw()}
  else if(k.indexOf("s:")===0){sl=k.slice(2);var cc=((d&&d.cs)||[])[ci];o.querySelectorAll(".slot").forEach(function(x){x.classList.toggle("on",x.dataset.v==="s:"+sl)});var dt=o.querySelector("#frdt");if(cc&&dt)dt.innerHTML=frDet(cc,sl)}});
 document.body.appendChild(o);
 SB.from("profile_public").select("data").eq("user_id",id).maybeSingle().then(function(r){d=r.data&&r.data.data&&typeof r.data.data==="object"?r.data.data:null;draw()},function(){draw()})}
/* Funciones que usa el menú de la pantalla de inicio (script de index.html): ver docs/interfaz/pantalla_inicio.md. */
