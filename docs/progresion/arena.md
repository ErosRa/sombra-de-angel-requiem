# Progresión: Arena (PvP online, combates automáticos)

Léelo al tocar la Arena. Diseño aprobado por el usuario el 2026-12-07. Código: `src/js/arena_sim.js` (combate sin pantalla), `src/js/arena.js` (equipos, fotos y servidor) `src/js/arena_ui.js` (pantalla), `src/js/arena_ver.js` (ventana de la repetición) y `src/js/arena_rep.js` (repetición con el combate de las etapas).

## Etapas
1. HECHA: combate sin pantalla + equipos de defensa/ataque con foto y automático propio. Probado en local (`node tools/arena_prueba.js [nivel] [combates]`).
2. HECHA: SQL `docs/supabase_arena.sql` (ejecutar DESPUÉS de antitrampas y ranking). YA CREADO en Supabase por Claude con el conector (migración `arena_etapa2`, 2026-12-07)
   y probado como jugador (guardar y leer; datos de prueba borrados).
3. HECHA: rivales, ataque, puntos y repetición (servidor). SQL añadido al mismo `docs/supabase_arena.sql` (migración `arena_etapa3`) y función del servidor `arena-combate` desplegada,
   todo por Claude con el conector. Probada la cadena paso a paso con dos cuentas (rivales → preparar → simular → cerrar → historial del defensor; datos borrados).
4. HECHA: pantalla «Arena» (ver abajo). Probada en el navegador con un servidor de mentira; la llamada real a `arena-combate` desde el juego
   no se ha podido probar desde la nube de Claude (no llega a Supabase): la prueba el usuario con su cuenta.

## Equipos (`S.ar`)
- `S.ar.d` = DEFENSA (la que encuentran los rivales), `S.ar.a` = ATAQUE. Cada uno: `t` personajes (máx. 3; vacío = el equipo de la partida), `pet` mascota ("" = la equipada),
  `c` automático de PvP propio `{au,aui,aum,aiw}` (mismo formato que `S.au`, `S.aui`, `S.aum`, `S.aiw`; vacío = todo «Inteligente»; NO se copia solo de la partida).
- `arnCopyCfg(sd)`: botón «📋 Copiar el de la partida» dentro de «🤖 Automático PvP».
- FOTO (`arnSnap`): por personaje, estadísticas YA calculadas con la mascota elegida (`st`), nivel, habilidades equipadas (`eqSk`), barra (`ybMax`), magias (`magics`)
  y piezas en bruto `{s,t,l,x}` (para que el servidor las valide con `market_keys`); más mascota `{k,s,lv,r,t}`, configuración y poder.
- La foto de DEFENSA se guarda al pulsar «Actualizar defensa» (`arnSaveDef`) y NO se pone al día sola; `arnStale()` = punto rojo si ya no coincide.
  Excepción: si aún NO tiene ninguna, se sube sola con el equipo actual (`arnSync` desde `frPush`, y al abrir la Arena), porque sin defensa nadie le
  encuentra (le pasó a un amigo del usuario que atacaba pero no salía en las listas).
- La de ATAQUE se hace al pulsar «Atacar» (siempre al día: QoL, propuesta).

## Servidor (`docs/supabase_arena.sql`)
- Tablas (los jugadores no pueden leerlas ni escribirlas directamente): `arena_equipos` (foto de defensa y poder), `arena_puntos` (puntos, victorias y derrotas atacando y defendiendo, intentos), `arena_combates` (para la etapa 3).
- `arena_puede(u)`: perfil, no bloqueado, `profiles.best` ≥ 30, cuenta no exenta con 24 h. `arena_valida(u,foto)`: 1-3 personajes distintos (24, 25, 26), nivel 1-50,
  estadísticas numéricas (velocidad 40-200, crítico ≤ 100), barra 1-3, habilidades y magias que existen, piezas con `market_keys` (nivel y nº de estadísticas extra), mascota y poder ≤ `profiles.power` × 1,3 + 50.
- `arena_guardar(p_def)` → `{ok}` o `{error}`; lo imposible se apunta en `market_intentos` como «arena: …» (grave salvo poder, magia o pieza desconocida, que pueden ser versión vieja) y cuenta para el bloqueo automático.
- `arena_mia()` → `{puede, pts, gana, pierde, dgana, dpierde, def_at, def_pw}`.
- NO cubre: estadísticas infladas «posibles» (el servidor no recalcula las estadísticas desde las piezas); lo frena el tope de poder. Pendiente: recalcularlas en el servidor si hay abusos.
- Juego: `arnSaveDef(cb)` hace la foto, la guarda y la sube (`arnUp`); si falla queda `S.ar.d.up=0` y `arnSync` (llamado en `frPush`) la reintenta. `arnMine(cb)` lee `arena_mia` en `arnSt`.

