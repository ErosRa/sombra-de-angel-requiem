# Progresión: zonas, etapas, mapa y viajar

Léelo al tocar zonas, NPCs, puntos de control, viajar, el mapa o la última etapa.

- Zonas: tabla `ZN` en src/js/ (nombre, nº de etapas `len` — 0 = sin fin —, fondo).
  1) Selva de los Antiguos, etapas 1-30 (`zone_selva.jpg`; enemigos en `SELVA`; jefes de la 10 y de la 20 = Lobo alfa, jefe final de la 30 = Bestia invocada, ambos con sprite propio),
  2) Clan Musaäshi desde la 31 (`zone_clan.jpg`; enemigos y jefes de cada etapa en `CLN`/`CLJ`, `src/js/clan_etapas.js`).
  `foeOf(n)` decide qué enemigo toca en cada etapa; `zoneIx(n)` en qué zona estás.
  Para añadir zona: nueva entrada en `ZN` + enemigos nuevos en `FN_N`/`FN_B` (nombres), `FDEF_*`/`FVEL_*`, `MD` y su dibujo (`enKey`/`EN` o emoji en `CLE_N`/`CLE_B`).
- NPCs: la pestaña `tnpc` está oculta hasta llegar a la zona 2 (`S.npc`: activa también el Taller y la guía de Daren) o hasta conocer a Orin (`S.mt`).
  `NPCS` = lista de NPC (Daren padre, cara `daren_busto.png` vía `npcImg`; Orin), `QS` = misiones (de Daren: «Tu primera pieza forjada», un TUTORIAL DE CRAFTEO —`kind:"craft"`—: explica que desde el nivel 30 el equipo hay que fabricarlo, pide fabricar la Katana de colmillo en el Taller con materiales del Clan (`craft()` marca la misión cumplida) y da 1000 gil, 3 cristales y 1 pieza forjada de nivel 32 (anillo o pendientes); es su ÚNICA misión por ahora; la antigua «Cazador de la selva» se quitó y `legacyQ` paga a quien la tuviera sin recoger).
  Estado de misiones en `S.q`.
  La tienda de pociones vive dentro del NPC.
  Para viajar atrás: `S.best` (etapa más lejana superada), `S.loop` (repetir etapa), botones ◀ ▶ en Batalla (`travel`).
  Cristales de jefes/Valerius solo la primera vez (`S.stage>S.best`).
- TOCAR LA ETAPA SIGUIENTE EN EL MAPA (pedido del usuario): el mapa de etapas usa la misma regla que las flechas (`canGo`):
  además de las etapas hasta el último punto de control, se puede tocar la etapa justo después (p. ej. estás en la 30 con el punto de control de la 30 y tocas la 31).
- PUNTOS DE CONTROL (etapa 5 = último lobo, y cada jefe: 10, 20, 30…; también la 31 (Limo, primera del Clan, en la tabla `CPORIN`) para farmear Acero del Clan en auto, x2 y AFK sin esperar al jefe 35; y, en el Clan, cada jefe de `CLJ`: 35, 40, 45, 50 y 60 (la 55 no); también las etapas donde Orin sale por primera vez (8, 12, 16 y 25; la 5 y la 20 y 30 ya lo eran; tabla `CPORIN`, para farmear sus misiones con calma); `bossAt(n)`, `cpAt(n)` y `cp()`; motivo de la 35: poder dejar farmeando (AFK y x2) el Acero del Clan sin esperar al jefe 40):
  `cp()` = último punto superado (busca hacia atrás con `cpAt`), `nxc()` = el siguiente (busca hacia delante con `cpAt`).
  Al superar uno por primera vez sale un cartel «PUNTO DE CONTROL» (más largo que el de victoria, 4,2 s).
  El tramo actual es `cp()+1 … S.best+1`.
  En el tramo NO se puede volver atrás ni repetir etapa (`canGo(n)`, `canLoop()`; el botón «Repetir etapa» muestra 🔒 y ◀ ▶ se desactivan); solo se avanza.
  Al caer (`wipe()`) se vuelve a `cp()+1`; si se estaba repitiendo una etapa libre (≤ `cp()`) solo se retrocede una.
  Al superar el punto de control todo lo anterior queda libre para viajar, repetir y AFK.
  El AFK solo funciona si `S.stage<=cp()`.
  Si se pulsa ◀ estando en el tramo, salta a la PRIMERA etapa del tramo, `cp()+1` (cambio 2026-11-30, idea del usuario; para eso `canGo(cp()+1)` ahora vale siempre);
  solo si ya estás en `cp()+1`, ◀ va a `cp()`.
  La barra de etapa muestra «🚩 etapa N» (a dónde vuelves) mientras estás en un tramo.
  Idea del usuario, 2026-11-28.
- El botón ◀ estando en un tramo sin superar pide CONFIRMACIÓN («¡Cuidado! Volverás al punto de control…», `askConfirm`) porque salta atrás y se pierde el avance del tramo.
  Elegir una etapa en el mapa no pregunta.
