// Equipo (tabla), materiales, recetas, piezas sueltas, crafteo y venta. Parte de lo que antes era game.js; se carga como script normal (ámbito global), ver docs/ahorro_fichas.md.
var SLOTS=[["casco","Casco","🪖"],["peto","Peto","🥋"],["piernas","Piernas","👖"],["botas","Botas","🥾"],["guantes","Guantes","🧤"],["anillo1","Anillo","💍"],["anillo2","Anillo","💍"],["colgante","Colgante","📿"],["pendientes","Pendientes","✨"],["arma","Arma","🗡️"]],
 TN={arma:"Arma",casco:"Casco",peto:"Peto",piernas:"Piernas",botas:"Botas",guantes:"Guantes",anillo:"Anillo",colgante:"Colgante",pendientes:"Pendientes"},
 EQ={ /* plantilla id:[nombre,tipo,icono,rareza 0-4,nivel de armamento]; las stats de cada pieza real salen al azar (ver rollPiece) */
  capucha:["Capucha de tela","casco","🪖",0,5],casco_hierro:["Casco de hierro","casco","⛑️",1,10],
  peto_cuero:["Peto de cuero","peto","🥋",0,5],peto_hierro:["Peto de hierro","peto","🛡️",1,10],
  pant_cuero:["Pantalones de cuero","piernas","👖",0,5],pant_hierro:["Grebas de hierro","piernas","🦿",1,10],
  botas_cuero:["Botas de cuero","botas","🥾",0,5],botas_hierro:["Botas de hierro","botas","👢",1,10],
  guantes_cuero:["Guantes de cuero","guantes","🧤",0,5],guantes_hierro:["Guantes de hierro","guantes","🥊",1,10],
  anillo_cobre:["Anillo de cobre","anillo","💍",0,5],anillo_plata:["Anillo de plata","anillo","💍",2,32],
  colgante_cristal:["Colgante de cristal","colgante","📿",3,36],pend_jade:["Pendientes de jade","pendientes","✨",2,32],
  katana_ent:["Katana de entrenamiento","arma","🗡️",0,5],katana_hierro:["Katana de hierro","arma","🗡️",1,10],katana_colmillo:["Katana de colmillo","arma","🗡️",2,32],
  katana_alfa:["Katana del alfa","arma","⚔️",3,36],filo_bestia:["Rompecráneos","arma","⚔️",4,40],
  baston_ent:["Bastón de entrenamiento","arma","⚕️",0,5],baston_roble:["Bastón de roble","arma","⚕️",1,10],baston_colmillo:["Bastón de colmillo","arma","⚕️",2,32],
  peto_jabali_alfa:["Peto del Jabalí alfa","peto","🥋",3,36],yelmo_jabali_alfa:["Yelmo del Jabalí alfa","casco","🪖",3,36],
  grebas_clan:["Grebas del Clan","piernas","🦿",2,32],botas_clan:["Botas del Clan","botas","👢",2,32],guantes_clan:["Guantes del Clan","guantes","🧤",2,32],
  /* COMPLETAR AZULES Y MORADAS (2026-12-02, pedido del usuario): TODOS los tipos de pieza tienen una azul y una morada fabricables, para equiparse con lo azul antes de pasar a lo morado. */
  casco_clan:["Casco del Clan","casco","⛑️",2,32],peto_clan:["Peto del Clan","peto","🛡️",2,32],colgante_ambar:["Colgante de ámbar","colgante","📿",2,32],
  baston_alfa:["Bastón del alfa","arma","⚕️",3,36],baston_bestia:["Cetro de Demon","arma","⚕️",4,40],grebas_jabali_alfa:["Grebas del Jabalí alfa","piernas","🦿",3,36],botas_lobo_alfa:["Botas del Lobo alfa","botas","👢",3,36],guantes_lobo_alfa:["Guantes del Lobo alfa","guantes","🧤",3,36],anillo_onix:["Anillo de ónix","anillo","💍",3,36],pend_opalo:["Pendientes de ópalo","pendientes","✨",3,36]},
 invSel=null,invKey="",invLast={id:0,t:0},invPop="pt";
