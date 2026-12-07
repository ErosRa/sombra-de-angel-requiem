// Menú de abajo, pestañas, niebla y render principal. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var resH=""; /* lo último pintado en #res */
function updShop(){
 if($("p-npc").hidden||$("npcshop").hidden)return;
 $("shopgil").textContent=fmt(S.gil);updSell();
 [].forEach.call($("shopl").querySelectorAll("[data-own]"),function(x){x.textContent="(tienes "+(S.items[x.dataset.own]||0)+" · "+(itBuyLeft(x.dataset.own)?"hoy quedan "+itBuyLeft(x.dataset.own):"AGOTADO hoy")+")"});
 [].forEach.call($("shopl").querySelectorAll("button[data-buy]"),function(b){
  var k=b.dataset.buy,q=+b.dataset.q,c=price(k)*q;
  b.textContent="Comprar ×"+q+" · "+fmt(c)+" ryo";
  b.disabled=S.gil<c||(S.items[k]||0)+q>99||itBuyLeft(k)<q;
 });
}
/* ===== Menú agrupado: los botones de abajo son grupos y las pestañas de cada grupo salen en una fila arriba. Los .tab originales (dentro de #tabs, ocultos) siguen siendo los que mandan: aquí solo se les reenvía el clic. ===== */
var ICTAB={battle:"battle",inc:"raid",stats:"stats",sk:"skills",mg:"magic",pet:"pet",farm:"farm",craft:"workshop",eq:"bag",col:"book",sum:"summon",npc:"npc",save:"save",tut:"help",about:"news",test:"test",mkt:"market",fri:"friends",chat:"chat",rank:"rank"},ICGR={battle:"battle",per:"chars",fab:"craft",inv:"bag",mkt:"market",obt:"summon",npc:"npc",soc:"social",mas:"more"},GROUPS=[["battle","⚔️","Batalla",["battle","inc"]],["per","👥","Personajes",["stats","sk","mg","pet"]],["fab","🔨","Fabricar",["farm","craft"]],["inv","🎒","Mochila",["eq"]],["mkt","🏪","Mercado",["mkt"]],["obt","🔮","Obtener",["col","sum"]],["npc","🧙","NPCs",["npc"]],["soc","🤝","Social",["fri","chat","rank"]],["mas","⚙️","Más",["save","tut","about","test"]]],lastIn={};
function tabEl(p){return document.querySelector('#tabs .tab[data-p="'+p+'"]')}
function goPanel(p){var t=tabEl(p);if(t)t.click()}
function syncNav(){
 var cs=document.querySelector('#tabs .tab[aria-selected="true"]'),cur=cs?cs.dataset.p:"battle",h="",sub="",cg=null;
 GROUPS.forEach(function(g){var vis=g[3].filter(function(p){var t=tabEl(p);return t&&!t.hidden});if(!vis.length)return;
  var on=g[3].indexOf(cur)>-1,glow=vis.some(function(p){return tabEl(p).classList.contains("glow")}),lk=vis.every(function(p){return tabEl(p).classList.contains("lk")}),gc=gcur(),gdg=!!gc&&vis.indexOf(gc[0]==="map"?"battle":gc[0])>-1&&!(gc[0]==="map"&&!$("p-battle").hidden);if(on){cg=g;lastIn[g[0]]=cur}
  h+='<button class="tab'+(glow?" glow":"")+(lk?" lk":"")+(gdg?" gd":"")+'" role="tab" aria-selected="'+on+'" data-g="'+g[0]+'" aria-label="'+g[2]+'"><span class="ti">'+(ic(ICGR[g[0]])||g[1])+'</span><span class="tl">'+g[2]+'</span></button>'});
 var gt=$("gtabs");if(gt.dataset.h!==h){gt.dataset.h=h;gt.innerHTML=h}
 if(cg){var vs=cg[3].filter(function(p){var t=tabEl(p);return t&&!t.hidden});
  if(vs.length>1)sub=vs.map(function(p){var t=tabEl(p);return '<button class="crsub'+(p===cur?" on":"")+(t.classList.contains("glow")?" glow":"")+(t.classList.contains("lk")?" lk":"")+(gcur()&&gcur()[0]===p?" gd":"")+'" data-p="'+p+'">'+(ic(ICTAB[p])||t.querySelector(".ti").textContent)+' '+t.querySelector(".tl").textContent+'</button>'}).join("")}
 var st=$("subtabs");if(st.dataset.h!==sub){st.dataset.h=sub;st.innerHTML=sub}st.hidden=!sub;tapHint();
}
/* BRUMA DE INCURSIÓN (2026-12-01): jirones de niebla dibujados con ruido en un canvas (sin imágenes), que se repiten sin costura en horizontal. `--fogb` = bruma densa a ras de suelo; `--fogt` = jirones altos. Se crean una sola vez. */
var fogOk=0;
function fogInit(ar){if(fogOk)return;fogOk=1;
 function tex(seed,gx,gy,env,col,col2){var w=280,h=150,c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d"),im=g.createImageData(w,h),d=im.data,x,y,o;
  function rnd(i,j){var s=Math.sin(i*127.1+j*311.7+seed*74.7)*43758.5453;return s-Math.floor(s)}
  function vn(u,v,p){var i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);var i0=i%p,i1=(i+1)%p,t=rnd(i0,j)+(rnd(i1,j)-rnd(i0,j))*a,l=rnd(i0,j+1)+(rnd(i1,j+1)-rnd(i0,j+1))*a;return t+(l-t)*b}
  for(y=0;y<h;y++)for(x=0;x<w;x++){var n=0,am=.55,f=1;for(o=0;o<4;o++){n+=am*vn(x/w*gx*f,y/h*gy*f,gx*f);am*=.5;f*=2}
   var k=Math.max(0,Math.min(1,(n/1.03-.34)/.34));k=k*k*(3-2*k);var q=(y*w+x)*4,m=k*k;
   d[q]=col[0]+(col2[0]-col[0])*m;d[q+1]=col[1]+(col2[1]-col[1])*m;d[q+2]=col[2]+(col2[2]-col[2])*m;d[q+3]=255*env(y/h,k)}
  g.putImageData(im,0,0);return "url("+c.toDataURL()+")"}
 ar.style.setProperty("--fogb",tex(3,4,5,function(v,k){var e=Math.max(0,Math.min(1,(v-.48)/.4));return e*(.3+.7*k)},[170,20,36],[255,150,140]));
 ar.style.setProperty("--fogt",tex(11,3,6,function(v,k){return k*(.45+.55*Math.sin(v*3.1416))},[190,28,44],[255,130,125]))}