## Ataque (servidor)
- Función del servidor `supabase/functions/arena-combate` (Deno): `arena_preparar` con la sesión del jugador → `arnSim` (copia `sim.js` + números `k.js`) → `arena_cerrar` con la llave del servidor.
  El teléfono no puede inventarse el resultado ni cerrar combates (`arena_cerrar` solo `service_role`).
- PUESTA AL DÍA (comando único `node tools/actualizar_servidor.js`): genera `docs/supabase_claves_mercado.sql` (lo que existe), `docs/supabase_arena_listas.sql`
  (`arena_lista()`: personajes `EQC`, habilidades `HSK`/`VSK`/`LSK`, huecos `SLOTS`, nivel máx. `LVMAX`, habilidades equipadas `TREQ`, 2 gemas; la usa `arena_valida`),
  los junta en `docs/supabase_actualizar.sql` (lo único que hay que ejecutar) y regenera `sim.js`/`k.js` de la función (vía `tools/arena_servidor.js`).
  Compara con `supabase/functions/arena-combate/desplegado.txt` (huella de lo subido) y avisa si hay que desplegar (`deploy_edge_function` con `index.ts`, `sim.js`, `k.js`);
  tras desplegar, `node tools/actualizar_servidor.js --desplegado`. Si no se despliega, el servidor sigue con las reglas viejas (las repeticiones salen bien: se dibujan con el `log` guardado).
- Una magia, habilidad o personaje NUEVO necesita además su lógica en `arena_sim.js` (si no, la Arena no la usa) y entonces desplegar.
- `arena_preparar(p_def, p_foto)`: puede, rival con defensa y sin bloquear, valida la foto, recarga y gasta un ataque, guarda fotos, semilla, `amigo` y `cuenta`.
- `arena_cerrar(id, res, log, k)`: Elo K=32 (`arena_pts`: ganar a alguien con más puntos da más), amigos ×0,5, el defensor recibe la mitad al revés; mínimo 0 puntos; no se puede cerrar dos veces.
- Números del servidor en `arena_n()`: K 32, AMIGO .5, DEF .5, MAXI 5 ataques, RECH 4 h por ataque. Medido: entre iguales, +16 al ganar, −8 al defensor.
- `arena_rivales()` → `{pts, intentos, prox, rivales, amigos}`: más fácil (< tus puntos − 25), parecido y más difícil (> + 25), al azar con preferencia por los cercanos; si faltan, rellena con quien haya; amigos aparte. Ficha: `{id,nick,pts,pw,def,amigo,gana,pierde}`.
- `arena_historial()` (últimos 20 y `nuevos` = defensas sin ver), `arena_visto()`, `arena_combate(id)` (fotos, `k`, semilla, `res`, `log`; solo si estuviste en él).
- Juego: `arnRivals`, `arnAttack(id,cb)` (`SB.functions.invoke`; la foto de ataque se hace en ese momento), `arnHist`, `arnSeen`, `arnGet`, `arnSame(c)` (repetir aquí da lo mismo que el servidor).
- Sin tope por rival: el límite lo ponen solo los 5 ataques (decidido 2026-12-08).

## Combate (`arnSim(A,B,K,semilla)`)
- Puro (sin `S` ni DOM): misma semilla = mismo combate en cualquier teléfono y en el servidor. `K` = números (`arnK()`, salen del juego, no se copian) y se guardan con el combate.
- Sigue las fórmulas del juego y del simulador (`tools/equilibrio/core.js`): barras de turno por velocidad, barra amarilla por tiempo (`CMDT`), defensa `dred`, habilidades, magias, Provocar, Bendición, Luz sanadora, Revivir, sangrado y veneno.
- Cada bando decide con SU configuración (Inteligente o Mis prioridades, pociones y magias): copias sin pantalla de `auPick`/`iaSkill`, `auItem`/`iaItem` y `auMagic`/`iaMagic`
  (las del juego leen el combate en curso y no se pueden llamar tal cual). Diferencias: ningún rival es jefe ni volador; «aturdido» nunca se cumple; el objetivo es el rival con menos vida (o Lyra si provoca).