/* Equipo de las misiones de Orin: 6 escalones (nivel de armamento, rareza) × 9 huecos, generado aquí. EQ[id][5]=1 lo marca como pieza de misión (no se fabrica). Los dos últimos escalones (Nv 25 y 30) son AZULES: Orin acaba dando lo más cercano al nivel 30, que es el máximo de las azules (no se pueden subir más). Moradas y legendarias (nivel 31+) solo se fabrican. (Antes: 25 y 30 eran verdes; cambiado el 2026-11-30 porque el máximo verde es 20.) */
var QT=[[5,0],[10,0],[15,1],[20,1],[25,2],[30,2]],QTY=[["arma","Katana","🗡️"],["casco","Casco","🪖"],["peto","Peto","🥋"],["piernas","Pantalones","👖"],["botas","Botas","🥾"],["guantes","Guantes","🧤"],["anillo","Anillo","💍"],["colgante","Colgante","📿"],["pendientes","Pendientes","✨"]];
QT.forEach(function(t,i){QTY.forEach(function(y){EQ["q"+i+"_"+y[0]]=[y[1]+" del Errante",y[0],y[2],t[1],t[0],1]})});
/* ===== Materiales, drops y crafteo ===== */
/* MAT[id] = [nombre, icono, precio de venta, rareza 0-4, descripción]. Madera y mineral vienen del farmeo (S.mats.wood/ore); el resto, de los enemigos. */
var MAT={wood:["Madera","🪵",20,0,"Se consigue talando con el protagonista (Farmeo)."],ore:["Mineral","💎",24,0,"Se consigue minando con el protagonista (Farmeo)."],
 colmillo_lobo:["Colmillo de lobo","🦷",24,0,"Lo sueltan los lobos."],piel_lobo:["Piel de lobo","🟫",20,0,"Lo sueltan los lobos."],
 colmillo_jabali:["Colmillo de jabalí","🐗",28,0,"Lo sueltan los jabalíes."],cuero_jabali:["Cuero de jabalí","🟤",24,0,"Lo sueltan los jabalíes."],
 ala_murcielago:["Ala de murciélago","🦇",24,0,"La sueltan los murciélagos."],escama_serpiente:["Escama de serpiente","🐍",32,1,"La sueltan las serpientes."],
 seda_arana:["Seda de araña","🕸️",32,1,"La sueltan las arañas."],garra_oso:["Garra de oso","🐻",40,1,"La sueltan los osos."],
 gel_limo:["Gel de limo","🟢",20,0,"Lo sueltan los limos."],polvora:["Ceniza ardiente","🔥",32,1,"La sueltan los oscuros del Lobo."],ectoplasma:["Ectoplasma","👻",40,1,"Lo sueltan los oscuros del Lobo."],
 cinta_recluta:["Cinta de recluta","🎗️",24,0,"La sueltan los reclutas."],tela_camuflaje:["Tela de camuflaje","🥋",32,1,"La sueltan los shinobi musaäshi."],eslabon_cadena:["Eslabón de cadena","⛓️",32,1,"Lo sueltan los guerreros de la kusarigama."],
 piedra_mejora:["Piedra de Ascensión","🌠",0,2,"Piedra de mejora: se utiliza para mejorar el equipo. La sueltan todos los monstruos, pero en poca cantidad."],
 esquirla:["Esquirla arcana","🔷",0,2,"Fragmento de energía cristalizada."],
 plata:["Plata","🥈",40,2,"Metal noble. A veces sale al minar (Farmeo). Se refina con Mineral."],oro_m:["Oro","🥇",150,3,"Metal noble. A veces sale al minar con nivel de oficio 5+. Se refina con Plata."],platino:["Platino","🏅",600,4,"Metal legendario. A veces sale al minar con nivel de oficio 10+. Se refina con Oro."],
 roble:["Roble","🌳",36,2,"Madera noble. A veces sale al talar (Farmeo). Se refina con Madera."],ebano:["Ébano","🌑",130,3,"Madera noble. A veces sale al talar con nivel de oficio 5+. Se refina con Roble."],cerezo:["Cerezo sagrado","🌸",520,4,"Madera legendaria. A veces sale al talar con nivel de oficio 10+. Se refina con Ébano."],
 escama_serpiente_alfa:["Escama de la Serpiente alfa","🐲",500,3,"Muy rara. Solo la suelta la Serpiente alfa."],
 colmillo_alfa:["Colmillo del Lobo alfa","🌙",500,3,"Muy raro. Solo lo suelta el Lobo alfa."],colmillo_jabali_alfa:["Colmillo del Jabalí alfa","🐗",500,3,"Muy raro. Solo lo suelta el Jabalí alfa."],ala_murcielago_alfa:["Ala de murciélago alfa","🦇",500,3,"Muy rara. Solo la suelta el Murciélago alfa."],nucleo_bestia:["Núcleo de la Bestia","💠",1200,4,"Rarísimo. Solo lo suelta la Bestia invocada."],
 escama_dragon:["Joya del Carnicero","💎",600,3,"Épica. La suelta el Carnicero de Lunín."],
 acero_clan:["Acero del Clan","🔩",60,1,"Lo sueltan los enemigos del Clan Musaäshi (a partir de la etapa 31). Con 50 se funde un Sello del Clan."],sello_clan:["Sello del Clan","📜",2400,3,"Raro. Lo sueltan los jefes del Clan Musaäshi. También se funde con 50 de Acero del Clan."]},
 MATK=Object.keys(MAT),
 /* Drops por enemigo (clave = k de foeOf): [material, probabilidad por victoria]. n = normales, b = jefes. */
 MD={n:{0:[["gel_limo",.3]],1:[["ala_murcielago",.3]],2:[["colmillo_lobo",.3],["piel_lobo",.25]],5:[["colmillo_lobo",.3],["piel_lobo",.25]],11:[["polvora",.3],["ectoplasma",.25]],6:[["colmillo_jabali",.3],["cuero_jabali",.25]],7:[["escama_serpiente",.3]],8:[["seda_arana",.3]],9:[["garra_oso",.25]],10:[["cinta_recluta",.3]],3:[["tela_camuflaje",.3]],4:[["eslabon_cadena",.3]]},
  b:{0:[["escama_dragon",.05]],3:[["colmillo_alfa",.05],["colmillo_lobo",.6],["piel_lobo",.5]],5:[["colmillo_jabali_alfa",.05],["colmillo_jabali",.6],["cuero_jabali",.5]],4:[["nucleo_bestia",.04],["garra_oso",.5],["cuero_jabali",.5]],6:[["ala_murcielago_alfa",.05],["ala_murcielago",.6]],1:[["escama_serpiente_alfa",.05],["escama_serpiente",.6]]}}, /* jefe 6 = Murciélago alfa (etapa 35): Ala de murciélago alfa (material propio, 5 %, como los otros alfa) + alas normales */
 /* Drops extra SOLO en la zona 2 en adelante (enemigos de nivel > 30). Con ellos se fabrican las piezas azules, moradas y legendarias (nivel de armamento > 30). */
 ZD={n:[["acero_clan",.25]],b:[["acero_clan",.25],["sello_clan",.05]]}, /* 2026-12-04 (pedido del usuario): los jefes del Clan (también los alfa) sueltan TAMBIÉN Acero del Clan, igual que los normales (antes solo Sello); Sello bajado de 15 % a 5 %, igual que el objeto propio de cada alfa */
 /* Recetas: [pieza, {material:cantidad}] agrupadas por tipo. Craftear es instantáneo. */
 RCP=[]; /* las recetas están más abajo, junto a F30 */
