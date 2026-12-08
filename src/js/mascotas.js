// Mascotas. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* MASCOTAS: enemigos coleccionables. Matar N veces a un enemigo con dibujo propio lo desbloquea; más victorias dan estrellas.
   - Subestadística (sa/sh = ataque/vida PLANOS por personaje): se suma la de TODAS las mascotas desbloqueadas.
   - Pasiva (% para todo el equipo, mejora con las estrellas): SOLO la de la mascota equipada (S.petEq). Una sola equipada.
   - Nivel 1-40 sube con el equipo; en los niveles 10, 20 y 30 da una subestadística más (PETS[k].g = orden fijo, sin azar). La mascota equipada sale en un recuadro arriba a la izquierda del combate (#petb).
   Para añadir una: entrada en PETS (clave = la de enKey/EN) y en PKEYS. */
var PETS={lobo:{n:"Lobo",p:"a",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},jabali:{n:"Jabalí",p:"h",g:"hhah",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},alfa:{n:"Lobo alfa",p:"ac",pw:[1,.5],g:"aaha",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]},murcielago:{n:"Murciélago",p:"v",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},serpiente:{n:"Serpiente",p:"c",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},jabali_alfa:{n:"Jabalí alfa",p:"hd",pw:[1,.5],g:"hhah",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]},arana:{n:"Araña",p:"t",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},oso:{n:"Oso",p:"d",g:"hhah",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},bestia:{n:"Bestia invocada",p:"ah",pw:[1,1],g:"aaha",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]},murcielago_alfa:{n:"Murciélago alfa",p:"va",pw:[1,.5],g:"aaha",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]},serpiente_alfa:{n:"Serpiente alfa",p:"ch",pw:[1,.5],g:"aaha",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]},limo:{n:"Limo",p:"r",g:"hhah",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},recluta:{n:"Recluta",p:"x",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},shinobi:{n:"Shinobi musaäshi",p:"s",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},kusarigama:{n:"Guerrero de la kusarigama",p:"k",g:"aaha",pb:6,u:3,uh:10,s:[30,400,800,1400,2200,3200]},carnicero:{n:"El Carnicero de Lunín",p:"at",pw:[1,1],g:"aaha",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]},erik:{n:"Erik, hijo de Ivar",p:"dv",pw:[1,1],g:"hhah",pb:10,u:6,uh:20,s:[30,400,800,1400,2200,3200]}},PKEYS=["lobo","jabali","alfa","murcielago","serpiente","jabali_alfa","arana","oso","bestia","limo","murcielago_alfa","serpiente_alfa","recluta","shinobi","kusarigama","carnicero","erik"],PBASE=10,PSTEP=2;
/* Dibujo de una mascota: su imagen, o el emoji provisional de su enemigo si aún no tiene (PEK = tipo `k` del enemigo). */
var PEK={shinobi:3};
function petSrc(k){return EN[k]?EN[k].i[0]:enemyImg(PEK[k],false).replace(/^.*src="/,"").replace(/".*$/,"")}
function petStars(k,n){var s=0;PETS[k].s.forEach(function(v){if(n>=v)s++});return s}
function petPct(s,k){return s>0?(k&&PETS[k]?PETS[k].pb:PBASE)+PSTEP*(s-1):0}
function petEqd(){var k=S.petEq,o=k&&S.pets[k];return o&&PETS[k]&&petStars(k,o.n)>0?k:""}
/* Pasivas (2026-12-01): P.p = códigos de la pasiva (a ataque, h vida, d defensa, v velocidad, c prob. de crítico en PUNTOS, t daño de veneno/sangrado); P.pw = peso de cada código sobre petPct (por defecto 1). */
var PCODE={a:["ataque","ATQ"],h:["vida (PV)","PV"],d:["defensa","DEF"],v:["velocidad","VEL"],c:["probabilidad de crítico","CRÍT"],t:["daño de veneno y sangrado","VENENO"],r:["curación recibida","CURA"],x:["experiencia ganada","XP"],k:["daño recibido devuelto al enemigo","CONTRA"],s:["probabilidad de que fallen los ataques enemigos","SIGILO"]};
function hmul(){return 1+petBonus().r} /* pasiva del Limo (2026-12-05): multiplica TODA curación que reciben los aliados (cura de Lyra, pociones, magia Cura…); lo nuevo que cure debe pasar por aquí */
function petVal(k,s,i){var P=PETS[k];return Math.round(petPct(s,k)*(P.pw?P.pw[i]:1)*10)/10}
function petTxt(k,s,sh){var P=PETS[k];return P.p.split("").map(function(c,i){return"+"+petVal(k,s,i)+"% "+(sh?PCODE[c][1]:"de "+PCODE[c][0])}).join(sh?" · ":" y ")}
function petBonus(){var k=petEqd(),o={a:0,h:0,d:0,v:0,c:0,t:0,r:0,x:0,k:0,s:0};if(k){var s=petStars(k,S.pets[k].n);PETS[k].p.split("").forEach(function(c,i){o[c]+=petVal(k,s,i)/100})}return o}
/* Pasivas del Recluta (x: experiencia, en giveXp), la kusarigama (k: contragolpe) y el Shinobi (s: sigilo). Se llaman desde el ataque enemigo (magias.js). */
function petCounter(e,lost){var k=petBonus().k;if(!k||!(lost>0)||!e||e.hp<=0||vict||lose)return;var x=lost*k,g=gen;e.hp-=x;
 if(!hdn()){var p=C(slotEl(EL.indexOf(e)));mk("dmg","↩ -"+fmt(x),{x:p.x,y:p.y-40},"#ffb066",800)}
 if(e.hp<=0)ST(function(){var i=EL.indexOf(e);if(g!==gen||vict||e.hp>0||i<0)return;TI=i;foeDown()},hdn()?0:500);render()}
