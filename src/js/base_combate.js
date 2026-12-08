// Defensa, estadísticas del equipo, números de los enemigos, aparición y tarjetas. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
/* Estadísticas nuevas (2026-11-29). Casi no suben con el nivel: dependen del equipo.
 DEFENSA (puntos): reduce el daño directo. Reducción = def/(def+100+8*nivel del atacante), tope 75 %. No afecta a sangrado, veneno ni ataques de % de vida.
 VELOCIDAD (puntos): la barra azul tarda 300/vel segundos (100 = 3 s). Tope VMIN..VMAX.
 DAÑO CRÍTICO (%): bonus del crítico (150 % = x2,5 como antes). PROB. DE CRÍTICO (`cr`, %, base 20): probabilidad de que aparezca el aro del crítico en cada ataque (ver critRoll). Solo aliados. */
var EQ0={a:0,h:0,fa:0,fh:0,d:0,v:0,c:0,pc:0,sa:0},CD0=150,PC0=20,VMIN=40,VMAX=200,RDEF={B:6,T:10,D:3,H:4},RVEL={B:100,T:83,D:115,H:94};
function dBase(id){var o=S.own[id],c=CH[id];return RDEF[c[3]]+c[2]*1.5+((o.lv||1)-1)*.1}
function vBase(id){return RVEL[CH[id][3]]}
function dred(def,L){return Math.min(.75,Math.max(0,def)/(Math.max(0,def)+100+8*L))}
function allyRed(id){return dred(st(id).def,curFoe().lv)}
function foeRed(id){return dred(foeDef()*(TE().BRK>0?1-BRKD:1),S.own[id].lv||1)} /* TE().BRK>0 = defensa rota por el Golpe quebrantador: su defensa vale un 25 % (baja un 75 %) */
/* Enemigos: coef. de defensa y de velocidad por tipo (k de foeOf; jefes aparte). Valores propios de cada bicho para darles personalidad. */
var FDEF_N=[.4,.3,.5,.4,.5,.5,1.2,.6,.8,1.5,.3,.5],FDEF_B=[1.1,1,1.5,1,1.3,1.3,1,1],FVEL_N=[.9,1.15,1.12,1.2,.95,1.12,.88,1.05,1,.85,1,1.15],FVEL_B=[1,.9,1.05,1.15,1,.92,1.15,1.2];
function foeDefAt(f,lv){return(f.v?1.2:f.b?FDEF_B[f.k]:FDEF_N[f.k])*(6+lv)}
function foeVelOf(f){var b=f.v?1.1:f.b?(FVEL_B[f.k]||1)*1.14:FVEL_N[f.k]||1;return Math.max(VMIN,Math.min(VMAX,94*b))}
function foeDef(){var f=curFoe();return foeDefAt(f,f.lv)}
function foeVel(){return foeVelOf(curFoe())}
function comps(){return S.team.filter(function(i){return i!==26&&CH[i]&&S.own[i]})}
function fixTeam(){trInit24();trInit25();S.team=(S.own[26]&&!farmOf(26)?[26]:[]).concat(comps().slice(0,2))}
function addComp(id){trInit24();trInit25();var c=comps().filter(function(i){return i!==id});if(c.length>=2)c.length=1;c.push(id);S.team=(S.own[26]&&!farmOf(26)?[26]:[]).concat(c)}
function team(){return S.team.filter(function(i){return S.own[i]})}
function tstats(){var a=0,h=0,rg=0;team().forEach(function(i){var s=st(i);a+=s.atk*bm(i);h+=s.hp;if(s.heal)rg+=s.hp*.02});return{atk:a,hp:h,rg:rg}}
var VAL_ON=false; /* Valerius como enemigo/rival: desactivado (se reactivará más adelante como jefe final) */
var INC=null; /* incursión en curso (null = juego normal); ver «INCURSIONES» más abajo */
function curFoe(){return(grpOn()&&TE().f)||(INC?INC.f:foeOf(S.stage,S.sub))} /* con varios enemigos: el de TI (objetivo en turno de aliado, atacante en turno enemigo) */
function val(){return !INC&&VAL_ON&&S.stage%15===5}
function boss(){return INC?!!curFoe().b:((!S.sub&&bossAt(S.stage))||val())}
/* JEFE Y PUNTO DE CONTROL DE LA ETAPA 35 (2026-12-02, idea del usuario): el Murciélago alfa. Además de los jefes de cada 10 etapas, la 35 es jefe y punto de control, para poder dejar farmeando (AFK y x2) el Acero del Clan en el Clan sin esperar al jefe 40. `bossAt(n)` = ¿hay jefe?; `cpAt(n)` = ¿la etapa da punto de control? (5, 35 y cada 10). */
function bossAt(n){return n>30?CLJ[n]!=null:n%10===0}
var CPORIN={8:1,12:1,16:1,25:1,31:1}; /* puntos de control extra: donde Orin sale por primera vez (8, 12, 16, 25) y el Limo del Clan (31), para farmear Acero del Clan */
function cpAt(n){return n===5||CPORIN[n]===1||bossAt(n)}
var NHP=1.35,NATK=1.6,BHP=2.2,BLVZ=[2,4],BHPN={10:.9,20:1.7,30:2.04,35:1.1,40:1.2,50:1.3},BATKN={20:1.3,30:1.125}; /* 2026-12-04 (pedido del usuario: «subir dificultad hasta la 30»; el jefe 30 solo se vence bien con TODO el equipo de Orin): vida BHPN 10: .75→.9 · 20: 1,4→2 · 30: .65→1,5 y daño extra del jefe BATKN (nuevo; 20: 1,3 · 30: 1,1; en eAtkOf). Medido con tools/equilibrio/orin30.js (Nv 26, piezas de Orin a Nv 20 de media): jefe 30 con las 13 piezas de Orin ≈65 % a la primera, con 6 ≈18 %, sin Orin ≈10 %. */ /* jefes: nivel extra por zona (Selva +2, Clan +4) y retoque de vida por etapa (20 algo más duro, 30 más blando): equilibrio 2026-11-29 con tools/equilibrio */ /* enemigos normales: +35 % vida y +60 % ataque (equilibrio 2026-11-29: antes se ganaba el 95 % a la primera) */
/* DIFICULTAD CON TRES PERSONAJES (2026-11-30, decisión del usuario): desde la etapa 11 los enemigos normales tienen más daño y vida (MID: etapas 11-30; LATE: 31+, el Clan, bastante más duro para que haya que farmear y fabricar equipo). Entra poco a poco entre la 11 y la 13. No toca jefes (van por BHPN) ni incursiones (usan etapas 4 y 10). */
var MIDA=1.5,MIDH=1.3,LATEA=1.5,LATEH=1.25,LATER=3; /* LATER (2026-12-02, estudio de equilibrio): el extra del Clan (LATE) también entra poco a poco, de MID a LATE entre la 31 y la 33; antes entraba de golpe en la 31 y era un muro (29 % a la primera; ahora ~61 %) */
/* FUERZA DEL CLAN (2026-12-02, pedido del usuario: «el juego empieza en el 30»: para avanzar en el Clan hay que farmear, fabricar y subir equipo; en la 40 varias piezas moradas y en la 50 el protagonista todo legendario). Multiplica vida Y daño de los enemigos de la 31+ (normales y jefes; no las incursiones ni Valerius). CLK por etapa, interpolado (tras la 50 se queda en el de la 50); los jefes llevan además CLKB (al calibrar salía 1,39/1,31/1,48; bajado a 1,2/1,15/1,3 para que el jugador que farmea gane el jefe a la primera ~25 % y preparado ~80 %). Calibrado con `tools/equilibrio/calib.js`: con el equipo recomendado (ver `recPow`) los normales se ganan ~75-85 % a la primera y los jefes ~55-65 %; con una rareza menos, casi nunca. */
var CLK={10:1,11:1.3,12:1.2,13:1.25,14:1.2,15:1.2,16:1.22,17:1.2,18:1.2,19:1.1,20:1.4,21:1.13,22:1.08,23:1.0,24:1.04,25:1.02,26:1.06,27:1.1,28:1.0,29:1.0,30:1,31:1.06,32:1.17,33:1.21,34:1.44,35:1.93,36:1.68,37:1.2,38:1.35,39:1.31,40:2.69,41:1.71,42:1.96,43:1.43,44:2.53,45:1.93,
 46:2.6,47:2.93,48:3.21,49:3.84,50:3.52,51:3.94,52:4.55,53:3.76,54:3.02,55:2.81,56:2.5,57:2.11,58:2.02,59:2.36,60:1.99},CLKB={}; /* un valor por etapa (los jefes 35/40/45/50 ya lo llevan dentro), medido con tools/equilibrio/escalera.js «cal» */
