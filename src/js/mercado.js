// Mercado. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* MERCADO (2026-12-04, pedido del usuario; propuesta y decisiones en docs/mercado.md, SQL en docs/supabase_mercado.sql). Grupo propio «Mercado» (pestaña `mkt`, panel `#mkb`). Se compra y se vende TODO menos cristales y personajes: equipo (piezas de la Mochila), materiales, objetos y gemas sin equipar. Precio libre (sin topes), comisión del 10 % al vendedor, etapa mínima 11 para vender. Todo pasa por funciones del servidor (`market_list/buy/cancel/collect`): al vender, el objeto SALE de la partida y vive en el servidor; al comprar, el servidor lo da una sola vez y el juego descuenta el ryo. El ryo de las ventas queda «por cobrar» (`mkG`). Lo que llega de fuera se VALIDA antes de entrar a la partida (`mkOk`/`mkPc`: pieza con nivel y stats dentro de sus rangos). */
var mkL=[],mkMine=[],mkG=0,mkW=0,mkNx="",mkTab="buy",mkCat="eq",mkK="",mkQ="",mkMsg="",mkErr="",mkBusy=false,mkLd=false;
function mkVis(){var p=$("p-mkt");return !!p&&!p.hidden}
function mkFmt(n){return (+n).toLocaleString("es-ES")}
function mkInfo(k,key,pl){
 if(k==="eq"){var e=EQ[key];return e?{n:e[0],i:e[2],r:e[3]}:null}
 if(k==="mat"){var m=MAT[key];return m?{n:m[0],i:m[1],r:-1}:null}
 if(k==="item"){var t=ITEMS[key];return t?{n:t.n,i:t.i||"🧪",r:-1}:null}
 if(k==="gem"){var g=pl&&MG[pl.m];return g?{n:g.n,i:g.ic,r:-1}:null}
 return null}
function mkPc(pl){if(!pl||typeof pl!=="object"||!EQ[pl.t]||!Array.isArray(pl.s))return null;var r=EQ[pl.t][3],l=Math.round(+pl.l),s=[],i,x,k,v;
 if(!(l>=RLV[r][0]&&l<=RLV[r][1])||pl.s.length>NST[r]-1)return null;
 for(i=0;i<pl.s.length;i++){x=pl.s[i];k=x&&x[0];v=x&&+x[1];if(typeof k!=="string"||ORD.indexOf(k)<0||!(PCT[k]||FLAT[k])||!isFinite(v)||v<=0)return null;s.push([k,Math.min(Math.round(v),statRange(k,r,l)[1])])}
 return{t:pl.t,l:l,s:s}}
function mkOk(k,key,q,pl){q=+q;if(!(q>=1&&q<=9999))return false;if(k==="eq")return q===1&&!!mkPc(pl);if(k==="mat")return !!MAT[key];if(k==="item")return !!ITEMS[key];if(k==="gem")return q===1&&!!(pl&&MG[pl.m]);return false}
function mkGive(k,key,q,pl){q=+q;if(!mkOk(k,key,q,pl))return false;
 if(k==="eq"){var c=mkPc(pl);c.u=++S.nu;c.n=1;S.bag.push(c)}
 else if(k==="mat")S.mats[key]=(S.mats[key]||0)+q;
 else if(k==="item")S.items[key]=(S.items[key]||0)+q;
 else S.gems.push({u:++S.gnu,m:pl.m});
 dirty=true;invKey="";skKey="";mgKey="";return true}
function mkSellable(){var a=[];
 if(mkCat==="eq")S.bag.forEach(function(p){a.push({k:"eq",key:p.t,q:1,p:p})});
 else if(mkCat==="mat")MATK.forEach(function(m){if((S.mats[m]||0)>0)a.push({k:"mat",key:m,q:S.mats[m]})});
 else if(mkCat==="it")Object.keys(ITEMS).forEach(function(m){if((S.items[m]||0)>0)a.push({k:"item",key:m,q:S.items[m]})});
 else S.gems.forEach(function(g){if(gemOwner(g.u)===null&&!g.l)a.push({k:"gem",key:g.m,q:1,g:g})});
 return a}
