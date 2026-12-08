// Zonas, estado S (variable), varios enemigos, grupos por etapa, rasgos y colocación. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var ZN=[{n:"Selva de los Antiguos",len:30,bg:"assets/img/zone_selva.jpg",gnd:46,c:"#2f9e5a"},{n:"Clan Musaäshi",len:0,bg:"assets/img/zone_clan.jpg",gnd:56,c:"#c0453a"}];
function zoneIx(n){var z=0,a=0;while(z<ZN.length-1&&ZN[z].len&&n>a+ZN[z].len){a+=ZN[z].len;z++}return z}
function zoneStart(z){var a=1,i;for(i=0;i<z;i++)a+=ZN[i].len;return a}
var $=function(i){return document.getElementById(i)};
var S,tHP,dirty=true,lastRes=[];
/* ENEMIGOS DEL COMBATE (2026-12-05, fase A del combate con varios enemigos; ver docs/combate/grupos.md): cada enemigo es un objeto con su vida y sus estados (`hp`, sangrados `FB`, veneno `FP`, hielo `ICE`, defensa rota `BRK`, ulti `ult`, caídas `slam`). De momento hay UNO solo (`EL[0]`); `TE()` es «el enemigo objetivo actual». Antes eran variables sueltas: eHP, FB, FP, ICE, BRK, eUlt y eSlam. */
function newE(f){return{f:f,tg:0,hp:0,FB:[],FP:0,ICE:0,BRK:0,ult:false,slam:0,fury:false}}
var EL=[newE()],TI=0,DEVG=[];
function TE(){return EL[TI]||EL[0]}
/* VARIOS ENEMIGOS (fase B, 2026-12-05): `EL` = lista de enemigos (máx. 3); el [0] es el que ataca y se dibuja en #foe, el resto en #foe1/#foe2 (`slotEl`). `TI` = índice del enemigo OBJETIVO (`TE()`): los ataques básicos lo eligen solos (`autoT`: el de menos vida) y las habilidades de un objetivo lo piden (`CQ[id].et`). Con un solo enemigo todo funciona igual que antes (`curFoe()` sigue saliendo de la etapa). `DEVG` = enemigos extra de PRUEBA (botón de Pruebas). */
function grpOn(){return EL.length>1}
/* GRUPOS POR ETAPA (2026-12-05; docs/combate/grupos.md). `GRPS` = tabla de etapas de la Selva con grupo: lista de k (tipo de enemigo) de cada uno; `grpOf(n)` (PURA: AFK y simulador la usarán) devuelve esa lista (el jabalí k6 siempre el PRIMERO, delante) o [] si la etapa va con UN enemigo. Clan 31-60: grupos en `CLN` (clan_etapas.js). Números por enemigo según el tamaño del grupo (índice = nº de enemigos-1): `GRPH` vida, `GRPA` daño, `GRPR` premio TOTAL del grupo (ryo y experiencia, cada uno da 1/n de eso), `GRPD` probabilidad del botín de materiales de cada uno. Antes (fase D, hasta el 2026-12-05): `grpX(f)` solo hacía 3 reclutas en el Clan con `gh`/`ga`=.4 y cada enemigo daba 1/n del premio y de la probabilidad de botín. */
/* GRPK (2026-12-05): multiplicador extra de vida y daño de cada enemigo de las etapas 28 y 29 (muros del estudio); HUNT1 = probabilidad de que el Cazador (lobo) SOLO vaya a por el aliado con menos vida (en grupo, 1). */
var GRPK={28:.95,29:.8},HUNT1=.5,GRPH=[1,.6,.45],GRPA=[1,.72,.55],GRPR=[1,1.25,1.5],GRPD=[1,.6,.5],GRPS={8:[6,5],9:[6,5],12:[1,5],13:[1,5],14:[1,6],15:[1,1,5],17:[7,1],18:[7,6],19:[7,5,1],22:[8,5],23:[8,7],24:[8,8],25:[8,6,1],27:[9,1],28:[9,8],29:[9,5,7]};
/* Un integrante de un grupo: `k`>=100 es el JEFE k-100; el resto, un enemigo normal (también en una etapa de jefe: sin ser jefe y con el nivel de la etapa). */
function grpFoe(f,k,gh,ga){return k>=100?Object.assign({},f,{k:k-100,name:FN_B[k-100],gh:gh,ga:ga}):Object.assign({},f,{b:false,k:k,name:FN_N[k],lv:Math.min(FLVMAX,lvOfStage(f.n)),gh:gh,ga:ga})}
function grpOf(n,s){var l=GRPS[n],f;if(s>0)return pasoGrpL(n,s);if(n>30&&CLG[n])return CLG[n].slice();if(l)return l.slice().sort(function(a,b){return(b===6)-(a===6)});if(n>30&&CLN[n]&&CLN[n].length>1){f=foeOf(n);if(!f.b&&!f.v)return CLN[n].slice()}return[]}
/* AFK Y SIN CONEXIÓN CON GRUPOS (2026-12-05, fase E; copia en tools/equilibrio/afkfn.js): `grpEq(n)` (PURA) = «enemigo equivalente» del grupo de la etapa n frente a `foeOf(n)`: `h` = multiplicador de vida (suma de la vida de todos) y `a` = multiplicador de daño. El daño que recibe el equipo mientras mata el grupo es la suma, para cada enemigo i (en el orden en que se mata: Murciélago, Jabalí, resto), de su daño × la vida acumulada hasta que cae (la fórmula «vida×daño×n(n+1)/2» para enemigos iguales); `a` = esa suma / vida total, con el daño de cada uno ajustado por su velocidad frente a la del enemigo base de la etapa. Rasgos como extras simples (constantes con nombre, solo en grupos): Murciélago presente → vida ×AFK_BAT (se cura); Jabalí con compañeros → vida ×AFK_JAB (Coraza: los demás reciben 30 % menos mientras vive, aprox.); Oso → daño ×AFK_OSO (Furia); Serpiente o Araña → daño ×AFK_VEN (veneno fuerte / telaraña). Los demás rasgos (Cazador) no cuentan en AFK. */
var AFK_BAT=1.15,AFK_JAB=1.1,AFK_OSO=1.15,AFK_VEN=1.1,AFK_DIV=1.5,AFK_CMP=1.1; /* División: vida ×AFK_DIV por cada limo del grupo; Compañerismo: daño ×AFK_CMP */
function grpEq(n,s){var g=grpOf(n,s),m=g.length,hh,aa,vb,cum=0,sum=0,h,a,o;var f0=foeOf(n,s);if(m<2)return{h:!f0.b&&!f0.v&&TRAIT[f0.k]==="div"?AFK_DIV:1,a:1};hh=GRPH[m-1];aa=GRPA[m-1];vb=foeVelOf(foeOf(n,s));
 o=g.map(function(k,i){return{k:k,i:i}}).sort(function(x,y){var p=function(k){return TRAIT[k]==="chupa"?2:TRAIT[k]==="coraza"?1:0};return p(y.k)-p(x.k)||x.i-y.i});
 o.forEach(function(e){cum+=hh;sum+=aa*foeVelOf(e.k>=100?{b:true,k:e.k-100}:{k:e.k})/vb*cum});
 h=m*hh;a=sum/h;h*=GRPK[n]||1;a*=GRPK[n]||1;
 if(g.some(function(k){return TRAIT[k]==="chupa"}))h*=AFK_BAT;if(g.some(function(k){return TRAIT[k]==="coraza"}))h*=AFK_JAB;
 h*=1+(AFK_DIV-1)*g.filter(function(k){return TRAIT[k]==="div"}).length/m;if(g.some(function(k){return TRAIT[k]==="compa"}))a*=AFK_CMP;
 if(g.some(function(k){return TRAIT[k]==="furia"}))a*=AFK_OSO;if(g.some(function(k){return TRAIT[k]==="veneno"||TRAIT[k]==="tela"}))a*=AFK_VEN;
 return{h:h,a:a}}