/* PIEDRA DE MEJORA (2026-11-30): la sueltan TODOS los monstruos, poca cantidad: normales PDM_N por victoria, jefes PDM_B (10 %) y 1 segura SOLO la primera vez que vences a cada jefe (ver dropItems); antes siempre 1 y se farmeaba sin fin repitiendo un jefe. */
var PDM_N=.12,PDM_B=.2,PDM_I;
/* x2 el 2026-12-02 (antes 6 % y 10 %): con la curva nueva de piedras subir equipo era larguísimo */for(PDM_I=0;PDM_I<12;PDM_I++)MD.n[PDM_I]=(MD.n[PDM_I]||[]).concat([["piedra_mejora",PDM_N]]);
for(PDM_I=0;PDM_I<8;PDM_I++)MD.b[PDM_I]=(MD.b[PDM_I]||[]).concat([["piedra_mejora",PDM_B]]);
/* Equipo de crafteo de NIVEL 30 (verde) con materiales de la Selva (todo antes del Clan): para completar un set de nivel 30 con lo que no te dio Orin. Las azules, moradas y legendarias (nivel > 30) piden materiales del Clan. */
var F30=[["arma","Katana de la Selva","🗡️",{ore:30,colmillo_lobo:8,colmillo_jabali:6,colmillo_alfa:1}],["casco","Casco de la Selva","🪖",{ore:18,cuero_jabali:6,ala_murcielago:4}],["peto","Peto de la Selva","🥋",{ore:24,cuero_jabali:8,piel_lobo:8,escama_serpiente:4}],["piernas","Grebas de la Selva","🦿",{ore:20,cuero_jabali:6,piel_lobo:6,seda_arana:3}],["botas","Botas de la Selva","👢",{ore:16,piel_lobo:6,cuero_jabali:4,gel_limo:4}],["guantes","Guantes de la Selva","🧤",{ore:14,piel_lobo:5,cuero_jabali:4,seda_arana:3}],["anillo","Anillo de la Selva","💍",{ore:14,escama_serpiente:5,seda_arana:4,garra_oso:2}],["colgante","Colgante de la Selva","📿",{ore:20,escama_serpiente:4,garra_oso:4,colmillo_alfa:1}],["pendientes","Pendientes de la Selva","✨",{ore:14,ala_murcielago:6,garra_oso:3,gel_limo:4}]];
F30.forEach(function(f){EQ["f30_"+f[0]]=[f[1],f[0],f[2],1,30];RCP.push(["f30_"+f[0],f[3]])});
/* BASTONES (2026-12-02): armas de Lyra y de futuros personajes con bastón. Mismo hueco «arma», otra clase (`wcl`). */
/* MADERA EN LAS RECETAS (2026-12-01, pedido del usuario; antes la madera solo se vendía): mangos de las armas y armazón de la ropa. Las joyas (anillos, colgantes, pendientes) no llevan. */
/* LEGENDARIAS DEL PROTAGONISTA (2026-12-02, pedido del usuario: «para la etapa 50 el protagonista full legendario»; nombres PROVISIONALES puestos por Claude, el usuario los cambiará): las 8 piezas que faltaban (casco, peto, piernas, botas, guantes, anillo, colgante, pendientes); se hacen con Joya del Carnicero (jefe 40, 5 %), materiales de los jefes alfa, Acero y Sellos del Clan. Usan el icono de su tipo de pieza. */
EQ.yelmo_dragon=["Casco del viento blanco","casco","🪖",4,40];
EQ.coraza_dragon=["Coraza del viento blanco","peto","🛡️",4,40];
EQ.grebas_dragon=["Grebas del viento blanco","piernas","🦿",4,40];
EQ.botas_ala=["Botas del viento blanco","botas","👢",4,40];
EQ.guanteletes_dragon=["Puños del viento blanco","guantes","🧤",4,40];
EQ.anillo_caido=["Anillo del juramento","anillo","💍",4,40];
EQ.colgante_requiem=["Colgante del juramento","colgante","📿",4,40];
EQ.pend_sombra=["Pendiente de juramento","pendientes","✨",4,40];
/* RECETAS CON PERSONALIDAD (docs/equipo/recetas_plan.md): cada rareza tiene SU familia (no suma la anterior). Azul: Acero+Plata+Roble+botín del Clan; morada: Oro+Ébano+trofeo de alfa+Sello; legendaria: Platino+Cerezo+Joya/jefe+Sellos. */
RCP.push.apply(RCP,[
 ["baston_roble",{wood:20,ore:8}],
 ["katana_colmillo",{acero_clan:10,plata:4,roble:8,colmillo_lobo:8}],
 ["baston_colmillo",{acero_clan:8,plata:3,roble:12,colmillo_jabali:6}],
 ["casco_clan",{acero_clan:10,plata:4,roble:6,cinta_recluta:6}],
 ["peto_clan",{acero_clan:12,plata:5,roble:8,eslabon_cadena:8}],
 ["grebas_clan",{acero_clan:10,plata:4,roble:6,tela_camuflaje:6}],
 ["botas_clan",{acero_clan:10,plata:3,roble:6,tela_camuflaje:6}],
 ["guantes_clan",{acero_clan:10,plata:3,roble:6,eslabon_cadena:6}],
 ["anillo_plata",{acero_clan:6,plata:8,escama_serpiente:4}],
 ["colgante_ambar",{acero_clan:6,plata:6,gel_limo:6}],
 ["pend_jade",{acero_clan:6,plata:6,ala_murcielago:5}],
 ["katana_alfa",{colmillo_alfa:2,colmillo_lobo:10,oro_m:5,ebano:10,sello_clan:1}],
 ["baston_alfa",{ala_murcielago_alfa:1,colmillo_alfa:1,ala_murcielago:10,oro_m:4,ebano:15,sello_clan:1}],
 ["yelmo_jabali_alfa",{colmillo_jabali_alfa:1,cuero_jabali:8,oro_m:4,ebano:6,sello_clan:1}],
 ["peto_jabali_alfa",{colmillo_jabali_alfa:2,cuero_jabali:12,oro_m:6,ebano:8,sello_clan:1}],
 ["grebas_jabali_alfa",{colmillo_jabali_alfa:1,cuero_jabali:8,oro_m:4,ebano:6,sello_clan:1}],
 ["botas_lobo_alfa",{colmillo_alfa:1,piel_lobo:8,oro_m:4,ebano:6,sello_clan:1}],
 ["guantes_lobo_alfa",{colmillo_alfa:1,piel_lobo:6,oro_m:4,ebano:6,sello_clan:1}],
 ["anillo_onix",{colmillo_alfa:1,escama_serpiente:6,oro_m:6,sello_clan:1}],
 ["colgante_cristal",{nucleo_bestia:1,seda_arana:6,oro_m:5,sello_clan:1}],
 ["pend_opalo",{ala_murcielago_alfa:1,ala_murcielago:6,oro_m:5,sello_clan:1}],
 ["filo_bestia",{platino:12,cerezo:15,nucleo_bestia:2,garra_oso:20,sello_clan:3}],
 ["baston_bestia",{platino:8,cerezo:25,nucleo_bestia:2,ala_murcielago_alfa:2,ala_murcielago:25,sello_clan:3}],
 ["yelmo_dragon",{platino:10,cerezo:10,escama_dragon:2,cinta_recluta:25,sello_clan:2}],
 ["coraza_dragon",{platino:14,cerezo:12,escama_dragon:3,colmillo_jabali_alfa:2,eslabon_cadena:30,sello_clan:3}],
 ["grebas_dragon",{platino:10,cerezo:10,escama_dragon:2,tela_camuflaje:25,sello_clan:2}],
 ["botas_ala",{platino:8,cerezo:10,escama_dragon:2,ala_murcielago_alfa:1,tela_camuflaje:20,sello_clan:2}],
 ["guanteletes_dragon",{platino:10,cerezo:8,escama_dragon:2,colmillo_alfa:1,eslabon_cadena:20,sello_clan:2}],
 ["anillo_caido",{platino:8,escama_dragon:1,escama_serpiente_alfa:1,escama_serpiente:25,sello_clan:2}],
 ["colgante_requiem",{platino:6,oro_m:10,escama_dragon:1,nucleo_bestia:1,gel_limo:25,sello_clan:2}],
 ["pend_sombra",{platino:6,plata:15,escama_dragon:1,escama_serpiente_alfa:1,seda_arana:25,sello_clan:2}]]);