function mkPay(l){return l.kind==="eq"||l.kind==="gem"?l.payload:null}
function mkDet(k,key,pl){var d="";
 if(k==="eq"){var c=mkPc(pl);d=c?'<div class="dim">'+esc(RN[EQ[key][3]])+'</div>'+pcHtml(c):'<div class="dim">Pieza no válida.</div>'}
 else if(k==="mat")d='<div class="dim">'+esc(MAT[key][4]||"")+'</div>';
 else if(k==="item")d='<div class="dim">'+esc(ITEMS[key].d||"")+'</div>';
 else if(k==="gem")d='<div class="dim">'+esc(MG[pl.m].d||"")+'</div>';
 return d}
function mkShort(k,pl){if(k==="eq"){var c=mkPc(pl);return c?"Nv "+c.l+" · "+eqStat(c):""}return ""}
function mkRender(){var b=$("mkb");if(!b)return;var h="",me=CU&&CU.id;
 if(!SB)h='<p class="dim">El mercado necesita la nube, y no está disponible ahora (sin conexión o bloqueada por el navegador).</p>';
 else if(!CU)h='<p class="dim">Para comprar y vender entra con tu cuenta (Discord o Google) en la pestaña Partida.</p><div class="sumrow"><button class="btn" data-mk="go">Ir a Partida</button></div>';
 else if(frP===undefined)h='<p class="dim">Cargando…</p>';
 else if(!frP)h='<p>Para usar el mercado necesitas un apodo.</p><div class="sumrow"><button class="btn" data-mk="fri">Elegir apodo</button></div>';
 else{
  if(mkW>0)h+='<div class="frr dim"><span>⏳ Retenido: <b>'+mkFmt(mkW)+'</b> ryo'+(mkNx?' (el próximo se libera a las '+chHora(mkNx)+')':'')+'. Las ventas tardan unas horas en poder cobrarse (medida antitrampas).</span></div>';
  if(mkG>0)h+='<div class="frr"><span>💰 Por cobrar: <b>'+mkFmt(mkG)+'</b> ryo</span><button class="btn" data-mk="collect">Cobrar</button></div>';
  var nm=mkMine.filter(function(x){return x.status==="active"}).length;
  h+='<div class="bgtabs">'+[["buy","🛒","Comprar"],["sell","💰","Vender"],["mine","📋","Mis anuncios"+(nm?" "+nm:"")]].map(function(t){return '<button class="bgt'+(t[0]===mkTab?" on":"")+'" data-mk="t:'+t[0]+'"><span>'+t[1]+'</span> '+t[2]+'</button>'}).join("")+'</div>';
  if(mkTab==="buy"){
   h+='<div class="bgchips">'+[["","Todo"],["eq","⚔️ Equipo"],["mat","🧱 Materiales"],["item","🧪 Objetos"],["gem","💠 Gemas"]].map(function(t){return '<button class="bgc'+(t[0]===mkK?" on":"")+'" data-mk="k:'+t[0]+'">'+t[1]+'</button>'}).join("")+'</div><div class="sumrow"><input class="mki" id="mkq" maxlength="30" placeholder="Buscar por nombre" autocomplete="off" value="'+esc(mkQ)+'"></div>';
   var q=mkQ.toLowerCase(),rows=mkL.filter(function(l){if(l.seller===me||(mkK&&l.kind!==mkK))return false;var i=mkInfo(l.kind,l.key,l.payload);if(l.kind==="eq"&&!mkPc(l.payload))return false;return !q||(i&&i.n.toLowerCase().indexOf(q)>-1)});
   h+=rows.length?rows.map(function(l){var i=mkInfo(l.kind,l.key,l.payload)||{n:"Objeto de una versión nueva",i:"❔",r:-1};
    return '<button class="mkr" style="--c:'+(i.r>-1?'var(--r'+i.r+')':'#5a6af0')+'" data-mk="b:'+l.id+'"><span class="ci">'+i.i+'</span><span class="mkn"><b>'+esc(i.n)+'</b>'+(l.qty>1?' ×'+l.qty:'')+(l.dest?' 🎁 Para ti':'')+'<small>'+esc(mkShort(l.kind,l.payload))+(mkShort(l.kind,l.payload)?" · ":"")+esc(l.seller_nick)+chTag(l.seller)+'</small></span><span class="mkp">'+(l.price?mkFmt(l.price)+" ryo":"Gratis")+'</span></button>'}).join(""):'<p class="dim">'+(mkLd?"Cargando…":"No hay nada a la venta con ese filtro.")+'</p>'}
  else if(mkTab==="sell"){
   {
    var cats=[["eq","⚔️","Equipo",S.bag.length],["mat","🧱","Materiales",MATK.filter(function(m){return(S.mats[m]||0)>0}).length],["it","🧪","Objetos",Object.keys(ITEMS).filter(function(m){return S.items[m]>0}).length],["gem","💠","Gemas",S.gems.filter(function(g){return gemOwner(g.u)===null}).length]];
    h+='<p class="dim">Tu Mochila: toca algo para ponerlo a la venta. Las piezas y gemas que llevas puestas no salen aquí. Comisión del 10 %.</p><div class="bgtabs">'+cats.map(function(t){return '<button class="bgt'+(t[0]===mkCat?" on":"")+'" data-mk="c:'+t[0]+'"><span>'+t[1]+'</span> '+t[2]+' <b>'+t[3]+'</b></button>'}).join("")+'</div>';
    var sl=mkSellable();
    h+=sl.length?'<div class="bag">'+sl.map(function(e,ix){var i=mkInfo(e.k,e.key,e.g&&{m:e.key});return '<button class="cell" style="--c:'+(i.r>-1?'var(--r'+i.r+')':'#5a6af0')+'" data-mk="s:'+ix+'">'+(e.k==="eq"?lvTag(e.p.l):"")+'<span class="ci">'+i.i+'</span><span class="cn">'+esc(i.n)+'</span>'+(e.q>1?'<span class="cs">×'+e.q+'</span>':"")+'</button>'}).join("")+'</div>':'<p class="dim">No tienes nada de esto para vender.</p>'}}
  else{
   var rs=mkMine.filter(function(x){return x.status!=="cancelled"}).slice(0,40);
   h+=rs.length?rs.map(function(l){var i=mkInfo(l.kind,l.key,l.payload)||{n:"Objeto",i:"❔",r:-1},act=l.status==="active";
    return '<button class="mkr'+(act?"":" off")+'" style="--c:'+(i.r>-1?'var(--r'+i.r+')':'#5a6af0')+'" data-mk="m:'+l.id+'"><span class="ci">'+i.i+'</span><span class="mkn"><b>'+esc(i.n)+'</b>'+(l.qty>1?' ×'+l.qty:'')+'<small>'+(act?"En venta"+(l.dest?" · solo para un amigo":""):"Vendido a "+esc(l.buyer_nick||"alguien")+" · cobras "+mkFmt(Math.floor(l.price*0.9)))+'</small></span><span class="mkp">'+(l.price?mkFmt(l.price)+" ryo":"Regalo")+'</span></button>'}).join(""):'<p class="dim">No tienes anuncios. Ve a «Vender» y toca algo de tu Mochila.</p>'}
  if(mkErr)h+='<div class="dim">'+esc(mkErr)+'</div>';
  if(mkMsg)h+='<div class="dim" id="mkm">'+esc(mkMsg)+'</div>'}
 var fa=document.activeElement,keep=fa&&fa.id==="mkq"&&b.contains(fa)?{v:fa.value,p:fa.selectionStart}:null;
 b.innerHTML=h;if(keep){var el=$("mkq");if(el){el.focus();try{el.setSelectionRange(keep.p,keep.p)}catch(e){}}}}
