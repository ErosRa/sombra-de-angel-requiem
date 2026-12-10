# Equipo: materiales, taller y dinero

Léelo al tocar materiales, drops, recetas, venta, límites diarios o destruir equipo.

- Material nuevo `colmillo_jabali_alfa` (jefe de la etapa 20, 5 %): ahora lo piden el Peto del Jabalí alfa (2) y el Yelmo del Jabalí alfa (1), ver más abajo;
  ver `docs/arte/jefes.md` («JABALÍ ALFA HECHO»).
- MATERIALES, DROPS Y TALLER (fase 1-2 del crafteo): `MAT` = materiales (`S.mats`; madera/mineral del farmeo + drops de enemigos),
  `MD` = drops por enemigo (`n` normales / `b` jefes, por `k` de `foeOf`; probabilidad por victoria: comunes ~25-30 %, jefes raros 4-5 %, jefes alfa/Bestia colmillo_alfa 5 % y nucleo_bestia 4 %),
  `matDrops(f)`, `matBulk(k)` (drops del AFK), `dropItems()` los tira en cada victoria.
  `RCP` = recetas del Taller (pestaña `p-craft`, `renderCraft`, `craft(id)`): instantáneo, la pieza va a `S.bag`.
  Mochila → Materiales: el grupo «Recolección» incluye madera, mineral, esquirla y todos los nobles de `NOB` (los nobles solo si tienes alguno; `nobKeys`, `matGroups`).
  Taller: texto de arriba en una línea y ayuda plegable «Más información» (`crHelp`).
  El Taller se divide en pestañas (`CRC`: Armas / Ropa / Joyería) y subpestañas (Ropa: casco, peto, piernas, botas, guantes; Joyería: anillos, colgantes, pendientes; Armas: solo «Arma principal», sin subapartados todavía), con un punto verde ● si hay algo fabricable.
  Nuevo hueco de equipo «arma» (`SLOTS`, `.sl-arma`) con 5 katanas (entrenamiento, hierro, colmillo, alfa, Rompecráneos).
  El botín de cada enemigo es SECRETO: solo se enseña, con las probabilidades exactas, en la ficha de su mascota cuando la tiene desbloqueada (`PETDROP` + `petDropTxt`; al añadir una mascota nueva, apuntar aquí su enemigo). La ficha (`petInfo`, ventana propia con ✕ arriba y cierre pulsando fuera) enseña el botín en casillas con icono y % (`petLootH`): materiales, objetos de uso (`DROPS`, ×3 en jefes) y piezas de equipo (`PZD` de su zona, ×`PZB` en jefes); tocar una casilla escribe su nombre.
  Los enemigos sin mascota (murciélago, serpiente, etc.) siguen ocultos.
  Vender materiales sobrantes: Mochila → Materiales → tocar material → «Vender 1» o «Vender todo» (`sellMat`).
  DECISIONES DEL USUARIO: equipo solo del protagonista; crafteo instantáneo;
  drops con probabilidad (también en jefes) y recetas que piden pocas unidades de lo raro;
  elementos AÚN NO.
  PRÓXIMAS FASES: mejoras +1..+5 de las armas, ramas de evolución (más adelante elementos, jefes ocultos y mazmorras aparcadas).
  Los iconos de los materiales son emoji provisionales.
- MADERA EN LAS RECETAS VERDES: `WOODC` añade `wood` solo a las 6 verdes de la Selva con madera (katana 12; casco, peto, grebas, botas y guantes 6 cada uno).
  Las azules, moradas y legendarias llevan su madera NOBLE dentro de la receta (ver «METALES Y MADERAS NOBLES»). Las joyas azules y moradas no llevan madera.
  QoL: en una receta abierta, si falta madera, mineral o un noble de ese oficio salen «🪓 Ir a talar» / «⛏ Ir a minar» (`data-go`, `crShort`).
