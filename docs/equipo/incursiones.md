# Equipo: incursiones

Léelo al tocar las incursiones (Cubil de Nika y futuras).

  - INCURSIONES — HECHO EL «CUBIL DE NIKA» (la incursión del Lobo alfa; nombre elegido el por mí a petición del usuario, que lo revisará: en el lore (`docs/lore/personajes/cinfa_nika.md`) Nika es la loba enorme de ojos gris y azul, la niña Habenqui reencarnada, y las notas del juego dicen «lobo = Nika y los lobos del Lobo»; otras opciones que encontré: «Aullido Rojo» (su aullido pone el cielo rojo), «Los Lobos del Lobo»).
    TUTORIAL: al derrotar al Lobo alfa (`S.best>=10`, también a quien ya lo había hecho) la pestaña Incursiones se ilumina (`guide("inc")`),
    al entrar sale `incShow` y después se señala el botón «Normal» con «👆 Empieza aquí» (`S.tutIncB`: 1 señalando, 2 hecho al empezar la primera incursión; `tapHint` + clase `gd`).
    El usuario eligió el formato «B» (varios combates seguidos + jefe final; las otras eran A jefe único y C torre sin fin).
    Código en game.js, bloque «INCURSIONES» justo antes de `wipe()`: `INC` (incursión en curso, null en el juego normal), `curFoe()` (el enemigo actual: `INC.f` o `foeOf(S.stage)`; sustituye a `foeOf(S.stage)` en el combate),
    `win()`/`wipe()` se desvían a `incWin()`/`incWipe()`, `incStart`, `incNext`, `incEnd`, `renderInc` (pestaña Batalla → «Incursiones», `p-inc`, visible con `S.best>=10`),
    botón «Abandonar incursión» (`#tinca`), tutorial `guide("inc")`/`incShow` y entrada en Tutoriales.
    `eMaxOf`/`eAtkOf` multiplican por `f.xh`/`f.xa` (dificultad).
    Durante una incursión no se puede viajar, no hay AFK, ni guardado del combate, ni Orin; ni XP ni mascotas.
    NO se guarda la incursión en curso: si cierras el juego, la entrada ya está gastada y te quedas con lo ganado (las piedras se dan al ganar CADA combate).
    Entradas: `INC_DAY`=2/día en total (`S.inc` = {d día, n usadas, mx reloj máximo visto, u dificultad desbloqueada por guarida});
    `incDay()` usa max(ahora, mx) para que retrasar el reloj no renueve.
    `INCS` = guaridas; `DIFS` = dificultades.
    ENEMIGOS DE NIVEL FIJO (idea del usuario: no se adaptan al jugador; si eres muy fuerte, los destrozas y te da lo mismo; las guaridas de después serán de más nivel y darán más).
    Cubil de Nika: 4 lobos de Nv 7, 8, 9 y 10 + Lobo alfa (el de la etapa 10, Nv 12);
    piedras 2, 3, 3, 4 y 6 (=18 en Normal; ×1,5 Difícil = 28; ×2 Pesadilla = 36), oro 30/35/40/50/200 (×multiplicador), colmillo del alfa 15 %/20 %/25 % solo al vencer al jefe.
    DIFICULTADES (idea del usuario): Normal = se pasa con el combate automático sin objetos ni magias y se puede hacer nada más desbloquearla;
    Difícil = hay que usar alguna poción; Pesadilla = exige usar bien objetos, habilidades y magias, y no debe poder hacerse justo al desbloquear la incursión.
    Cada una se abre al superar la anterior.
    Hoy: Normal vida ×0,85, ataque ×0,8, +0 niveles, cura entre combates 60 %; Difícil ×1,15 / ×1,05, +3 niveles, 40 %; Pesadilla ×1,6 / ×1,4, +7 niveles, 25 %.
    Los caídos NO reviven entre combates.
    NÚMEROS SIN SIMULAR (el usuario pidió no simular de momento): se comprobó solo que el flujo funciona (con un protagonista de Nv 30 se pasa la Normal en ~85 s: 18 piedras; con uno de Nv 18 sin equipo y sin tocar nada cayó en el jefe; con Nv 10 sin equipo cae en el primer combate, igual que en las etapas normales).
    Hay que probar y ajustar las dificultades jugando.
    Objetivo del usuario de piedras al día: unas 35 con Normal (2 entradas × 18), sin contar las de los monstruos (el usuario dijo también «12 en normal está bien»: contradicción resuelta con 18; si prefiere 12 basta cambiar `rs` en `INCS`).
    PENDIENTE: guaridas del Jabalí alfa y de la Bestia (darán más piedras), ajustar dificultades, decidir si dan algo de experiencia.
    VELOCIDAD x2 (orden del usuario): la PRIMERA vez que haces una incursión no se puede usar;
    se abre cuando la superas entera una vez (`S.inc.done[id]`, o `S.inc.u[id]>0` en partidas anteriores) y entonces vale en todas sus dificultades;
    `fastOk()` decide (en etapas normales sigue siendo `canLoop()`);
    en una incursión bloqueada el interruptor sale 🔒 pero NO se borra la preferencia `S.fast` del jugador.
    FONDO (provisional; rehecho el): en una incursión toda la arena queda en tono rojo y con bruma POR ENCIMA de personajes y enemigo, sobre el fondo de la Selva (`zone_selva.jpg`).
    Capas (final de style.css, clase `.arena.incd`; nunca en `.fx`): `::before` = bruma por detrás;
    `.hzt` = tinte rojo en `multiply` + viñeta; `.hzm` y `.hzn` = jirones y bruma baja por delante, moviéndose en sentidos contrarios (`.hz*` son divs entre `#foe` y `#fx`, con `z-index:9`, el máximo de los aliados).
    Las texturas de niebla las dibuja `fogInit` en game.js con ruido sin costuras (sin imágenes).
    Nombre del enemigo, números de daño y aro de crítico van por encima (`z-index:12`).
    Intensidad: opacidades de `.hzm` (0,3) y `.hzn` (0,46) y colores de `.hzt`.
    PENDIENTE: un fondo propio por incursión (idea: claro de noche con luna y cielo rojizo; se guarda con nombre nuevo y se indica en `INCS`; hoy `INC.zone` solo elige la zona).
    En Pruebas hay un botón «Renovar entradas de incursión» (`#tinr`).
  - INCURSIONES (más adelante): combates especiales a los que solo se puede entrar 2 VECES AL DÍA; sueltan una buena cantidad de piedras y otras piezas «guapas».
    Sin diseñar (jefes, dificultad, cómo se cuenta el día, recompensas): proponérselo al usuario antes.
    Distintas de las mazmorras, que siguen APARCADAS.