function mkLoad(){if(!SB||!CU||mkLd)return;mkLd=true;var me=CU.id;
 SB.from("market_listings").select("*").eq("status","active").order("id",{ascending:false}).limit(200).then(function(a){
  if(a.error)throw a.error;mkL=a.data||[];
  return SB.from("market_listings").select("*").eq("seller",me).order("id",{ascending:false}).limit(60)}).then(function(b){
  if(b.error)throw b.error;mkMine=b.data||[];return SB.rpc("market_wallet_info")}).then(function(w){
  mkWSet(w);mkLd=false;mkErr="";mkRender();render()},function(e){mkLd=false;mkErr="No se pudo cargar el mercado: "+String(e&&e.message||e);mkRender()})}
function mkWSet(w){var d=w&&w.data;d=Array.isArray(d)?d[0]:d;mkG=d?+d.ready||0:0;mkW=d?+d.waiting||0:0;mkNx=d&&d.next_at?d.next_at:""}
function mkWallet(){if(!SB||!CU)return;SB.rpc("market_wallet_info").then(function(w){if(w.error)return;var g=mkG,x=mkW;mkWSet(w);if(g!==mkG||x!==mkW){if(mkVis())mkRender();render()}},function(){})}
function mkBack(e,q){if(e.k==="eq")S.bag.push(e.p);else if(e.k==="gem")S.gems.push(e.g);else if(e.k==="mat")S.mats[e.key]=(S.mats[e.key]||0)+q;else S.items[e.key]=(S.items[e.key]||0)+q;dirty=true;invKey="";skKey="";mgKey=""}
function mkSell(e,q,price,dest){if(mkBusy)return;var pl=null,ix,nm=mkInfo(e.k,e.key,{m:e.key}).n;
 if(e.k==="eq"){ix=S.bag.indexOf(e.p);if(ix<0)return;S.bag.splice(ix,1);pl={t:e.p.t,l:e.p.l,s:e.p.s}}
 else if(e.k==="mat"){if((S.mats[e.key]||0)<q)return;S.mats[e.key]-=q}
 else if(e.k==="item"){if((S.items[e.key]||0)<q)return;S.items[e.key]-=q}
 else{ix=S.gems.indexOf(e.g);if(ix<0||gemOwner(e.g.u)!==null)return;S.gems.splice(ix,1);pl={m:e.key}}
 mkBusy=true;dirty=true;invKey="";skKey="";mgKey="";save();render();
 var fail=function(t){mkBusy=false;mkBack(e,q);save();mkMsg=t;mkRender();render()};
 SB.rpc("market_list",{p_kind:e.k,p_key:e.key,p_qty:q,p_payload:pl,p_price:price,p_dest:dest||null}).then(function(r){
  if(r.error){fail("No se pudo poner a la venta: "+r.error.message);return}
  if(r.data&&r.data.error){fail("No se pudo poner a la venta: "+r.data.error);return}
  mkBusy=false;mkMsg="✓ A la venta. Lo ves en «Mis anuncios».";log("🏪 Pones a la venta: "+nm+(q>1?" ×"+q:"")+" por "+mkFmt(price)+" ryo.");mkLoad()},function(){fail("Sin conexión con la nube: no se ha puesto a la venta.")})}
