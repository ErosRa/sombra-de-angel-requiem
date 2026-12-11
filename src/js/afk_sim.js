// Mini-combate del AFK: pelea sin dibujos, en automático, con tu equipo, tus habilidades y tus magias equipadas (copia reducida de `fight` en tools/equilibrio/core.js).
// No cuenta críticos, esquivas, objetos ni rasgos especiales de enemigos (coraza, camuflaje…). Da: w = % de combates ganados, t = segundos por victoria.
var AFK_N=16,AFK_LIM=400;
function afkSetup(){var f0=foeOf(S.stage,S.sub),g=grpOf(S.stage,S.sub),n=g.length,k=GRPK[S.stage]||1,
 fs=n?g.map(function(c){return grpFoe(f0,c,GRPH[n-1]*k,GRPA[n-1]*k)}):[f0];
 return{b:!!f0.b,fl:fs.map(function(f){return{b:!!f.b,max:eMaxOf(f),hit:eAtkOf(f)*3,vel:foeVelOf(f),def:foeDefAt(f,f.lv),psn:f.b?(f.k===4||f.k===1):f.k===7,fly:(f.k===1&&!f.b)||(f.k===6&&f.b)}}),
 al:team().map(function(id){var s=st(id),o={};gemsOf(id).forEach(function(x){if(x.m!=="foco"&&x.m!=="reflejos")o[x.m]=mgLv(id,x.m)});
  return{id:id,s:s,lv:S.own[id].lv||1,red:dred(s.def,f0.lv),ym:ybMax(id),sk:eqSk(id),mg:Object.keys(o),ml:o}})}}
