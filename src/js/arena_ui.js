/* ARENA: pantalla (pestaña Social → Arena), ficha de rival y repetición de combates. Lógica y servidor en arena.js. */
var arnMsg="",arnOp={},arnLd=false,arnHt=0,arnPl=null;
var ARIC={atk:"⚔️",pocion:"🧪",cura:"💚",plegaria:"✨",dot:"🩸",escudo:"🛡️",hielo:"❄️",prisa:"💨",relampago:"⚡",golpe:"💥",bleed:"🩸",
 venom:"☠️",shadow:"🌑",ult:"🔥",cross:"✝️",quake:"🌋",bless:"🙏",prov:"😤",heal:"💖",rev:"🕊️",nada:"💤"};
var ARHEAL={cura:1,pocion:1,plegaria:1};
function arnNm(id){return CH[id]?CH[id][0]:"?"}
function arnPetNm(k){return k&&PETS[k]?PETS[k].n:"—"}
/* defensas nuevas: brillo en la pestaña (se mira cada pocos minutos, desde frPush) */
function arnGlow(){var t=tabEl("arena");if(t)t.classList.toggle("glow",!!(arnH&&arnH.nuevos>0));try{syncNav()}catch(e){}}
function arnPoll(){if(!SB||!CU||(S.best|0)<ARMIN||Date.now()-arnHt<180000)return;arnHt=Date.now();
 arnHist(function(h){var n=h?h.nuevos|0:0;if(n&&!(S.ar.vn>=n))log("🛡️ Te han atacado en la Arena: mira tus defensas (pestaña Social → Arena).");S.ar.vn=n;
  arnGlow();if(arnVis())arnUI()})}
function arnVis(){var p=$("p-arena");return!!p&&!p.hidden}
function arnLoad(){arnMsg="";arnLd=true;arnUI();var n=3,end=function(){if(--n)return;arnLd=false;arnGlow();arnUI()};
 arnMine(end);arnHist(end);arnRivals(function(e){if(e)arnMsg="⚠️ "+e;end()})}
function arnProx(){var p=arnRv&&arnRv.prox;if(!p)return"";var m=Math.max(0,Math.ceil((new Date(p).getTime()-Date.now())/60000));
 return' · ⏳ +1 en '+(m>59?Math.floor(m/60)+" h "+(m%60)+" min":m+" min")}
function arnDot(){var d=S.ar.d;return!d.f||!d.up||arnStale()}
/* bloque de un equipo (desplegable): personajes, mascota, automático y, en la defensa, «Actualizar» */
function arnTeam(sd){var on=arnOp[sd],dot=sd==="d"&&arnDot(),ids=arnIds(sd),pk=arnPet(sd);
 var h='<h3 class="skl dsp'+(on?" open":"")+'" data-ar="tg:'+sd+'">'+(sd==="d"?"🛡️ Defensa":"⚔️ Ataque")+(dot?' <span class="rdot"></span>':"")+
  ' <small class="dim">'+ids.map(arnNm).join(", ")+'</small></h3>';if(!on)return h;
 h+='<div class="stx"><div class="dim">'+(sd==="d"?"Es el equipo que encuentran los rivales.":"Es el equipo con el que atacas.")+
  ' Hasta 3:</div><div class="arch">';
 Object.keys(S.own).forEach(function(i){if(!CH[i])return;var o=ids.indexOf(+i)>-1;
  h+='<button class="btn'+(o?" on":"")+'" data-ar="ch:'+sd+':'+i+'">'+(o?"✓ ":"")+arnNm(+i)+' <small>Nv '+(S.own[i].lv||1)+'</small></button>'});
 h+='</div><label>🐾 Mascota <select data-arsel="pet:'+sd+'"><option value="">'+(petEqd()?"La equipada ("+esc(arnPetNm(petEqd()))+")":"Sin mascota")+'</option>';
 PKEYS.forEach(function(k){var o=S.pets[k];if(o&&petStars(k,o.n)>0)h+='<option value="'+k+'"'+(S.ar[sd].pet===k?" selected":"")+'>'+esc(PETS[k].n)+' '+
  "★".repeat(petStars(k,o.n))+'</option>'});
 h+='</select></label><div class="sumrow"><button class="btn" data-ar="cp:'+sd+'">📋 Copiar el automático de la partida</button>';
 if(sd==="d")h+='<button class="btn'+(dot?" on":"")+'" data-ar="up">⬆️ Actualizar defensa'+(dot?' <span class="rdot"></span>':"")+'</button>';
 h+='</div><div class="dim">'+(sd==="d"?(dot?"🔴 Los rivales aún ven tu defensa antigua: pulsa «Actualizar defensa».":"✓ Los rivales ven esta defensa."):
  "La foto del ataque se hace sola al atacar.")+' Pelean solos con el automático de este equipo (se cambia en Habilidades y se copia aquí).</div></div>';
 return h}
