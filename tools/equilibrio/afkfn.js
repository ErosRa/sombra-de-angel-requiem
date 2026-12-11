// AFK del juego (src/js/afk_sim.js): mini-combate automático. Aquí se usa `fight` de core.js (sin críticos ni esquivas ni objetos, con habilidades y magias del equipo).
// Devuelve T = segundos por victoria y surv = 0,6 + 0,6 × (combates ganados), para que los usos antiguos (surv ≥ 1,2 = gana siempre) sigan valiendo.
var C=require('./core.js');
function afkEst(g,n,N){N=N||16;var w=0,t=0,i,r;
 for(i=0;i<N;i++){r=C.fight(JSON.parse(JSON.stringify(g)),n,{pc:0,pd:0,items:{},magic:g.mg||null,spd:1});if(r.win){w++;t+=r.t}if(i===3&&!w)break}
 return{T:w?t/w:1,surv:.6+.6*w/N}}
module.exports=afkEst;
