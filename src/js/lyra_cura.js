/* LUZ SANADORA (Lyra): LYH = turnos de Lyra que quedan (se pone LYHT+1 al lanzarla: el turno del lanzamiento cuenta y se descuenta en `done`).
   Mientras dura: su cura básica (`lyHeal`) vale x LYHM la magia Cura de cualquier aliado x LYHP y las pociones y ultrapociones curan a TODO el equipo (sin extra). Gasta 1 segmento.
   Al lanzarla, cura además una vez (`lyHeal()`, ya x LYHM) a cada aliado vivo. */
var LYHT=2,LYHM=3,LYHP=1.4,LYH=0,LYHCOL="#ff9ad0";
function lhPot(){return LYH>0?LYHP:1}
function lhOk(id){return id===25&&!!S.own[25]&&lSk().indexOf("heal")>-1}
function lyraHealBuff(id,done){
 var el=elOf(id),g=gen;LYH=LYHT+1;log(CH[id][0]+" usa "+LSK.heal.n+": durante "+LYHT+" turnos suyos cura muchísimo más y las pociones curan a todo el equipo.");
 if(hdn()||!el){team().forEach(function(i){if(alive(i))healNow(i,lyHeal())});done();return}
 var vp=el.querySelector(".vp"),z=zf(el),from=C(el),fy=from.y+el.offsetHeight/2-4,col=LYHCOL,cur;el._ly=true;actFx(el,1400);
 mk("skill",LSK.heal.ic+" "+LSK.heal.n,{x:Math.max(70,from.x),y:from.y-85},col,1400);
 A(vp,[{transform:"none"},{transform:"translateY(-20px)",offset:.5},{transform:"none"}],500);
 ST(function(){if(g!==gen||!el.isConnected)return;cur=lyPose(el,vp,LY.buff);lyRing(from.x,fy,z*1.8,1);lyGlow(from.x,fy-55*z,110*z,160*z,800,.25,1);skRing(from.x,fy,2.2,col,700);buzz([30,30,50])},300);
 ST(function(){if(g!==gen)return;team().forEach(function(i,j){var te=elOf(i);if(!te||!alive(i))return;ST(function(){if(!te.isConnected)return;var p=C(te),hg=healNow(i,lyHeal());if(hg>.5)mk("dmg g","+"+fmt(hg),{x:p.x,y:p.y-40},null,900);
  plusFx(p.x,p.y-30,24);lyGlow(p.x,p.y,100*z,150*z,800,.3,1);skRing(p.x,p.y+20,1.8,col,600);mk("fxp","💖 Luz sanadora",{x:p.x,y:p.y-60},col,1000);
  A(te,[{filter:"none"},{filter:"drop-shadow(0 0 12px "+col+") brightness(1.4)"},{filter:"none"}],800)},j*90)})},700);
 ST(function(){if(cur)cur.remove();vp.style.visibility="";lyEnd(el,vp);if(done)done()},1300)}