- Sin mochila: cada bando tiene `ARPOT`=3 pociones virtuales (35 %). Los críticos salen solos (no hay aro): +55 % × daño crítico.
- `ARDMG`=.25: el daño entre jugadores se multiplica por 0,25 (sin eso caían de un golpe). Las curas son por % de vida y no cambian. Medido: combates de ~1 min, casi todos por KO; +20 % de ataque y vida gana ~85 %.
- Límite `ARTMAX`=40 turnos (1 turno = 3 s de combate). Si se acaba, gana quien tenga más vida total (en %); empate = gana el defensor.
- Resultado: `{win, t, n, hp, fin, log}`; `log` = `[t, luchador, acción, objetivo, cantidad, crítico]` (luchadores 0-2 atacante, 3-5 defensor) para dibujar la repetición.

## Decidido para las etapas 2-4
- Puntos de Arena (inicio 1000), 3 rivales (más fácil / parecido / más difícil) con 🔄, 5 ataques al día con recarga.
- Amigos: SÍ se puede luchar; dan la mitad de puntos; salen en una lista «Amigos» arriba.
- Pocos jugadores: rellenar con los que haya; mensaje corto si no hay nadie. Atacar a cualquier nivel (constante; pendiente de confirmar).
- Antitrampas: el servidor manda (exento, banned, antigüedad, etapa 30 con `profiles.best`); valida las fotos con `market_keys`; sin objetos reales.
  Propuesta: que el servidor vuelva a simular el combate con `arena_sim.js` (función de Supabase en el servidor, «edge function») para que el teléfono no pueda inventarse el resultado.

## Pantalla (`arena_ui.js`)
- Pestaña «Arena» 🏟️ (provisional) en el grupo Batalla (junto a Batalla e Incursiones); candado hasta superar la etapa 30 (`LKT.arena`, `S.unl.arena`). Al abrirla, `arnLoad()` pide puntos, rivales e historial.
- Arriba: 🏅 puntos, ⚔️ ataques x/5 y ⏳ tiempo para el siguiente, 🔄.
- Desplegables «🛡️ Defensa» y «⚔️ Ataque» (en la barra, las caras del equipo en pequeño): tarjetas con la cara de cada personaje (`.arpk`; `arnFace(id)` recorta el retrato al rostro, ajuste por personaje en `.arfc.f24/f25/f26` de style.css; número de orden
  1-3 al elegirlo; los no elegidos en gris), mascota (lista), «🤖 Automático PvP» y, en la defensa, «⬆️ Actualizar defensa» con punto rojo
  (`arnDot`: sin foto, sin subir o distinta de como está el equipo ahora).
- «🤖 Automático PvP» (desplegable, solo para la Arena): tarjetas pequeñas para elegir de qué personaje se edita la habilidad; dentro, los MISMOS editores
  de Habilidades (`autoBlock`, `aumBlock`) y uno de pociones (`arnPot`, las 3 virtuales). Truco: `arnWith(sd,fn)` cambia un momento `S.au/aui/aum/aiw`
  y `skOpen` por los del equipo (y anula `save`/`render`), así los clics de esos editores (`skClick`, `auChange`) escriben en el equipo y no en la partida.
- «📜 Combates»: historial (punto rojo en los no vistos); tocar uno abre su repetición (`arnGet` → `arnPlay`).
- Listas «🤝 Amigos» y «⚔️ Rivales»: tocar una fila abre la ficha (`arnCard`: equipo, puntos en juego, «⚔️ Atacar»; ✕ y se cierra pulsando fuera).
- Color del poder del rival (fila y ficha): `arnOdds` juega en el teléfono 5 combates de prueba (tu ataque contra su defensa, `arnSim`, semillas fijas) y
  cuenta las victorias: 🟢 ≥60 % «Puedes ganarle» (`.arg`), 🟡 ≥30 % «Igualado» (`.ary`), 🔴 «Muy difícil» (`.arr`). Se guarda por rival y equipo (`arnOdC`).
  La ficha muestra también tu poder de ataque. Tutorial forzado: `docs/tutoriales.md`.
- Repetición (`arnPlay` en arena_ver.js): ventana con ✕, x2 y «⏭️ Saltar» y, dentro, un MARCO con el juego en modo solo mirar (`index.html?arnrep=1`):
  `init()` ve `ARNREP` y llama a `rpInit()` (arena_rep.js) en vez de arrancar la partida: no guarda, no conecta con la nube, no corre el bucle del combate.
  Lee el combate de `parent.arnRepData` y al acabar llama a `parent.arnRepEnd()` (cartel de victoria/derrota y puntos).
- Cómo se ve: la pantalla de combate de las etapas con el fondo del Clan y las MISMAS animaciones. El bando que actúa se coloca como «tu equipo» (`#allies`,
  con `arena()`) y el otro en espejo a la derecha (`#arnop`, clase `.arrm`, imágenes giradas); si actúa el rival, la escena entera se gira
  (en `transform`, `rpFlip`; no en `translate`, que lo usan las sacudidas y lo borraban: pantalla negra) y `C()` y `mk()` se corrigen para que posiciones y textos salgan bien. La escena se dibuja a 560 px y se encoge
  al ancho del marco (`rpFit`), así caben los dos equipos.