function arnRow(r){var g=r.gana|0;return'<div class="frr tap" data-ar="rv:'+r.id+'"><span><b>'+esc(r.nick||"?")+'</b> <small class="dim">💪 '+fmt(r.pw|0)+
  '</small></span>'+
 '<span>🏅 '+(r.pts|0)+' <small class="'+(g?"arg":"dim")+'">'+(g?"+"+g:"sin puntos")+'</small></span></div>'}
function arnHistH(){var l=arnH&&arnH.l||[],n=arnH?arnH.nuevos|0:0,on=arnOp.h;
 var h='<h3 class="skl dsp'+(on?" open":"")+'" data-ar="tg:h">📜 Combates'+(n?' <span class="rdot"></span> <small>'+n+' nuevo'+(n>1?"s":"")+'</small>':"")+
  '</h3>';if(!on)return h;
 if(!l.length)return h+'<div class="dim">Aún no has peleado.</div>';
 return h+l.map(function(c){var w=c.win===c.yo,p=c.pts|0;return'<div class="frr tap" data-ar="ver:'+c.id+'"><span>'+(c.yo?"🛡️":"⚔️")+' '+(w?"✅":"❌")+' <b>'+
  esc(c.nick||"?")+
  '</b>'+(c.visto?"":' <span class="rdot"></span>')+'</span><span>'+(p?(p>0?"+":"")+p:"±0")+' ▶</span></div>'}).join("")}
function arnUI(){var b=$("arb");if(!b)return;var h;
 if(!SB)h='<p class="dim">La Arena necesita la nube, y no está disponible ahora.</p>';
 else if(!CU)h='<p class="dim">Para la Arena entra con tu cuenta (Discord o Google) en la pestaña Partida.</p>'+
  '<div class="sumrow"><button class="btn" data-ar="go">Ir a Partida</button></div>';
 else if(frP===null)h='<p class="dim">Primero elige tu apodo en la pestaña Amigos.</p>'+
  '<div class="sumrow"><button class="btn" data-ar="fri">Ir a Amigos</button></div>';
 else{var R=arnRv||{},it=R.intentos===undefined?"–":R.intentos|0;
  h='<div class="arhd"><span>🏅 <b>'+(R.pts!==undefined?R.pts|0:arnSt?arnSt.pts|0:1000)+'</b></span><span>⚔️ <b>'+it+'</b>/5<small class="dim">'+arnProx()+
  '</small></span>'+
   '<button class="btn" data-ar="re" aria-label="Actualizar">🔄</button></div>';
  if(arnMsg)h+='<p>'+arnMsg+'</p>';
  h+=arnTeam("d")+arnTeam("a")+arnHistH();
  if(arnLd&&!arnRv)h+='<p class="dim">Cargando…</p>';
  else if(arnRv){var am=R.amigos||[],rv=R.rivales||[];
   if(am.length)h+='<h3>🤝 Amigos <small class="dim">(mitad de puntos)</small></h3>'+am.map(arnRow).join("");
   h+='<h3>⚔️ Rivales</h3>'+(rv.length?rv.map(arnRow).join(""):'<p class="dim">Aún no hay más jugadores en la Arena. ¡Vuelve más tarde!</p>')}}
 b.innerHTML=h}