- ACERO DEL CLAN TAMBIÉN DE LOS JEFES (pedido del usuario): `ZD` (src/js/ y copia en `tools/equilibrio/prog.js`) = botín extra de la zona 2 en adelante: normales `[acero_clan .25]`;
  jefes `[acero_clan .25, sello_clan .05]` (Sello bajado de 15 % a 5 % el mismo día, pedido del usuario: igualarlo al objeto propio de cada alfa, Colmillo alfa, Colmillo de jabalí alfa y Ala de murciélago alfa 5 %, Núcleo de la Bestia 4 %).
  Todos los enemigos normales del Clan sueltan Acero (`matDrops` suma `ZD.n` a cualquiera, tenga o no botín propio) y ahora los jefes también, alfa incluidos (Lobo alfa, Jabalí alfa, Murciélago alfa…).
  Probabilidad del jefe puesta igual a la del normal (25 %) por sencillez; si se quiere más, cambiarla ahí.
  Valerius (`f.v`) no suelta materiales.
  Simulador al día (`comprobar.js` OK).
- FUNDIR ACERO → SELLO (idea del usuario): `SFUSE`=30 Acero del Clan = 1 Sello del Clan (`sealFuse(all)`).
  MOTIVO: las piezas moradas (Épicas: Katana del alfa, Colgante de cristal, Peto y Yelmo del Jabalí alfa; 1 sello cada una) y el Rompecráneos (legendario, 3 sellos) piden Sello, que solo soltaba el jefe de la etapa 40 (15 %);
  el jugador no podía vencerlo con equipo azul (el acero solo da piezas azules), así que no había forma de mejorar.
  El acero cae de los enemigos normales del Clan al 25 % (`ZD`), o sea ≈200 combates por sello (4 enemigos de cada 1 sueltan acero, 30÷0,25 ≈ 120 combates).
  Botones: Mochila → ficha del Acero del Clan («Fundir 30 → 1 Sello del Clan» y «Fundir todo» si hay ≥60) y Taller → receta abierta a la que le falta sello («Fundir 30 acero → 1 sello»).
  La caída del jefe (15 %) se mantiene.
  Compensación: las partidas guardadas antes de este cambio reciben 60 Acero del Clan una sola vez (`compAcero` en `load()`, `src/js/estado.js`; las partidas nuevas ya lo llevan a 1).
  Pendiente: calibrar los 30 según cuánto tarde un combate (tiempo por sello = 120 × segundos por combate: 6 s → 12 min, 10 s → 20 min, 15 s → 30 min).
- VENTA DE MATERIALES Y DINERO DEL COMERCIANTE (pedido del usuario): se vende en CUALQUIER tienda con vendedor: la de Daren (NPCs → Daren → Tienda → pestaña «Vender») y la de Orin (su ventana → Tienda → pestaña «Vender» → «💰 Vender»).
  La interfaz de compra y venta es la de `docs/interfaz/tienda.md` (`tienda.js`); la venta usa `sellList`, `sellMax` y `sellMat(id,q,mer)`.
  MECÁNICA DEL DINERO MÁXIMO (idea del usuario, vista en otros juegos): cada comerciante (`MER`) solo puede pagarte hasta `max` ryo (Daren 20.000, Orin 10.000) y lo que paga se descuenta;
  la caja se RELLENA ENTERA cada día a medianoche (`merCash`, `merSpend`, estado `S.mer[id]={c,d}`, sin entrada o de otro día = lleno, reloj `incDay`).
  Si no le alcanza, «Todo» y el máximo se limitan a lo que puede pagar; sin ryo sale «Sin ryo para comprarte» y la cabecera dice que se renueva a medianoche (`merHead`).
  Los dos comerciantes tienen cajas independientes.
  Precio de compra = el valor del material (`MAT[id][2]`).
  No salen los materiales de precio 0 (Piedra de Ascensión, Esquirla arcana).
  OJO: Daren no aparece hasta el Clan (`S.npc`, etapa 31) y Orin solo en la Selva y a veces; hasta entonces no se puede vender.
  Números a ojo: si el tope se queda corto o largo, cambiar `max` en `MER`.
