/* ARENA: ranking semanal y premios (servidor: arena_top, arena_premios_mios, arena_premio_cobrar). Pantalla dentro de la pestaña Arena; nota en docs/progresion/arena.md */
var ARPREM=[[1,150000,180,75],[2,110000,135,60],[3,85000,105,45],[10,60000,75,30],[25,40000,45,18],[50,25000,30,12],[0,10000,15,5]]; /* hasta el puesto, ryo, piedras, esquirlas (el servidor manda) */
var ARPNM=["1.º","2.º","3.º","4.º-10.º","11.º-25.º","26.º-50.º","Resto (3+ combates)"];
var arnRk=null,arnRkAm=false,arnPrem=[],arnSub="m"; /* arnSub: m = Combate, r = Ranking (submenú) */
function arnTop(cb){if(!SB||!CU){if(cb)cb("Entra con tu cuenta");return}
 SB.rpc("arena_top",{p_amigos:arnRkAm}).then(function(r){var e=arnErr(r);if(!e)arnRk=r.data;if(cb)cb(e)},function(){if(cb)cb("Sin conexión con la nube")})}
function arnPrems(cb){if(!SB||!CU){if(cb)cb();return}
 SB.rpc("arena_premios_mios").then(function(r){if(!arnErr(r))arnPrem=r.data||[];if(cb)cb()},function(){if(cb)cb()})}
/* cobrar: el servidor da el premio una sola vez y aquí se suma y se guarda al momento */
function arnCobrar(sem,cb){SB.rpc("arena_premio_cobrar",{p_semana:sem}).then(function(r){var e=arnErr(r),d=r.data;if(e||!d){if(cb)cb(e||"Error");return}
  S.gil+=d.ryo|0;S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+(d.piedras|0);S.mats.esquirla=(S.mats.esquirla||0)+(d.esquirlas|0);dirty=true;save();
  arnPrem=arnPrem.filter(function(x){return x.semana!==sem});log("🏅 Premio de la Arena: +"+fmt(d.ryo)+" ryo, +"+d.piedras+" "+MAT.piedra_mejora[0]+", +"+d.esquirlas+" "+MAT.esquirla[0]+".");
  if(cb)cb(null,d)},function(){if(cb)cb("Sin conexión con la nube")})}
function arnPremTx(ry,pi,es){return"💰 "+fmt(ry)+" · "+MAT.piedra_mejora[1]+" "+pi+" · "+MAT.esquirla[1]+" "+es}
function arnPremH(){return arnPrem.map(function(p){return'<div class="frr" style="border-color:var(--gold)"><span>🎁 Premio de la semana: <b>puesto '+p.puesto+'</b> <small class="dim">🏅 '+
  (p.pts|0)+'</small><br><small>'+arnPremTx(p.ryo|0,p.piedras|0,p.esquirlas|0)+'</small></span><button class="btn on" data-ar="cob:'+p.semana+'">Reclamar</button></div>'}).join("")}
function arnRkTime(){var m=arnRk&&arnRk.fin?new Date(arnRk.fin).getTime()-Date.now():0;if(m<=0)return"";var d=Math.floor(m/864e5),h=Math.floor(m%864e5/36e5),n=Math.floor(m%36e5/6e4);
 return"Cierra en "+(d?d+" d "+h+" h":h?h+" h "+n+" min":n+" min")}
function arnSubH(){return'<div class="bgtabs"><button class="bgt'+(arnSub==="m"?" on":"")+'" data-ar="sb:m">⚔️ Combate</button><button class="bgt'+(arnSub==="r"?" on":"")+'" data-ar="sb:r">🏅 Ranking'+
 (arnPrem.length?' <span class="rdot"></span>':"")+'</button></div>'}