function clanK(f){if(!f||f.v||f.xa||f.xh||!(f.n>10))return 1;if(f.s)return pasoK(f);var n=f.n,ks=Object.keys(CLK).map(Number).sort(function(a,b){return a-b}),i,k=CLK[ks[ks.length-1]];for(i=1;i<ks.length;i++)if(n<=ks[i]){var a=ks[i-1],b=ks[i];k=CLK[a]+(CLK[b]-CLK[a])*(n-a)/(b-a);break}return k*(f.b?(CLKB[n]||1):1)}
function lateK(f,m,l){if(f.b||f.v||!(f.n>10))return 1;if(f.n>30)return m+(l-m)*Math.min(1,(f.n-30)/LATER);return 1+(m-1)*Math.min(1,(f.n-10)/3)}
function eMax(){return eMaxE(TE())}
function eMaxOf(f){return HIT_REF*ehpHits(f.lv)*lvM(f.lv)*(f.v?2:f.b?BHP*(BHPN[f.n]||1):NHP)*lateK(f,MIDH,LATEH)*clanK(f)*(f.xh||1)*(f.gh||1)}
function eAtk(){return eAtkOf(curFoe())*(TE().FP>0?.9:1)*(TE().fury?FURA:1)*cmp(TE())*(TE().sur?CAMA:1)} /* furia del Oso: +50 % de daño */
/* PRINCIPIO MÁS DURO (2026-11-30, estudio de equilibrio): los enemigos de nivel 2 a 8 pegan hasta un 60 % más (EARLY por nivel); no toca las incursiones (llevan `xa`) ni los jefes (nivel 12+). */
var EARLY={2:1.25,3:1.5,4:1.6,5:1.55,6:1.25,7:1.1,8:1.1}; /* 2026-12-02 (estudio de equilibrio): 6 y 7 bajan de 1,4/1,25 a 1,25/1,1 porque eran un muro (equipo de 2: protagonista y el aliado invocado al empezar) (62 % y 37 % a la primera; ahora ~78 % y ~50 %) */
function eAtkOf(f){return EHIT*lvM(f.lv)*(f.xa?1:EARLY[f.lv]||1)*Math.min(1,(f.lv+4)/19)*(f.v?.95:f.b?1.1*(BATKN[f.n]||1):NATK)*(1+.5*Math.min(1,Math.max(0,(f.lv-10)/20)))/3*lateK(f,MIDA,LATEA)*clanK(f)*(f.xa||1)*(f.ga||1)}
/* ORO POR VICTORIA (2026-12-01, pedido del usuario): 8 × 1,08 por etapa; los jefes dan ×8 SOLO la primera vez que se vencen (`S.stage>S.best`); repetidos dan lo normal de su etapa (así no compensa farmear jefes). Antes: 8 × 1,15 por etapa (se duplicaba cada 5 etapas) y ×8 siempre; cambiado porque a partir de la etapa 30 sobraba ryo (el jefe de la 30 repetido daba >1 millón por hora) y vender materiales era calderilla. */
function rew(){return Math.ceil(10*Math.pow(1.08,S.stage-1)*(boss()&&S.stage>S.best?8:1))}
function spawn(){if(lose){STC(loseT);lose=0;vHide()}if(vict){STC(victT);vict=0;vHide()}TI=0;GRG=0;EL=foeList().map(newE);GN=EL.length;CMPN=0;EL.forEach(function(e,i){e.hp=eMaxE(e);e.tg=-.3*i;e.sur=trOf(e.f)==="cam";e.cam=e.sur?CAMN:0;carInit(e);serpInit(e);erkInit(e)}); /* barras de turno escalonadas: el 2.º empieza con 30 % de retraso y el 3.º con 60 % (antes: .15-.45 de ventaja) */PREY=null;ST(trIntro,1100);RFL={};PROV=0;PVA=false;REVU=false;gen++;busy=false;TGE=0;tutCritEnd();team().forEach(function(id){TGA[id]=Math.random()*.35});var f=$("foe");if(f)f.style.visibility="";wandRoll();rumor();bestiaIntro()}
function pick(w){var r=Math.random()*w.reduce(function(a,b){return a+b},0);for(var i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return 0}
function pull(prem){
 var pool=[];CH.forEach(function(c,i){if(i!==26)pool.push(i)});
 /* Sin repetidos mientras te falte alguno (equilibrio 2026-11-29: con repetidos 1 de cada 4 jugadores se quedaba sin Lyra o sin Valerius y atascado en el jefe 20) */
 var mis=pool.filter(function(i){return !S.own[i]});if(mis.length)pool=mis;
 /* INVOCACIONES GUIADAS (2026-12-04, pedido del usuario: con Lyra la etapa 5 cuesta demasiado): la 1.ª invocación SIEMPRE es Valerius y la 2.ª (la que se hace hacia la etapa 10) SIEMPRE Lyra; desde la 3.ª, al azar sin repetidos como antes. Solo cuenta quien aún no ha invocado (S.pulls=0). */
 var id=!S.pulls&&!S.own[24]?24:(S.pulls===1&&S.own[24]&&!S.own[25]?25:pool[Math.floor(Math.random()*pool.length)]),o=S.own[id],isNew=!o;
 if(!o){o=S.own[id]={n:0,lv:Math.max(1,((S.own[26]||{}).lv||1)-2)};if(comps().length<2)S.team.push(id);trInit24();trInit25()} /* 2026-12-04: el compañero recién invocado recibe YA su habilidad (antes: hasta recargar el juego no tenía ninguna) */
 o.n++;S.pulls++;dirty=true;if(id===25)giveStaff();
 return{id:id,isNew:isNew}
}
function doPull(n,prem){lastRes=[];for(var i=0;i<n;i++)lastRes.push(pull(prem));
 var best=Math.max.apply(null,lastRes.map(function(r){return CH[r.id][2]}));
 log(best>=3?"¡Gran invocación!":"Invocación completada.");fitTeam();render()}
function log(m){$("log").textContent=m}
function card(id,extra){
 var c=CH[id],o=S.own[id],stars=o?"★".repeat(Math.min(o.n,6)-1):"";
 return '<div class="n">'+c[0]+'</div>'
}
function vimg(k){return '<img class="vp'+(k==="idle"?" vai":"")+'" alt="" src="'+VIMG[k]+'">'}
function art(id,m){return id===24?vimg(m==="p"?"portrait":"idle"):id===26?'<img class="vp'+(m==="p"?"":" ln hcb")+'" alt="" style="image-rendering:auto" src="'+(m==="p"?LN.portrait:HE.combat[hcbIdx()])+'">':id===25?'<img class="vp'+(m==="p"?"":" ly")+'" alt="" style="image-rendering:auto" src="'+(m==="p"?LY.portrait:LY.idle)+'">':pic(CH[id][1], CH[id][2])}
function banner(id){
 var d=document.createElement("div");d.className="ovl";
 d.innerHTML='<div class="win"><h2>¡Nuevo personaje!</h2>'+art(id,"p").replace('class="vp"','class="vp" style="height:300px"')+'<div style="color:var(--gold);font-size:26px;margin:6px 0">'+CH[id][0]+'</div><div class="dim">Legendario · ahora puedes usarlo en tu equipo</div><p><button class="btn">Continuar</button></p></div>';
 d.querySelector("button").onclick=function(){d.remove()};document.body.appendChild(d);
 A(d.firstChild,[{transform:"scale(.7)",opacity:0},{transform:"scale(1)",opacity:1}],350);
}