function mkBuy(l){if(mkBusy)return;if((S.gil|0)<l.price){mkMsg="No tienes suficiente ryo.";mkRender();return}
 if(!mkOk(l.kind,l.key,l.qty,l.payload)){mkMsg="Este objeto es de una versión más nueva del juego: recarga la página.";mkRender();return}
 mkBusy=true;var nm=mkInfo(l.kind,l.key,l.payload).n;
 SB.rpc("market_buy",{p_id:l.id}).then(function(r){mkBusy=false;
  if(r.error){mkMsg="No se pudo comprar: "+r.error.message;mkLoad();return}
  var d=Array.isArray(r.data)?r.data[0]:r.data;if(!d){mkLoad();return}
  if(!mkGive(d.kind,d.key,d.qty,d.payload)){mkMsg="La compra se hizo pero el objeto no es válido: avisa al desarrollador (anuncio "+l.id+").";mkLoad();return}
  S.gil=Math.max(0,S.gil-(+d.price));save();render();mkMsg="✓ Comprado: "+nm+(l.qty>1?" ×"+l.qty:"")+(+d.price?" por "+mkFmt(d.price)+" ryo.":" (regalo).");log("🏪 Compras "+nm+(l.qty>1?" ×"+l.qty:"")+(+d.price?" por "+mkFmt(d.price)+" ryo.":" (regalo)."));mkLoad()},function(){mkBusy=false;mkMsg="Sin conexión con la nube: no se ha comprado.";mkRender()})}
