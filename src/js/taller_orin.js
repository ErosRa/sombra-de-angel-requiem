/* TALLER DE ORIN: pestañas «Recetas» (materiales concretos por receta de magia) y «Piedras» (canje de materiales por puntos). Detalle: docs/interfaz/taller_orin.md */
var TO_R=[
 {id:"cura",m:"cura",c:[["gel_limo",60],["piel_lobo",40],["escama_serpiente",10]]},
 {id:"escudo",m:"escudo",c:[["cuero_jabali",60],["piel_lobo",40],["garra_oso",10]]},
 {id:"relampago",m:"relampago",c:[["ala_murcielago",60],["colmillo_lobo",40],["seda_arana",10]]},
 {id:"hielo",m:"hielo",c:[["gel_limo",60],["colmillo_jabali",40],["escama_serpiente",15]]},
 {id:"foco",m:"foco",c:[["colmillo_jabali",60],["ala_murcielago",40],["garra_oso",10]]},
 {id:"prisa",m:"prisa",c:[["colmillo_alfa",4],["nucleo_bestia",2],["colmillo_lobo",60],["escama_serpiente",40]]},
 {id:"reflejos",m:"reflejos",c:[["ala_murcielago_alfa",4],["nucleo_bestia",2],["ala_murcielago",60],["seda_arana",40]]},
 {id:"olvido",m:"olvido",vis:function(){return S.fus>=1&&!S.olGot},c:[["colmillo_alfa",1],["gel_limo",60],["piel_lobo",40],["escama_serpiente",20]]},
 {id:"esen",it:"esencia_fusion",vis:function(){return S.fus>=3},c:[["colmillo_jabali_alfa",1],["escama_serpiente",30],["seda_arana",30],["garra_oso",30]]}];
var TO_INFO="Toca un material de tu mochila y cámbialo por puntos: cada material vale 1, 2, 30 o 60 puntos y cada 5 puntos dan 1 Piedra de Ascensión. Los materiales más raros valen más. Usa «Máx» para canjear todo lo que puedas.";
var TO_RATE=5,TO_P={gel_limo:1,piel_lobo:1,colmillo_lobo:1,colmillo_jabali:1,cuero_jabali:1,ala_murcielago:1,cinta_recluta:1,
 escama_serpiente:2,seda_arana:2,garra_oso:2,tela_camuflaje:2,eslabon_cadena:2,polvora:2,ectoplasma:2,
 colmillo_alfa:30,colmillo_jabali_alfa:30,ala_murcielago_alfa:30,escama_dragon:30,nucleo_bestia:60};
/* las dos pestañas son la recompensa de la misión del ala de Orin (S.orinAla===2) */
function toUnl(){return S.orinAla===2&&(gemUnl()||(S.mats.esquirla||0)>0)}
function toUnlP(){return S.orinAla===2&&!!S.unl.eqp}
function toPts(k){return TO_P[k]||0}
function toKeys(){return Object.keys(TO_P).filter(function(k){return MAT[k]&&(S.mats[k]||0)>0}).sort(function(a,b){return MATK.indexOf(a)-MATK.indexOf(b)})}
function toShards(k,q){return Math.floor(q*toPts(k)/TO_RATE)}
function toSpend(k,n){return Math.ceil(n*TO_RATE/toPts(k))}
function toOk(o){return o.c.every(function(x){return(S.mats[x[0]]||0)>=x[1]})}
function toName(o){return o.it?"✨ Esencia de fusión":"📜 Receta de "+MG[o.m].n}
function toDo(id){
 var o=TO_R.filter(function(x){return x.id===id})[0],t;if(!o||!toOk(o))return"";
 o.c.forEach(function(x){S.mats[x[0]]-=x[1]});
 if(o.it){S.mats[o.it]=(S.mats[o.it]||0)+1;t="Recibes 1 Esencia de fusión."}
 else{S.rec[o.m]=(S.rec[o.m]||0)+1;if(o.m==="olvido")S.olGot=1;t="Recibes la receta de "+MG[o.m].n+"."}
 invKey="";crKey="";dirty=true;save();log("🔄 Orin: "+t);return t}
function toCard(o){
 var ok=toOk(o),c=o.c.map(function(x){var h=S.mats[x[0]]||0;return'<span class="'+(h>=x[1]?"ok":"no")+'">'+MAT[x[0]][1]+" "+MAT[x[0]][0]+" "+h+"/"+x[1]+"</span>"}).join("");
 return'<div class="tor"><b>'+toName(o)+'</b><div class="tom">'+c+'</div><button class="shgo" data-sha="t:'+o.id+'"'+(ok?"":" disabled")+'>'+(ok?"Canjear":"Faltan materiales")+'</button></div>'}
function toBody(st){
 if(st)return'<button class="btn toinf" data-sha="inf">ℹ️ Cómo funciona</button>'+(SHST.orin.inf?'<div class="shm">'+TO_INFO+'</div>':"");
 return TO_R.filter(function(o){return!o.vis||o.vis()}).map(toCard).join("")}
function toTxt(k,q){var n=toShards(k,q);return n<1?"Faltan "+Math.ceil(TO_RATE/toPts(k))+" para 1 piedra":"Canjear ×"+toSpend(k,n)+" · +"+n+(n>1?" piedras":" piedra")}
function toExch(k,q){
 var n=toShards(k,q),u;if(n<1)return"";u=toSpend(k,n);S.mats[k]-=u;S.mats.piedra_mejora=(S.mats.piedra_mejora||0)+n;
 invKey="";crKey="";dirty=true;save();var t="Canjeas "+u+" "+MAT[k][0]+" y recibes "+n+" Piedras de Ascensión.";log("🌠 Orin: "+t);return t}
