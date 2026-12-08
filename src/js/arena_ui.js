/* ARENA: pantalla (pestaña Batalla → Arena), ficha de rival y repetición de combates. Lógica y servidor en arena.js. */
var arnMsg="",arnOp={},arnLd=false,arnHt=0,arnCs={},arnSk={d:{auto:1},a:{auto:1}};
function arnNm(id){return CH[id]?CH[id][0]:"?"}
/* cara del personaje (recorte de su retrato a la altura del rostro) */
function arnFace(i){return'<span class="arfc f'+i+'">'+art(i,"p")+'</span>'}
function arnPetNm(k){return k&&PETS[k]?PETS[k].n:"—"}
/* defensas nuevas: brillo en la pestaña (se mira cada pocos minutos, desde frPush) */
function arnGlow(){var t=tabEl("arena");if(t)t.classList.toggle("glow",!!((arnH&&arnH.nuevos>0)||arnPrem.length));try{syncNav()}catch(e){}}
function arnPoll(){if(!SB||!CU||(S.best|0)<ARMIN||Date.now()-arnHt<180000)return;arnHt=Date.now();
 arnHist(function(h){var n=h?h.nuevos|0:0;if(n&&!(S.ar.vn>=n))log("🛡️ Te han atacado en la Arena: mira tus defensas (pestaña Batalla → Arena).");S.ar.vn=n;
  arnGlow();if(arnVis())arnUI()});arnPrems(function(){arnGlow();if(arnVis())arnUI()})}
function arnVis(){var p=$("p-arena");return!!p&&!p.hidden}
function arnLoad(){arnMsg="";arnSub="m";arnLd=true;if(!S.ar.d.f&&SB&&CU&&(S.best|0)>=ARMIN)arnSaveDef(function(e){if(!e){arnMsg="🛡️ Tu defensa se ha subido sola con tu equipo actual: ya pueden encontrarte.";arnUI()}});
 arnUI();var n=4,end=function(){if(--n)return;arnLd=false;arnGlow();arnUI()};
 arnMine(end);arnHist(end);arnPrems(end);arnRivals(function(e){if(e)arnMsg="⚠️ "+e;end()})}
function arnProx(){var p=arnRv&&arnRv.prox;if(!p)return"";var m=Math.max(0,Math.ceil((new Date(p).getTime()-Date.now())/60000));
 return' · ⏳ +1 en '+(m>59?Math.floor(m/60)+" h "+(m%60)+" min":m+" min")}
function arnDot(){var d=S.ar.d;return!d.f||!d.up||arnStale()}
/* bloque de un equipo (desplegable): personajes con su cara, mascota, automático de PvP y, en la defensa, «Actualizar» */
function arnTeam(sd){var on=arnOp[sd],dot=sd==="d"&&arnDot(),ids=arnIds(sd);
 var h='<h3 class="skl dsp'+(on?" open":"")+'" data-ar="tg:'+sd+'">'+(sd==="d"?"🛡️ Defensa":"⚔️ Ataque")+(dot?' <span class="rdot"></span>':"")+
  '<span class="armini">'+ids.map(function(i){return'<span>'+arnFace(i)+'</span>'}).join("")+'</span></h3>';if(!on)return h;
 h+='<div class="stx"><div class="dim">'+(sd==="d"?"Lo encuentran los rivales.":"Con él atacas.")+' Toca para elegir (hasta 3):</div><div class="arch">';
 Object.keys(S.own).forEach(function(i){if(!CH[i])return;var n=ids.indexOf(+i);
  h+='<button class="arpk'+(n>-1?" on":"")+'" data-ar="ch:'+sd+':'+i+'">'+(n>-1?'<b class="arno">'+(n+1)+'</b>':"")+arnFace(+i)+
   '<span>'+esc(arnNm(+i))+'</span><small>Nv '+(S.own[i].lv||1)+'</small></button>'});
 h+='</div><label>🐾 Mascota <select data-arsel="pet:'+sd+'"><option value="">'+(petEqd()?"La equipada ("+esc(arnPetNm(petEqd()))+")":"Sin mascota")+'</option>';
 PKEYS.forEach(function(k){var o=S.pets[k];if(o&&petStars(k,o.n)>0)h+='<option value="'+k+'"'+(S.ar[sd].pet===k?" selected":"")+'>'+esc(PETS[k].n)+' '+
  "★".repeat(petStars(k,o.n))+'</option>'});
 h+='</select></label>'+arnCfgH(sd,ids);
 if(sd==="d")h+='<div class="sumrow"><button class="btn'+(dot?" on":"")+'" data-ar="up">⬆️ Actualizar defensa'+(dot?' <span class="rdot"></span>':"")+
  '</button></div>'+
  '<div class="dim">'+(dot?"🔴 Los rivales aún ven tu defensa antigua.":"✓ Los rivales ven esta defensa.")+'</div>';
 else h+='<div class="dim">Se usa tal cual al atacar.</div>';
 return h+'</div>'}