function sigFx(el){var p=C(el);A(el,[{transform:"none"},{transform:"translateX(-30px) skewX(-8deg)",offset:.3},{transform:"translateX(-30px) skewX(-8deg)",offset:.6},{transform:"none"}],520);
 mk("fxp","💨 ¡Sigilo!",{x:Math.min(Math.max(p.x,90),$("arena").clientWidth-90),y:p.y-70},"#b9a0ff",1100)}
function petN(o){var l=o.lv||1;return 1+(l>=10)+(l>=20)+(l>=30)}
function petOne(k){var o=S.pets[k],a=0,h=0;if(o&&petStars(k,o.n)>0){var P=PETS[k],i,n=petN(o);for(i=0;i<n;i++){if(P.g[i]==="a")a+=P.u;else h+=P.uh}}return{a:a,h:h}}
function petSub(){var a=0,h=0;PKEYS.forEach(function(k){var s=petOne(k);a+=s.a;h+=s.h});return{a:a,h:h}}
function petSubTxt(k){var s=petOne(k),t=[];if(s.a)t.push("+"+s.a+" ataque");if(s.h)t.push("+"+s.h+" vida");return t.join(" y ")}
function petKill(n,f0){
 var f=f0||foeOf(S.stage,S.sub);if(f.v)return;var key=enKey(f.k,f.b),P=key&&PETS[key];if(!P)return;
 var o=S.pets[key]||(S.pets[key]={n:0,lv:1,xp:0}),s0=petStars(key,o.n);o.n+=n;var s1=petStars(key,o.n);
 if(s1>s0){S.petNew=1;S.petUp[key]=1;dirty=true;
  if(!s0&&!petEqd()){S.petEq=key;log("🐾 ¡Nueva mascota: "+P.n+"! La equipo para que no estés sin ninguna. Subestadística: "+petSubTxt(key)+". Pasiva: "+petTxt(key,1)+" al equipo.")}
  else log(s0?"🐾 ¡"+P.n+" sube a "+s1+" ★! Su pasiva da ahora "+petTxt(key,s1)+"."+(petEqd()===key?"":" (No está equipada.)"):"🐾 ¡Nueva mascota desbloqueada: "+P.n+"! Subestadística: "+petSubTxt(key)+". Equípala en Mascotas para usar su pasiva.");
  initHP()}
}
function petXp(f,m,k){
 PKEYS.forEach(function(key){var o=S.pets[key];if(!o||!petStars(key,o.n)||key!==petEqd())return; /* solo la mascota equipada gana experiencia */
  var lv=o.lv||1;if(lv>=LVMAX){o.xp=0;return}
  var d=f.lv-lv,t=xpWin(f.lv)*m*k*(d>=0?Math.min(1.5,1+.1*d):Math.max(.05,1+.15*d));
  o.xp=(o.xp||0)+Math.round(t);
  while(lv<LVMAX&&o.xp>=xpNeed(lv)){o.xp-=xpNeed(lv);o.lv=++lv;dirty=true;if(lv===10||lv===20||lv===30){S.petNew=1;S.petUp[key]=1;log("🐾 ¡"+PETS[key].n+" llega al nivel "+lv+"! Nueva subestadística: "+(PETS[key].g[petN(o)-1]==="a"?"+"+PETS[key].u+" ataque":"+"+PETS[key].uh+" vida")+" (a cada personaje).");initHP()}}
  if(lv>=LVMAX)o.xp=0})
}
var petKeyR="",petbR="",petLockOpen=false;
function petEquip(k){var o=S.pets[k];if(!o||!petStars(k,o.n))return;S.petEq=S.petEq===k?"":k;initHP();log(S.petEq?"🐾 Equipas a "+PETS[k].n+".":"🐾 Quitas a "+PETS[k].n+": ninguna mascota equipada.");render()}
/* CARTEL DE LA MASCOTA SIN TAPAR NOMBRES (2026-12-02, pedido del usuario: tapaba el nombre de la Bestia invocada): va arriba a la izquierda de la arena; si choca con el nombre de un enemigo (`.ename`) se pasa arriba a la derecha (clase `r`). Se mira cada 0,4 s. */
var petbT=0;
function petbSide(pb){if(!pb||pb.hidden)return;var n=performance.now();if(n-petbT<400)return;petbT=n;
 var ns=[].slice.call(document.querySelectorAll("#arena .ename")).map(function(e){return e.getBoundingClientRect()}).filter(function(r){return r.width>0});
 function hit(){var b=pb.getBoundingClientRect();return ns.some(function(r){return r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top})}
 var r0=pb.classList.contains("r");if(!hit())return;pb.classList.toggle("r",!r0);if(hit())pb.classList.toggle("r",r0)}