var WOODC={f30_arma:12,f30_casco:6,f30_peto:6,f30_piernas:6,f30_botas:6,f30_guantes:6}; /* solo las verdes; las demás llevan su madera noble en la receta */
RCP.forEach(function(r){if(WOODC[r[0]])r[1].wood=WOODC[r[0]]});
/* Sustituir emojis por iconos propios en los datos (solo si hay icono) */
(function(){
 var M={wood:"wood",ore:"ore",colmillo_lobo:"fang_wolf",piel_lobo:"pelt_wolf",colmillo_jabali:"fang_boar",cuero_jabali:"hide_boar",ala_murcielago:"wing_bat",escama_serpiente:"scale_snake",seda_arana:"silk_spider",garra_oso:"claw_bear",gel_limo:"gel_slime",polvora:"ash",ectoplasma:"ecto",piedra_mejora:"ascstone",esquirla:"shard",colmillo_alfa:"fang_alpha",colmillo_jabali_alfa:"fang_boar_alpha",nucleo_bestia:"core_beast",escama_dragon:"scale_dragon",ala_murcielago_alfa:"wing_bat_alpha",acero_clan:"steel_clan",sello_clan:"seal_clan"};
 Object.keys(M).forEach(function(k){if(MAT[k])MAT[k][1]=ic(M[k])||MAT[k][1]});
 var G={escudo:"shield",relampago:"lightning",hielo:"ice",foco:"focus",prisa:"haste",reflejos:"reflect",cura:"cure"}; /* reflejos: icono nuevo de la hoja 4 (2026-12-05; el de la hoja 2 era una bota) */
 Object.keys(G).forEach(function(k){if(MG[k])MG[k].ic=ic(G[k])||MG[k].ic});
 var T={arma:"eq_weapon",casco:"eq_helm",peto:"eq_chest",piernas:"eq_legs",botas:"eq_boots",guantes:"eq_gloves",anillo:"eq_ring",colgante:"eq_pendant",pendientes:"eq_earrings"};
 Object.keys(EQ).forEach(function(k){var i=ic(/^baston_/.test(k)?"eq_staff":T[EQ[k][1]]);if(i)EQ[k][2]=i}); /* los bastones usan su propio icono (hoja 4, 2026-12-05); antes: emoji ⚕️ provisional */
 SLOTS.forEach(function(d){var i=ic(T[d[0].replace(/\d/,"")]);if(i)d[2]=i});})();