- Cada turno del registro (`rpGroups`: mismo luchador y mismo instante) lanza la función del juego que toca (`rpDo`: `basicAttack`, `useSkill`, `crossCut`,
  `quakeGo`, `provoke`, `lyraHealBuff`, `revive`, `useItem`, `castMagic`) con el motor «enganchado» (`rpHooks`: `team`, `st`, `TF`, `TE`, `hitFoe`,
  `healNow`… leen la repetición). Los números que se ven salen del registro (se ajusta el ataque para que el golpe sume lo del servidor) y la vida
  la pone siempre el registro (`rpApply`). Barras de vida propias (`.arhb`, verdes las tuyas y rojas las del rival). `ARR.lg` = registro de pruebas.
  Se dibuja con el registro del servidor (`log`): cada curación lleva su objetivo, también la plegaria de Lyra (una entrada por aliado).
- Barras y estados: al abrir, `rpInit` rehace el combate con la misma semilla (`arnSim(...,W)`: el 5.º dato apunta el estado de todos tras cada
  suceso). De ahí salen la vida exacta (`rpHp`; el registro va redondeado y a veces no caía nadie), la barra azul de turno (`.arbb`), la amarilla por
  segmentos (`.aryb`) y los estados sobre la cabeza (`rpSt` → `putBadges`: sangrado, veneno, rotura, hielo, bendición, prisa, escudo, provocar).
  Si el combate rehecho no coincide con el registro, solo se ven las barras de vida. Caídos: pose de caído (`.ko` + `koFall`).
- Avisos al defensor: `arnPoll` (cada 3 min, desde `frPush`) mira el historial; si hay defensas nuevas, la pestaña brilla y sale un mensaje en el registro.
  Al abrir «Combates» o ver la repetición, `arena_visto` las marca como vistas.

## Más adelante (no en la 1.ª versión)
- Editar el automático propio de cada equipo dentro de la Arena (hoy se copia el de la partida).
- Temporadas de 2 semanas, ligas Bronce/Plata/Oro/Diamante/Leyenda y premios (por decidir con el usuario).

## Ranking semanal y premios (HECHO 2026-12-08; SQL `arena_semanal` en `docs/supabase_arena.sql`; código `src/js/arena_rank.js`)
- Dentro de la Arena, submenú «🏅 Ranking» (botones ⚔️ Combate / 🏅 Ranking arriba, `arnSub`; siempre se abre en Combate; punto rojo en Ranking si hay premio por cobrar): top 50 por puntos de Arena (con 🔄 y «Solo mis amigos»), tu puesto, combates de la semana y cuánto falta para el cierre; tocar un jugador abre su tarjeta (equipo, mascotas, añadir amigo).
  Entran todos los que tienen defensa y no están bloqueados (la Arena no tiene «ocultarme»). Desplegable «🎁 Premios por puesto» con la tabla.
- Semana = lunes 00:00 a lunes 00:00 hora de España (`arena_lunes`, `arena_sem_ini`). Los puntos NO se reinician. Sin pg_cron: la primera llamada a `arena_top` o `arena_premios_mios` tras el lunes cierra la semana
  (`arena_sem_cerrar`, hasta 4 semanas atrás, desde el 2026-12-07) con los puntos que había al cierre (resta lo ganado después). El primer cierre es el lunes 2026-12-14.
- Premio solo con 3+ combates atacando esa semana. El puesto de premio (`pp`) cuenta solo a esos jugadores; empate: cuenta más antigua primero. Tabla `arena_premio(puesto)` en el servidor (el juego la repite solo para enseñarla, `ARPREM`):
  1.º 150.000 ryo · 180 piedras · 75 esquirlas; 2.º 110.000 · 135 · 60; 3.º 85.000 · 105 · 45; 4-10 60.000 · 75 · 30; 11-25 40.000 · 45 · 18; 26-50 25.000 · 30 · 12; resto con 3+ combates 10.000 · 15 · 5.
  Piedras = `piedra_mejora` (Piedra de Ascensión), esquirlas = `esquirla`.
- Cobrar: «Reclamar» en el aviso de arriba → `arena_premio_cobrar(semana)` (una vez; caduca a las 4 semanas) y el juego suma ryo, piedras y esquirlas y guarda al momento.
- Servidor: tablas `arena_semanas` y `arena_premios`; funciones `arena_clasif`, `arena_sem_cerrar`, `arena_top`, `arena_premios_mios`, `arena_premio_cobrar`.

