# Equipo: materiales, taller y dinero

Léelo al tocar materiales, drops, recetas, venta, límites diarios o destruir equipo.

- Material nuevo `colmillo_jabali_alfa` (jefe de la etapa 20, 5 %): ahora lo piden el Peto del Jabalí alfa (2) y el Yelmo del Jabalí alfa (1), ver más abajo;
  ver `docs/arte/jefes.md` («JABALÍ ALFA HECHO»).
- MATERIALES, DROPS Y TALLER (fase 1-2 del crafteo): `MAT` = materiales (`S.mats`; madera/mineral del farmeo + drops de enemigos),
  `MD` = drops por enemigo (`n` normales / `b` jefes, por `k` de `foeOf`; probabilidad por victoria: comunes ~25-30 %, jefes raros 4-5 %, jefes alfa/Bestia colmillo_alfa 5 % y nucleo_bestia 4 %),
  `matDrops(f)`, `matBulk(k)` (drops del AFK), `dropItems()` los tira en cada victoria.
  `RCP` = recetas del Taller (pestaña `p-craft`, `renderCraft`, `craft(id)`): instantáneo, la pieza va a `S.bag`.
  El Taller se divide en pestañas (`CRC`: Armas / Ropa / Joyería) y subpestañas (Ropa: casco, peto, piernas, botas, guantes; Joyería: anillos, colgantes, pendientes; Armas: solo «Arma principal», sin subapartados todavía), con un punto verde ● si hay algo fabricable.
  Nuevo hueco de equipo «arma» (`SLOTS`, `.sl-arma`) con 5 katanas (entrenamiento, hierro, colmillo, alfa, Rompecráneos).
  El botín de cada enemigo es SECRETO: solo se enseña, con las probabilidades exactas, en la ficha de su mascota cuando la tiene desbloqueada (`PETDROP` + `petDropTxt`; al añadir una mascota nueva, apuntar aquí su enemigo).
  Los enemigos sin mascota (murciélago, serpiente, etc.) siguen ocultos.
  Vender materiales sobrantes: Mochila → Materiales → tocar material → «Vender 1» o «Vender todo» (`sellMat`).
  DECISIONES DEL USUARIO: equipo solo del protagonista; crafteo instantáneo;
  drops con probabilidad (también en jefes) y recetas que piden pocas unidades de lo raro;
  elementos AÚN NO.
  PRÓXIMAS FASES: mejoras +1..+5 de las armas, ramas de evolución (más adelante elementos, jefes ocultos y mazmorras aparcadas).
  Los iconos de los materiales son emoji provisionales.
- MADERA EN LAS RECETAS (pedido del usuario, tabla aprobada por él): `WOODC` (game.js, tras `F30`) añade `wood` a las recetas: katana de la Selva 12;
  casco, peto, grebas, botas y guantes de la Selva 6 cada uno;
  katana de colmillo 15, katana del alfa 25, Rompecráneos (id interno `filo_bestia`) 40;
  peto y yelmo del Jabalí alfa, grebas, botas y guantes del Clan 10 cada uno.
  Las joyas (anillos, colgantes, pendientes) NO llevan madera.
  Lógica: el farmeo da madera a ~5/min y mineral ~4,3/min, así que la madera pedida es ~la mitad que el mineral.
  QoL: en una receta abierta, si falta madera o mineral salen los botones «🪓 Ir a talar» / «⛏ Ir a minar» (`data-go`, llevan a Farmeo).
  Copiado en `tools/equilibrio/prog.js` (SIN ejecutar el simulador).
  Las piezas ya fabricadas no cambian.
  Idea para más adelante: usar madera también en las mejoras +I…+V de las legendarias.
