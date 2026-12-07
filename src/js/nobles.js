/* Metales y maderas nobles (docs/equipo/recetas_plan.md): vetas al recoger el farmeo, refinado y botones del Taller y la Mochila. Los materiales están en MAT (materiales.js). */
var NOB={ore:[["plata",1,8],["oro_m",5,3],["platino",10,1.5]],wood:[["roble",1,8],["ebano",5,3],["cerezo",10,1.5]]}, /* [material, desde nivel de oficio, por cada 100 recogidos] */
 REFI={plata:["ore",40],oro_m:["plata",8],platino:["oro_m",8],roble:["wood",40],ebano:["roble",8],cerezo:["ebano",8]}, /* material: [de qué se refina, cuántos hacen 1] */
 NOBUP={ore:"plata",wood:"roble"};
function fBest(j){var m=1;Object.keys(S.farmLv).forEach(function(id){var o=S.farmLv[id][j];if(o&&o.lv>m)m=o.lv});return m}
function nobleRoll(j,n,lv){var o={};(NOB[j]||[]).forEach(function(v){if(lv<v[1])return;var p=v[2]/100,c=0,i;for(i=0;i<n;i++)if(Math.random()<p)c++;if(c)o[v[0]]=c});return o}
function nobleTxt(o){return Object.keys(o).map(function(k){return MAT[k][1]+" "+MAT[k][0]+" ×"+o[k]}).join(" · ")}
function nobleCard(j,lv){return "Vetas: "+NOB[j].map(function(v){return MAT[v[0]][1]+" "+MAT[v[0]][0]+(lv>=v[1]?"":" (desde Nv "+v[1]+")")}).join(" · ")}
function nobleInfo(j,cur){ /* tabla de probabilidades de ℹ del farmeo: % por cada unidad que recoges del cajón */
 var h='<h3>✨ Qué más puede caer</h3><p class="dim">Salen al <b>tocar el cajón</b> y recoger (se suman a la Mochila y lo avisa el registro). Cada '+MAT[j][0]+' recogida tiene esta probabilidad:</p><table class="jtab" style="width:100%;text-align:center"><tr><th>Material</th><th>Probabilidad</th><th>Desde Nv</th><th>Por 100 recogidos</th></tr>';
 NOB[j].forEach(function(v){var ok=cur>=v[1];h+='<tr'+(ok?'':' class="dim"')+'><td>'+MAT[v[0]][1]+' '+MAT[v[0]][0]+'</td><td>'+v[2]+' %</td><td>'+v[1]+(ok?' ✔':'')+'</td><td>≈ '+v[2]+'</td></tr>'});
 if(j==="ore")h+='<tr'+(cur>=FRLV?'':' class="dim"')+'><td>🔷 Esquirla arcana</td><td>'+Math.round(FRP*100)+' %</td><td>'+FRLV+(cur>=FRLV?' ✔':'')+'</td><td>≈ '+Math.round(FRP*100)+'</td></tr>';
 return h+'</table><p class="dim">Es suerte: en 100 recogidos puede salir algo más o menos. Tu nivel de oficio ahora: '+cur+'.</p>'}
function refine(id,n){var r=REFI[id];if(!r)return;var can=Math.floor((S.mats[r[0]]||0)/r[1]);n=Math.min(n,can);if(n<1)return;
 S.mats[r[0]]-=n*r[1];S.mats[id]=(S.mats[id]||0)+n;dirty=true;crKey="";invKey="";save();
 log("⚗️ Refinas "+n*r[1]+" de "+MAT[r[0]][0]+" y obtienes "+n+" de "+MAT[id][0]+".");render()}
function refBtns(id,have){var r=REFI[id],can=Math.floor((S.mats[r[0]]||0)/r[1]),b='<button class="btn" data-a="refine" data-m="'+id+'"'+(can<1?" disabled":"")+'>⚗️ Refinar 1 '+MAT[id][0]+' ('+r[1]+' '+MAT[r[0]][0]+')</button>';
 if(can>1)b+=' <button class="btn" data-a="refine" data-m="'+id+'" data-all="1">Refinar todo (×'+can+')</button>';
 return b+'<div class="dim">Tienes '+(S.mats[r[0]]||0)+' de '+MAT[r[0]][0]+'</div>'}
/* Taller, receta abierta: botón «Refinar» por cada noble que falta e «Ir a minar/talar» si falta mineral, madera o un noble de ese oficio */
function crRefine(cost){return Object.keys(cost).filter(function(m){return REFI[m]&&(S.mats[m]||0)<cost[m]}).map(function(m){
 var r=REFI[m],falta=cost[m]-(S.mats[m]||0),can=Math.floor((S.mats[r[0]]||0)/r[1]),n=Math.min(falta,can);
 return '<button class="btn" data-rf="'+m+'" data-n="'+Math.max(1,n)+'"'+(n<1?" disabled":"")+'>⚗️ Refinar '+Math.max(1,n)+' '+MAT[m][0]+' ('+r[1]+' '+MAT[r[0]][0]+' c/u · tienes '+(S.mats[r[0]]||0)+')</button>'}).join("")}
function crShort(cost,j){var m=j==="ore"?"ore":"wood";return(S.mats[m]||0)<(cost[m]||0)||NOB[j].some(function(v){return(S.mats[v[0]]||0)<(cost[v[0]]||0)})}