function arnRkV(){if(!arnRk)return'<p class="dim">Cargando…</p>';
 var h="",yo=arnRk.yo,me=CU&&CU.id;
 h+='<div class="sumrow"><button class="btn'+(arnRkAm?" on":"")+'" data-ar="rka">'+(arnRkAm?"✓ ":"")+'Solo mis amigos</button><button class="btn" data-ar="rkr">🔄</button></div>';
 h+='<p class="dim">'+arnRkTime()+' · premio con 3+ combates a la semana</p>';
 if(yo)h+='<div class="frr" style="border-color:var(--gold)"><span>Tu puesto: <b>#'+yo.pos+'</b> de '+arnRk.total+'<br><small>⚔️ '+Math.min(3,yo.c|0)+'/3 combates · '+
  (yo.pp?"🎁 puesto de premio #"+yo.pp:"sin premio todavía")+'</small></span><b>🏅 '+(yo.pts|0)+'</b></div>';
 h+=(arnRk.l||[]).map(function(r){var m=r.pos<=3?["🥇","🥈","🥉"][r.pos-1]:"#"+r.pos;return'<div class="frr tap'+(r.id===me?" rkme":"")+'" data-ar="rkp:'+r.id+'"><span>'+m+' '+esc(r.nick||"?")+
  (r.amigo?" 🤝":"")+' <small class="dim">⚔️ '+(r.c|0)+'</small></span><b>🏅 '+(r.pts|0)+'</b></div>'}).join("")||'<p class="dim">Nadie en la lista todavía.</p>';
 h+='<h3 class="skl dsp'+(arnOp.q?" open":"")+'" data-ar="tg:q">🎁 Premios por puesto</h3>';
 if(arnOp.q)h+=ARPREM.map(function(p,i){return'<div class="frr"><span>'+ARPNM[i]+'</span><small>'+arnPremTx(p[1],p[2],p[3])+'</small></div>'}).join("");
 return h}
/* tarjeta de un jugador del ranking: amigo → su tarjeta; si no, ver equipo y mascotas o añadirlo */
function arnRkCard(id){var r=((arnRk&&arnRk.l)||[]).filter(function(x){return x.id===id})[0];if(!r||document.querySelector(".ovl"))return;
 if(frL.some(function(x){return x.id===id&&x.ok})){frCard(id);return}
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win"><button class="xcl" data-k="x" aria-label="Cerrar">✕</button><h2>'+esc(r.nick||"?")+chTag(id)+'</h2><p>🏅 '+(r.pts|0)+' · Puesto #'+r.pos+'</p><div class="frm"><button class="btn" data-k="c">👀 Personajes y equipo</button><button class="btn" data-k="p">🐾 Mascotas</button>'+
  (id===CU.id?"":'<button class="btn" data-k="add">➕ Añadir amigo</button>')+'</div></div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}var k=b.dataset.k;o.remove();
  if(k==="c")frView(id,"c",r.nick);else if(k==="p")frView(id,"p",r.nick);else if(k==="add"){frReq(id,r.nick);arnMsg="✓ Solicitud enviada a "+esc(r.nick)+" (mira la pestaña Amigos).";arnUI()}});
 document.body.appendChild(o)}
function arnRkLoad(){arnTop(function(e){if(e)arnMsg="⚠️ "+esc(e);arnUI()})}
/* clics del ranking y los premios; true si lo ha gestionado */
function arnRkAct(k,a){var sd=a[1];
 if(k==="sb"){arnSub=sd;if(sd==="r")arnRkLoad();arnUI();return true}
 if(k==="tg"&&sd==="q"){arnOp.q=!arnOp.q;arnUI();return true}
 if(k==="rka"){arnRkAm=!arnRkAm;arnRkLoad();return true}
 if(k==="rkr"){arnRkLoad();return true}
 if(k==="rkp"){arnRkCard(a.slice(1).join(":"));return true}
 if(k==="cob"){arnMsg="Cobrando…";arnUI();arnCobrar(a.slice(1).join(":"),function(e,d){arnMsg=e?"⚠️ "+esc(e):"🎁 Premio cobrado: "+arnPremTx(d.ryo,d.piedras,d.esquirlas);arnGlow();arnUI()});return true}
 return false}