var prevCry;/* S.sumNew: la pestaña Invocar brilla al pasar de <3 a ≥3 cristales, hasta entrar en ella */
function render(){spdUpd();unlCheck();syncNav();
 fitArena();
 if(!S.npc&&zoneIx(S.stage)>=1){S.npc=1;S.npcSeen=0;log("¡Has llegado al Clan Musaäshi! Un NPC quiere verte.");guide("daren")}
 $("ttest").hidden=!devOk();if(!devOk()&&!$("p-test").hidden)document.querySelector('.tab[data-p="battle"]').click();$("tnpc").hidden=!(S.npc||S.mt);$("tnpc").classList.toggle("glow",!!(S.npc||S.mt)&&!S.npcSeen);$("tloop").innerHTML=canLoop()?(rtOn()?"🔁 Bucle: "+S.route.length+" etapas":"Repetir etapa: "+(S.loop?"SÍ":"NO")):LKI("Repetir etapa ");rsUpd();$("tprev").disabled=S.stage<=1||(S.stage>cp()?cp()<1:!canGo(S.stage-1));$("tnext").disabled=S.stage>S.best||!canGo(S.stage+1);$("tspd").innerHTML=fastOk()?"Velocidad x2: "+(S.fast?"SÍ":"NO"):LKI("Velocidad x2 ");
 if(!$("p-npc").hidden)updNpc();
 $("gil").textContent=fmt(S.gil);$("cry").textContent=S.cry;$("lv").textContent=S.own[24]?"Bloquear a Valerius (prueba)":"Desbloquear a Valerius (prueba)";$("ly").textContent=S.own[25]?"Bloquear a Lyra (prueba)":"Desbloquear a Lyra (prueba)";$("ln").textContent=(S.own[26]?"Bloquear a ":"Desbloquear a ")+CH[26][0]+" (prueba)";
 var tot=Object.keys(S.own).filter(function(k){return +k!==26}).length;
 $("cc").textContent=tot+"/"+(CH.filter(Boolean).length-1);
 var t=tstats(),z=ZN[zoneIx(S.stage)].n;
 /* LIMPIEZA DE LA PANTALLA PRINCIPAL (2026-12-05, pedido del usuario): quitado el título de la zona (ya sale en el mapa) */
 var zi=INC?INC.zone:zoneIx(S.stage),ar=$("arena"),zb=ZN[zi].bg;
 ar.classList.toggle("incd",!!INC);if(INC)fogInit(ar); /* en una incursión: tono rojo y bruma por encima de todo (capas .hz, CSS .arena.incd) */
 if(ar.dataset.z!==""+zi){ar.dataset.z=zi;
  if(zb){ar.style.backgroundImage='url("'+zb+'")';ar.style.backgroundSize="cover";ar.style.backgroundPosition="center bottom";ar.style.backgroundRepeat="no-repeat"}
  else{ar.style.backgroundImage=ar.style.backgroundSize=ar.style.backgroundPosition=ar.style.backgroundRepeat=""}}var pwp=teamPow(),pwr=recPow(S.stage),pwh="<span class=\"pw\" style=\"color:"+powCol(pwp,pwr)+";cursor:pointer;text-decoration:underline dotted\">💪 Poder "+fmt(pwp)+" / "+fmt(pwr)+"</span>"+(S.stage>cp()?" · 🚩 etapa "+(cp()+1):"");if(pwh!==powKey){powKey=pwh;$("stage").innerHTML=pwh}
 setFoe();foeSlots();trUpd();buildMap();
 $("ehp").style.width=Math.max(0,TE().hp/eMax()*100)+"%";$("ehp").style.background=boss()?"var(--bad)":"var(--hp)";
 $("ehpt").textContent="PV "+fmt(Math.max(0,TE().hp))+" / "+fmt(eMax())+" · Premio "+fmt(rew())+" ryo";
 buildParty();arena();updParty();updShop();renderSk();renderMg();renderCraft();renderStats();$("tsk").classList.toggle("glow",skPending());
 $("sc").textContent="Invocar · 3 cristales";$("sc").disabled=S.cry<3;var sp=sumPending();if(S.cry<3||!$("p-sum").hidden)S.sumNew=0;else if(prevCry!==undefined&&prevCry<3)S.sumNew=1;prevCry=S.cry;tabEl("sum").classList.toggle("glow",sp||!!S.sumNew);$("sc").classList.toggle("glow",sp);tabEl("eq").classList.toggle("glow",(S.tutEq===1&&S.bag.length>0)||(ul("eqp")&&S.bag.some(function(p){return p.n&&eqBetter(p)})));eqCheck(); /* el botón Mochila brilla mientras haya dentro una pieza marcada «NUEVO» (nueva y que mejora), hasta tocarla o equiparla */
 $("pity").textContent="Invocaciones: "+S.pulls;
 var rh=lastRes.map(function(r){var c=CH[r.id];return '<div class="card" style="--c:var(--r'+c[2]+');cursor:default"><div class="e">'+art(r.id)+'</div><div class="n">'+c[0]+'</div><div class="s '+(r.isNew?"new":"")+'">'+(r.isNew?"¡Nuevo!":"+1 estrella")+'</div></div>'}).join("");if(rh!==resH){resH=rh;$("res").innerHTML=rh}
 if(dirty){buildGrid();dirty=false}
 updFarm();renderInv();renderInc();renderPets();$("tpet").classList.toggle("glow",!!S.petNew);
 if(!$("p-about").hidden&&S.verSeen!==VERSION){S.verSeen=VERSION;dirty=true;save()} /* NOVEDADES (2026-12-01): la pestaña brilla (y su grupo «Más») mientras no abras las notas de la versión actual; al subir VER en index.html vuelve a brillar sola */
 tabEl("about").classList.toggle("glow",S.verSeen!==VERSION);tabEl("fri").classList.toggle("glow",frN>0||frUnT()>0);tabEl("mkt").classList.toggle("glow",mkG>0);
}