function mkReport(l){if(!SB||!CU)return;SB.rpc("market_report",{p_id:l.id,p_reason:""}).then(function(r){mkMsg=r.error?"No se pudo reportar: "+r.error.message:"🚩 Anuncio reportado. Gracias: lo revisará el desarrollador.";mkRender()},function(){mkMsg="Sin conexión con la nube.";mkRender()})}
function mkCancel(l){if(mkBusy)return;mkBusy=true;
 SB.rpc("market_cancel",{p_id:l.id}).then(function(r){mkBusy=false;
  if(r.error){mkMsg="No se pudo retirar: "+r.error.message;mkLoad();return}
  var d=Array.isArray(r.data)?r.data[0]:r.data;if(d&&mkGive(d.kind,d.key,d.qty,d.payload)){save();render();mkMsg="✓ Anuncio retirado: lo tienes otra vez en la Mochila."}else mkMsg="El anuncio se retiró pero el objeto no es válido: avisa al desarrollador (anuncio "+l.id+").";mkLoad()},function(){mkBusy=false;mkMsg="Sin conexión con la nube.";mkRender()})}
function mkCollect(){if(mkBusy)return;mkBusy=true;
 SB.rpc("market_collect").then(function(r){mkBusy=false;
  if(r.error){mkMsg="No se pudo cobrar: "+r.error.message;mkRender();return}
  var g=+r.data||0;if(g>0){S.gil+=g;save();render();mkMsg="✓ Cobras "+mkFmt(g)+" ryo.";log("🏪 Cobras "+mkFmt(g)+" ryo de tus ventas.")}mkG=0;mkRender();render()},function(){mkBusy=false;mkMsg="Sin conexión con la nube.";mkRender()})}
