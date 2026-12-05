// Lista de los archivos de src/js/ EN EL ORDEN en que los carga src/index.html (única fuente del orden; build.ps1 y las pruebas la leen igual).
// partes() = [{nombre, ruta, texto}]; el último es arranque.js, que termina con «init();» (las pruebas sin navegador lo quitan: ver sinInit).
var fs=require('fs'),path=require('path'),src=path.join(__dirname,'..','src');
function partes(){
 var html=fs.readFileSync(path.join(src,'index.html'),'utf8'),re=/<script src="(js\/[A-Za-z0-9_]+\.js)(?:\?v=[0-9A-Za-z.]+)?"><\/script>/g,m,r=[];
 while((m=re.exec(html))){var ruta=path.join(src,m[1]);r.push({nombre:m[1],ruta:ruta,texto:fs.readFileSync(ruta,'utf8').replace(/\r\n/g,'\n')})}
 if(!r.length)throw new Error('index.html no carga ningún src/js/*.js');
 return r}
// Quita el «init();» final de arranque.js y deja en su lugar `extra` (código que se ejecuta ya con todo definido).
function sinInit(ps,extra){
 var u=ps[ps.length-1],i=u.texto.lastIndexOf('\ninit();');
 if(i<0)throw new Error(u.nombre+': no encuentro el «init();» final');
 var c=ps.slice();c[c.length-1]={nombre:u.nombre,ruta:u.ruta,texto:u.texto.slice(0,i)+'\n'+(extra||'')+'\n'};return c}
module.exports={partes:partes,sinInit:sinInit};