- ACERO DEL CLAN TAMBIÉN DE LOS JEFES (pedido del usuario): `ZD` (game.js y copia en `tools/equilibrio/prog.js`) = botín extra de la zona 2 en adelante: normales `[acero_clan .25]`;
  jefes `[acero_clan .25, sello_clan .05]` (Sello bajado de 15 % a 5 % el mismo día, pedido del usuario: igualarlo al objeto propio de cada alfa, Colmillo alfa, Colmillo de jabalí alfa y Ala de murciélago alfa 5 %, Núcleo de la Bestia 4 %).
  Todos los enemigos normales del Clan sueltan Acero (`matDrops` suma `ZD.n` a cualquiera, tenga o no botín propio) y ahora los jefes también, alfa incluidos (Lobo alfa, Jabalí alfa, Murciélago alfa…).
  Probabilidad del jefe puesta igual a la del normal (25 %) por sencillez; si se quiere más, cambiarla ahí.
  Valerius (`f.v`) no suelta materiales.
  Simulador al día (`comprobar.js` OK).
- FUNDIR ACERO → SELLO (idea del usuario): `SFUSE`=50 Acero del Clan = 1 Sello del Clan (`sealFuse(all)`).
  MOTIVO: las piezas moradas (Épicas: Katana del alfa, Colgante de cristal, Peto y Yelmo del Jabalí alfa; 1 sello cada una) y el Rompecráneos (legendario, 3 sellos) piden Sello, que solo soltaba el jefe de la etapa 40 (15 %);
  el jugador no podía vencerlo con equipo azul (el acero solo da piezas azules), así que no había forma de mejorar.
  El acero cae de los enemigos normales del Clan al 25 % (`ZD`), o sea ≈200 combates por sello (4 enemigos de cada 1 sueltan acero, 50÷0,25).
  Botones: Mochila → ficha del Acero del Clan («Fundir 50 → 1 Sello del Clan» y «Fundir todo» si hay ≥100) y Taller → receta abierta a la que le falta sello («Fundir 50 acero → 1 sello»).
  La caída del jefe (15 %) se mantiene.
  Pendiente: calibrar los 50 según cuánto tarde un combate (tiempo por sello = 200 × segundos por combate: 6 s → 20 min, 10 s → 33 min, 15 s → 50 min).
- VENTA DE MATERIALES Y DINERO DEL COMERCIANTE (pedido del usuario): se vende en CUALQUIER tienda con vendedor: la de Daren (NPCs → Daren → Tienda → «Vender materiales») y la de Orin (su ventana → Tienda → «💰 Vender»).
  Se elige la cantidad: −10/−1/+1/+10, «Todo» y casilla numérica (`sellList`, `sellRows`, `sellRow`, `sellQ`, `sellClick`, `sellInput`, `sellMat(id,q,mer)`; el botón muestra «Vender ×q · oro»).
  MECÁNICA DEL DINERO MÁXIMO (idea del usuario, vista en otros juegos): cada comerciante (`MER`) solo puede pagarte hasta `max` oro (Daren 20.000, Orin 10.000) y lo que paga se descuenta;
  la caja se RELLENA ENTERA cada día a medianoche (`merCash`, `merSpend`, estado `S.mer[id]={c,d}`, sin entrada o de otro día = lleno, reloj `incDay`).
  Si no le alcanza, «Todo» y el máximo se limitan a lo que puede pagar; sin oro sale «Sin oro para comprarte» y la cabecera dice que se renueva a medianoche (`merHead`).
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
  TIENDA DE DAREN: cada objeto muestra «hoy quedan N» o «AGOTADO hoy»; el botón ×5 se desactiva si quedan menos de 5.
  Probado con un script: con el botín forzado en cada combate, los objetos se paran exactamente en el tope; con la tienda, comprar 5+5 deja la poción «AGOTADO hoy».
  No afecta a la tienda de Orin (solo vende materiales).
- TALLER, ARMAS EN DOS SUBGRUPOS (pedido del usuario): Armas → «Espadas» y «Bastones» (`CRC`; el subgrupo de cada receta sale de `tk(id)`: `arma` o `baston`).
  Icono del bastón: ⚕️ provisional.
