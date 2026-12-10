/* IA DEL AUTOMÁTICO «Inteligente»: decide con sentido según peligro, jefe, vida del enemigo y barra. Objetos y magias: S.aiw={i,m}="smart"|"mine" (por defecto "smart"). */
function iaMode(k){var m=S.aiw&&S.aiw[k];return m==="mine"?"mine":"smart"}
function iaHit(i){return eAtk()*(1-allyRed(i))*(SHL[i]>0?SHMV:1)*(i===25&&PROV>0?PRRED:1)} /* golpe normal esperado contra el aliado i */
function iaDanger(i){return alive(i)&&(AH[i]<=iaHit(i)*1.8||AH[i]/mhp(i)<.3)}
function iaFoe(){var f=curFoe();return{boss:!!(f.b||f.v),hpr:TE().hp/eMax()}}
function iaCanCura(id){return magics(id).indexOf("cura")>-1&&(YB[id]||0)>=mgBar("cura")}
function iaModes(k,txt){var sm=iaMode(k)==="smart";return '<div class="aum"><button class="btn'+(sm?" on":"")+'" data-aw="'+k+':smart">🧠 Inteligente</button><button class="btn'+(sm?"":" on")+'" data-aw="'+k+':mine">✋ Mis ajustes</button></div>'+(sm?'<div class="dim">'+txt+'</div>':"")}
function iaClick(b){var p=b.dataset.aw.split(":");S.aiw=S.aiw||{};S.aiw[p[0]]=p[1];dirty=true;save();skKey="";render()}
/* HABILIDADES */
function iaSkill(id){var F=iaFoe();if(auCan(id,"rev")&&(YB[id]||0)>=1.5)return"rev";
 if(id===25)return iaLyra(id,F);if(id===24)return iaVal(id,F);if(id===26)return iaKuro(id,F);return auCan(id,"")?"":null}
function iaLyra(id,F){var al=team().filter(alive),low=al.filter(function(i){return AH[i]/mhp(i)<.6}).length,risk=al.some(function(i){return i!==id&&iaDanger(i)});
 if(auCan(id,"heal")&&(low>=2||al.some(function(i){return AH[i]/mhp(i)<.5})))return"heal";
 if(auCan(id,"prov")&&AH[id]>mhp(id)*.5&&(risk||(F.boss&&allyUnder(id,.6))))return"prov";
 if(!F.boss&&F.hpr<.25)return null;
 return lSk().indexOf("bless")>-1&&auCan(id,"bless")?"bless":null}
function iaVal(id,F){var l=vSk();
 if(l.indexOf("quake")>-1&&auCan(id,"quake"))return(YB[id]||0)>=1.5?"quake":null;
 if(l.indexOf("cross")>-1&&auCan(id,"cross")&&TE().BRK<=0&&F.hpr>.35&&(F.boss||foeRed(id)>.1))return"cross";
 if(!F.boss&&F.hpr<.12)return null;
 return auCan(id,"")?"":null}
function iaKuro(id,F){var l=kuroSk(),fb=TE().FB.length,fp=TE().FP>1,o,i,k,sh=l.indexOf("shadow")>-1;
 if(!F.boss&&F.hpr<.2)return null;
 if(sh&&foeAir(TE()))return"shadow";
 o=F.boss?["venom","bleed","shadow"]:F.hpr>.6?["bleed","venom","shadow"]:["shadow","bleed","venom"];
 for(i=0;i<o.length;i++){k=o[i];if(l.indexOf(k)<0)continue;if(k==="venom"&&(fp||F.hpr<.35))continue;if(k==="bleed"&&(fb>=3||F.hpr<.3))continue;if(auCan(id,k))return k}
 k=kKey("");return(YB[id]||0)>=ybMax(id)&&k&&auCan(id,k)?k:null}
/* OBJETOS */
function iaItem(id){var F=iaFoe(),ids=team().filter(alive),n=function(k){return S.items[k]||0},bad=ids.filter(auiBad),d,w,r,dg,lowN,ps;
 if(!ids.length)return null;
 if(n("phoenix")>0&&!(alive(25)&&auCan(25,"rev"))&&(F.boss||F.hpr>.15)){d=pickTarget("phoenix");if(d!==null&&d!==undefined)return{k:"phoenix",t:d}}
 if(n("panacea")>0&&bad.length>=2)return{k:"panacea",t:bad[0]};
 ps=ids.filter(function(i){return PSN[i]&&AH[i]/mhp(i)<.65});
 if(n("antidote")>0&&ps.length&&F.hpr>.2)return{k:"antidote",t:ps[0]};
 w=pickTarget("potion");if(w===null||w===undefined)return null;r=AH[w]/mhp(w);dg=iaDanger(w);
 if(!F.boss&&F.hpr<.15&&!dg)return null;
 lowN=ids.filter(function(i){return AH[i]/mhp(i)<.5}).length;
 if(dg||r<.3){
  if(r>=.3&&iaCanCura(id))return null;
  if(n("ultra")>0)return{k:"ultra",t:w};if(n("elixir")>0&&r<.25)return{k:"elixir",t:w};if(n("potion")>0)return{k:"potion",t:w};return null}
 if(r<.5){
  if(ids.some(iaCanCura))return null;
  if(id!==25&&(YB[id]||0)>=ybMax(id)-.01)return null;
  if(n("potion")>(F.boss||lowN>=2?0:2))return{k:"potion",t:w}}
 return null}
/* MAGIAS */
function iaMagic(id){var l=magics(id),F=iaFoe(),ids=team().filter(alive),bar=YB[id]||0,w,r,dg,big,sp,can=function(k){return l.indexOf(k)>-1&&bar>=mgBar(k)};
 if(!l.length||!ids.length||(id===25&&auCan(25,"rev")))return null;
 w=pickTarget("potion");r=w!==null&&w!==undefined?AH[w]/mhp(w):1;dg=w!==null&&w!==undefined&&iaDanger(w);
 if(can("cura")&&(dg||r<.5))return"cura";
 big=F.boss||Math.max.apply(null,ids.map(function(i){return iaHit(i)/mhp(i)}))>=.12;
 if(can("escudo")&&big&&F.hpr>.35&&!ids.some(function(i){return SHL[i]>0}))return"escudo";
 if(can("hielo")&&big&&F.hpr>.35&&!(TE().ICE>0))return"hielo";
 if(can("prisa")&&(F.boss||F.hpr>.6)&&F.hpr>.5&&!ids.some(function(i){return HT[i]>0}))return"prisa";
 if(can("relampago")&&F.hpr>.25){sp=auPick(id);if(sp===null||bar>=skCost(id,sp)+mgBar("relampago"))return"relampago"}
 return null}