/* NIVEL MÁXIMO POR RAREZA (orden del usuario, 2026-11-30): RLV[rareza]=[mínimo,máximo]. Blanca 1-10, verde 11-20, azul 21-30, morada 31-40, legendaria 41-50. Las piezas que se fabrican (o vienen de una recompensa fija) nacen en el MÍNIMO de su rareza y luego subirán hasta el máximo (sistema de subida: PENDIENTE). Las demás se quedan dentro del rango. CRAFTED = ids fabricables/de recompensa fija: no salen como botín al azar de las misiones. */
var RLV=[[1,10],[11,20],[21,30],[31,40],[41,50]],CRAFTED={};
RCP.forEach(function(r){CRAFTED[r[0]]=1});
QS.forEach(function(q){if(q.rw)q.rw.forEach(function(id){CRAFTED[id]=1})});
Object.keys(EQ).forEach(function(k){var e=EQ[k],r=RLV[e[3]];e[4]=!e[5]&&CRAFTED[k]?r[0]:Math.min(r[1],Math.max(r[0],e[4]))});
/* PIEZAS SUELTAS POR LOS ENEMIGOS (2026-12-04, pedido del usuario: «para que no todo tenga que ser crafteado y poder romper las que no quiera y sacar más piedras»). Probabilidad POR VICTORIA `PZD[zona]` = [rareza, prob.]: Selva (etapas 1-30) verde .3 % y azul .06 %; Clan (31+) morada .05 %; jefes ×`PZB`=5. Solo cuando ya se ha abierto el equipo (`S.unl.eqp`, que abre la primera misión de Orin). Nacen en el NIVEL MÍNIMO de su rareza (como las fabricadas) con plantillas genéricas `dr<rareza>_<tipo>` / `baston_dr<rareza>` (EQ[id][5]=2: no entran en el sorteo de recompensas de misiones). Combate: `pzDrops`; sin conexión: `pzBulk` (dentro de `matBulk`). Simulador: `PZD`/`PZB` en prog.js. */
var PZD={0:[[1,.003],[2,.0006]],1:[[1,.003],[2,.0006],[3,.0005]]},PZB=2,PZN=0,PZT=[["arma","Katana","🗡️","f"],["baston","Bastón","⚕️","m"],["casco","Casco","🪖","m"],["peto","Peto","🥋","m"],["piernas","Pantalones","👖","mp"],["botas","Botas","🥾","fp"],["guantes","Guantes","🧤","mp"],["anillo","Anillo","💍","m"],["colgante","Colgante","📿","m"],["pendientes","Pendientes","✨","mp"]],PZA={1:"reforzad",2:"templad"};
[1,2,3].forEach(function(r){PZT.forEach(function(t){var g=t[3],ad=r===3?"excelente"+(g.length>1?"s":""):PZA[r]+(g==="f"?"a":g==="m"?"o":g==="fp"?"as":"os");EQ[(t[0]==="baston"?"baston_dr"+r:"dr"+r+"_"+t[0])]=[t[1]+" "+ad,t[0]==="baston"?"arma":t[0],t[2],r,RLV[r][0],2]})});
function pzId(r){var t=PZT[Math.floor(Math.random()*PZT.length)][0];return t==="baston"?"baston_dr"+r:"dr"+r+"_"+t}
function pzDrops(b){var o=[];if(!S.unl.eqp)return o;(PZD[zoneIx(S.stage)]||[]).forEach(function(d){if(Math.random()<d[1]*(b?PZB:1)*SH())o.push(pzId(d[0]))});return o}
function pzBulk(k,b,mul){if(!S.unl.eqp)return 0;var n=0;(PZD[zoneIx(S.stage)]||[]).forEach(function(d){var p=d[1]*(b?PZB:1)*(mul||1),c=0,i;if(k<=60){for(i=0;i<k;i++)if(Math.random()<p)c++}else c=Math.max(0,Math.round(k*p+Math.sqrt(k*p*(1-p))*gauss()));for(i=0;i<c;i++){S.bag.push(rollPiece(pzId(d[0]),RLV[d[0]][0]));n++}});PZN+=n;return n}
/* Qué enemigo corresponde a cada mascota para mostrar su botín (solo se enseña cuando la mascota está desbloqueada). AL AÑADIR UNA MASCOTA NUEVA: añadir aquí su [tipo, k] (n = normal, b = jefe). */
/* Materiales quitados del juego: al cargar la partida se pagan en ryo (precio de venta × cantidad). `RFMSG` = aviso corto que se enseña al arrancar. */
var MATOUT={nucleo_golem:600,tentaculo:600},RFMSG="";
function matRefund(){var g=0;Object.keys(MATOUT).forEach(function(k){var q=Math.floor(+S.mats[k])||0;g+=q*MATOUT[k];delete S.mats[k]});if(g>0){S.gil+=g;RFMSG="Ya no existen el Núcleo de gólem ni el Tentáculo de kraken: te pagamos "+fmt(g)+" ryo por los que tenías."}}
var PETDROP={lobo:["n",5],jabali:["n",6],alfa:["b",3],murcielago:["n",1],serpiente:["n",7],jabali_alfa:["b",5],bestia:["b",4],arana:["n",8],oso:["n",9],murcielago_alfa:["b",6],serpiente_alfa:["b",1],limo:["n",0],recluta:["n",10],shinobi:["n",3],kusarigama:["n",4],carnicero:["b",0],erik:["b",2]};
function petStatTxt(k){var pd=PETDROP[k];if(!pd)return"";var b=pd[0]==="b",f={b:b,k:pd[1],v:false},c=b?FDEF_B[f.k]:FDEF_N[f.k],v=foeVelOf(f),lv=Math.max(1,lvOfStage(S.best||0)),lb=c>=1.2?"alta":c>=.6?"media":"baja";
 return '<div class="dim">Estadísticas del enemigo: 🛡️ defensa <b>'+lb+'</b> (a Nv '+lv+': '+fmt(foeDefAt(f,lv))+' puntos; sube con su nivel) · ⚡ velocidad <b>'+Math.round(v)+'</b> ('+(v>=104?"rápido":v<=96?"lento":"normal")+')</div>'}