function renderPets(){
 var eq=petEqd(),pb=$("petb"),bk=eq+"|"+(eq?petStars(eq,S.pets[eq].n):0);
 if(pb&&bk!==petbR){petbR=bk;
  if(!eq)pb.hidden=true;else{var P=PETS[eq],s=petStars(eq,S.pets[eq].n);pb.hidden=false;pb.innerHTML='<img src="'+petSrc(eq)+'" alt=""><span><b>'+P.n+' ★'+s+'</b><small>'+petTxt(eq,s,1)+'</small></span>'}}
 petbSide(pb);
 var el=$("petl");if(!el||$("p-pet").hidden)return;
 var key=eq+"|"+PKEYS.map(function(k){var o=S.pets[k]||{};return(o.n||0)+"."+(o.lv||1)+"."+Math.floor((o.xp||0)/5)}).join("|");key+="|"+petLockOpen+"|"+Object.keys(S.petUp).join(",");if(key===petKeyR)return;petKeyR=key;
 var sb=petSub();$("pets").innerHTML="🐾 Bonus de todas tus mascotas: <b>+"+sb.a+" ataque</b> · <b>+"+sb.h+" vida</b> (a cada personaje)";
 /* LISTA COMPACTA (2026-12-02, idea de un amigo del usuario: «tardo media hora en bajar»): cada mascota es UNA FILA (dibujo, nombre, ★ y lo que da); la equipada va primero. Tocar el DIBUJO equipa/quita; ℹ️ (o tocar el nombre) abre `petInfo` con todo el detalle. Antes: cada mascota mostraba en la lista sus dos recuadros (victorias/pasiva y nivel/subestadísticas), stats y botín. */
 var rowsH=PKEYS.slice().sort(function(a,b){return(b===eq)-(a===eq)}).map(function(k){
  var P=PETS[k],o=S.pets[k]||{n:0,lv:1,xp:0},s=petStars(k,o.n),un=s>0,sp=petSrc(k),st="",i;
  for(i=0;i<P.s.length;i++)st+=i<s?"★":"☆";
  if(!un)return"";
  return '<div class="pet row'+(un?"":" lock")+(eq===k?" eqd":"")+(S.petUp[k]?" nup":"")+'" data-k="'+k+'"><div class="pimg"'+(un?' data-pe="'+k+'" role="button" aria-label="'+(eq===k?"Quitar":"Equipar")+' '+P.n+'"':'')+'><img src="'+sp+'" alt=""></div>' /* sin escala `sp.m` en la lista (2026-12-04): el Murciélago alfa (×1,55) y el Oso (×1,35) se salían por arriba de su rectángulo; la imagen ya se ajusta al recuadro */
   +'<div class="pinf" data-pi="'+k+'"><b>'+(un?P.n:"???")+'</b>'+(un?' <span class="pst">'+st+'</span>':'')+(eq===k?' <span class="peq">EQUIPADA</span>':'')
   +'<div class="pps">'+(un?petTxt(k,s,1)+' <span class="dim">· Nv '+(o.lv||1)+' · '+petSubTxt(k)+'</span>'+(eq===k?petXpH(o):""):'<span class="dim">⚔️ '+fmt(o.n)+' / '+P.s[0]+' victorias</span>')+'</div></div>'
   +'<div class="pbt">'+(un?'<button class="btn pinq" data-pe="'+k+'">'+(eq===k?"Quitar":"Equipar")+'</button>':'')+'<button class="btn pinb" data-pi="'+k+'" aria-label="Detalle">ℹ️</button></div></div>'}).join("");
 var lk=PKEYS.filter(function(k){return!petStars(k,(S.pets[k]||{n:0}).n)});
 el.innerHTML=rowsH+(lk.length?'<div class="dsp'+(petLockOpen?" open":"")+'" data-pg="1">🔒 Por descubrir <b>'+lk.length+'</b></div>'
  +(petLockOpen?'<div class="pgrid">'+lk.map(function(k){return'<div class="pcell" data-pi="'+k+'"><img src="'+petSrc(k)+'" alt=""><small>⚔️ '+((S.pets[k]||{}).n||0)+' / '+PETS[k].s[0]+'</small></div>'}).join("")+'</div>':""):"");
}
function petXpH(o){var lv=o.lv||1,xn=xpNeed(lv),pc=lv>=LVMAX?100:Math.min(100,(o.xp||0)/xn*100);return'<div class="bar thin"><i style="width:'+pc+'%"></i></div><div class="dim">✨ Nivel '+lv+(lv>=LVMAX?" (máximo)":" · experiencia "+Math.floor(pc)+" %")+'</div>'}
function petInfo(k){var eq=petEqd();
  var P=PETS[k],o=S.pets[k]||{n:0,lv:1,xp:0},s=petStars(k,o.n),un=s>0,nx=P.s[s],pv=s?P.s[s-1]:0,st="",i,sp=EN[k];
  for(i=0;i<P.s.length;i++)st+=i<s?"★":"☆";
  var pr=nx?Math.min(100,(o.n-pv)/(nx-pv)*100):100,lv=o.lv||1,xn=xpNeed(lv),xr=lv>=LVMAX?100:Math.min(100,(o.xp||0)/xn*100),nl=lv<10?10:lv<20?20:lv<30?30:0;
  /* Dos recuadros causa → efecto: VICTORIAS suben ★ y mejoran la PASIVA; el NIVEL (experiencia) da SUBESTADÍSTICAS (debajo de la pasiva) */
  var bs='<div class="pbx pbs"><div class="pbh"><span class="pst">'+st+'</span> suben con <b>victorias</b></div><div class="dim">⚔️ Victorias: '+fmt(o.n)+(nx?" / "+nx+" para ★"+(s+1):" (máximo de estrellas)")+'</div><div class="bar thin"><i style="width:'+pr+'%"></i></div>'
   +'<div class="pps">'+(un?'Pasiva (solo equipada): <b>'+petTxt(k,s)+'</b> al equipo'+(nx?' <span class="dim">(con ★'+(s+1)+': '+petTxt(k,s+1,1)+')</span>':''):'Pasiva: <b>???</b> <span class="dim">(por descubrir)</span>')+'</div></div>';
  var bl='<div class="pbx pbl"><div class="pbh">'+(un?'<b>Nivel '+lv+'</b> sube con <b>experiencia</b>':'<b>Nivel</b>')+'</div>'
   +(un?'<div class="dim">'+(lv>=LVMAX?"Nivel máximo":"✨ Experiencia: "+Math.floor(o.xp||0)+" / "+xn+" (solo equipada)")+'</div><div class="bar thin"><i style="width:'+xr+'%"></i></div>'
    +'<div class="psb">Subestadísticas (siempre activas): <b>'+petSubTxt(k)+'</b> · '+petN(o)+'/4'+(nl?' <span class="dim">(otra al nivel '+nl+')</span>':'')+'</div>'
    :'<div class="psb">Subestadísticas: <b>???</b> <span class="dim">(por descubrir)</span></div>')+'</div>';
  var P2=PETS[k],o2=document.createElement("div");o2.className="ovl";
  o2.innerHTML='<div class="win long"><button class="xcl" data-x="1" aria-label="Cerrar">✕</button><h2>'+(un?'🐾 '+P2.n+' ★'+s:'🐾 ???')+'</h2>'+(eq===k?'<p><span class="peq">EQUIPADA</span></p>':'')+bs+bl+(un?petStatTxt(k)+petLootH(k):'')+(un?'<p style="text-align:center"><button class="btn" data-pe="'+k+'">'+(eq===k?"Quitar":"Equipar")+'</button></p>':'')+'</div>';
  o2.addEventListener("click",function(e){var c=e.target.closest(".lt");if(c){var x=o2.querySelector(".ltx");x.textContent=c.dataset.lt;return}if(e.target===o2||e.target.closest("[data-x],[data-pe]"))o2.remove()});document.body.appendChild(o2)}
