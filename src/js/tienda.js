// Tienda con pestañas Comprar/Vender, buscador, filtros y cuadrícula. La usan Daren (#shopv) y Orin (ventana de la selva). Ver docs/interfaz/tienda.md.
var SHST={daren:{tab:"b"},orin:{tab:"b"}},shKey={};
var SHC={potion:0,antidote:0,ultra:1,panacea:1,elixir:2,phoenix:3};
var SHG=[["rec","🌿","Recolección"],["cri","🐺","Criaturas"],["jef","👑","Jefes"],["clan","🏰","Clan"]];
function shReset(id){SHST[id]={tab:"b",q:"",cat:"",sel:"",qty:1,msg:""};shKey[id]=""}
shReset("daren");shReset("orin");
function shNorm(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")}
function shGrp(k){
 if(["wood","ore","esquirla"].indexOf(k)>-1||nobKeys().indexOf(k)>-1)return"rec";
 if(["colmillo_alfa","colmillo_jabali_alfa","ala_murcielago_alfa","nucleo_bestia","escama_dragon"].indexOf(k)>-1)return"jef";
 if(["acero_clan","sello_clan"].indexOf(k)>-1)return"clan";
 return"cri"}
function shPrice(id,k){if(SHST[id].tab==="e")return toPts(k);return ITEMS[k]?price(k):(SHST[id].tab==="s"?MAT[k][2]:orinPrice(k))}
function shInfo(id,k){
 if(ITEMS[k])return{k:k,i:ITEMS[k].i,nm:ITEMS[k].n,d:ITEMS[k].d,c:"var(--r"+(SHC[k]||0)+")",n:S.items[k]||0};
 var m=MAT[k];return{k:k,i:m[1],nm:m[0],d:m[4]||"",c:"var(--r"+m[3]+")",n:S.mats[k]||0}}
function shKeys(id){
 if(SHST[id].tab==="e")return toKeys();
 if(SHST[id].tab==="s")return sellList().sort(function(a,b){return MATK.indexOf(a)-MATK.indexOf(b)});
 return id==="daren"?SHOPO.slice():ORIN_SHOP.slice()}
function shList(id){
 var s=SHST[id],q=shNorm(s.q.trim());
 return shKeys(id).filter(function(k){
  var i=shInfo(id,k);
  return(!s.cat||(!ITEMS[k]&&shGrp(k)===s.cat))&&(!q||shNorm(i.nm).indexOf(q)>-1)})}
function shMax(id,k){
 var s=SHST[id];if(!k)return 0;
 if(s.tab==="s")return sellMax(k,id);
 if(s.tab==="e")return S.mats[k]||0;
 var m=Math.floor(S.gil/shPrice(id,k));
 if(ITEMS[k])m=Math.min(m,itBuyLeft(k),99-(S.items[k]||0));
 return Math.max(0,m)}
function shQty(id,k){return Math.max(1,Math.min(Math.max(1,shMax(id,k)),Math.floor(SHST[id].qty)||1))}
function shDo(id,k){
 var s=SHST[id],mx=shMax(id,k),q=shQty(id,k),c,b;
 if(mx<1)return;
 if(s.tab==="e"){s.msg=toExch(k,q);return}
 if(s.tab==="s"){s.msg=sellMat(k,q,id);return}
 c=shPrice(id,k)*q;S.gil-=c;
 if(ITEMS[k]){S.items[k]=(S.items[k]||0)+q;b=itDay();b.b[k]=(b.b[k]||0)+q}
 else{S.mats[k]=(S.mats[k]||0)+q;invKey="";crKey=""}
 s.msg="Compras "+shInfo(id,k).nm+" ×"+q+" por "+fmt(c)+" ryo.";log(s.msg);dirty=true;save();render()}
function shGold(){return '<span class="shgd">🪙 <b class="shgil">'+fmt(S.gil)+'</b></span>'}
function shTop(id){
 if(id!=="orin")return'<div class="shtop">'+shGold()+'</div>';
 var say=SHST.orin.tab==="r"?"Mis recetas piden mucho… pero lo que sobra, aquí sirve.":SHST.orin.tab==="e"?"Cada material vale sus puntos. 5 puntos, una piedra.":SHST.orin.tab==="s"?"Te compro lo que te sobre… si me alcanza el ryo. No soy rico, viajero.":"Materiales de la selva, al precio que se merecen. Los raros… son raros.";
 return'<div class="shtop"><button class="shb2" data-w="back" aria-label="Volver">◀</button><div class="shface">'+orinBusto()+'</div><div class="shsay">'+say+'</div>'+shGold()+
  '<button class="xcl shx2" data-w="x" aria-label="Cerrar">✕</button></div>'}
function shChips(id){
 var s=SHST[id],have={},h="";
 if(id==="daren"&&s.tab==="b")return"";
 shKeys(id).forEach(function(k){have[shGrp(k)]=1});
 SHG.forEach(function(g){if(have[g[0]])h+='<button class="shc'+(s.cat===g[0]?" on":"")+'" data-sha="c:'+(s.cat===g[0]?"":g[0])+'">'+g[1]+" "+g[2]+'</button>'});
 return h?'<div class="shcs">'+h+'</div>':""}
function shHead(id){
 var s=SHST[id];
 return shTop(id)+'<div class="stabs"><button class="'+(s.tab==="b"?"on":"")+'" data-sha="b">🛒 Comprar</button><button class="'+(s.tab==="s"?"on":"")+
  '" data-sha="s">💰 Vender</button>'+(id==="orin"?(toUnl()?'<button class="'+(s.tab==="r"?"on":"")+'" data-sha="r">📜 Recetas</button>':"")+(toUnlP()?'<button class="'+(s.tab==="e"?"on":"")+
  '" data-sha="e">🌠 Piedras</button>':""):"")+'</div>'+(s.tab==="r"?"":'<div class="shs">🔍<input type="search" value="'+esc(s.q)+'" placeholder="Buscar…" autocomplete="off" aria-label="Buscar">'+
  '<button class="shx" data-sha="clr" aria-label="Borrar búsqueda">✕</button></div>'+shChips(id))}
function shCell(id,k){
 var s=SHST[id],i=shInfo(id,k),off=shMax(id,k)<1;
 return'<button class="shi'+(s.sel===k?" sel":"")+(off?" off":"")+'" style="--c:'+i.c+'" data-sha="i:'+k+'"><b class="shn">'+i.n+'</b><span class="shic">'+i.i+
  '</span><span class="shnm">'+i.nm+'</span><span class="shpr">'+(s.tab==="e"?shPrice(id,k)+" pt":fmt(shPrice(id,k)))+'</span></button>'}
function shGoTxt(id,k,mx,q){
 var s=SHST[id];
 if(s.tab==="e")return toTxt(k,q);
 if(s.tab==="s")return mx<1?"Sin ryo para comprarte":"Vender ×"+q+" · "+fmt(q*MAT[k][2])+" ryo";
 if(mx<1)return ITEMS[k]&&itBuyLeft(k)<1?"Agotado hoy":ITEMS[k]&&(S.items[k]||0)>=99?"Ya tienes 99":"Te falta ryo";
 return"Comprar ×"+q+" · "+fmt(shPrice(id,k)*q)+" ryo"}
function shDet(id){
 var s=SHST[id],k=s.sel,i,mx,q;
 if(!k)return'<div class="dim shhint">👆 Toca uno para elegirlo</div>';
 i=shInfo(id,k);mx=shMax(id,k);q=shQty(id,k);
 return'<div class="shd"><div class="shdh"><span class="shic">'+i.i+'</span><div><b>'+i.nm+'</b> <span class="dim">· tienes '+i.n+'</span><div class="dim shdd">'+i.d+
  '</div></div>'+(ITEMS[k]&&s.tab==="b"?'<span class="shlim">quedan '+itBuyLeft(k)+' hoy</span>':"")+'</div><div class="shst">'+
  [["-10","−10"],["-1","−1"]].map(function(x){return'<button class="btn" data-sha="q:'+x[0]+'">'+x[1]+'</button>'}).join("")+
  '<input class="shq" type="number" inputmode="numeric" min="1" value="'+q+'" aria-label="Cantidad">'+
  [["1","+1"],["10","+10"],["max","Máx"]].map(function(x){return'<button class="btn" data-sha="q:'+x[0]+'">'+x[1]+'</button>'}).join("")+
  '</div><button class="shgo'+(s.tab==="s"?" sell":"")+'" data-sha="go"'+(mx<1?" disabled":"")+'>'+shGoTxt(id,k,mx,q)+'</button></div>'}
function shBody(id){
 var s=SHST[id],l=shList(id),h="";
 if(s.sel&&shKeys(id).indexOf(s.sel)<0)s.sel="";
 if(s.tab==="r")return(s.msg?'<div class="shm">'+s.msg+'</div>':"")+toBody(0);
 if(s.tab==="s")h+=merHead(id);
 if(s.msg)h+='<div class="shm">'+s.msg+'</div>';
 if(s.tab==="e")h+=toBody(1);
 h+=l.length?'<div class="shgrid">'+l.map(function(k){return shCell(id,k)}).join("")+'</div>':
  '<div class="dim shem">'+(s.q||s.cat?"Nada con ese filtro.":s.tab==="s"?"No tienes materiales que vender.":"Nada a la venta.")+'</div>';
 return h+shDet(id)}
function shShell(id){return'<div data-sh="'+id+'">'+shHead(id)+'<div class="shbd">'+shBody(id)+'</div></div>'}
function shBox(id){return document.querySelector('[data-sh="'+id+'"]')}
function shPaint(id,bodyOnly){
 var el=shBox(id),b;if(!el)return;
 b=el.querySelector(".shbd");
 if(bodyOnly&&b)b.innerHTML=shBody(id);
 else el.innerHTML=shHead(id)+'<div class="shbd">'+shBody(id)+'</div>';
 var g=el.querySelector(".shgil");if(g)g.textContent=fmt(S.gil);
 shKey[id]=shSig(id)}
function shSig(id){return JSON.stringify([SHST[id],S.gil,S.items,S.mats,S.rec,merCash(id),itDay().b])}
function shUpd(id){
 var el=shBox(id);if(!el||el.offsetParent===null)return;
 if(!el.querySelector(".shbd")){shPaint(id);return}
 if(shKey[id]!==shSig(id))shPaint(id,true)}
function shClick(e){
 var el=e.target.closest("[data-sh]"),t=e.target.closest("[data-sha]"),id,s,a,mx;
 if(!el||!t)return 0;id=el.dataset.sh;s=SHST[id];a=t.dataset.sha;
 if(a==="b"||a==="s"||a==="r"||a==="e"){s.tab=a;s.cat="";s.sel="";s.qty=1;s.msg="";s.inf=0}
 else if(a.slice(0,2)==="t:")s.msg=toDo(a.slice(2));
 else if(a==="clr")s.q="";
 else if(a==="inf")s.inf=!s.inf;
 else if(a.slice(0,2)==="c:")s.cat=a.slice(2);
 else if(a.slice(0,2)==="i:"){s.sel=s.sel===a.slice(2)?"":a.slice(2);s.qty=1;s.msg=""}
 else if(a.slice(0,2)==="q:"){mx=Math.max(1,shMax(id,s.sel));s.qty=a==="q:max"?mx:Math.max(1,Math.min(mx,shQty(id,s.sel)+(+a.slice(2))))}
 else if(a==="go")shDo(id,s.sel);
 shPaint(id);return 1}
function shInput(e){
 var el=e.target.closest("[data-sh]"),id,s;if(!el)return;id=el.dataset.sh;s=SHST[id];
 if(e.target.closest(".shs input")){if(e.type==="input"&&s.q!==e.target.value){s.q=e.target.value;shPaint(id,true)}return}
 if(e.target.closest(".shq")&&e.type==="change"){s.qty=Math.floor(+e.target.value)||1;shPaint(id,true)}}
function shInit(){var u=$("shopv");u.dataset.sh="daren";u.addEventListener("click",shClick);u.addEventListener("input",shInput);u.addEventListener("change",shInput)}
