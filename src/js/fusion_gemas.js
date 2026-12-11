/* FUSIÓN DE GEMAS: dos gemas iguales y libres dan una de nivel +1 (base → Plus → Plus Plus), con riesgo. Detalle: docs/equipo/fusion_gemas.md */
var FG_CURA=[.45,.6,.8],FG_SHM=[.7,.6,.5],FG_SHT=[20,25,30],FG_RLM=[6,8,11],FG_ICE=[12,16,20],FG_FOC=[3,4,5],FG_HAS=[30,40,50],FG_RFL=[3,4,6];
var FG_P=.5,FG_ESS=.1,FG_ESSN=2,OLV_P=.25,SHMV=.7,FG_TAG=["","+","++"],fzK="",fzE=0;
MG.olvido={n:"Gema del olvido",ic:"🌀",q:1,d:"Una gema sin magia, de otro tiempo. Daren padre la quiere."};
function gLv(g){return g&&g.l|0}
function gRar(g){return MG[g.m].r?3:1} /* rareza de la gema: común = verde, rara = morada */
function gName(g){return MG[g.m].n+(gLv(g)?" "+FG_TAG[gLv(g)]:"")}
function mgLv(id,m){var l=0;if(typeof ARR!=="undefined"&&ARR)return 0;gemsOf(id).forEach(function(g){if(g.m===m&&gLv(g)>l)l=gLv(g)});return l}
function fgFx(m,l){
 var t={cura:"cura el "+Math.round(FG_CURA[l]*100)+" % de la vida",escudo:"−"+Math.round((1-FG_SHM[l])*100)+" % de daño durante "+FG_SHT[l]+" s",relampago:"daño ×"+FG_RLM[l],
  hielo:FG_ICE[l]+" s de hielo",foco:FG_FOC[l]+" turnos",prisa:FG_HAS[l]+" s de prisa",reflejos:FG_RFL[l]+" esquivas"};
 return t[m]||""}
function fgFree(m,l){return S.gems.filter(function(g){return g.m===m&&gLv(g)===l&&gemOwner(g.u)===null})}
function fgDup(){var c={};return S.gems.some(function(g){return(c[g.m+"|"+gLv(g)]=(c[g.m+"|"+gLv(g)]||0)+1)>1})}
function fusTick(){
 if(!S.fus&&fgDup()){S.fus=1;dirty=true}
 if(S.fus===1&&S.npc&&!S.fusG){S.fusG=1;dirty=true;guide("fus")}}
function fusShow(){popup('<div class="npcface" style="margin:0 auto 8px">'+npcImg()+'</div><h2>🔗 ¡Dos gemas iguales!</h2><p><b>Daren padre</b> tiene un encargo para ti.</p><p>Pulsa <b>«Hablar»</b> y luego <b>📜 Misión</b>.</p>')}
/* Frase de Daren al abrir la pestaña Misión (sale arriba, mientras habla) */
function fusLine(){
 var n=S.mats.gema_olvido||0;
 return S.fus===1?FUS_Q.l1:S.fus===2?(n?FUS_Q.l3:FUS_Q.l2):FUS_Q.l4}
/* Misión de Daren (pestaña NPCs → Daren → Misión) */
function fusBox(){
 var s=S.fus,h,n=S.mats.gema_olvido||0;if(!s)return"";
 h='<div class="qbox"><b style="color:var(--gold)">📜 '+FUS_Q.n+'</b><div class="dim">'+(s===1?FUS_Q.o:s===2?(n?FUS_Q.o:FUS_Q.w):"Ya sabes fusionar gemas.")+'</div><div class="dim">Recompensa: '+FUS_Q.rw+'</div>';
 if(s===1)h+='<div class="sumrow"><button class="btn" data-q="fusacc">Aceptar misión</button></div>';
 else if(s===2)h+='<div class="dim">🌀 Gema del olvido: '+n+' / 1</div><div class="sumrow"><button class="btn" data-q="fusgo"'+(n?"":" disabled")+'>Entregar la gema</button></div>';
 else h+='<div class="dim" style="color:#7be07b">✔ Completada</div>';
 return h+'</div>'}
function fusUnequip(){ /* para el tutorial: que haya dos gemas iguales libres */
 var c={},m;S.gems.forEach(function(g){if(!gLv(g))(c[g.m]=c[g.m]||[]).push(g)});
 m=Object.keys(c).filter(function(k){return c[k].length>1})[0];if(!m)return;
 c[m].slice(0,2).forEach(function(g){for(var k in S.gs)S.gs[k]=(S.gs[k]||[]).map(function(u){return u===g.u?0:u})})}
function fusQ(a){
 if(a==="fusacc"){S.fus=2;dirty=true;log("Misión aceptada: "+FUS_Q.n+".");return}
 if(a!=="fusgo"||!(S.mats.gema_olvido>0))return;
 S.mats.gema_olvido--;S.mats.esencia_fusion=(S.mats.esencia_fusion||0)+1;S.fus=3;S.tutFus=fgDup()?1:2;fusUnequip();
 invKey="";crKey="";skKey="";mgKey="";dirty=true;save();log("📜 «"+FUS_Q.n+"» completada: ya puedes fusionar gemas. Recibes 1 Esencia de fusión.");
 popup('<div class="npcface" style="margin:0 auto 8px">'+npcImg()+'</div><h2>🔗 Fusión de gemas</h2><p>'+FUS_Q.ok+'</p>');
 if(S.tutFus===1)guide("fusg")}