/* AUTOMÁTICO DE PvP (propio de cada equipo, aparte del de la partida): se usan los mismos editores de Habilidades
   cambiando un momento S.au, S.aui, S.aum y S.aiw por los del equipo (arnWith) */
function arnWith(sd,fn){var c=arnCfg(sd),o={au:S.au,aui:S.aui,aum:S.aum,aiw:S.aiw,op:skOpen,sel:skSel,sv:save,rn:render},r;
 S.au=c.au;S.aui=c.aui;S.aum=c.aum;S.aiw=c.aiw;skOpen=arnSk[sd];save=function(){};render=function(){};
 try{r=fn()}finally{c.au=S.au||{};c.aui=S.aui||{};c.aum=S.aum||{};c.aiw=S.aiw||{};
  S.au=o.au;S.aui=o.aui;S.aum=o.aum;S.aiw=o.aiw;skOpen=o.op;skSel=o.sel;save=o.sv;render=o.rn}
 return r}
function arnCsel(sd,ids){var i=arnCs[sd];return ids.indexOf(i)>-1?i:ids[0]}
function arnPot(){var c=auiCfg("potion"),h='<h3 class="skl dsp'+(skOpen.aui?" open":"")+'" data-tg="aui">🧪 Pociones <small class="dim">('+ARPOT+
  ' por combate)</small></h3>';
 if(!skOpen.aui)return h;h+='<div class="stx aub">'+iaModes("i","Cura con poción a quien esté en apuros.");if(iaMode("i")==="smart")return h+'</div>';
 return h+'<div class="aur"><div class="aurh"><span>🧪</span><b>Poción</b><button class="btn'+(c.on?" on":"")+'" data-ai="potion" data-ak="on">'+
  (c.on?"Sí":"No")+
  '</button></div>'+(c.on?'<label>Si alguien baja de<select data-aisel="t" data-ai="potion">'+AUID.potion.ts.map(function(v){return'<option value="'+v+'"'+
  (v===c.t?" selected":"")+'>'+v+' %</option>'}).join("")+'</select></label>':"")+'</div></div>'}
function arnCfgH(sd,ids){var on=arnOp["c"+sd],id=arnCsel(sd,ids);
 var h='<h3 class="skl dsp'+(on?" open":"")+'" data-ar="tg:c'+sd+'">🤖 Automático PvP <small class="dim">(solo para la Arena)</small></h3>';if(!on)return h;
 h+='<div class="stx arcfg" data-sd="'+sd+'"><div class="arch">'+ids.map(function(i){return'<button class="arpk sm'+(i===id?" on":"")+'" data-ar="cs:'+sd+
  ':'+i+'">'+
  arnFace(i)+'<span>'+esc(arnNm(i))+'</span></button>'}).join("")+'</div>';
 h+=arnWith(sd,function(){skSel=id;return autoBlock(id)+arnPot()+aumBlock()}).replace(/<div class="dim">El automático solo funciona[^<]*<\/div>/,"")
  .replace(/ ?Solo en etapas ya superadas\./g,"");
 return h+'<div class="sumrow"><button class="btn" data-ar="cp:'+sd+'">📋 Copiar el de la partida</button></div></div>'}
/* probabilidad de ganarle: 5 combates de prueba en el teléfono con el mismo simulador del servidor (tu ataque contra su defensa) */
var arnOdC={},arnOdA=null;
function arnOdds(r){var D=r.def,A=arnOdA,k,w=0,i;if(!D||!D.cs||!D.cs.length||!A)return -1;k=r.id+"|"+A.pw+"|"+arnIds("a").join(",")+"|"+D.pw;
 if(arnOdC[k]===undefined){try{for(i=1;i<=5;i++)if(arnSim(A,D,arnK(),i*7919).win===0)w++}catch(e){return -1}arnOdC[k]=w/5}return arnOdC[k]}