function mkCard(id,sell){var l,e,o=document.createElement("div"),h,inf;o.className="ovl";
 if(sell){e=mkSellable()[id];if(!e)return;inf=mkInfo(e.k,e.key,{m:e.key});
  var fr=frL.filter(function(x){return x.ok}),mx=e.q,pl=e.k==="eq"?{t:e.p.t,l:e.p.l,s:e.p.s}:{m:e.key};
  h='<div class="win"><h2>'+inf.i+' '+esc(inf.n)+'</h2>'+mkDet(e.k,e.key,pl)+(mx>1?'<p>Cantidad (tienes '+mx+')<input class="mki" id="mkn" type="number" min="1" max="'+mx+'" value="'+mx+'"></p>':"")+'<p>Precio TOTAL en ryo<input class="mki" id="mkp" type="number" min="0" step="1" placeholder="Cuánto pides"></p>'+(fr.length?'<p>¿Quién puede comprarlo?<select class="mki" id="mkd"><option value="">Todos los jugadores</option>'+fr.map(function(x){return '<option value="'+x.id+'">Solo '+esc(x.nick)+' (un amigo)</option>'}).join("")+'</select></p>':"")+'<div class="dim" id="mkpv"></div><div class="sumrow" style="justify-content:center"><button class="btn" data-k="ok">Poner a la venta</button><button class="btn" data-k="x">Cancelar</button></div></div>';
  o.innerHTML=h;
  var pv=function(){var p=Math.floor(+o.querySelector("#mkp").value||0),d=o.querySelector("#mkd"),t=!p?(d&&d.value?"Con precio 0 es un regalo: no recibes ryo.":"Escribe un precio."):"Recibirás "+mkFmt(Math.floor(p*0.9))+" ryo (comisión del 10 %: "+mkFmt(p-Math.floor(p*0.9))+").";o.querySelector("#mkpv").textContent=t};
  o.addEventListener("input",pv);o.addEventListener("change",pv);pv();
  o.addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b){if(ev.target===o)o.remove();return}
   if(b.dataset.k==="x"){o.remove();return}
   var q=o.querySelector("#mkn")?Math.floor(+o.querySelector("#mkn").value):1,p=Math.floor(+o.querySelector("#mkp").value),d=o.querySelector("#mkd"),dv=d&&d.value?d.value:"",er=o.querySelector("#mkpv");
   if(!(q>=1&&q<=mx)){er.textContent="La cantidad tiene que estar entre 1 y "+mx+".";return}
   if(!(p>=0&&p<=999999999999)||(p===0&&!dv)){er.textContent=p===0?"Escribe un precio (con precio 0 solo puedes regalar a un amigo).":"Ese precio no vale.";return}
   o.remove();mkSell(e,q,p,dv)});
  document.body.appendChild(o);return}
 l=mkL.filter(function(x){return String(x.id)===id})[0]||mkMine.filter(function(x){return String(x.id)===id})[0];if(!l)return;
 inf=mkInfo(l.kind,l.key,l.payload)||{n:"Objeto de una versión nueva",i:"❔",r:-1};
 var mine=l.seller===CU.id,ok=mkOk(l.kind,l.key,l.qty,l.payload),can=!mine&&l.status==="active"&&ok&&(S.gil|0)>=l.price;
 h='<div class="win"><h2>'+inf.i+' '+esc(inf.n)+(l.qty>1?' ×'+l.qty:'')+'</h2>'+(ok?mkDet(l.kind,l.key,l.payload):'<p class="dim">Este objeto es de una versión más nueva: recarga la página.</p>')+'<p>'+(mine?"Tu anuncio":"Vendedor: <b>"+esc(l.seller_nick)+"</b>"+chTag(l.seller))+'<br>Precio: <b>'+(l.price?mkFmt(l.price)+" ryo":"gratis (regalo)")+'</b>'+(mine&&l.status==="active"&&l.price?'<br><span class="dim">Si se vende, cobrarás '+mkFmt(Math.floor(l.price*0.9))+' ryo.</span>':"")+'</p><div class="sumrow" style="justify-content:center">'+
  (mine?(l.status==="active"?'<button class="btn" data-k="cancel" style="border-color:#ff6a6a">Retirar anuncio</button>':""):'<button class="btn" data-k="rep" title="Reportar">🚩</button><button class="btn" data-k="buy"'+(can?"":" disabled")+'>'+(l.price?"Comprar por "+mkFmt(l.price):"Recoger")+'</button>')+'<button class="btn" data-k="x">Cerrar</button></div>'+(!mine&&ok&&(S.gil|0)<l.price?'<p class="dim">Te faltan '+mkFmt(l.price-(S.gil|0))+' ryo.</p>':"")+'</div>';
 o.innerHTML=h;
 o.addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b){if(ev.target===o)o.remove();return}var k=b.dataset.k;if(b.disabled)return;o.remove();if(k==="buy")mkBuy(l);else if(k==="cancel")mkCancel(l);else if(k==="rep")mkReport(l)});
 document.body.appendChild(o)}
function mkClick(e){var b=e.target.closest("[data-mk]");if(!b)return;var k=b.dataset.mk;
 if(k==="go")goPanel("save");else if(k==="fri")goPanel("fri");
 else if(!CU)return;
 else if(k==="collect")mkCollect();
 else if(k.indexOf("t:")===0){mkTab=k.slice(2);mkMsg="";mkRender()}
 else if(k.indexOf("k:")===0){mkK=k.slice(2);mkRender()}
 else if(k.indexOf("c:")===0){mkCat=k.slice(2);mkRender()}
 else if(k.indexOf("s:")===0)mkCard(+k.slice(2),true);
 else if(k.indexOf("b:")===0||k.indexOf("m:")===0)mkCard(k.slice(2),false)}
