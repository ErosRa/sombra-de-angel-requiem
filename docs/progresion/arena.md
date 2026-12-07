# Progresión: Arena (PvP online, combates automáticos)

Léelo al tocar la Arena. Diseño aprobado por el usuario el 2026-12-07. Código: `src/js/arena_sim.js` (combate sin pantalla) y `src/js/arena.js` (equipos y fotos).

## Etapas
1. HECHA: combate sin pantalla + equipos de defensa/ataque con foto y automático propio. Probado en local (`node tools/arena_prueba.js [nivel] [combates]`).
2. HECHA: SQL `docs/supabase_arena.sql` (ejecutar DESPUÉS de antitrampas y ranking). YA CREADO en Supabase por Claude con el conector (migración `arena_etapa2`, 2026-12-07)
   y probado como jugador (guardar y leer; datos de prueba borrados).
3. Rivales, ataque, puntos y repetición.
4. Pantalla «Arena» (grupo Social, ⚔️ provisional) y avisos al defensor.

## Equipos (`S.ar`)
- `S.ar.d` = DEFENSA (la que encuentran los rivales), `S.ar.a` = ATAQUE. Cada uno: `t` personajes (máx. 3; vacío = el equipo de la partida), `pet` mascota ("" = la equipada),
  `c` configuración automática propia `{au,aui,aum,aiw}` (mismo formato que `S.au`, `S.aui`, `S.aum`, `S.aiw`; si es null se copia la de la partida al usarla).
- `arnCopyCfg(sd)`: copiar la configuración automática de la partida normal (botón de un toque en la etapa 4).
- FOTO (`arnSnap`): por personaje, estadísticas YA calculadas con la mascota elegida (`st`), nivel, habilidades equipadas (`eqSk`), barra (`ybMax`), magias (`magics`)
  y piezas en bruto `{s,t,l,x}` (para que el servidor las valide con `market_keys`); más mascota `{k,s,lv,r,t}`, configuración y poder.
- La foto de DEFENSA se guarda al pulsar «Actualizar defensa» (`arnSaveDef`) y NO se pone al día sola; `arnStale()` = punto rojo si ya no coincide.
- La de ATAQUE se hace al pulsar «Atacar» (siempre al día: QoL, propuesta).

## Servidor (`docs/supabase_arena.sql`)
- Tablas (los jugadores no pueden leerlas ni escribirlas directamente): `arena_equipos` (foto de defensa y poder), `arena_puntos` (puntos, victorias y derrotas atacando y defendiendo, intentos), `arena_combates` (para la etapa 3).
- `arena_puede(u)`: perfil, no bloqueado, `profiles.best` ≥ 30, cuenta no exenta con 24 h. `arena_valida(u,foto)`: 1-3 personajes distintos (24, 25, 26), nivel 1-50,
  estadísticas numéricas (velocidad 40-200, crítico ≤ 100), barra 1-3, habilidades y magias que existen, piezas con `market_keys` (nivel y nº de estadísticas extra), mascota y poder ≤ `profiles.power` × 1,3 + 50.
- `arena_guardar(p_def)` → `{ok}` o `{error}`; lo imposible se apunta en `market_intentos` como «arena: …» (grave salvo poder, magia o pieza desconocida, que pueden ser versión vieja) y cuenta para el bloqueo automático.
- `arena_mia()` → `{puede, pts, gana, pierde, dgana, dpierde, def_at, def_pw}`.
- NO cubre: estadísticas infladas «posibles» (el servidor no recalcula las estadísticas desde las piezas); lo frena el tope de poder. Pendiente: recalcularlas en el servidor si hay abusos.
- Juego: `arnSaveDef(cb)` hace la foto, la guarda y la sube (`arnUp`); si falla queda `S.ar.d.up=0` y `arnSync` (llamado en `frPush`) la reintenta. `arnMine(cb)` lee `arena_mia` en `arnSt`.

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
- Puntos de Arena (inicio 1000), 3 rivales (más fácil / parecido / más difícil) con 🔄, 5 ataques al día con recarga, mismo rival máx. 2 veces al día para puntos.
- Amigos: SÍ se puede luchar; dan la mitad de puntos y no cuentan para el tope de repetidos; salen en una lista «Amigos» arriba.
- Pocos jugadores: rellenar con los que haya; mensaje corto si no hay nadie. Atacar a cualquier nivel (constante; pendiente de confirmar).
- Antitrampas: el servidor manda (exento, banned, antigüedad, etapa 30 con `profiles.best`); valida las fotos con `market_keys`; sin objetos reales.
  Propuesta: que el servidor vuelva a simular el combate con `arena_sim.js` (función de Supabase en el servidor, «edge function») para que el teléfono no pueda inventarse el resultado.

## Más adelante (no en la 1.ª versión)
- Temporadas de 2 semanas, ligas Bronce/Plata/Oro/Diamante/Leyenda y premios (por decidir con el usuario).