function arnOdCl(p){return p<0?"dim":p>=.6?"arg":p>=.3?"ary":"arr"}
function arnOdTx(p){return p<0?"":p>=.6?"🟢 Puedes ganarle":p>=.3?"🟡 Igualado":"🔴 Muy difícil"}
function arnRow(r){return'<div class="frr tap" data-ar="rv:'+r.id+'"><span><b>'+esc(r.nick||"?")+'</b> <small class="'+arnOdCl(arnOdds(r))+'">💪 '+fmt(r.pw|0)+
  '</small></span>'+
 '<span>🏅 '+(r.pts|0)+' <small class="arg">+'+(r.gana|0)+'</small></span></div>'}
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
  h=arnSubH()+(arnSub==="r"?(arnMsg?'<p>'+arnMsg+'</p>':"")+arnPremH()+arnRkV():"");if(arnSub!=="r")h+='<div class="arhd"><span>🏅 <b>'+(R.pts!==undefined?R.pts|0:arnSt?arnSt.pts|0:1000)+'</b></span><span>⚔️ <b>'+it+'</b>/5<small class="dim">'+arnProx()+
  '</small></span>'+
   '<button class="btn" data-ar="re" aria-label="Actualizar">🔄</button></div>';
  if(arnSub==="r");else{if(arnMsg)h+='<p>'+arnMsg+'</p>';h+=arnPremH()+arnTeam("d")+arnTeam("a")+arnHistH();
  if(arnLd&&!arnRv)h+='<p class="dim">Cargando…</p>';
  else if(arnRv){var am=R.amigos||[],rv=R.rivales||[];try{arnOdA=arnSnap("a")}catch(e){arnOdA=null}
   if(am.length)h+='<h3>🤝 Amigos <small class="dim">(mitad de puntos)</small></h3>'+am.map(arnRow).join("");
   h+='<h3>⚔️ Rivales</h3>'+(rv.length?rv.map(arnRow).join(""):'<p class="dim">Aún no hay más jugadores en la Arena. ¡Vuelve más tarde!</p>')}}}
 b.innerHTML=h}
function arnFind(id){var R=arnRv||{};return(R.amigos||[]).concat(R.rivales||[]).filter(function(x){return x.id===id})[0]}
/* ficha de rival: su equipo, puntos en juego y «Atacar» */
function arnCard(id){var r=arnFind(id);if(!r||document.querySelector(".ovl"))return;var f=r.def||{},it=arnRv.intentos|0,od=arnOdds(r);
 var cs=(f.cs||[]).map(function(c){return'<div class="frr"><span><b>'+esc(arnNm(c.id))+'</b> <small>Nv '+(c.lv|0)+'</small></span><small class="dim">❤️ '+
  fmt(c.s.h|0)+' · ⚔️ '+fmt(c.s.a|0)+'</small></div>'}).join("");
 var o=document.createElement("div");o.className="ovl nospd";
 o.innerHTML='<div class="win"><button class="xcl" data-k="x" aria-label="Cerrar">✕</button><h2>'+esc(r.nick||"?")+(r.amigo?" 🤝":"")+'</h2>'+
  '<p>🏅 '+(r.pts|0)+' · <b class="'+arnOdCl(od)+'">💪 '+fmt(r.pw|0)+'</b> <small class="dim">(tu ataque 💪 '+fmt(arnOdA?arnOdA.pw|0:0)+')</small></p>'+
  (od<0?"":'<p class="'+arnOdCl(od)+'"><b>'+arnOdTx(od)+'</b></p>')+cs+'<p class="dim">🐾 '+esc(f.pet?arnPetNm(f.pet.k)+" "+"★".repeat(f.pet.s|0):"Sin mascota")+'</p>'+
  '<p>Si ganas <b class="arg">+'+(r.gana|0)+'</b> · si pierdes <b class="arr">−'+(r.pierde|0)+'</b></p>'+
  '<div class="sumrow" style="justify-content:center"><button class="btn on" data-k="a"'+(it>0?"":" disabled")+'>⚔️ Atacar</button></div>'+
  (it>0?"":'<p class="dim">Sin ataques: se recargan solos'+arnProx()+'</p>')+'</div>';
 o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===o)o.remove();return}o.remove();if(b.dataset.k==="a"){if(S.tutAr===1){S.tutAr=2;dirty=true;healClear();fHint(null)}arnGo(r)}});
 document.body.appendChild(o)}
function arnGo(r){var w=document.createElement("div");w.className="ovl nospd";w.innerHTML='<div class="win"><h2>⚔️ Combatiendo…</h2><p class="dim">contra '+
  esc(r.nick||"?")+'</p></div>';
 document.body.appendChild(w);
 arnAttack(r.id,function(e,d){w.remove();if(e){arnMsg="⚠️ "+esc(e);arnUI();return}
  d.yo=0;d.a_nick=frP&&frP.nick||"Tú";d.d_nick=r.nick;d.pts_a=d.pts?d.pts.pts_a:0;arnPlay(d);arnHt=0;arnHist(function(){arnUI()});arnRivals(function(){
  arnUI()})})}