function grpR(n,s){var m=grpOf(n,s).length;return m?GRPR[m-1]:1} /* premio de ryo/experiencia por victoria de la etapa n (×GRPR si hay grupo); AFK */
function foeList(){if(INC)return INC.l.slice();var f=foeOf(S.stage,S.sub),g=grpOf(S.stage,S.sub),n=g.length,L=g.length?g.map(function(k){return grpFoe(f,k,GRPH[n-1]*(GRPK[S.stage]||1),GRPA[n-1]*(GRPK[S.stage]||1))}):[f];return L.concat(DEVG.map(function(q){return foeOf(q)}))}
function eMaxE(e){return eMaxOf(grpOn()&&e.f?e.f:curFoe())}
function SH(){var n=GN;return(GRPR[n-1]||GRPR[2])/n*(TE().rw||1)} /* parte del premio de la etapa que da cada enemigo de un grupo (ryo, experiencia y objetos): pareja 1,25/2, trío 1,5/3 (antes 1/n). Materiales: `SD()` */
function SD(){return(GRPD[GN-1]||GRPD[2])*(TE().rw||1)}
var GRG=0,GN=1; /* GN = nº de enemigos con que empezó el combate (los Limitos de la División no cambian el premio); `e.rw` = parte del premio de un Limito (.5) */
function foeLoot(){if(INC)return;if((TE().rw||1)>=1)qCount(1);var rg=Math.ceil(rew()*SH());S.gil+=rg;GRG+=rg;petKill(TE().rw||1,TE().f);dropItems(false);dropFx();giveXp(SH());if(!hdn()){var p=C(TF());mk("fxp","+"+fmt(rg)+" ryo",{x:p.x,y:Math.max(55,p.y-60)},"#ffd86b",900)}}
function liveE(){return EL.filter(function(e){return e.hp>0})}
/* RASGOS DE LOS ENEMIGOS NORMALES (2026-12-05; docs/combate/rasgos.md): `TRAIT[k]` = rasgo del enemigo normal de tipo k (no jefes, no Valerius, no incursiones); `TRI[rasgo]` = [emoji PROVISIONAL (apuntado en docs/arte/iconos.md), nombre, qué hace, cómo pararlo]. */
var TRAIT={5:"caza",6:"coraza",1:"chupa",7:"veneno",8:"tela",9:"furia",0:"div",10:"compa",3:"cam",4:"cadena"},CADP=.35,CADT=1,DIVH=.35,DIVSZ=.6,CMPA=.2,CAMA=1.5,CAMN=2,CMPN=0,CORAZA=.7,CHUPA=.06,GRAVE=.7,VENF=1.5,WEBN=2,FURH=.5,FURA=1.5,FURV=1.25,PREY=null;
var TRI={caza:[ic("t_hunter")||"🎣","Cazador","Muerde al aliado con menos vida (en proporción); si va solo, solo la mitad de las veces.","Provocar de Lyra manda sobre él. Cura al que esté más flojo o derrótalo antes."],
 coraza:[ic("t_armor")||"🪨","Coraza de la manada","Mientras viva, los DEMÁS enemigos reciben un 30 % menos de daño.","Derrótalo el primero (o márcalo como presa): sus compañeros pierden la protección."],
 chupa:[ic("t_leech")||"🧛","Chupasangre","Al morder cura un 6 % de la vida máxima al enemigo con menos vida.","Derrótalo el primero o hazle sangrar: las heridas graves curan un 30 % menos."],
 veneno:[ic("t_venom")||"☣️","Veneno fuerte","Siempre envenena al morder y su veneno pega un 50 % más.","Antídoto o Panacea lo curan."],
 tela:[ic("t_web")||"🕸️","Telaraña","El aliado mordido queda enredado: su barra de turno carga a la mitad durante 2 turnos suyos.","La Panacea lo quita al instante."],
 furia:[ic("t_fury")||"😡","Furia","Con menos del 50 % de vida se enfurece: +50 % de daño y +25 % de velocidad hasta que muere.","Acábalo rápido o aguanta con Provocar y pociones."],
 div:[ic("t_split")||"✂️","División","La primera vez que cae se parte en 2 Limitos pequeños (con el 35 % de su vida). Los Limitos no se vuelven a partir.","Golpes a varios o magias para acabar con los dos a la vez. Cuenta como una sola victoria."],
 compa:[ic("t_squad")||"📣","Compañerismo","Cada recluta que cae da un 20 % más de daño a los reclutas que quedan.","Bájalos a la vez o remata primero al más dañado."],
 cam:[ic("t_veil")||"🌫️","Camuflaje","Empieza camuflado: los 2 primeros golpes que recibe fallan y su primer ataque es por sorpresa (+50 % de daño).","Gasta el camuflaje con 2 golpes flojos o ataques básicos antes de lanzar lo fuerte."],
 serpa:["🐍","Serpiente alfa","Veneno fuerte. «Muda»: al bajar del 50 % de vida se quita todos sus estados y se cura un 15 % (una vez). «Constricción»: cada 4.º ataque deja Aturdido 1 turno a un aliado.","Guarda el hielo y el sangrado para después de la Muda. La Esquiva perfecta evita la Constricción y la Panacea quita el aturdimiento."],
 erik:["🎭","Máscara de Hikiïo","Recibe un 40 % menos de daño hasta que se rompe la máscara (3 críticos o bajar del 50 %); sin ella es un 30 % más rápido. Su lanza golpea también al aliado de al lado (70 %) y cada 4.º ataque es el «Tajo en X»: golpe fuerte al aliado con más vida que lo envenena. Al romperse la máscara lanza «El poder de la oscuridad»: cada aliado muere en 10 turnos suyos y no se puede curar ni revivir.","Rompe la máscara cuando puedas acabar con él rápido: desde ese momento tienes 10 turnos para vencerlo."],
 cadena:[ic("t_chain")||"⛓️","Cadena","Cada golpe de su cadena tiene un 35 % de dejar Aturdido al aliado: pierde su siguiente turno.","La Panacea quita el aturdimiento. Derrótalo pronto para que no encadene golpes."]};
