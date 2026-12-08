/* Carruseles de la semana 1 (10-15 dic): arma los spec.json con las capturas de capturas_semana1.js y llama a carrusel.js.
   Uso: NODE_PATH=$(npm root -g) node tools/redes/carruseles_semana1.js   (salida: src/redes/<dia>_c_N.jpg) */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const TMP=process.env.REDES_TMP||'/tmp/redes_tmp',C=n=>path.join(TMP,'caps',n+'.png'),OUT=path.join(__dirname,'../../src/redes');
const LOGO=path.join(__dirname,'../../src/assets/img/logo_sombra_requiem.webp'),CTA='Juega gratis · enlace en la bio';
const S={
 jue10:[['Elige a tus héroes','Kuro, Lyra, Valerius… hasta 3 peleando a la vez.','cartas'],
  ['Pelea','Los ataques salen solos. Tú decides cuándo usar habilidades.','selva'],
  ['Consigue botín','Piezas de equipo con rarezas y bonus.','mochila'],
  ['Mejora','Sube de nivel y refuerza ataque, vida y defensa.','stats'],
  ['Repite','Avanza de etapa, vuelve más fuerte… y gratis, en el navegador.','clan']],
 vie11:[['Combate','Por turnos, con ataques que salen solos y críticos al toque.','selva'],
  ['Clan','Zonas nuevas con enemigos y jefes cada vez más duros.','clan'],
  ['Taller','Fabrica armas, ropa y joyería con lo que consigues.','taller'],
  ['Mascotas','Los enemigos que derrotas se pueden tener de mascota.','mascotas'],
  ['Arena','Pon a prueba a tu equipo contra el de otros jugadores.',null]],
 sab12:[['Kuro','Tajo sangrante, Estocada venenosa y Sombras.','sk0'],
  ['Lyra la celestial','Bendición, Provocar, Luz sanadora…','sk1'],
  ['Valerius','Ataque final, Espada sísmica, Golpe quebrantador.','sk2'],
  ['Un árbol por héroe','Desbloquea nodos y haz a cada uno a tu manera.','arbol'],
  ['¿Con quién empiezas?','Cuéntanoslo en los comentarios.',null]],
 dom13:[['Yuga','Un mundo de fantasía oscura nacido de una novela.',LOGO,'contain',false],
  ['La Selva de los Antiguos','Lobos, jabalíes y algo que susurra entre los árboles.','selva'],
  ['El Clan Musaäshi','Guerreros de blanco, silenciosos y letales.','clan'],
  ['Y al fondo…','Una Bestia que nadie quiere despertar.','bestia'],
  ['Una historia, tres clanes','Musaäshi, demonios y Dega. ¿De cuál serás?',null]],
 lun14:[['El botín','Cada pieza tiene rareza y nivel propios.','mochila'],
  ['Rarezas','De poco común a legendario: fabrícalas en el taller.','taller'],
  ['Más poder','Con el set legendario, los números se disparan.','stats'],
  ['Tu grupo','Tres héroes, cada uno con su equipo.','cartas'],
  ['Fabrica · equipa · repite','Gratis, sin instalar.',null]],
 mar15:[['Magias','Se equipan con gemas: 2 por héroe.','magias'],
  ['Relámpago','Un rayo que ignora la defensa del enemigo.','magiamenu'],
  ['Úsalas en combate','Cura, Escudo de luz, Hielo, Foco, Prisa…','bestia'],
  ['¿Cuál es tu favorita?','Dínoslo en los comentarios.',null]]
};
fs.mkdirSync(OUT,{recursive:true});
for(const d of Object.keys(S)){const spec={salida:OUT,prefijo:d+'_c',pie:CTA,laminas:S[d].map(l=>({titulo:l[0],texto:l[1],imagen:l[2]?(l[2].includes('/')?l[2]:C(l[2])):undefined,ajuste:l[3],pixel:l[4]}))};
 const f=path.join(TMP,d+'_spec.json');fs.writeFileSync(f,JSON.stringify(spec));execFileSync('node',[path.join(__dirname,'carrusel.js'),f],{stdio:'inherit'})}