- AZULES Y MORADAS COMPLETAS EN EL TALLER (pedido del usuario: que se pueda construir todo el set azul antes de empezar con el morado).
  Ahora CADA tipo (espada, bastón, casco, peto, piernas, botas, guantes, anillo, colgante, pendientes) tiene una pieza AZUL y una MORADA fabricables.
  Nuevas AZULES: Casco del Clan, Peto del Clan, Colgante de ámbar.
  Nuevas MORADAS: Bastón del alfa, Grebas del Jabalí alfa, Botas del Lobo alfa, Guantes del Lobo alfa, Anillo de ónix, Pendientes de ópalo.
  Las azules piden acero del Clan (10-12); las moradas, 1 sello del Clan + 15-20 acero + colmillo de alfa (Lobo o Jabalí).
  Ya existían: azules (Katana de colmillo, Bastón de colmillo, Grebas/Botas/Guantes del Clan, Anillo de plata, Pendientes de jade) y moradas (Katana del alfa, Yelmo y Peto del Jabalí alfa, Colgante de cristal).
  Recetas en `RCP` (junto a `F30`), madera en `WOODC`; copiado a `tools/equilibrio/prog.js`.
  Legendaria: solo Rompecráneos (sin cambios).
  Las piezas de Orin (azules Nv 25 y 30) siguen siendo solo de misión.
- DESTRUIR EQUIPO SOBRANTE — HECHO (idea del usuario).
  En la Mochila, tocar una pieza → «🔨 Destruir (+N 🌠)».
  Da Piedras de Ascensión = `DSTONE[rareza]` (blanca 1, verde 2, azul 4, morada 8, legendaria 16) + la MITAD de las piedras que gastaste en subirla de nivel (`spentStones`: suma de `3·(1+⌊nivel/10⌋)` por cada nivel desde el de la plantilla; decisión del usuario: «por rareza más la mitad de lo que subiste»; el ORO gastado NO se devuelve y no se da oro por destruir, para no tocar la economía).
  Nunca se destruye lo EQUIPADO.
  Confirma con Sí/No (en la propia ficha, sin ventanas) si la pieza es azul o mejor, está subida de nivel, o es «NUEVO» y mejora a alguien (`destroyAsk`);
  las blancas/verdes normales se destruyen a un toque.
  «🔨 Destruir sobrantes (n)» (arriba del apartado Equipo): piezas que no mejoran a ningún personaje (`eqBetter`), sin legendarias, agrupadas por rareza («Común ×2 → +2 🌠») con confirmación Sí/No por grupo.
  Ejemplo comprobado: katana azul subida de Nv 21 a 23 = 4 + ⌊(9+9)/2⌋ = 13 piedras.
  Simulador: `destroySpare` en `prog.js` (tras repartir el equipo, destruye lo que sobra al empezar cada sesión).
  Icono 🔨 provisional (ver `docs/arte/iconos.md`).
- PIEZAS SUELTAS POR LOS ENEMIGOS (pedido del usuario: «que no todo tenga que ser crafteado y poder romper las que no quiera para sacar más piedras»): antes ningún enemigo soltaba piezas.
  Ahora, por victoria, `PZD`: Selva (1-30) verde 0,3 % y azul 0,06 %;
  Clan (31+) las MISMAS verde y azul MÁS morada 0,05 %; jefes ×`PZB`=5 (y en el AFK el jefe del bucle también).
  Solo si ya está abierto el equipo (`S.unl.eqp`).
  Nacen en el NIVEL MÍNIMO de su rareza con plantillas genéricas `dr<rareza>_<tipo>` y `baston_dr<rareza>` (nombres «Casco reforzado/templado/excelente», `EQ[id][5]=2` para que no entren en el sorteo de recompensas de misiones).
  Combate: `pzDrops` en `dropItems` (sale en el aviso de botín);
  sin conexión: `pzBulk` dentro de `matBulk` (el resumen «Mientras estabas fuera» suma «🎁 Piezas de equipo ×n»).
  Al día en el simulador (`prog.js` `PZD`/`pzDrop`, `play.js`; `comprobar.js` OK).
  Cuentas a ojo con ~1.160 victorias/día: ~3,5 verdes, ~0,7 azules (Selva) o ~0,6 moradas (Clan) al día.
  Probado con probabilidad 1 en el navegador: caen y se guardan en la Mochila.
