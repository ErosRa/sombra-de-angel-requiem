/* CONTADOR DE VISITAS: una vez al abrir el juego se manda un código al azar del navegador (sin datos personales). */
function visitaRegistrar(){
 try{
  var k="cc-visita",id=localStorage.getItem(k);
  if(!id||id.length<8){id="v"+Math.random().toString(36).slice(2,12)+Date.now().toString(36);localStorage.setItem(k,id)}
  if(SB&&SB.rpc)SB.rpc("registrar_visita",{p_id:id}).then(function(){},function(){})
 }catch(e){}
}