function trOf(f){return f&&!INC&&!f.b&&!f.v&&!f.lm&&TRAIT[f.k]||""}
function cz(e){return trOf(e.f)!=="coraza"&&EL.some(function(o){return o!==e&&o.hp>0&&trOf(o.f)==="coraza"})?CORAZA:1} /* Coraza de la manada: multiplicador de daño que recibe el enemigo `e` */
/* DIVISIÓN del Limo: la 1.ª vez que cae se cambia por 2 Limitos (`lm`, tamaño DIVSZ, vida DIVH, mitad de premio `rw`); caben como mucho 3 enemigos vivos. Devuelve true si se partió. */
function splitFoe(d){var i,o,n,L,a;if(trOf(d.f)!=="div"||d.split)return false;d.split=true;if(PREY===d)PREY=null;
 foeDeath(slotEl(EL.indexOf(d)));o=EL.filter(function(e){return e!==d&&e.hp>0});n=Math.max(1,Math.min(2,3-o.length));
 L=[];for(i=0;i<n;i++){a=newE(Object.assign({},d.f,{lm:1,sz:DIVSZ,name:"Limito",gh:(d.f.gh||1)*DIVH}));a.hp=eMaxOf(a.f);a.rw=.5;L.push(a)}
 i=EL.indexOf(d);EL=EL.filter(function(e){return e.hp>0&&e!==d});EL.splice.apply(EL,[Math.min(i,EL.length),0].concat(L));
 if(!hdn()){var p=C(slotEl(0));mk("fxp",(ic("t_split")||"✂️")+" ¡Se parte!",{x:p.x,y:Math.max(55,p.y-85)},"#9be07a",1200)}log("¡El limo se parte en dos!");autoT();foeKey="";render();return true}