function petDropTxt(k){var pd=PETDROP[k],l=pd&&MD[pd[0]][pd[1]];if(!l||!l.length)return"";return '<div class="dim">Botín al derrotarlo: '+l.map(function(d){return MAT[d[0]][1]+' '+MAT[d[0]][0]+' <b>'+(Math.round(d[1]*1000)/10)+'%</b>'}).join(' · ')+'</div>'}
function matDrops(f){if(f.v)return[];var l=(f.b?MD.b:MD.n)[f.k]||[];return zoneIx(S.stage)>=1?l.concat(f.b?ZD.b:ZD.n):l}
/* SUERTE GARANTIZADA (solo en combate a mano, NO en el AFK; docs/equipo/recetas_plan.md): material con probabilidad base < PITY_P: cada intento sin él suma PITY_ST a su probabilidad; al caer vuelve a 0. Estado `S.bpity={material:fallos}` (S.pity ya es el de las invocaciones). */
var PITY_P=.1,PITY_ST=.01,PITY_MAX=.3; /* tope = probabilidad de un drop normal (30 %) */
function matRoll(id,base,mul){var f=0,hit;if(base<PITY_P){f=S.bpity[id]||0;hit=Math.random()<Math.min(PITY_MAX,base*mul+PITY_ST*f);if(hit)delete S.bpity[id];else S.bpity[id]=f+1;return hit}return Math.random()<base*mul}
function gauss(){return Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random())}
/* Drops de k victorias seguidas (para el AFK): binomial exacta si son pocas, aproximación normal si son muchas */
function matBulk(k){var o={},g=grpOf(S.stage),f=foeOf(S.stage),m=g.length,pm=m?GRPD[m-1]:1; /* con grupo (2026-12-05): se tira el botín de CADA enemigo del grupo (su tipo) con probabilidad ×GRPD, y las piezas sueltas ×GRPR; antes solo el del tipo de la etapa */
 pzBulk(k,f.b,m?GRPR[m-1]:1);(m?g:[f.k]).forEach(function(kk){matDrops(m?grpFoe(f,kk):f).forEach(function(d){var n=0,i,p=d[1]*pm;if(k<=60){for(i=0;i<k;i++)if(Math.random()<p)n++}else n=Math.max(0,Math.round(k*p+Math.sqrt(k*p*(1-p))*gauss()));if(n>0){S.mats[d[0]]=(S.mats[d[0]]||0)+n;o[d[0]]=(o[d[0]]||0)+n}})});return o}
/* Mascotas en AFK con grupo: una victoria por cada enemigo de su tipo (2026-12-05) */
function petKillG(k){var g=grpOf(S.stage),c={};if(!g.length)return petKill(k);g.forEach(function(kk){c[kk]=(c[kk]||0)+1});Object.keys(c).forEach(function(kk){petKill(k*c[kk],grpFoe(foeOf(S.stage),+kk))})}
function matTxt(o){return Object.keys(o).map(function(k){return MAT[k][0]+" ×"+o[k]}).join(", ")}
function canCraft(c){return Object.keys(c).every(function(m){return (S.mats[m]||0)>=c[m]})}
function craft(id){var rc=RCP.filter(function(x){return x[0]===id})[0];if(!rc||!canCraft(rc[1]))return;
 Object.keys(rc[1]).forEach(function(m){S.mats[m]-=rc[1][m]});var np=rollPiece(id);S.bag.push(np);dirty=true;save();log("Fabricas: "+EQ[id][0]+" ("+eqStat(np)+"). Guardada en la Mochila.");QS.forEach(function(q){if(q.kind==="craft"&&q.item===id&&qs(q).st===1){qs(q).st=2;log("¡Misión «"+q.n+"» cumplida! Vuelve con "+NPCS[q.npc].n+".")}});crKey="";render()}
/* VENTA DE MATERIALES (2026-12-01, pedido del usuario): se vende en CUALQUIER tienda con vendedor (hoy la de Daren: NPCs → Daren → Tienda, y la de Orin: su ventana → «Vender»), eligiendo cuántos (antes: botones «Vender 1» y «Vender todo» en la ficha del material de la Mochila, quitados). `sellQ[id]` = cantidad elegida de cada material. DINERO DEL COMERCIANTE (mecánica pedida por el usuario): cada comerciante `MER[id]` solo puede pagarte hasta `max` ryo; lo que paga se descuenta y la caja se RELLENA ENTERA cada día a medianoche (reloj anti-trampa `incDay`; antes se recuperaba poco a poco en 30 min, cambiado por pedido del usuario). Si no le alcanza, solo te compra lo que pueda pagar y hay que esperar al día siguiente. Estado: `S.mer[id]={c:ryo,d:día}` (sin entrada o de otro día = lleno). */
var MER={daren:{n:"Daren",max:20000},orin:{n:"Orin",max:10000}},sellQ={},sellKey="";
function merCash(id){var m=MER[id],o=S.mer&&S.mer[id];if(!o||o.d!==incDay())return m.max;return Math.min(m.max,o.c)}
function merSpend(id,g){S.mer=S.mer||{};S.mer[id]={c:Math.max(0,merCash(id)-g),d:incDay()}}
function merHead(id){var m=MER[id],c=Math.floor(merCash(id));return '<div class="mer" data-mh="'+id+'"><div class="dim">💰 '+m.n+' puede pagarte <b>'+fmt(c)+'</b> / '+fmt(m.max)+' ryo'+(c<m.max?' · se renueva a medianoche':'')+'</div><div class="bar"><i style="width:'+Math.round(c/m.max*100)+'%;background:var(--gold)"></i></div></div>'}
function sellMax(k,mer){return Math.max(0,Math.min(S.mats[k]||0,Math.floor(merCash(mer)/MAT[k][2])))}
function sellQty(k,mer){return Math.max(1,Math.min(Math.max(1,sellMax(k,mer)),Math.floor(sellQ[k])||1))}
function sellBtnTxt(k,mer){if(sellMax(k,mer)<1)return"Sin ryo para comprarte";var q=sellQty(k,mer);return"Vender ×"+q+" · "+fmt(q*MAT[k][2])+" ryo"}
function sellMat(id,q,mer){var mx=sellMax(id,mer);if(!MAT[id]||!(MAT[id][2]>0))return"";if(mx<1)return MER[mer].n+" no tiene ryo para comprarte ahora. Vuelve más tarde.";q=Math.max(1,Math.min(mx,Math.floor(+q)||1));var g=MAT[id][2]*q;S.mats[id]-=q;S.gil+=g;merSpend(mer,g);dirty=true;save();var msg="Vendes "+q+" × "+MAT[id][0]+" por "+fmt(g)+" ryo.";log(msg);invKey="";sellKey="";crKey="";render();return msg}
function sellList(){return Object.keys(S.mats).filter(function(k){return MAT[k]&&MAT[k][2]>0&&(S.mats[k]||0)>0&&k!=="piedra_mejora"})}
function sellRow(k,mer){var m=MAT[k],n=S.mats[k],mx=sellMax(k,mer);sellQ[k]=sellQty(k,mer);
 return '<div class="up sl" data-sm="'+k+'" data-mer="'+mer+'"><div><div style="color:var(--r'+m[3]+')">'+m[1]+' <b>'+m[0]+'</b> <span class="dim">tienes '+n+' · '+m[2]+' ryo cada uno</span></div></div><div class="sumrow sq"><button class="btn" data-sq="-10">−10</button><button class="btn" data-sq="-1">−1</button><input type="number" inputmode="numeric" min="1" max="'+n+'" value="'+sellQ[k]+'" data-sin="'+k+'" aria-label="Cantidad a vender"><button class="btn" data-sq="1">+1</button><button class="btn" data-sq="10">+10</button><button class="btn" data-sq="max">Todo</button></div><button class="btn sb" data-ss="'+k+'"'+(mx<1?" disabled":"")+'>'+sellBtnTxt(k,mer)+'</button></div>'}