function afkFight(X){
 var A=X.al.map(function(c){return{c:c,id:c.id,s:c.s,hp:c.s.hp,TGA:Math.random()*.35,YB:.35,BF:0,HT:0,PSN:false,SH:0}}),
 E=X.fl.map(function(q,i){return{q:q,hp:q.max,tg:-.3*i,ICE:0,FB:[],FP:0,BRK:0}}),B={},t=0,busy=0,ACT=null,PV=0,lyh=0,revU=0,shm=1,dt=.1,hm=hmul(),ptx=1+petBonus().t;
 A.forEach(function(a){B[a.id]=a});
 function al(){return A.filter(function(a){return a.hp>0})}
 function le(){return E.filter(function(e){return e.hp>0})}
 function bm(a){return a.BF>0?1.3:1}
 function hurt(){var m=1,w=null;al().forEach(function(a){var r=a.hp/a.s.hp;if(r<m){m=r;w=a}});return{m:m,w:w}}
 function dmg(e,x){e.hp-=x}
 function tgt(){var b=null;E.forEach(function(e){if(e.hp>0&&(!b||e.hp<b.hp))b=e});return b||E[0]}
 function fr(a,e){return dred(e.q.def*(e.BRK>0?1-BRKD:1),a.c.lv)}
 function lyraSolo(){return !al().some(function(x){return x.id!==25})}
 function has(a,k){return a.c.sk.indexOf(k)>-1}
 function cost(id,s){return s==="quake"?1.5:(s==="cross"||s==="prov"||s==="heal"||s==="bleed"||s==="venom")?IBAR:1}
 function revOk(a){return a.id===25&&has(a,"rev")&&!revU&&a.c.ym>=1.5&&A.some(function(x){return x.hp<=0})}
 function lyHeal(a){return a.s.atk*LYK*(1+(a.s.sa||0)/100)*hm}
 function pick(a,T){var l=a.c.sk,i,o;
  if(a.id===26){o=(X.b?["venom","shadow","bleed"]:["bleed","shadow","venom"]).filter(function(k){return has(a,k)});
   for(i=0;i<o.length;i++)if(!(o[i]==="venom"&&T.FP>1))return o[i];return null}
  if(a.id===24){if(has(a,"quake")&&a.c.ym>=1.5&&E.filter(function(e){return e.hp>0&&!e.q.fly}).length>=2)return a.YB>=1.5?"quake":null;
   return has(a,"ult")?"ult":l[0]||null}
  if(a.id===25){if(has(a,"heal")&&lyh<=0&&(al().filter(function(x){return x.hp/x.s.hp<.6}).length>1||al().some(function(x){return x.hp/x.s.hp<.5})))return "heal";
   if(has(a,"prov")&&PV<=0&&!lyraSolo()&&a.hp/a.s.hp>.5&&al().some(function(x){return x.id!==25&&x.hp/x.s.hp<.5}))return "prov";
   return has(a,"bless")&&!lyraSolo()&&!al().every(function(x){return x.BF>1})?"bless":null}
  return null}
 function hit(x,T){return T.q.hit*(1-x.c.red)*(x.SH>0?shm:1)*(x.id===25&&PV>0?PRRED:1)}
 function mpick(a,T,h){var l=a.c.mg,hp=T.hp/T.q.max,bar=a.YB,i,m,c,b,sp,big,dg,r,can=function(k){return l.indexOf(k)>-1&&bar>=mgBar(k)};
  if(!l.length||revOk(a))return null;
  if(iaMode("m")==="mine"){for(i=0;i<AUMG.length;i++){m=AUMG[i];c=aumCfg(m);if(l.indexOf(m)<0||!c.on||bar<mgBar(m))continue;
    if(c.c==="boss"&&!X.b)continue;if(c.c==="fgt50"&&hp<=.5)continue;
    if(m==="cura"?al().some(function(x){return x.hp/x.s.hp*100<+c.c}):m==="escudo"?!al().some(function(x){return x.SH>0}):m==="hielo"?T.ICE<=0:
     m==="prisa"?!al().some(function(x){return x.HT>0}):true)return m}return null}
  dg=h.w&&(h.w.hp<=hit(h.w,T)*1.8||h.m<.3);if(can("cura")&&(dg||h.m<.5))return"cura";
  big=X.b||al().some(function(x){return hit(x,T)/x.s.hp>=.12});
  if(can("escudo")&&big&&hp>.35&&!al().some(function(x){return x.SH>0}))return"escudo";
  if(can("hielo")&&big&&hp>.35&&T.ICE<=0)return"hielo";
  if(can("prisa")&&(X.b||hp>.6)&&hp>.5&&!al().some(function(x){return x.HT>0}))return"prisa";
  if(can("relampago")&&hp>.25){sp=pick(a,T);if(sp===null||bar>=cost(a.id,sp)+IBAR)return"relampago"}
  return null}
 function cast(a,m,T,h){var L=a.c.ml[m]||0;
  if(m==="cura"&&h.w)h.w.hp=Math.min(h.w.s.hp,h.w.hp+h.w.s.hp*FG_CURA[L]*hm*(lyh>0?LYHP:1));
  if(m==="escudo"){shm=FG_SHM[L];A.forEach(function(x){x.SH=FG_SHT[L]})}
  if(m==="relampago")dmg(T,a.s.atk*bm(a)*FG_RLM[L]);
  if(m==="hielo")T.ICE=FG_ICE[L];
  if(m==="prisa")A.forEach(function(x){x.HT=FG_HAS[L]})}
 function skill(a,k,T){var raw=a.s.atk*3*bm(a),d=1.95;
  if(k==="bleed"){dmg(T,raw*(1-fr(a,T)));if(T.FB.length>=4)T.FB.shift();T.FB.push({t:3,d:raw*.5})}
  else if(k==="venom"){dmg(T,raw*(1-fr(a,T)));T.FP=5}
  else if(k==="shadow"){dmg(T,raw*SHDM*(T.q.fly?SHFLY:1));d=1.7}
  else if(k==="quake"){E.forEach(function(e){if(e.hp>0&&!e.q.fly){dmg(e,raw*QKM*(1-fr(a,e)));e.tg-=QKS}});d=2.35}
  else if(k==="ult"){dmg(T,a.s.atk*ULTM*bm(a)*(1-fr(a,T)));d=4.45}
  else if(k==="cross"){dmg(T,raw*XRM*(1-fr(a,T)));if(T.hp>0)T.BRK=BRT;d=1.61}
  else if(k==="bless"){al().forEach(function(x){x.BF=3+(x.id===25?1:0)});d=2.25}
  else if(k==="prov"){PV=PRT;d=1.15}
  else if(k==="heal"){lyh=LYHT+1;var q=lyHeal(a)*LYHM;al().forEach(function(x){x.hp=Math.min(x.s.hp,x.hp+q)});d=1.5}
  return d}
 while(le().length&&al().length&&t<AFK_LIM){
  al().forEach(function(a){a.YB=Math.min(a.c.ym,a.YB+dt/CMDT[a.id]*(a.HT>0?HASTE:1));if(a.HT>0)a.HT=Math.max(0,a.HT-dt);if(a.SH>0)a.SH=Math.max(0,a.SH-dt)});
  E.forEach(function(e){if(e.ICE>0)e.ICE=Math.max(0,e.ICE-dt)});t+=dt;
  var es=function(e){return dt/(300/e.q.vel)*(e.ICE>0?ICEM:1)};
  if(busy>0){busy-=dt;al().forEach(function(a){if(ACT!==a.id)a.TGA+=dt/(300/a.s.vel)});if(ACT!=="e")E.forEach(function(e){if(e.hp>0)e.tg+=es(e)});continue}
  var bi=null,bv=.9999,be=null,ev,e,v,a,T,h,pk,dur,i;
  al().forEach(function(x){x.TGA+=dt/(300/x.s.vel);if(x.TGA>bv){bv=x.TGA;bi=x}});
  E.forEach(function(x){if(x.hp>0)x.tg+=es(x)});ev=bv;E.forEach(function(x){if(x.hp>0&&x.tg>ev){ev=x.tg;be=x}});
  if(be){e=be;e.tg=0;ACT="e";var tot=0;e.FB.forEach(function(b){tot+=b.d;b.t--});e.FB=e.FB.filter(function(b){return b.t>0});tot*=ptx;
   if(e.FP>0){tot+=e.q.max*.03*(e.q.b?.5:1)*ptx;e.FP--}
   dmg(e,tot);if(e.hp<=0)continue;
   if(e.BRK>0)e.BRK--;var pva=PV>0&&B[25]&&B[25].hp>0;if(pva)PV--;
   var L=al();v=pva?B[25]:L[Math.floor(Math.random()*L.length)];
   v.hp=Math.max(0,v.hp-e.q.hit*(e.FP>0?.9:1)*(1-v.c.red)*(v.SH>0?shm:1)*(pva&&v.id===25?PRRED:1));
   if(v.hp>0&&e.q.psn&&!v.PSN&&Math.random()<.4)v.PSN=true;
   if(v.hp<=0){v.PSN=false;if(v.id===25)PV=0}
   busy=.56;continue}
  if(!bi)continue;
  a=bi;a.TGA=0;ACT=a.id;T=tgt();
  if(a.PSN)a.hp=Math.max(1,a.hp-Math.max(1,Math.floor(a.s.hp*.07)));
  h=hurt();pk=null;dur=0;
  if(revOk(a)){if(a.YB>=1.5){a.YB-=1.5;revU=1;A.forEach(function(x){if(x.hp<=0){x.hp=x.s.hp;x.TGA=0;x.PSN=false}});dur=2}else a.TGA=.55}
  else if((pk=mpick(a,T,h))){a.YB-=mgBar(pk);cast(a,pk,T,h);dur=1}
  else if(a.YB>=IBAR&&(pk=pick(a,T))&&a.YB>=cost(a.id,pk)){a.YB=Math.max(0,a.YB-cost(a.id,pk));dur=skill(a,pk,T)}
  else if(a.id===25){if(al().length>1&&h.m<.97){al().forEach(function(x){x.hp=Math.min(x.s.hp,x.hp+lyHeal(a)*(lyh>0?LYHM:1))});dur=2.35}else a.TGA=.55}
  else{if(Math.random()*100<a.s.cr)dur=.43;dmg(T,a.s.atk*3*bm(a)*(1-fr(a,T)));dur+=a.id===26?1.33:.76}
  if(a.BF>0)a.BF--;if(a.id===25&&lyh>0)lyh--;busy=dur}
 return{win:!le().length,t:t+1.8}}
/* w = victorias de cada 16 combates; t = segundos por victoria (+2 s entre combates) entre AFK_SLOW */
function afkRate(){var X=afkSetup(),w=0,t=0,i,r;if(!X.al.length)return{t:1,w:0};
 for(i=0;i<AFK_N;i++){r=afkFight(X);if(r.win){w++;t+=r.t}if(i===3&&!w)return{t:1,w:0}}
 return{t:(t/w+2)/AFK_SLOW,w:w/AFK_N}}