/* COMPAÑERISMO del Recluta: +CMPA de daño por cada recluta caído (`CMPN`, se pone a 0 en cada combate). */
function cmp(e){return trOf(e.f)==="compa"?1+CMPA*CMPN:1}
function cmpFall(d){if(trOf(d.f)!=="compa")return;CMPN++;if(!hdn())liveE().forEach(function(e,i){if(trOf(e.f)==="compa"){var p=C(slotEl(EL.indexOf(e)));mk("fxp",(ic("t_squad")||"📣")+" ¡Por el compañero!",{x:p.x,y:Math.max(55,p.y-85-i*18)},"#ffb04a",1200)}})}
/* CAMUFLAJE del Shinobi: `e.cam` = nº de golpes recibidos que aún fallan (`CAMN`) (veneno y sangrado no cuentan); `e.sur` = su 1.er ataque hace CAMA. Devuelve true si el golpe falla. */
function camMiss(){var e=TE();if(!(e.cam>0))return false;e.cam--;if(!hdn()){var p=C(TF());mk("fxp","💨 ¡Falla!",{x:p.x,y:Math.max(55,p.y-60)},"#e8f0ff",1000);if(!e.cam)mk("fxp",(ic("t_veil")||"🌫️")+" Camuflaje roto",{x:p.x,y:Math.max(55,p.y-85)},"#cfd6ff",1100);A(TF(),[{translate:"0 0"},{translate:"10px 0"},{translate:"0 0"}],240)}log(e.f.name+" esquiva el golpe"+(e.cam?".":": su camuflaje se rompe."));render();return true}
/* Objetivo automático de los ataques básicos y magias (2026-12-05): 1.º la PRESA marcada por el jugador (`PREY`, tocando al enemigo), si no 2.º el Chupasangre vivo, 3.º el de Coraza vivo y 4.º el de menos vida (empate: el primero). Antes: siempre el de menos vida. */
function autoT(){var best=-1,i,pr=function(e){var t=trOf(e.f);return t==="chupa"?2:t==="coraza"?1:0};
 if(PREY&&PREY.hp>0&&EL.indexOf(PREY)>-1){TI=EL.indexOf(PREY);return}
 for(i=0;i<EL.length;i++)if(EL[i].hp>0&&(best<0||pr(EL[i])>pr(EL[best])||(pr(EL[i])===pr(EL[best])&&EL[i].hp<EL[best].hp)))best=i;TI=best<0?0:best}
