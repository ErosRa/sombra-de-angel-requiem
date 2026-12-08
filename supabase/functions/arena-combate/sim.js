// COPIA generada por tools/arena_servidor.js: no editar a mano.
/* ARENA: combate automático SIN pantalla. Bando 0 = atacante, 1 = defensor. Puro: no usa S, ni el DOM, ni las variables del combate,
   así el mismo combate sale igual en cualquier teléfono (y en el servidor). Lo decide todo la configuración automática de cada foto.
   arnSim(A,B,K,semilla) → {win:0|1, t, n, hp:[r0,r1], fin:"ko"|"tiempo", log:[[t,quién,qué,a quién,cantidad,crítico]]}.
   A/B = fotos de equipo (arnSnap en arena.js). K = números del combate (arnK en arena.js; se guardan con el combate para repetirlo igual). */
function arnRng(s){s=s>>>0||1;return function(){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function arnDred(def,L){return Math.min(.75,Math.max(0,def)/(Math.max(0,def)+100+8*L))}
/* configuración automática por defecto (igual que la partida normal: auCfg, AUID, AUMD, iaMode) */
function arnAu(c,id){var a=c&&c.au&&c.au[id];if(a&&Array.isArray(a.r))return{m:a.m==="mine"?"mine":"smart",
  r:a.r.filter(function(x){return x&&typeof x.c==="string"&&typeof x.s==="string"}).slice(0,5)}; /* reglas raras de una foto manipulada: se ignoran */
 return{m:"smart",r:id===25?[{c:"ally50",s:"prov"},{c:"always",s:""}]:[{c:"always",s:""}]}}
function arnAui(c){var p=c&&c.aui&&c.aui.potion;return{on:p&&p.on!==undefined?p.on:1,t:p&&p.t?p.t:40}}
function arnAum(c,m){var x=c&&c.aum&&c.aum[m],d={cura:"40"};return{on:x&&x.on?1:0,c:x&&x.c?x.c:d[m]||"any"}}
function arnIa(c,k){return c&&c.aiw&&c.aiw[k]==="mine"?"mine":"smart"}
function arnSim(A,B,K,seed,W){
 var R=arnRng(seed),F=[],SD=[],t=0,busy=0,ACT=null,n=0,log=[],dt=.1,lim=K.TMAX*3,ix;
 [A,B].forEach(function(T,sd){var pt=T.pet||{};SD.push({pot:K.NPOT,pv:0,lyh:0,rev:0,hr:1+(pt.r||0),tx:1+(pt.t||0),c:T.c||{}});
  T.cs.forEach(function(c){var s=c.s;F.push({i:F.length,sd:sd,id:c.id,lv:c.lv||1,s:s,hp:s.h,mx:s.h,ym:c.ym||1,sk:c.sk||[],mg:c.mg||[],
   TG:0,YB:.35,BF:0,HT:0,SH:0,ICE:0,FB:[],FP:0,FPd:0,BRK:0})})});
 F.forEach(function(f){f.TG=R()*.35});
 function L(k,a,x,d,c){log.push([Math.round(t*100)/100,a,k,x,Math.round(d||0),c?1:0]);if(W)W.push(F.map(stOfF))}
 /* W (opcional, solo la repetición): estado de cada uno tras cada suceso [turno,amarilla,tope,bendición,prisa,escudo,hielo,veneno,sangrados,rotura,provoca,vida] */
 function stOfF(f){var b=0;f.FB.forEach(function(x){b=Math.max(b,x.t)});return[f.TG,f.YB,f.ym,f.BF,f.HT,f.SH,f.ICE,f.FP,b,f.BRK,f.id===25?SD[f.sd].pv:0,f.hp]}
 function al(sd){return F.filter(function(f){return f.sd===sd&&f.hp>0})}
 function foes(a){return al(1-a.sd)}
 function bm(f){return f.BF>0?1.3:1}
 function red(v,a){return arnDred(v.s.d*(v.BRK>0?1-K.BRKD:1),a.lv)}
 function pvOn(v){return v.id===25&&SD[v.sd].pv>0}
 function die(f){f.FB=[];f.FP=0;f.BF=0;if(f.id===25){SD[f.sd].pv=0;SD[f.sd].lyh=0}}
 function hurt(v,x,dot){if(!dot){if(v.SH>0)x*=K.SHM;if(pvOn(v))x*=K.PRRED}var h0=v.hp;v.hp=Math.max(0,v.hp-x);if(v.hp<=0)die(v);return h0-v.hp}
 function heal(v,x){var h0=v.hp;if(v.FB.length>0)x*=K.GRAVE||1;v.hp=Math.min(v.mx,v.hp+x);return v.hp-h0}
 function tgt(a){var l=foes(a),w=null;l.forEach(function(v){if(pvOn(v))w=v});if(w)return w;
  l.forEach(function(v){if(!w||v.hp/v.mx<w.hp/w.mx)w=v});return w}
 function hitOf(e,w){return e.id===25?0:e.s.a*3*K.DMG*bm(e)*(e.FP>0?.9:1)*(1-red(w,e))*(w.SH>0?K.SHM:1)*(pvOn(w)?K.PRRED:1)}
 function maxHit(w){var m=0;foes(w).forEach(function(e){m=Math.max(m,hitOf(e,w))});return m}
 function danger(w){return w.hp>0&&(w.hp<=maxHit(w)*1.8||w.hp/w.mx<.3)}
 function worst(sd){var w=null;al(sd).forEach(function(f){if(!w||f.hp/f.mx<w.hp/w.mx)w=f});return w}
 function under(a,p){return al(a.sd).some(function(f){return f!==a&&f.hp<f.mx*p})}
 function solo(a){return!al(a.sd).some(function(f){return f.id!==25})}
 function has(a,k){return a.sk.indexOf(k)>-1}
 function mgBar(m){return K.MGR.indexOf(m)>-1?1:K.IBAR}
 /* habilidad que se lanzaría con la orden s (kKey, vKey, lKey del juego) */
 function key(a,s,T){var l=a.sk,o,i;if(s&&l.indexOf(s)>-1)return s;
  if(a.id===26){o=["bleed","shadow","venom"].filter(function(k){return l.indexOf(k)>-1});
   for(i=0;i<o.length;i++)if(!(o[i]==="venom"&&T&&T.FP>1))return o[i];return o[0]||null}
  if(a.id===24)return has(a,"ult")?"ult":l[0]||null;
  if(a.id===25)return has(a,"bless")?"bless":l[0]||null;return null}
 function cost(a,k){if(k==="rev"||k==="quake")return 1.5;return k==="cross"||k==="prov"||k==="heal"||k==="bleed"||k==="venom"?K.IBAR:1}
 function revOk(a){return a.id===25&&has(a,"rev")&&!SD[a.sd].rev&&a.ym>=1.5&&F.some(function(f){return f.sd===a.sd&&f.hp<=0})}
 function can(a,s,T){if(a.id===25){s=key(a,s,T)||s;if(s==="rev")return revOk(a);if(s==="prov")return has(a,"prov")&&SD[a.sd].pv<=0&&!solo(a);
   if(s==="heal")return has(a,"heal")&&SD[a.sd].lyh<=0;if(s!=="bless"||!has(a,"bless"))return false;
   return!solo(a)&&!al(a.sd).every(function(f){return f.BF>1})}
  var k=key(a,s,T);if(!k)return false;
  if(a.id===24)return!(k==="cross"&&T.BRK>0)&&(k!=="quake"||(foes(a).length>=2&&a.ym>=1.5));
  if(a.id===26)return!(k==="venom"&&T.FP>1);return false}
 /* condiciones de «Mis prioridades» (AUC del juego); un rival nunca es jefe y nadie queda aturdido */
 function cond(a,c,T){var me=a.hp/a.mx,f=T.hp/T.mx,nv=+c.replace(/\D/g,"")/100,ow=al(a.sd);
  if(c==="always")return true;if(c==="full")return a.YB>=a.ym;if(c==="psn")return ow.some(function(x){return x.FP>0});
  if(c==="down")return F.some(function(x){return x.sd===a.sd&&x.hp<=0});if(c==="alone")return ow.length===1;
  if(c==="nosh")return!ow.some(function(x){return x.SH>0});if(c==="nopv")return!(SD[a.sd].pv>0);if(c==="nolh")return!(SD[a.sd].lyh>0);
  if(c==="manyf")return foes(a).length>1;if(c==="lastf")return foes(a).length===1;if(c==="nofp")return!(T.FP>1);
  if(c==="melt")return me<.5;if(c==="megt")return me>.5;if(c.indexOf("ally")===0)return under(a,nv);
  if(c.indexOf("flt")===0)return f<nv;if(c.indexOf("fgt")===0)return f>nv;return false}
 function pick(a,T){var c=arnAu(SD[a.sd].c,a.id),i,r;if(c.m!=="mine")return smart(a,T);
  for(i=0;i<c.r.length;i++){r=c.r[i];if(!cond(a,r.c,T))continue;if(r.s==="hold")return null;if(can(a,r.s,T))return r.s}return null}
 /* IA «Inteligente» (iaSkill del juego, sin jefes ni voladores) */
 function smart(a,T){var hp=T.hp/T.mx,ow=al(a.sd),o,i,k;if(can(a,"rev",T)&&a.YB>=1.5)return"rev";
  if(a.id===25){if(can(a,"heal",T)&&(ow.filter(function(f){return f.hp/f.mx<.6}).length>=2||ow.some(function(f){return f.hp/f.mx<.5})))return"heal";
   if(can(a,"prov",T)&&a.hp>a.mx*.5&&ow.some(function(f){return f!==a&&danger(f)}))return"prov";
   if(hp<.25)return null;return has(a,"bless")&&can(a,"bless",T)?"bless":null}
  if(a.id===24){if(has(a,"quake")&&can(a,"quake",T))return a.YB>=1.5?"quake":null;
   if(has(a,"cross")&&can(a,"cross",T)&&T.BRK<=0&&hp>.35&&red(T,a)>.1)return"cross";if(hp<.12)return null;return can(a,"",T)?"":null}
  if(a.id===26){if(hp<.2)return null;o=hp>.6?["bleed","venom","shadow"]:["shadow","bleed","venom"];
   for(i=0;i<o.length;i++){k=o[i];if(!has(a,k))continue;if(k==="venom"&&(T.FP>1||hp<.35))continue;if(k==="bleed"&&(T.FB.length>=3||hp<.3))continue;
    if(can(a,k,T))return k}k=key(a,"",T);return a.YB>=a.ym&&k&&can(a,k,T)?k:null}
  return null}
 function canCura(f){return f.mg.indexOf("cura")>-1&&f.YB>=mgBar("cura")}
 /* pociones virtuales del bando (iaItem / auItem del juego, solo Poción) */
 function potFor(a,T){var S0=SD[a.sd],w=worst(a.sd),r,dg,c;if(S0.pot<=0||!w)return null;r=w.hp/w.mx;
  if(arnIa(S0.c,"i")==="mine"){c=arnAui(S0.c);return c.on&&r*100<c.t?w:null}
  dg=danger(w);if(r>.9||(T.hp/T.mx<.15&&!dg))return null;
  if(dg||r<.3)return r>=.3&&canCura(a)?null:w;
  if(r<.5){if(al(a.sd).some(canCura))return null;if(a.id!==25&&a.YB>=a.ym-.01)return null;
   if(S0.pot>(al(a.sd).filter(function(f){return f.hp/f.mx<.5}).length>=2?0:2))return w}
  return null}
 /* magias (iaMagic / auMagic del juego) */
 function mgFor(a,T){var l=a.mg,S0=SD[a.sd],ow=al(a.sd),hp=T.hp/T.mx,w,r,big,sp,i,m,c;
  if(!l.length||revOk(a))return null;
  function ok(k){return l.indexOf(k)>-1&&a.YB>=mgBar(k)}
  if(arnIa(S0.c,"m")==="mine"){for(i=0;i<K.AUMG.length;i++){m=K.AUMG[i];if(!ok(m))continue;c=arnAum(S0.c,m);if(!c.on||c.c==="boss")continue;
    if(c.c==="fgt50"&&hp<=.5)continue;if(m==="cura"&&!ow.some(function(f){return f.hp/f.mx*100<+c.c}))continue;
    if(m==="escudo"&&ow.some(function(f){return f.SH>0}))continue;if(m==="hielo"&&T.ICE>0)continue;
    if(m==="prisa"&&ow.some(function(f){return f.HT>0}))continue;return m}return null}
  w=worst(a.sd);r=w?w.hp/w.mx:1;if(ok("cura")&&w&&(danger(w)||r<.5))return"cura";
  big=ow.some(function(f){return maxHit(f)/f.mx>=.12});
  if(ok("escudo")&&big&&hp>.35&&!ow.some(function(f){return f.SH>0}))return"escudo";
  if(ok("hielo")&&big&&hp>.35&&!(T.ICE>0))return"hielo";
  if(ok("prisa")&&hp>.6&&!ow.some(function(f){return f.HT>0}))return"prisa";
  if(ok("relampago")&&hp>.25){sp=pick(a,T);if(sp===null||a.YB>=cost(a,key(a,sp,T)||sp)+mgBar("relampago"))return"relampago"}
  return null}
 function doMagic(a,m,T){var S0=SD[a.sd],w;a.YB=Math.max(0,a.YB-mgBar(m));
  if(m==="cura"){w=worst(a.sd);L("cura",a.i,w.i,heal(w,w.mx*K.CURA*S0.hr*(S0.lyh>0?K.LYHP:1)))}
  else if(m==="escudo"){al(a.sd).forEach(function(f){f.SH=K.SH_T});L("escudo",a.i,-1)}
  else if(m==="relampago")L("relampago",a.i,T.i,hurt(T,a.s.a*K.DMG*bm(a)*K.RLM));
  else if(m==="hielo"){T.ICE=K.ICE_T;L("hielo",a.i,T.i)}
  else if(m==="prisa"){al(a.sd).forEach(function(f){f.HT=K.HASTE_T});L("prisa",a.i,-1)}
  return 1}
 function doSkill(a,s,T){var k=key(a,s,T)||s,S0=SD[a.sd],raw=a.s.a*3*K.DMG*bm(a),pt=S0.tx;a.YB=Math.max(0,a.YB-cost(a,k));
  if(k==="bleed"){L(k,a.i,T.i,hurt(T,raw*(1-red(T,a))));if(T.hp>0){if(T.FB.length>=4)T.FB.shift();T.FB.push({t:3,d:raw*.5*pt})}return 1.95}
  if(k==="venom"){L(k,a.i,T.i,hurt(T,raw*(1-red(T,a))));if(T.hp>0){T.FP=5;T.FPd=T.mx*.03*pt}return 1.95}
  if(k==="shadow"){L(k,a.i,T.i,hurt(T,raw*K.SHDM));return 1.7}
  if(k==="quake"){L(k,a.i,-1);foes(a).forEach(function(e){L("golpe",a.i,e.i,hurt(e,raw*K.QKM*(1-red(e,a))));e.TG-=K.QKS});return 2.35}
  if(k==="ult"){L(k,a.i,T.i,hurt(T,a.s.a*K.ULTM*K.DMG*bm(a)*(1-red(T,a))));return 4.45}
  if(k==="cross"){L(k,a.i,T.i,hurt(T,raw*K.XRM*(1-red(T,a))));if(T.hp>0)T.BRK=K.BRT;return 1.61}
  if(k==="bless"){al(a.sd).forEach(function(f){f.BF=K.BUFT+(f.id===25?1:0)});L(k,a.i,-1);return 2.25}
  if(k==="prov"){S0.pv=K.PRT;L(k,a.i,a.i);return 1.15}
  if(k==="heal"){S0.lyh=K.LYHT+1;L(k,a.i,-1);var hd=a.s.a*K.LYK*(1+(a.s.sa||0)/100)*K.LYHM*S0.hr;al(a.sd).forEach(function(f){L("plegaria",a.i,f.i,heal(f,hd))});return 1.5}
  if(k==="rev"){S0.rev=1;F.forEach(function(f){if(f.sd===a.sd&&f.hp<=0){f.hp=f.mx;f.TG=0}});L(k,a.i,-1);return 2}
  return .5}
 function basic(a,T){var S0=SD[a.sd],d,cr,h=0;
  if(a.id===25){if(solo(a)){L("nada",a.i,-1);return .3}if(!al(a.sd).some(function(f){return f.hp/f.mx<.97})){a.TG=.55;return 0}
   d=a.s.a*K.LYK*(1+(a.s.sa||0)/100)*(S0.lyh>0?K.LYHM:1)*S0.hr;al(a.sd).forEach(function(f){var x=heal(f,d);h+=x;L("plegaria",a.i,f.i,x)});return 2.35}
  d=a.s.a*3*K.DMG*bm(a)*(a.FP>0?.9:1)*(1-red(T,a));cr=R()*100<a.s.p;if(cr)d+=d*.55*a.s.c/100;
  L("atk",a.i,T.i,hurt(T,d),cr);return(a.id===26?1.33:.76)+(cr?.43:0)}
 function turn(a){var S0=SD[a.sd],dot=0,T,w,m,s,dur=0,pvd=SD[1-a.sd].pv>0;a.TG=0;ACT=a.i;n++;
  a.FB.forEach(function(b){dot+=b.d;b.t--});a.FB=a.FB.filter(function(b){return b.t>0});if(a.FP>0){dot+=a.FPd;a.FP--}
  if(dot>0){L("dot",a.i,a.i,hurt(a,dot,true));if(a.hp<=0)return .3}
  if(a.BRK>0)a.BRK--;T=tgt(a);if(!T)return 0;
  if(a.YB>=K.IBAR&&(w=potFor(a,T))){S0.pot--;a.YB=Math.max(0,a.YB-K.IBAR);if(S0.lyh>0)al(a.sd).forEach(function(f){L("pocion",a.i,f.i,heal(f,f.mx*K.POT*S0.hr))});else L("pocion",a.i,w.i,heal(w,w.mx*K.POT*S0.hr));dur=1}
  else if(m=mgFor(a,T))dur=doMagic(a,m,T);
  else if((s=pick(a,T))!==null&&can(a,s,T)&&a.YB>=cost(a,key(a,s,T)||s))dur=doSkill(a,s,T);
  else dur=basic(a,T);
  if(a.BF>0)a.BF--;if(a.id===25&&S0.lyh>0)S0.lyh--;if(pvd&&SD[1-a.sd].pv>0)SD[1-a.sd].pv--;
  return dur}
 function over(){return!al(0).length||!al(1).length}
 while(!over()&&t<lim){t+=dt;
  F.forEach(function(f){if(f.hp<=0)return;f.YB=Math.min(f.ym,f.YB+dt/(K.CMDT[f.id]||24)*(f.HT>0?K.HASTE:1));
   if(f.HT>0)f.HT=Math.max(0,f.HT-dt);if(f.SH>0)f.SH=Math.max(0,f.SH-dt);if(f.ICE>0)f.ICE=Math.max(0,f.ICE-dt)});
  var bi=null,bv=.9999;
  F.forEach(function(f){if(f.hp<=0||(busy>0&&ACT===f.i))return;f.TG+=dt/(300/f.s.v)*(f.ICE>0?K.ICEM:1);if(busy<=0&&f.TG>bv){bv=f.TG;bi=f}});
  if(busy>0){busy-=dt;continue}
  if(bi)busy=turn(bi)}
 function rat(sd){var h=0,m=0;F.forEach(function(f){if(f.sd===sd){h+=f.hp;m+=f.mx}});return m?h/m:0}
 var r0=rat(0),r1=rat(1),ko=over();
 return{win:!al(1).length?0:!al(0).length?1:r0>r1?0:1,t:Math.round(t*10)/10,n:n,hp:[Math.round(r0*1000)/1000,Math.round(r1*1000)/1000],
  fin:ko?"ko":"tiempo",log:log}}
if(typeof module!=="undefined"&&module.exports)module.exports={arnSim:arnSim,arnRng:arnRng};

export { arnSim };
