/* ARENA: ver el combate (repetición dibujada con los personajes). Lee el registro del servidor:
   [t, quién, tipo, a quién, cantidad, crítico]. Tu bando a la izquierda mirando a la derecha; el rival, a la derecha y girado. */
var arnPl=null;
var ARIC={atk:"⚔️",pocion:"🧪",cura:"💚",plegaria:"✨",dot:"🩸",escudo:"🛡️",hielo:"❄️",prisa:"💨",relampago:"⚡",golpe:"💥",bleed:"🩸",
 venom:"☠️",shadow:"🌑",ult:"🔥",cross:"✝️",quake:"🌋",bless:"🙏",prov:"😤",heal:"💖",rev:"🕊️",nada:"💤"};
var ARHEAL={cura:1,pocion:1,plegaria:1};
var ARPOP={pocion:1,cura:1,escudo:1,hielo:1,prisa:1,relampago:1,bleed:1,venom:1,shadow:1,ult:1,cross:1,quake:1,bless:1,prov:1,heal:1,rev:1};
function arnFi(f,i){return'<div class="arfi" id="arf'+i+'"><div class="arsp">'+art(f.id)+'</div><div class="arnm">'+esc(arnNm(f.id))+'</div>'+
 '<div class="arbar"><i></i></div></div>'}
function arnPlay(c){if(!c||!c.log||arnPl)return;var F=[],yo=c.yo|0,P,me,fo;
 [c.a_foto,c.d_foto].forEach(function(T,sd){(T&&T.cs||[]).forEach(function(x){F.push({sd:sd,id:x.id,hp:x.s.h,mx:x.s.h})})});
 P=arnPl={c:c,F:F,t:0,i:0,sp:1,end:false,o:document.createElement("div"),iv:0};P.o.className="ovl nospd";
 me=F.map(function(f,i){return f.sd===yo?arnFi(f,i):""}).join("");fo=F.map(function(f,i){return f.sd!==yo?arnFi(f,i):""}).join("");
 P.o.innerHTML='<div class="win arrp"><button class="xcl" data-k="x" aria-label="Cerrar">✕</button><h2>'+esc(yo?c.d_nick||"Tú":c.a_nick||"Tú")+
  ' <small>vs</small> '+esc(yo?c.a_nick||"?":c.d_nick||"?")+'</h2><div class="arstg"><div class="arsd me">'+me+'</div><div class="arsd foe">'+fo+'</div></div>'+
  '<p class="arlg dim">¡Empieza el combate!</p><div class="sumrow arct" style="justify-content:center">'+
  '<button class="btn" data-k="sp">x2</button><button class="btn" data-k="sk">⏭️ Saltar</button></div></div>';
 P.o.addEventListener("click",function(e){var b=e.target.closest("button");if(!b){if(e.target===P.o&&P.end)arnStop();return}var k=b.dataset.k;
  if(k==="x")arnStop();else if(k==="sp"){P.sp=P.sp===1?2:1;b.classList.toggle("on",P.sp===2)}else if(k==="sk"){arnStep(1e9);arnEnd()}});
 document.body.appendChild(P.o);arnBars();
 if(!arnSame(c))P.o.querySelector(".arlg").textContent="(Repetición aproximada: el combate se hizo con otra versión del juego)";
 P.iv=setInterval(function(){if(!document.body.contains(P.o)){clearInterval(P.iv);arnPl=null;return}P.t+=.3*P.sp;arnStep(P.t);
  if(P.i>=c.log.length)arnEnd()},100)}
function arnStop(){var P=arnPl;if(!P)return;clearInterval(P.iv);P.o.remove();arnPl=null;if(P.c.yo&&!P.c.visto){arnSeen();arnHt=0;arnGlow()}if(arnVis())arnUI()}
function arnBars(){var P=arnPl;P.F.forEach(function(f,i){var e=$("arf"+i);if(!e)return;e.querySelector("i").style.width=Math.max(0,
  Math.round(f.hp/f.mx*100))+"%";
 e.classList.toggle("ko",f.hp<=0)})}
/* animación de un momento: vuelve a lanzar la clase aunque ya la tenga */
function arnAnim(e,c,ms){if(!e)return;e.classList.remove(c);void e.offsetWidth;e.classList.add(c);setTimeout(function(){e.classList.remove(c)},ms)}
/* número o icono que sube y se desvanece encima de un luchador */
function arnFloat(i,txt,cls){var e=$("arf"+i);if(!e)return;var s=document.createElement("span");s.className="arfl "+cls;s.textContent=txt;e.appendChild(s);
 setTimeout(function(){s.remove()},1000)}
function arnShow(x,a,v){var k=x[2],d=x[4]|0,ai=x[1],vi=x[3],e=$("arf"+ai);
 if(ARPOP[k])arnFloat(ai,ARIC[k],"pop");
 if(v&&vi!==ai&&!ARHEAL[k]&&a&&a.sd!==v.sd)arnAnim(e,"lu",380);
 if(ARHEAL[k]||k==="rev")arnAnim(e,"cast",420);
 if(v&&d){if(ARHEAL[k]){arnFloat(vi,"+"+fmt(d),"hl");arnAnim($("arf"+vi),"glw",500)}
  else{arnFloat(vi,"−"+fmt(d)+(x[5]?"!":""),x[5]?"cr":"dm");arnAnim($("arf"+vi),"hit",380)}}}
/* aplica los sucesos hasta el segundo t (t enorme = saltar al final sin animaciones) */
function arnStep(t){var P=arnPl;if(!P)return;var L=P.c.log,F=P.F,ln="",sk=t>=1e9;
 while(P.i<L.length&&L[P.i][0]<=t){var x=L[P.i++],a=F[x[1]],v=F[x[3]],k=x[2],d=x[4]|0;
  if(k==="rev")F.forEach(function(f){if(a&&f.sd===a.sd&&f.hp<=0){f.hp=f.mx;if(!sk)arnFloat(F.indexOf(f),"🕊️","pop")}});
  else if(v&&d)v.hp=ARHEAL[k]?Math.min(v.mx,v.hp+d):Math.max(0,v.hp-d);
  if(!sk)arnShow(x,a,v);
  if(a)ln=esc(arnNm(a.id))+" "+(ARIC[k]||"✨")+(v&&x[3]!==x[1]?" → "+esc(arnNm(v.id)):"")+(d?" "+(ARHEAL[k]?"+":"−")+fmt(d):"")+(x[5]?" ¡crítico!":"")}
 if(ln&&!sk)P.o.querySelector(".arlg").innerHTML=ln;arnBars()}
function arnEnd(){var P=arnPl;if(!P||P.end)return;P.end=true;clearInterval(P.iv);var c=P.c,yo=c.yo|0,w=c.res&&c.res.win===yo,p=yo?c.pts_d|0:c.pts_a|0;
 P.o.querySelector(".arlg").innerHTML='<b class="'+(w?"arg":"arr")+'" style="font-size:22px">'+(w?"🏆 ¡Victoria!":"💀 Derrota")+'</b><br>'+
  (c.res&&c.res.fin==="tiempo"?"Se acabó el tiempo: gana quien tiene más vida en total.":"Por KO.")+'<br>🏅 '+(p>0?"+":p<0?"−":"±")+Math.abs(p)+' puntos';
 P.o.querySelector(".arct").innerHTML='<button class="btn" data-k="x">Cerrar</button>'}