- LÍMITES DIARIOS DE OBJETOS (pedido del usuario: «límite máximo de pociones, ultrapociones… que se puedan conseguir farmeando al día, y máximo de compra diario; que a Daren se le acaben»):
  `ITLIM[objeto]=[máx. de botín al día, máx. de compra a Daren al día]` (números a ojo): poción 30/20, antídoto 16/12, panacea 10/8, ultra poción 10/6, elixir 6/4, pluma de fénix 4/2.
  Se renuevan a medianoche con el reloj anti-trampa de las incursiones (`incDay`).
  Estado `S.itd={d,g:{},b:{}}` (`itDay`, `itDropLeft`, `itBuyLeft`, `itGot`).
  BOTÍN: `dropItems` no da un objeto cuyo tope del día esté lleno (tampoco la ultra poción segura del jefe) y al llegar al tope avisa en el registro y con un CARTELITO DISCRETO arriba de la arena (`arenaNote`, clase `.rum.lim`, el mismo estilo que «se oyen ruidos más atrás» de Orin; unos 5 s; si hay varios salen uno tras otro; no sale con el combate oculto):
  «Límite diario de «Poción» alcanzado: no caerá más hasta medianoche» (pedido del usuario);
  la ficha del objeto en la Mochila muestra «Límite de botín: X al día (hoy quedan N)».
  TIENDA DE DAREN: la ficha del objeto muestra «quedan N hoy»; el botón de comprar dice «Agotado hoy» si no quedan.
  Probado con un script: con el botín forzado en cada combate, los objetos se paran exactamente en el tope; con la tienda, comprar 5+5 deja la poción «AGOTADO hoy».
  No afecta a la tienda de Orin (solo vende materiales).
- TALLER, ARMAS EN DOS SUBGRUPOS (pedido del usuario): Armas → «Espadas» y «Bastones» (`CRC`; el subgrupo de cada receta sale de `tk(id)`: `arma` o `baston`).
  Icono del bastón: ⚕️ provisional.
- RECETAS CON PERSONALIDAD (`RCP`, una entrada por línea en `materiales.js`): CADA tipo (espada, bastón, casco, peto, piernas, botas, guantes, anillo, colgante, pendientes) tiene una pieza AZUL, una MORADA y una LEGENDARIA fabricables; cada rareza usa SU familia y no suma la anterior.
  - VERDE «de la Selva» (`F30`, Nv 30): Mineral + Madera + bestias de la Selva.
  - AZUL «del Clan» (Nv 32): Acero del Clan + Plata + Roble + botín normal de la Selva (Piel de lobo, Cuero de jabalí, Seda, Ala, Garra de oso; las joyas, Escama, Gel o Ala); sin Mineral ni Madera. El botín de los humanos del Clan NO se pide aquí.
  - MORADA «de los alfa» (Nv 36): Oro + Ébano + trofeo de su alfa + botín de su bestia + botín de los humanos del Clan (Cinta de recluta, Tela de camuflaje, Eslabón de cadena) + 1 Sello; sin Acero (el Sello ya es Acero fundido).
  - LEGENDARIA (Nv 40): Platino + Cerezo sagrado + Joya del Carnicero (o Núcleo / jefe) + material temático en cantidad + 2-3 Sellos. Anillo y pendiente legendarios piden la Escama de la Serpiente alfa.
  Las recetas exactas están en `RCP` (el simulador las lee del juego). Las piezas de Orin (azules Nv 25 y 30) siguen siendo solo de misión.
  Katana/bastón de roble, hierro y entrenamiento: sin cambios.
- METALES Y MADERAS NOBLES (`src/js/nobles.js`; materiales en `MAT`: `plata` Plata, `oro_m` «Oro» (el metal; la moneda es `S.gil`), `platino`, `roble`, `ebano` Ébano, `cerezo` Cerezo sagrado).
  VETAS (`NOB`, `nobleRoll`, `farmCollect`): al recoger el cajón salen ADEMÁS, al azar por unidad recogida, según el mejor nivel de oficio de ese trabajo (`fBest`). Por cada 100 recogidos: Plata/Roble 8 (desde Nv 1), Oro/Ébano 3 (Nv 5), Platino/Cerezo 1,5 (Nv 10). El pergamino x2 los dobla porque dobla lo recogido.
  Al recoger sale «+N» con el icono del noble sobre el cajón y una línea en el registro; la carta del oficio muestra las vetas («Ébano (desde Nv 5)»).
  REFINAR (`REFI`, `refine`): 40 Mineral → 1 Plata, 8 Plata → 1 Oro, 8 Oro → 1 Platino; igual 40 Madera → 1 Roble → Ébano → Cerezo. Peor que la veta natural a propósito (red de seguridad).
  Botones: Taller → receta abierta, «⚗️ Refinar N …» por cada noble que falta (refina lo que falta o lo que alcance, `crRefine`); Mochila → ficha del noble y de Mineral/Madera: «Refinar 1» y «Refinar todo» (`refBtns`).
  Cuentas a ojo (farmeo base 1,9 min⁻¹ al Nv 1, +12 % por nivel): llegar a Nv 10 de oficio cuesta unas 3 h de farmeo; el set legendario entero (92 Platino + 90 Cerezo) son ~6.000 unidades de cada oficio = ~25 h de farmeo por oficio (hay un solo agricultor, así que se alternan): unos 4-5 días jugando normal.
  Si queda corto o largo, tocar los «por cada 100» en `NOB` (y copiar nada: el simulador lo lee del juego).