function preyTap(i){var e=EL[i];if(!e||e.hp<=0||vict||lose)return;PREY=PREY===e?null:e;autoT();render()}
/* Efectos de rasgo al MORDER (después de dañar al aliado `id`, con `dd` de daño real): Chupasangre y Telaraña. El veneno fuerte va en `maybePoison`. */
function trHit(id,dd){var e=TE(),t=trOf(e.f),el,h,b=null,p;serpSqz(id);
 if(t==="chupa"&&dd>0){EL.forEach(function(o){if(o.hp>0&&(!b||o.hp/eMaxE(o)<b.hp/eMaxE(b)))b=o});
  if(b&&b.hp<eMaxE(b)){h=Math.min(eMaxE(b)-b.hp,eMaxE(b)*CHUPA*(b.FB&&b.FB.length?GRAVE:1));b.hp+=h;if(!hdn()){p=C(slotEl(EL.indexOf(b)));mk("fxp","+"+fmt(h),{x:p.x,y:Math.max(55,p.y-60)},"#7be08a",1000);A(slotEl(EL.indexOf(b)),[{filter:"none"},{filter:"brightness(1.8) saturate(1.5) hue-rotate(60deg)"},{filter:"none"}],500)}}}
 if(t==="cadena"&&alive(id)&&!(STN[id]>0)&&Math.random()<CADP){STN[id]=CADT;el=elOf(id);if(el&&!hdn()){p=C(el);mk("fxp",(ic("t_chain")||"⛓️")+" Aturdido",{x:p.x,y:p.y-60},"#ffe27a",1000)}log(CH[id][0]+" queda aturdido por la cadena.")}
 if(t==="tela"&&alive(id)){WEB[id]=WEBN;el=elOf(id);if(el&&!hdn()){p=C(el);mk("fxp",(ic("t_web")||"🕸️")+" Enredado",{x:p.x,y:p.y-60},"#e8e8ff",1000)}log(CH[id][0]+" ha quedado enredado.")}}
function furyChk(){EL.forEach(function(e,i){if(e.hp>0&&!e.fury&&trOf(e.f)==="furia"&&e.hp<eMaxE(e)*FURH){e.fury=true;if(!hdn()){var p=C(slotEl(i));mk("fxp",(ic("t_fury")||"💢")+" ¡Furia!",{x:p.x,y:Math.max(55,p.y-85)},"#ff4a3a",1300);A($("arena"),[{translate:"0 0"},{translate:"-3px 2px"},{translate:"3px -2px"},{translate:"0 0"}],300)}log("¡"+e.f.name+" se enfurece!")}})}
/* ICONOS DE RASGO SOBRE LOS ENEMIGOS (2026-12-05): `updBadges()` (en `render`) pone en la fila ÚNICA de iconos de cada enemigo vivo (`.sbs`) primero el emoji de su rasgo (`.etr`, borde naranja; tocarlo = `trCard`, tarjeta flotante que se cierra pulsando fuera o con ✕, sin parar el combate), luego el de «protegido por la Coraza» y 📌 de la presa, y luego sus estados; `trUpd()` solo pone las clases `fury` (tinte rojo que pulsa) y `prey` (borde rojo) en el elemento del enemigo. */
function trUpd(){var ar=$("arena"),n=EL.length,i,e,el,lv;if(!ar)return;ar.classList.toggle("grp",n>1);
 for(i=0;i<3;i++){el=i<n?slotEl(i):$("foe"+i);if(!el)continue;e=EL[i];lv=!!(e&&e.hp>0&&!vict);
  el.classList.toggle("fury",lv&&!!e.fury);el.classList.toggle("cam",lv&&!!e.cam);el.classList.toggle("prey",lv&&e===PREY&&n>1)}updBadges()}