function sellRows(mer){var l=sellList();return l.length?l.map(function(k){return sellRow(k,mer)}).join(""):'<div class="dim">No tienes materiales que vender.</div>'}
function updSell(){
 var c=$("shops");if(!c||$("npcshop").hidden)return;
 var l=sellList(),key=JSON.stringify(l.map(function(k){return[k,S.mats[k]]}));
 if(key!==sellKey){sellKey=key;c.innerHTML=merHead("daren")+sellRows("daren");return}
 var h=c.querySelector(".mer");if(h)h.outerHTML=merHead("daren");[].forEach.call(c.querySelectorAll("[data-sm]"),function(r){sellRowUpd(r,false)})}
function sellRowUpd(r,setInput){var k=r.dataset.sm,mer=r.dataset.mer;if(setInput)r.querySelector("input").value=sellQty(k,mer);var b=r.querySelector(".sb");b.textContent=sellBtnTxt(k,mer);b.disabled=sellMax(k,mer)<1}
function sellClick(e){
 var q=e.target.closest("button[data-sq]"),s=e.target.closest("button[data-ss]"),r=e.target.closest("[data-sm]");if(!r)return"";var k=r.dataset.sm,mer=r.dataset.mer;
 if(q){var mx=Math.max(1,sellMax(k,mer)),v=q.dataset.sq==="max"?mx:sellQty(k,mer)+(+q.dataset.sq);sellQ[k]=Math.max(1,Math.min(mx,v));sellRowUpd(r,true);return""}
 if(s)return sellMat(k,sellQty(k,mer),mer);return""}
function sellInput(e){var i=e.target.closest("input[data-sin]");if(!i)return;var r=i.closest("[data-sm]"),k=i.dataset.sin,v=Math.floor(+i.value);if(v>0)sellQ[k]=Math.min(Math.max(1,sellMax(k,r.dataset.mer)),v);sellRowUpd(r,false)}
var crKey="",crCat="arma",crSub="arma",crOpen="",crInfo="",crHelp=false,
 CRC=[["arma","Armas",ic("eq_weapon")||"🗡️",[["arma","Espadas"],["baston","Bastones"]]],["ropa","Ropa",ic("eq_chest")||"🥋",[["casco","Casco"],["peto","Peto"],["piernas","Piernas"],["botas","Botas"],["guantes","Guantes"]]],["joy","Joyería",ic("eq_ring")||"💍",[["anillo","Anillos"],["colgante","Colgantes"],["pendientes","Pendientes"]]]];
function crAny(types){return RCP.some(function(rc){return types.indexOf(tk(rc[0]))>-1&&canCraft(rc[1])})}
function crHave(id){return S.bag.filter(function(p){return p.t===id}).length+Object.keys(S.eq).filter(function(k){return S.eq[k].t===id}).length}
function crOv(on){var o=$("crov");if(!on){if(o)o.remove();return null}
 if(!o){o=document.createElement("div");o.id="crov";o.className="ovl";o.addEventListener("click",function(e){if(e.target===o){crOpen="";crInfo="";crKey="";render();return}crClick(e)});document.body.appendChild(o)}return o}