- SUERTE GARANTIZADA (`matRoll`, `PITY_P`=10 %, `PITY_ST`=1 %, tope `PITY_MAX`=30 % (como un drop normal), estado `S.bpity={material:fallos}`; `S.pity` ya es el de las invocaciones): todo material de botín con probabilidad base < 10 % (alfas, Núcleo, Joya, Escama de la Serpiente alfa, Sello) suma +1 % por cada victoria que podía soltarlo y no lo soltó; al caer vuelve a 0. Vale SOLO en combate a mano (`dropItems`); el AFK (`matBulk`) usa la probabilidad normal, sin suerte garantizada (con ella un 5 % rendía como un 11 %). Los fallos del AFK no suman a la racha. Un 5 % pasa a ser, en el peor caso, unas 35 victorias (medido: espera máxima 34 con 4 %).
- DESTRUIR EQUIPO SOBRANTE — HECHO (idea del usuario).
  En la Mochila, tocar una pieza → «🔨 Destruir (+N 🌠)».
  Da Piedras de Ascensión = `DSTONE[rareza]` (blanca 1, verde 2, azul 4, morada 8, legendaria 16) + la MITAD de las piedras que gastaste en subirla de nivel (`spentStones`: suma de `3·(1+⌊nivel/10⌋)` por cada nivel desde el de la plantilla; decisión del usuario: «por rareza más la mitad de lo que subiste»; el ORO gastado NO se devuelve y no se da ryo por destruir, para no tocar la economía).
  Nunca se destruye lo EQUIPADO.
  Confirma con Sí/No (en la propia ficha, sin ventanas) si la pieza es azul o mejor, está subida de nivel, o es «NUEVO» y mejora a alguien (`destroyAsk`);
  las blancas/verdes normales se destruyen a un toque.
  «🔨 Destruir sobrantes (n)» (arriba del apartado Equipo): piezas que no mejoran a ningún personaje (`eqBetter`), sin legendarias, agrupadas por rareza («Común ×2 → +2 🌠») con confirmación Sí/No por grupo.
  Ejemplo comprobado: katana azul subida de Nv 21 a 23 = 4 + ⌊(9+9)/2⌋ = 13 piedras.
  Simulador: `destroySpare` en `prog.js` (tras repartir el equipo, destruye lo que sobra al empezar cada sesión).
  Icono 🔨 provisional (ver `docs/arte/iconos.md`).
- PIEZAS SUELTAS POR LOS ENEMIGOS (pedido del usuario: «que no todo tenga que ser crafteado y poder romper las que no quiera para sacar más piedras»): antes ningún enemigo soltaba piezas.
  Ahora, por victoria, `PZD`: Selva (1-30) verde 0,3 % y azul 0,06 %;
  Clan (31+) las MISMAS verde y azul MÁS morada 0,05 %; jefes ×`PZB`=2 (y en el AFK el jefe del bucle también).
  Solo si ya está abierto el equipo (`S.unl.eqp`).
  Nacen en el NIVEL MÍNIMO de su rareza con plantillas genéricas `dr<rareza>_<tipo>` y `baston_dr<rareza>` (nombres «Casco reforzado/templado/excelente», `EQ[id][5]=2` para que no entren en el sorteo de recompensas de misiones).
  Combate: `pzDrops` en `dropItems` (sale en el aviso de botín);
  sin conexión: `pzBulk` dentro de `matBulk` (el resumen «Mientras estabas fuera» suma «🎁 Piezas de equipo ×n»).
  Al día en el simulador (`prog.js` `PZD`/`pzDrop`, `play.js`; `comprobar.js` OK).
  Cuentas a ojo con ~1.160 victorias/día: ~3,5 verdes, ~0,7 azules (Selva) o ~0,6 moradas (Clan) al día.
  Probado con probabilidad 1 en el navegador: caen y se guardan en la Mochila.