function trCard(t,anc){var o=$("trc");if(o){o.remove();if(o.dataset.t===t)return}
 var I=TRI[t],c=document.createElement("div");c.id="trc";c.dataset.t=t;
 c.innerHTML='<button class="trx" data-a="x">✕</button><div class="trn">'+I[0]+' '+I[1]+'</div><p>'+I[2]+'</p><p class="dim">Cómo pararlo: '+I[3]+'</p>';
 c.onclick=function(e){if(e.target.closest("button"))c.remove()};document.body.appendChild(c);
 var r=anc.getBoundingClientRect(),w=c.offsetWidth,h=c.offsetHeight,x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)),y=r.bottom+8;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-8);c.style.left=x+"px";c.style.top=y+"px"}
/* CARTEL DE LA PRIMERA VEZ de cada rasgo (guardado en `S.trSeen`; también la pista de la presa, clave `prey`): ventana que para el combate hasta pulsar el botón; no sale mientras haya otra ventana o tutorial en curso (hasta que `S.tutHeal`=2). */
function trIntro(){var q=S.trSeen||(S.trSeen={}),t="",i,x,I,pv=EL.length>1&&!q.prey;
 for(i=0;i<EL.length&&!t;i++)if(EL[i].hp>0){x=trOf(EL[i].f);if(x&&!q[x])t=x}
 if((!t&&!pv)||hdn()||vict||lose||INC||S.tutHeal!==2||!S.hero)return;
 if(document.querySelector(".ovl")||tutPause||HTUT||!$("tutc").hidden){ST(trIntro,1500);return}
 I=t&&TRI[t];if(t)q[t]=1;if(pv)q.prey=1;dirty=true;tutPause=true;
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win">'+(I?'<h2>'+I[0]+' '+I[1]+'</h2><p>'+I[2]+'</p><p class="dim">Cómo pararlo: '+I[3]+'</p>':'<h2>'+(ic("mark")||"📌")+' Marcar presa</h2>')+(pv?'<p>👆 Toca a un enemigo para marcarlo como <b>presa</b>: tus ataques irán a él hasta que caiga. Tócalo otra vez para quitarla.</p>':'')+'<p><button class="btn">¡Entendido!</button></p></div>';
 o.addEventListener("click",function(e){if(e.target.closest("button")){o.remove();tutPause=false;ST(trIntro,400)}});document.body.appendChild(o)}
/* TUTORIALES DE ENEMIGOS desde Más → Tutorial (lista TRIK): mismo cartel que trIntro, sin condiciones ni banderas. */
var TRIK=["caza","coraza","chupa","veneno","tela","furia","div","compa","cam","cadena","serpa","erik","prey"];
function trTutShow(t){var I=t!=="prey"&&TRI[t],o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win">'+(I?'<h2>'+I[0]+' '+I[1]+'</h2><p>'+I[2]+'</p><p class="dim">Cómo pararlo: '+I[3]+'</p>':'<h2>📌 Marcar presa</h2><p>👆 Toca a un enemigo para marcarlo como <b>presa</b>: tus ataques irán a él hasta que caiga. Tócalo otra vez para quitarla.</p>')+'<p><button class="btn">¡Entendido!</button></p></div>';
 o.addEventListener("click",function(e){if(e.target.closest("button"))o.remove()});document.body.appendChild(o)}