function arnClick(e){var cf=e.target.closest(".arcfg"),q;
 if(cf&&(q=e.target.closest("[data-tg],button[data-au],button[data-am],button[data-aw],button[data-ai]"))){if(q.disabled)return;var sd0=cf.dataset.sd;
  arnWith(sd0,function(){skSel=arnCsel(sd0,arnIds(sd0));skClick(e)});dirty=true;save();arnUI();return}
 var b=e.target.closest("[data-ar]");if(!b)return;var a=b.dataset.ar.split(":"),k=a[0],sd=a[1];
 if(k==="go"){goPanel("save");return}if(k==="fri"){goPanel("fri");return}
 if(k==="re"){arnHt=0;arnLoad();return}
 if(arnRkAct(k,a))return;
 if(k==="tg"){arnOp[sd]=!arnOp[sd];if(sd==="h"&&arnOp.h&&arnH&&arnH.nuevos){arnSeen();arnGlow()}arnUI();return}
 if(k==="ch"){var t=arnIds(sd).slice(),i=+a[2],j=t.indexOf(i);if(j>-1){if(t.length>1)t.splice(j,1)}else if(t.length<3)t.push(i);else{
  arnMsg="Máximo 3: quita uno antes.";arnUI();return}
  S.ar[sd].t=t;arnMsg="";dirty=true;save();arnUI();return}
 if(k==="cp"){arnCopyCfg(sd);arnMsg="✓ Automático de la partida copiado al equipo de "+(sd==="d"?"defensa.":"ataque.");arnUI();return}
 if(k==="cs"){arnCs[sd]=+a[2];arnUI();return}
 if(k==="up"){if(S.tutAr===1)arTS=1;arnMsg="Subiendo…";arnUI();arnSaveDef(function(er){arnMsg=er?"⚠️ "+esc(er):"✓ Defensa actualizada: los rivales ya la ven.";arnUI()});return}
 if(k==="rv"){arnCard(a.slice(1).join(":"));return}
 if(k==="ver")arnGet(+sd||sd,function(c){if(!c){arnMsg="⚠️ No se pudo cargar el combate.";arnUI();return}
  var h=(arnH&&arnH.l||[]).filter(function(x){return String(x.id)===String(sd)})[0];c.visto=h?h.visto:true;arnPlay(c)})}
function arnChange(e){var cf=e.target.closest(".arcfg");if(cf){var sd0=cf.dataset.sd;arnWith(sd0,function(){skSel=arnCsel(sd0,arnIds(sd0));auChange(e)});
  dirty=true;save();arnUI();return}
 var s=e.target.closest("select[data-arsel]");if(!s)return;var sd=s.dataset.arsel.split(":")[1];S.ar[sd].pet=s.value;dirty=true;save();
  arnUI()}
/* TUTORIAL FORZADO DE LA ARENA (S.tutAr 0/1/2): abrir la Arena → abrir y guardar la defensa → elegir rival → «Atacar».
   Mismo sistema que los otros forzados: ukOn() → capa gris y combate parado; healTick llama a arStep() en cada vuelta. */
var arTS=0;
function arOn(){return S.tutAr===1&&!!SB&&!!CU&&frP!==null&&!INC&&!TCW&&!fgOn()&&!lpOn()&&!eqOn()&&S.tutSk!==1&&(!gcur()||gcur()[0]==="arena")}
function arEnd(){S.tutAr=2;dirty=true;healClear();fHint(null)}
function arStep(){healClear();var ov=document.querySelector(".ovl"),el=null,tx="";
 if(ov){var ab=ov.querySelector('button[data-k="a"]');if(!ab||ov.querySelector(".arfr")){fHint(null);return}
  if(ab.disabled){arEnd();return}ab.classList.add("tuth","ht");fHint(ab,"¡Atácale!",1);return}
 if($("p-arena").hidden){if(!gcur())guide("arena");fHint(null);return}
 if(!arnRv){if(!arnLd)arEnd();else fHint(null);return} /* sin conexión: no se queda la pantalla bloqueada */
 if(!arTS){if(!arnOp.d){el=document.querySelector('[data-ar="tg:d"]');tx="Abre tu defensa"}else{el=document.querySelector('[data-ar="up"]');tx="Guárdala: con ella te atacan"}}
 else{var l=[].slice.call(document.querySelectorAll('#arb [data-ar^="rv:"]'));if(!l.length){arEnd();return}
  el=l.filter(function(e){return e.querySelector(".arg")})[0]||l[0];tx="Elige rival: 🟢 fácil · 🔴 difícil"}
 if(el){el.classList.add("tuth","ht");fScr(el,tx)}fHint(el,tx)}