function arnFind(id){var R=arnRv||{};return(R.amigos||[]).concat(R.rivales||[]).filter(function(x){return x.id===id})[0]}
/* ficha de rival: su equipo, puntos en juego y «Atacar» */
function arnCard(id){var r=arnFind(id);if(!r||document.querySelector(".ovl"))return;var f=r.def||{},it=arnRv.intentos|0;
 var cs=(f.cs||[]).map(function(c){return'<div class="frr"><span><b>'+esc(arnNm(c.id))+'</b> <small>Nv '+(c.lv|0)+'</small></span><small class="dim">❤️ '+
  fmt(c.s.h|0)+' · ⚔️ '+fmt(c.s.a|0)+'</small></div>'}).join("");
 var o=document.createElement("div");o.className="ovl nospd";
 o.innerHTML='<div class="win"><button class="xcl" data-k="x" aria-label="Cerrar">✕</button><h2>'+esc(r.nick||"?")+(r.amigo?" 🤝":"")+'</h2>'+
  '<p>🏅 '+(r.pts|0)+' · 💪 '+fmt(r.pw|0)+'</p>'+cs+'<p class="dim">🐾 '+esc(f.pet?arnPetNm(f.pet.k)+" "+"★".repeat(f.pet.s|0):"Sin mascota")+'</p>'+
  (r.gana?'<p>Si ganas <b class="arg">+'+r.gana+'</b> · si pierdes <b class="arr">−'+(r.pierde|0)+
  '</b></p>':'<p class="dim">Ya le has ganado puntos 2 veces hoy: este combate no da puntos.</p>')+
  '<div class="sumrow" style="justify-content:center"><button class="btn on" data-k="a"'+(it>0?"":" disabled")+'>⚔️ Atacar</button></div>'+
  (it>0?"":'<p class="dim">Sin ataques: se recargan solos'+arnProx()+'</p>')+'</div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}o.remove();if(b.dataset.k==="a")arnGo(r)});
 document.body.appendChild(o)}
function arnGo(r){var w=document.createElement("div");w.className="ovl nospd";w.innerHTML='<div class="win"><h2>⚔️ Combatiendo…</h2><p class="dim">contra '+
  esc(r.nick||"?")+'</p></div>';
 document.body.appendChild(w);
 arnAttack(r.id,function(e,d){w.remove();if(e){arnMsg="⚠️ "+esc(e);arnUI();return}
  d.yo=0;d.a_nick=frP&&frP.nick||"Tú";d.d_nick=r.nick;d.pts_a=d.pts?d.pts.pts_a:0;arnPlay(d);arnHt=0;arnHist(function(){arnUI()});arnRivals(function(){
  arnUI()})})}
/* REPETICIÓN: se dibuja el registro del combate (log) con barras de vida; x2 y Saltar */
function arnPlay(c){if(!c||!c.log)return;var F=[],sides=[c.a_foto,c.d_foto],yo=c.yo|0,P;
 sides.forEach(function(T,sd){(T&&T.cs||[]).forEach(function(x){F.push({sd:sd,id:x.id,hp:x.s.h,mx:x.s.h})})});
 P=arnPl={c:c,F:F,t:0,i:0,sp:1,end:false,o:document.createElement("div"),iv:0};P.o.className="ovl nospd";
 var col=function(sd){return'<div class="arsd">'+F.map(function(f,i){return f.sd!==sd?"":'<div class="arf" id="arf'+i+'"><span>'+esc(arnNm(f.id))+
   ' <b class="arv"></b></span><div class="arbar"><i></i></div></div>'}).join("")+'</div>'};
 P.o.innerHTML='<div class="win arrp"><button class="xcl" data-k="x" aria-label="Cerrar">✕</button><h2>'+esc(yo?c.d_nick||"Tú":c.a_nick||"Tú")+
  ' <small>vs</small> '+
  esc(yo?c.a_nick||"?":c.d_nick||"?")+'</h2><div class="arvs">'+col(yo)+col(1-yo)+
  '</div><p class="arlg dim">¡Empieza el combate!</p><div class="sumrow arct" style="justify-content:center">'+
  '<button class="btn" data-k="sp">x2</button><button class="btn" data-k="sk">⏭️ Saltar</button></div></div>';
 P.o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===P.o&&P.end)arnStop();return}var k=b.dataset.k;
  if(k==="x")arnStop();else if(k==="sp"){P.sp=P.sp===1?2:1;b.classList.toggle("on",P.sp===2)}else if(k==="sk"){arnStep(1e9);arnEnd()}});
 document.body.appendChild(P.o);arnBars();
  if(!arnSame(c))P.o.querySelector(".arlg").textContent="(Repetición aproximada: el combate se hizo con otra versión del juego)";
 P.iv=setInterval(function(){if(!document.body.contains(P.o)){clearInterval(P.iv);return}P.t+=.3*P.sp;arnStep(P.t);if(P.i>=c.log.length)arnEnd()},100)}