function TF(){return slotEl(TI)}
var FMUL=[1,.97,.94]; /* profundidad de la diagonal: 2.º x0,97 y 3.º x0,94 (antes x0,9 y x0,8: los de atrás se veían pequeñitos y feos; cambiado el 2026-12-05 a petición del usuario) */
var ALLYR=0; /* borde derecho del aliado más adelantado (lo pone arena()) */
/* COLOCACIÓN DE ENEMIGOS EN GRUPO (2026-12-05): suelo = los que andan, el más BAJO delante (abajo-izquierda) y el más alto detrás (asoma por encima); cada uno de atrás enseña >=45 % de su ancho. Aire = los que vuelan (`fly` en EN): flotan sobre la formación y no ocupan sitio en el suelo. Hueco = de ALLYR+8 a W-6; primero se encoge g (suelo .6), luego los pasos (mín .2) y g hasta .55. Todo por índice de EL: x, bt (bottom), m (g*FMUL), z, fl. Antes: ni suelo ni aire, todos escalonados hacia arriba con foeLift, ALLYR mal medido y podían entrar hasta W*.38 (se metían en los aliados, el murciélago iba pegado al suelo y el lobo flotaba); cambiado el 2026-12-05 porque el usuario lo vio feo. */
function foeLay(){var ar=$("arena"),W=ar?ar.clientWidth:600,AH=ar?ar.clientHeight:300,b=W>=480?10:7,vis=[],gr=[],ai=[],i,p,q,f,wb={},hb={},w=[],st=[],o=[],T=0,Rr=W-6,Lx=(ALLYR||W*.4)+4,A=Rr-Lx,c=1,g=1,x0,x=[],bt=[],m=[],z=[],fl=[],dy=W>=480?18:14,mh=0,nf,fi,cx,wf,hf,bb;
 for(i=0;i<EL.length;i++)if(i===0||EL[i].hp>0)vis.push(i);
 vis.forEach(function(i){f=EL[i].f;q=f&&enSp(f.k,f.b);wb[i]=(q?q.w*(q.m||1):100)*.135*b*(f.sz||1);hb[i]=(q?q.h*(q.m||1):80)*.135*b*(f.sz||1);if(q&&q.fly)ai.push(i);else gr.push(i)});
 gr.sort(function(a,c2){return hb[a]-hb[c2]||a-c2});
 function tot(){T=0;for(p=0;p<gr.length;p++){w[p]=wb[gr[p]]*FMUL[p];if(p){st[p]=Math.max(w[p-1]*.2,c*Math.max(w[p-1]*.25,w[p-1]-.55*w[p]))}o[p]=p?o[p-1]+st[p]:0;T=Math.max(T,o[p]+w[p])}}
 tot();if(T&&A/T<.6){while(c>0&&A/T<.6){c=Math.max(0,c-.1);tot()}}
 g=T?Math.min(1,Math.max(.55,A/T)):1;
 x0=A>=T*g?Lx+(A-T*g)*.6:Rr-T*g;
 for(p=0;p<gr.length;p++){i=gr[p];x[i]=Math.round(x0+o[p]*g);bt[i]=22+p*dy;m[i]=g*FMUL[p];z[i]=6-2*p;fl[i]=0;mh=Math.max(mh,hb[i]*m[i])}
 nf=ai.length;
 for(fi=0;fi<nf;fi++){i=ai[fi];wf=wb[i]*g;hf=hb[i]*g;cx=Lx+A*(fi+1)/(nf+1);x[i]=Math.round(Math.max(Lx,Math.min(Rr-wf,cx-wf/2)));bb=Math.max(22+60,22+mh*.55);if(nf>1&&fi%2)bb+=26;bb=Math.min(bb,AH-hf-56);bt[i]=Math.round(Math.max(22,bb));m[i]=g;z[i]=5;fl[i]=1}
 return{vis:vis,g:g,b:b,x:x,bt:bt,m:m,z:z,fl:fl,lx:Lx,dy:dy}}
function gsc(){if(EL.length<2||!$("arena"))return 1;return foeLay().m[0]} /* escala del enemigo [0] (g x FMUL de su sitio) */
function slotEl(i){if(i<1)return $("foe");var a=$("arena"),e=$("foe"+i);if(!e&&a){e=document.createElement("div");e.id="foe"+i;e.className="foe foex";e.style.visibility="hidden";a.insertBefore(e,$("foe").nextSibling);}return e}
