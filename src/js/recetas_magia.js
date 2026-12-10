/* RECETAS DE MAGIA: objeto de un solo uso (`S.rec[magia]` = cuántas hay). Se gasta con RMC (común) o RMR (rara) esquirlas y da la gema de ESA magia. Caen en los cofres. */
var RMC=25,RMR=45,RMP=.3;
function recCost(m){return MG[m].r?RMR:RMC}
function recPick(){if(S.fus>=1&&!S.olGot&&Math.random()<OLV_P){S.olGot=1;return"olvido"} /* la receta de la Gema del olvido sale UNA sola vez */
 var ra=Math.random()<MGRARE,ks=Object.keys(MG).filter(function(k){return !MG[k].q&&!!MG[k].r===ra});return ks[Math.floor(Math.random()*ks.length)]}
function recUse(m){
 var c=recCost(m);if(!(S.rec[m]>0)||(S.mats.esquirla||0)<c)return;
 S.rec[m]--;S.mats.esquirla-=c;
 if(MG[m].q){S.mats.gema_olvido=(S.mats.gema_olvido||0)+1;dirty=true;invKey="";save();log("🌀 Gastas la receta y "+c+" esquirlas: obtienes la Gema del olvido. Llévasela a Daren padre.");render();return}
 S.gems.push({u:++S.gnu,m:m});dirty=true;skKey="";mgKey="";invKey="";save();
 log("💠 Gastas la receta y "+c+" esquirlas: obtienes la gema de "+MG[m].n+".");gemWin(m);gemTutStart();render()}
function recDetail(m){
 var c=recCost(m),en=S.mats.esquirla||0;
 return '<b style="color:var(--r'+(MG[m].r?3:2)+')">📜 Receta de '+MG[m].n+'</b><div class="dim">'+(MG[m].q?'Un solo uso: da la Gema del olvido, que quiere Daren padre.':'Un solo uso: da la gema de '+MG[m].ic+' '+MG[m].n+' sin azar.')+'</div>'
  +'<div class="dim">🔷 Esquirlas: '+en+' / '+c+'</div><button class="btn" data-a="urec" data-rc="'+m+'"'+(en>=c?"":" disabled")+'>🔮 Usar ('+c+' esquirlas)</button>'}