function arnStop(){var P=arnPl;if(!P)return;clearInterval(P.iv);P.o.remove();arnPl=null;if(P.c.yo&&!P.c.visto){arnSeen();arnHt=0;arnGlow()}if(arnVis())arnUI()}
function arnBars(){var P=arnPl;P.F.forEach(function(f,i){var e=$("arf"+i);if(!e)return;e.querySelector("i").style.width=Math.max(0,
  Math.round(f.hp/f.mx*100))+"%";
 e.classList.toggle("ko",f.hp<=0)})}
/* aplica los sucesos del registro hasta el segundo t: [t, quién, tipo, a quién, cantidad, crítico] */
function arnStep(t){var P=arnPl;if(!P)return;var L=P.c.log,F=P.F,ln="";
 while(P.i<L.length&&L[P.i][0]<=t){var x=L[P.i++],a=F[x[1]],v=F[x[3]],k=x[2],d=x[4]|0;
  if(k==="rev")F.forEach(function(f){if(a&&f.sd===a.sd&&f.hp<=0)f.hp=f.mx});
  else if(v&&d){v.hp=ARHEAL[k]?Math.min(v.mx,v.hp+d):Math.max(0,v.hp-d);var e=$("arf"+x[3]);
   if(e&&t<1e9){var s=e.querySelector(".arv");s.textContent=(ARHEAL[k]?"+":"−")+fmt(d);s.className="arv "+(ARHEAL[k]?"arg":"arr")}}
  if(a)ln=esc(arnNm(a.id))+" "+(ARIC[k]||"✨")+(v&&x[3]!==x[1]?" → "+esc(arnNm(v.id)):"")+(d?" "+(ARHEAL[k]?"+":"−")+fmt(d):"")+(x[5]?" ¡crítico!":"")}
 if(ln&&t<1e9)P.o.querySelector(".arlg").innerHTML=ln;arnBars()}
function arnEnd(){var P=arnPl;if(!P||P.end)return;P.end=true;clearInterval(P.iv);var c=P.c,yo=c.yo|0,w=c.res&&c.res.win===yo,p=yo?c.pts_d|0:c.pts_a|0;
 P.o.querySelectorAll(".arv").forEach(function(s){s.textContent=""});
 P.o.querySelector(".arlg").innerHTML='<b class="'+(w?"arg":"arr")+'" style="font-size:22px">'+(w?"🏆 ¡Victoria!":"💀 Derrota")+'</b><br>'+
  (c.res&&c.res.fin==="tiempo"?"Se acabó el tiempo: gana quien tiene más vida en total.":"Por KO.")+'<br>🏅 '+(p>0?"+":p<0?"−":"±")+Math.abs(p)+' puntos';
 P.o.querySelector(".arct").innerHTML='<button class="btn" data-k="x">Cerrar</button>'}
function arnClick(e){var b=e.target.closest("[data-ar]");if(!b)return;var a=b.dataset.ar.split(":"),k=a[0],sd=a[1];
 if(k==="go"){goPanel("save");return}if(k==="fri"){goPanel("fri");return}
 if(k==="re"){arnHt=0;arnLoad();return}
 if(k==="tg"){arnOp[sd]=!arnOp[sd];if(sd==="h"&&arnOp.h&&arnH&&arnH.nuevos){arnSeen();arnGlow()}arnUI();return}
 if(k==="ch"){var t=arnIds(sd).slice(),i=+a[2],j=t.indexOf(i);if(j>-1){if(t.length>1)t.splice(j,1)}else if(t.length<3)t.push(i);else{
  arnMsg="Máximo 3: quita uno antes.";arnUI();return}
  S.ar[sd].t=t;arnMsg="";dirty=true;save();arnUI();return}
 if(k==="cp"){arnCopyCfg(sd);arnMsg="✓ Automático copiado de la partida.";arnUI();return}
 if(k==="up"){arnMsg="Subiendo…";arnUI();arnSaveDef(function(er){arnMsg=er?"⚠️ "+esc(er):"✓ Defensa actualizada: los rivales ya la ven.";arnUI()});return}
 if(k==="rv"){arnCard(a.slice(1).join(":"));return}
 if(k==="ver")arnGet(+sd||sd,function(c){if(!c){arnMsg="⚠️ No se pudo cargar el combate.";arnUI();return}
  var h=(arnH&&arnH.l||[]).filter(function(x){return String(x.id)===String(sd)})[0];c.visto=h?h.visto:true;arnPlay(c)})}
function arnChange(e){var s=e.target.closest("select[data-arsel]");if(!s)return;var sd=s.dataset.arsel.split(":")[1];S.ar[sd].pet=s.value;dirty=true;save();
  arnUI()}