/* Ficha de una receta: materiales como casillas «tengo/necesito», acciones y Fabricar; ✕ arriba (docs/interfaz/mejoras_ui.md) */
function crFicha(id){var e=EQ[id],rc=RCP.filter(function(x){return x[0]===id})[0],cost=rc[1],ok=canCraft(cost),have=crHave(id),inf=crInfo===id;
 return '<div class="win long" style="--c:var(--r'+e[3]+')"><button class="xcl" data-cx="1" aria-label="Cerrar">✕</button><h2><span class="ci">'+e[2]+'</span> <span style="color:var(--r'+e[3]+')">'+e[0]+'</span></h2>'
  +'<p class="dim" style="text-align:center">'+RN[e[3]]+(have?' · tienes ×'+have:'')+'</p><div class="stx">'+tplTxt(id)+'</div>'
  +'<h3>Materiales</h3><div class="crmg">'+Object.keys(cost).map(function(m){var q=S.mats[m]||0;return '<div class="crmc '+(q>=cost[m]?"ok":"no")+'">'+(ic(m)||MAT[m][1])+'<b>'+q+'/'+cost[m]+'</b><small>'+MAT[m][0]+'</small></div>'}).join("")+'</div>'
  +(crRefine(cost)?'<div class="sumrow" style="justify-content:center">'+crRefine(cost)+'</div>':'')
  +(crShort(cost,"wood")||crShort(cost,"ore")?'<div class="sumrow" style="justify-content:center">'+(crShort(cost,"wood")?'<button class="btn" data-go="farm">🪓 Ir a talar</button>':'')+(crShort(cost,"ore")?'<button class="btn" data-go="farm">⛏ Ir a minar</button>':'')+'</div>':'')
  +((S.mats.sello_clan||0)<(cost.sello_clan||0)?'<div class="sumrow" style="justify-content:center"><button class="btn" data-sf="1"'+((S.mats.acero_clan||0)>=SFUSE?"":" disabled")+'>📜 Fundir '+SFUSE+' acero → 1 sello ('+(S.mats.acero_clan||0)+'/'+SFUSE+')</button></div>':'')
  +'<button class="btn crfab" data-c="'+id+'"'+(ok?"":" disabled")+'>Fabricar</button>'
  +'<h3 class="stt" data-ci="'+id+'">'+(inf?"▾ ":"▸ ")+'Stats al azar: probabilidades</h3>'+(inf?'<div class="crp">'+probTxt(id)+'</div>':'')+'</div>'}
function crClick(e){var t=e.target.closest("[data-ct]"),u=e.target.closest("[data-cs]"),b=e.target.closest("button[data-c]"),o=e.target.closest("[data-co]"),f=e.target.closest("[data-ci]"),gf=e.target.closest("button[data-go]"),sf=e.target.closest("button[data-sf]"),rf=e.target.closest("button[data-rf]"),x=e.target.closest("[data-cx]"),hp=e.target.closest("[data-ch]");
 if(rf){if(!rf.disabled)refine(rf.dataset.rf,+rf.dataset.n)}else if(sf){if(!sf.disabled)sealFuse(false)}else if(gf){crOpen="";crKey="";render();goPanel(gf.dataset.go)}
 else if(x){crOpen="";crInfo="";crKey="";render()}else if(o){crOpen=o.dataset.co;crKey="";render()}else if(f){crInfo=crInfo===f.dataset.ci?"":f.dataset.ci;crKey="";render()}
 else if(hp){crHelp=!crHelp;crKey="";render()}else if(t){crCat=t.dataset.ct;crSub="";crKey="";render()}else if(u){crSub=u.dataset.cs;crKey="";render()}else if(b&&!b.disabled)craft(b.dataset.c)}
function renderCraft(){
 var pc=$("p-craft");if(pc.hidden){crOv(false);return}
 var key=JSON.stringify([S.mats,S.bag,S.eq,S.eqc,crCat,crSub,crOpen,crInfo,crHelp]);if(key===crKey)return;crKey=key;
 var cat=CRC.filter(function(c){return c[0]===crCat})[0]||CRC[0];if(!cat[3].some(function(x){return x[0]===crSub}))crSub=cat[3][0][0];
 var h='<p class="dim">Toca una pieza para ver lo que cuesta y fabricarla. <b class="crd">●</b> = ya puedes fabricarla. <span class="crhb" data-ch="1">'+(crHelp?"▾":"▸")+' ℹ️ Cómo funciona</span></p>'
  +(crHelp?'<div class="stx">Los materiales de enemigos caen al azar al ganar (también en AFK); los de jefes son raros. Lo que sobre se vende a Daren (NPCs) u Orin. Lo fabricado va a la pestaña Mochila.</div>':"");
 h+='<div class="crtabs">'+CRC.map(function(c){var ty=[];c[3].forEach(function(x){ty.push(x[0])});return '<button class="crtab'+(c[0]===cat[0]?" on":"")+'" data-ct="'+c[0]+'"><span class="ci">'+c[2]+'</span><span>'+c[1]+(crAny(ty)?' <b class="crd">●</b>':'')+'</span></button>'}).join("")+'</div>';
 if(cat[3].length>1)h+='<div class="crsubs">'+cat[3].map(function(x){return '<button class="crsub'+(x[0]===crSub?" on":"")+'" data-cs="'+x[0]+'">'+x[1]+(crAny([x[0]])?' <b class="crd">●</b>':'')+'</button>'}).join("")+'</div>';
 var n=0,g="";
 RCP.slice().sort(function(a,b){return EQ[a[0]][4]-EQ[b[0]][4]||EQ[a[0]][3]-EQ[b[0]][3]}).forEach(function(rc){var id=rc[0],e=EQ[id];if(tk(id)!==crSub)return;n++;var hv=crHave(id);
  g+='<button class="crq" data-co="'+id+'" style="--c:var(--r'+e[3]+')">'+(canCraft(rc[1])?'<b class="crd crdq">●</b>':'')+(hv?'<span class="crn">×'+hv+'</span>':'')+'<span class="ci">'+e[2]+'</span><span class="crnm">'+e[0]+'</span><small>Nv '+e[4]+'</small></button>'});
 h+=n?'<div class="crg">'+g+'</div>':'<p class="dim">Aún no hay recetas aquí.</p>';
 $("crb").innerHTML=h;
 var rcOk=crOpen&&RCP.some(function(x){return x[0]===crOpen}),ov=crOv(!!rcOk);if(ov)ov.innerHTML=crFicha(crOpen)
}

