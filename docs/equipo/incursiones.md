# Equipo: incursiones

Léelo al tocar las incursiones (Cubil de Nika y futuras).

  - INCURSIONES — HECHO EL «CUBIL DE NIKA» (la incursión del Lobo alfa; nombre elegido el por mí a petición del usuario, que lo revisará: en el lore (`docs/lore/personajes/cinfa_nika.md`) Nika es la loba enorme de ojos gris y azul, la niña Habenqui reencarnada, y las notas del juego dicen «lobo = Nika y los lobos del Lobo»; otras opciones que encontré: «Aullido Rojo» (su aullido pone el cielo rojo), «Los Lobos del Lobo»).
    TUTORIAL: al derrotar al Lobo alfa (`S.best>=10`, también a quien ya lo había hecho) la pestaña Incursiones se ilumina (`guide("inc")`),
    al entrar sale `incShow` y después se señala el botón «Normal» con «👆 Empieza aquí» (`S.tutIncB`: 1 señalando, 2 hecho al empezar la primera incursión; `tapHint` + clase `gd`).
    El usuario eligió el formato «B» (varios combates seguidos + jefe final; las otras eran A jefe único y C torre sin fin).
    Código en `src/js/incursiones.js` (cargado tras `combate.js`): `INC` (incursión en curso, null en el juego normal; `INC.l` = lista de enemigos del combate actual, `INC.f` = el primero), `curFoe()` (con grupo, el enemigo objetivo/atacante; solo: `INC.f`),
    `foeList()` devuelve `INC.l`, `foeLoot()` no hace nada en una incursión, `win()`/`wipe()` se desvían a `incWin()`/`incWipe()`, `incStart`, `incNext`, `incEnd`, `renderInc` (pestaña Batalla → «Incursiones», `p-inc`, visible con `S.best>=10`; cada cubil sale al derrotar a su jefe: `c.req`),
    botón «Abandonar incursión» (`#tinca`), tutorial `guide("inc")`/`incShow` (Cubil de Nika) y aviso `incShow2` (Cubil del Jabalí, `S.tutInc2`, con `S.best>=20`).
    Durante una incursión no se puede viajar, no hay AFK, ni guardado del combate, ni Orin; ni XP, ni mascotas, ni rasgos de enemigos normales (`trOf`).
    NO se guarda la incursión en curso: si cierras el juego, la entrada ya está gastada y te quedas con lo ganado (el botín se da al ganar CADA combate).
    Entradas: `INC_DAY`=2/día EN TOTAL entre todos los cubiles (`S.inc` = {d día, n usadas, mx reloj máximo visto, u dificultad desbloqueada por cubil});
    `incDay()` usa max(ahora, mx) para que retrasar el reloj no renueve.
    `INCS` = cubiles; `DIFS` = dificultades (nombre, cura entre combates, prob. del colmillo).
    FUERZA DE LOS ENEMIGOS (pedido del usuario, 2026-12-06): cada dificultad copia la fuerza de una ETAPA, `c.eq[dificultad]`; el combate i usa la etapa `eq+INCOFF[i]` (-4,-3,-2,-1,0).
    `incFoe` crea el enemigo con `n`=esa etapa y `lv`=`lvOfStage` (+`BLVZ` si es jefe), así vida y daño salen de las MISMAS fórmulas que la etapa (`lateK`, `clanK`, jefe `BHP`).
    Sigue siendo nivel fijo: no se adaptan al jugador (idea del usuario; las guaridas de después serán más fuertes y darán más).
    GRUPOS: `c.seq` = un combate por entrada con la lista de tipos (`k`; ≥100 = jefe de `FN_B`); vida y daño por enemigo con `GRPH`/`GRPA` como en las etapas. Premio fijo por combate (no depende del grupo).
    Orden de los dos cubiles: 1 enemigo, 2, 3, 1 jefe alfa, 2 jefes alfa (el último combate).
    Cubil de Nika (Lobo alfa, `req:10`): `eq` 15 / 35 / 50 (mitad de la Selva / principio del Clan / fin del Clan); piedras 2, 3, 3, 4, 6 (=18; ×1,5 Difícil; ×2 Pesadilla; `ms`), ryo 30/35/40/50/200 (×`ms`), colmillo del Lobo alfa 15/20/25 % al vencer el último combate.
    Cubil del Jabalí (Jabalí alfa, `req:20`): `eq` 18 / 38 / 52 (algo más difícil), SIN piedras, da ryo: 200/300/400/600/1500 = 3.000 (×4 = 12.000 Difícil; ×10 = 30.000 Pesadilla), colmillo del Jabalí alfa igual que arriba.
    PODER RECOMENDADO: cada botón de dificultad muestra debajo 💪 `recPow(c.eq[d])` (el del último combate, el más fuerte), en el color de `powCol` según el poder del equipo (`teamPow`); abajo, una línea con el poder de tu equipo.
    Cada una se abre al superar la anterior. Cura entre combates: 60 % / 40 % / 25 %. Los caídos NO reviven entre combates.
    NÚMEROS SIN SIMULAR: solo se comprobó que el flujo funciona en el navegador (grupos, jefes dobles, premios). El simulador no modela incursiones (`simulador.md`).
    PENDIENTE: pasar el simulador o probar jugando las `eq`, `INCOFF` y `ms`/`rg`; guarida de la Bestia; decidir si dan algo de experiencia.
    VELOCIDAD x2 (orden del usuario): la PRIMERA vez que haces una incursión no se puede usar;
    se abre cuando la superas entera una vez (`S.inc.done[id]`, o `S.inc.u[id]>0` en partidas anteriores) y entonces vale en todas sus dificultades;
    `fastOk()` decide (en etapas normales sigue siendo `canLoop()`);
    en una incursión bloqueada el interruptor sale 🔒 pero NO se borra la preferencia `S.fast` del jugador.
    SALTAR (orden del usuario, 2026-12-11): botón «⏩ Saltar» (`incSkip`, `incSkipOk`) bajo cada cubil si ya la superaste (`incDone`), la dificultad está abierta y `teamPow()` >= `recPow(c.eq[d])`. Gasta 1 entrada, da el premio entero (piedras, ryo, colmillo con su probabilidad) y abre la siguiente dificultad. Sin pergaminos de momento.
    FONDO (provisional; rehecho el): en una incursión toda la arena queda en tono rojo y con bruma POR ENCIMA de personajes y enemigo, sobre el fondo de la Selva (`zone_selva.jpg`).
    Capas (final de style.css, clase `.arena.incd`; nunca en `.fx`): `::before` = bruma por detrás;
    `.hzt` = tinte rojo en `multiply` + viñeta; `.hzm` y `.hzn` = jirones y bruma baja por delante, moviéndose en sentidos contrarios (`.hz*` son divs entre `#foe` y `#fx`, con `z-index:9`, el máximo de los aliados).
    Las texturas de niebla las dibuja `fogInit` en src/js/ con ruido sin costuras (sin imágenes).
    Nombre del enemigo, números de daño y aro de crítico van por encima (`z-index:12`).
    Intensidad: opacidades de `.hzm` (0,3) y `.hzn` (0,46) y colores de `.hzt`.
    PENDIENTE: un fondo propio por incursión (idea: claro de noche con luna y cielo rojizo; se guarda con nombre nuevo y se indica en `INCS`; hoy `INC.zone` solo elige la zona).
    En Pruebas hay un botón «Renovar entradas de incursión» (`#tinr`).
  - INCURSIONES (más adelante): combates especiales a los que solo se puede entrar 2 VECES AL DÍA; sueltan una buena cantidad de piedras y otras piezas «guapas».
    Sin diseñar (jefes, dificultad, cómo se cuenta el día, recompensas): proponérselo al usuario antes.
    Distintas de las mazmorras, que siguen APARCADAS.