/* Bloque dentro de Personajes → Magias */
function fgBlock(){
 var c={},h="",rows="";if(!S.fus)return"";
 if(S.fus<3)return fgDup()?'<div class="dim gblk" style="margin-top:6px">🔒 Fusión: habla con Daren padre (NPCs).</div>':"";
 S.gems.forEach(function(g){if(gLv(g)<2&&gemOwner(g.u)===null){var k=g.m+"|"+gLv(g);c[k]=(c[k]||0)+1}});
 Object.keys(c).forEach(function(k){if(c[k]<2)return;var a=k.split("|"),l=+a[1];
  rows+='<div class="gem"><span style="flex:1">'+MG[a[0]].ic+' <b>'+gName({m:a[0],l:l})+' ×'+c[k]+'</b> <small class="dim">→ '+gName({m:a[0],l:l+1})+'</small></span><button class="btn" data-fz="'+k+'">🔗 Fusionar</button></div>'});
 return'<div class="gblk" style="margin-top:8px"><b>🔗 Fusión</b></div>'+(rows||'<div class="dim">Con 2 gemas iguales libres (sin equipar) puedes fusionarlas.</div>')}
/* Tarjeta de fusión: probabilidad, aviso de rotura y Esencias */
function fzClose(){var o=$("fzo");if(o)o.remove()}
function fzOpen(k){fzK=k;fzE=0;fzPaint()}
function fzPaint(){
 var a=fzK.split("|"),m=a[0],l=+a[1],o=$("fzo"),tut=S.tutFus===1,ess=S.mats.esencia_fusion||0,E=Math.min(fzE,ess,FG_ESSN),p=tut?1:Math.min(1,FG_P+E*FG_ESS),h;
 if(fgFree(m,l).length<2){fzClose();return}
 fzE=E;
 h='<div class="win" style="text-align:center"><h2>🔗 '+MG[m].ic+' '+gName({m:m,l:l})+' ×2 → '+gName({m:m,l:l+1})+'</h2><p class="dim">'+fgFx(m,l)+' → <b style="color:var(--gold)">'+fgFx(m,l+1)+'</b></p>'+
  '<p>Éxito: <b style="color:'+(tut?"#7be07b":"var(--gold)")+'">'+Math.round(p*100)+' %</b>'+(tut?' <span class="dim">· 🍀 Daren lo garantiza esta vez</span>':"")+'</p>'+
  '<p style="color:#ff8a8a"><b>⚠ Si falla: '+(l===0?"se rompe 1 gema (conservas la otra).":"¡se rompen las 2 gemas!")+'</b></p>';
 if(!tut&&ess>0)h+='<div class="sumrow" style="justify-content:center"><button class="btn" data-f="-">−</button><span>✨ Esencias: <b>'+E+'</b> / '+Math.min(ess,FG_ESSN)+' <span class="dim">(+10 % cada una)</span></span><button class="btn" data-f="+">+</button></div>';
 h+='<div class="sumrow" style="justify-content:center"><button class="btn fzgo" data-f="go">🔗 Fusionar</button>'+(tut?"":'<button class="btn" data-f="x">Cancelar</button>')+'</div></div>';
 if(!o){o=document.createElement("div");o.id="fzo";o.className="ovl";
  o.addEventListener("click",function(e){var b=e.target.closest("button"),f=b&&b.dataset.f;
   if(!b){if(e.target===o&&S.tutFus!==1)fzClose();return}
   if(f==="x")fzClose();else if(f==="+"){fzE++;fzPaint()}else if(f==="-"){fzE=Math.max(0,fzE-1);fzPaint()}else if(f==="go")fzGo()});
  document.body.appendChild(o)}
 o.innerHTML=h}
function fgDel(g){var i=S.gems.indexOf(g);if(i>-1)S.gems.splice(i,1)}
function fzGo(){
 var a=fzK.split("|"),m=a[0],l=+a[1],g=fgFree(m,l),tut=S.tutFus===1,E,p,ok;
 if(g.length<2||S.fus<3||l>1){fzClose();return}
 E=tut?0:Math.min(fzE,S.mats.esencia_fusion||0,FG_ESSN);p=tut?1:Math.min(1,FG_P+E*FG_ESS);ok=Math.random()<p;
 S.mats.esencia_fusion=(S.mats.esencia_fusion||0)-E;
 if(ok){fgDel(g[0]);fgDel(g[1]);S.gems.push({u:++S.gnu,m:m,l:l+1})}else{fgDel(g[1]);if(l>=1)fgDel(g[0])}
 if(tut){S.tutFus=2;S.gq=(S.gq||[]).filter(function(k){return k!=="fusg"})}
 dirty=true;skKey="";mgKey="";invKey="";crKey="";save();fzClose();
 log(ok?"🔗 Fusión conseguida: "+gName({m:m,l:l+1})+".":"💥 La fusión falló: se "+(l?"rompen las 2 gemas":"rompe 1 gema")+" de "+MG[m].n+".");
 fzResult(ok,m,l);render()}
function fzResult(ok,m,l){
 var o=document.createElement("div");o.className="ovl";
 o.innerHTML='<div class="win" style="text-align:center"><h2>'+(ok?"✨ ¡Fusión conseguida!":"💥 La fusión ha fallado")+'</h2><div style="font-size:64px;margin:6px 0">'+MG[m].ic+'</div>'+
  (ok?'<p><b style="color:var(--gold)">Gema de '+gName({m:m,l:l+1})+'</b></p><p class="dim">'+fgFx(m,l+1)+'</p>':'<p>'+(l?"Se han roto las 2 gemas.":"Se ha roto 1 gema. Conservas la otra.")+'</p>')+'<div class="sumrow" style="justify-content:center"><button class="btn">'+(ok?"¡Genial!":"Vaya…")+'</button></div></div>';
 o.addEventListener("click",function(e){if(e.target.closest("button"))o.remove()});document.body.appendChild(o)}