function ltPct(v){return String(Math.round(v*10000)/100).replace(".",",")+" %"}
function ltCell(ic0,v,txt,col){var n=Math.round(1/v);return '<div class="lt" data-lt="'+esc(txt+": cae en el "+ltPct(v)+" de tus victorias"+(n>1?", o sea, más o menos 1 de cada "+fmt(n)+".":"."))+'"'+(col?' style="border-color:'+col+'"':'')+'><span class="lti">'+ic0+'</span><b>'+ltPct(v)+'</b></div>'}
/* Botín de la mascota con iconos: materiales de su enemigo, objetos de uso (iguales en todos; ×3 en jefes) y piezas de equipo de su zona (×PZB en jefes) */
function petLootH(k){var pd=PETDROP[k];if(!pd)return"";var b=pd[0]==="b",z=["limo","recluta","shinobi","kusarigama","carnicero","erik"].indexOf(k)>-1?1:0,l=(MD[pd[0]][pd[1]]||[]).concat(z?ZD[pd[0]]:[]),h='<h3>🎲 Botín al derrotarlo'+(b?" (jefe)":"")+'</h3>';
 if(l.length)h+='<div class="dim">Materiales</div><div class="ltg">'+l.map(function(d){return ltCell(ic(d[0])||MAT[d[0]][1],d[1],MAT[d[0]][0])}).join("")+'</div>';
 h+='<div class="dim">Objetos de uso</div><div class="ltg">'+DROPS.map(function(d){return ltCell(ITEMS[d[0]].i,d[1]*(b?3:1),ITEMS[d[0]].n)}).join("")+'</div>';
 if(S.unl.eqp){
  h+='<div class="dim">Equipo</div><div class="ltg">'+PZD[z].map(function(d){return ltCell('<span style="color:var(--r'+d[0]+')">⚔️</span>',d[1]*(b?PZB:1),"Pieza "+RN[d[0]].toLowerCase(),"var(--r"+d[0]+")")}).join("")+'</div>'}
 return h+'<div class="ltx dim">Cada % es la probabilidad de que ese objeto caiga cada vez que ganas. Toca un icono para ver un ejemplo.</div>'}