- VIAJAR (`travel`, ◀ ▶ y mapa): hacia ATRÁS el combate se reinicia con TODOS vivos y a tope de vida, sin veneno ni acciones preparadas ni bendición;
  hacia DELANTE se mantiene la vida y los caídos reviven con el 30 % (como al pasar de etapa).
- BUCLE POR TRAYECTO (pedido del usuario): además de «Repetir etapa» (la misma etapa), se pueden escoger etapas SUELTAS en el mapa para repetirlas en bucle, solo las ≤ último punto de control `cp()` (las de más allá NO, decisión del usuario).
  Al ganar se pasa a la siguiente etapa elegida y tras la última se vuelve a la primera, sin parar.
  Estado: `S.route` (lista ordenada) y `S.lpR` (1 = el bucle es un trayecto; con `S.loop`), en `fresh()` y saneados en `load()` (se quitan etapas > `cp()`).
  Funciones: `rtOn()`, `rtNext(n)`, `rtOff()`, `loopAsk()`, `rsUpd()`, `rsDone()`; `RSEL` = etapas marcadas mientras se eligen.
  QoL: al tocar «Repetir etapa» apagado sale una tarjeta: «Solo esta etapa» · «Mi trayecto anterior: …» (si hay uno guardado) · «Escoger etapas en el mapa»;
  desde un tramo sin superar solo deja escoger etapas, con aviso de que se pierde el avance del tramo.
  Al escoger, el mapa se ilumina en azul y sale la barra `#rsbar` (texto con las elegidas, «✅ Listo» y «Cancelar»);
  se empieza con el trayecto anterior o con la etapa actual ya marcados;
  tocar una etapa la marca o desmarca.
  Con una sola elegida = «Repetir etapa» normal.
  En marcha, el botón dice «🔁 Bucle: N etapas» y esas etapas salen en DORADO en el mapa (`.mn.rt`); tocarlo una vez lo para (el trayecto se guarda para reutilizarlo).
  Viajar a mano (◀ ▶ o tocar el mapa) también lo apaga.
  Vida: entre combates todos se curan del todo (como «Repetir etapa»).
  Si el equipo cae, retrocede una etapa como siempre y al ganar sigue por la siguiente etapa elegida.
  AFK (`afkRoute`): una vuelta = suma de los tiempos de `afkRate()` de cada etapa;
  si no aguanta la más difícil (menor `w`) no hay victorias; cada etapa da su ryo, materiales, experiencia, mascotas y misiones.
  MISIONES: desde el 2026-12-03 cumplir una misión YA NO para el bucle.
- MARCAS DEL MAPA (pedido del usuario; `buildMap`, clases `.mn.new` y `.mn.lock`): «✔» = etapa superada alguna vez (`n<=S.best`; atenuada solo si además quedó atrás);
  número naranja con ⚔ y un brillo naranja que late bajo el enemigo = la primera sin superar (`S.best+1`, donde las habilidades son a mano);
  🔒 e icono apagado = las siguientes, aún no alcanzadas.

## ÚLTIMA ETAPA = 60 (orden del usuario)
El juego termina en la etapa 60 hasta que el usuario diga lo contrario.
`LASTST=60` en `src/js/`: `nextStage()` no pasa de 60 (al ganar la 60 se repite con un aviso «próximamente»), `canGo`/`travel`/pruebas (`goStage`, botón Valerius) y `load()` lo respetan, y el mapa acaba en la 60 con una casilla «Próximamente».
Para ampliar: subir `LASTST` y completar `CLN`/`CLJ` con las nuevas etapas.
- PREMIOS Y MASCOTAS CON GRUPOS: `SH()` = `GRPR[n-1]/n` (pareja ×1,25, trío ×1,5 de ryo y experiencia de la etapa repartidos entre los enemigos);
  el botín de materiales de cada enemigo (`matDrops` de SU tipo) sale con `SD()` = `GRPD` (×.6 pareja, ×.5 trío).
  Cada enemigo caído cuenta como una victoria contra SU tipo para las mascotas (`petKill(1,f)`, antes una por etapa con el enemigo de la etapa).
  Detalle en `docs/combate/grupos.md` («RASGOS DE LOS ENEMIGOS Y GRUPOS DE LA SELVA»).
- MAPA CON GRUPOS (pedido del usuario): si la etapa lleva grupo (`grpOf`), su casilla del mapa (`buildMap`, `mapGrp`/`mapIcG`, CSS `.mgrp`) enseña un dibujo pequeño de cada enemigo y el nombre del primero con «+N».
  Jefes y Valerius siguen con su dibujo solo.
- SEPARADORES DEL MAPA (pedido del usuario): cada casilla lleva línea vertical a su izquierda, fondo alterno y el número en una pastilla oscura (final de `style.css`), para ver a qué etapa pertenece cada enemigo.
- LÍNEA DISCONTINUA DEL MAPA (pedido del usuario): ahora pasa por la fila de los números (`.mn::before{top:9px}`), por encima de los dibujos.
- LÍNEA DISCONTINUA DEL MAPA, corregido (pedido del usuario): va JUSTO DEBAJO de los números (`.mn::before{top:19px}`, número 0–17 px, dibujos desde 22 px), sin tapar números ni monstruos.
