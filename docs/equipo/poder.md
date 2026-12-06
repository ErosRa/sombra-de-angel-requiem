# Equipo: poder de equipo y recomendado

Léelo al tocar el poder, el poder recomendado, el árbol o las mascotas como poder.

- PODER DE EQUIPO (idea del usuario): pieza = `PWP`[rareza] (30/50/75/111/162) × `lvF(nivel)` (lo que dan sus estadísticas; antes nivel × rareza lineal);
  personaje = suma de sus piezas; EQUIPO = media de los personajes del equipo (decisión del usuario).
  Recomendado por etapa `recPow` (tabla `PWREC` en `src/js/`: el simulador la lee de allí; la tabla llega hasta la 60 = 12.050, el máximo del juego es ~12.050-12.600; tras la 60, ×1,04 por etapa). De la 31 a la 50 = poder del equipo objetivo de cada etapa (`docs/equilibrio/escalera_equipo.md`; con él se gana ~75 %, no es el mínimo); hasta la 30 = poder de un jugador que SOLO lleva el equipo de Orin (todas las piezas entregadas hasta esa etapa, al nivel máximo de su rareza, repartidas entre los 3) + nivel máximo de esa etapa (5 por nivel; el nivel máximo es el de la etapa anterior, mínimo 1) + árbol gastado hasta donde dejan sus puntos (2 puntos por nivel × 3); sin mascotas ni drops (decisión del usuario: que el número coincida; no cambia la dificultad).
  Se ve en Batalla, en la línea de la etapa («💪 Poder X / Y»; colores en `powCol`, abajo);
  al tocarlo sale `powShow` con el poder de cada personaje y cómo subirlo (botón «Ir allí» a la Mochila).
  Copiado en el simulador (`prog.js`) y en el comprobador.
  · EL ÁRBOL TAMBIÉN ES PODER (pedido del usuario: «la subida de las stats de habilidades también es poder»): cada punto GASTADO en el árbol de habilidades (nodos, habilidades y barras) suma `TRPW`=3 (`trPow`; `eqPow` = solo las piezas; `chPow` = las dos cosas).
    En `powShow` cada personaje sale con «(equipo X + árbol Y + nivel Z)».
  · LAS MASCOTAS TAMBIÉN SON PODER (pedido del usuario; era el pendiente nº 19): `petPow(id)` suma al poder del personaje, sobre su poder base (piezas + árbol + nivel) × `w`,
    donde `w` = `PETPW`(0,5) × (pasiva de la mascota EQUIPADA en ataque + vida + defensa + velocidad, como fracción: +10 % = 0,1) + `PETPQ`(0,25) × (crítico + veneno/sangrado de la pasiva) + `PETPW` × (subestadística plana de ataque ÷ ataque del personaje sin ella + lo mismo con la vida; las subestadísticas son las de TODAS las mascotas desbloqueadas).
    `chPow` = piezas + árbol + nivel + mascotas; `powShow` lo enseña como «+ mascotas N».
    Orden de magnitud: con equipo, ~8-12 % del poder; sin equipo y a nivel bajo, más (las subestadísticas planas pesan más).
    `PWREC` subido un 8 % desde la etapa 10 (y la fórmula tras la 50, 1.440 → 1.555) A OJO, sin recalibrar: el jugador simulado de `recal.js` ya jugaba con mascotas, así que su poder medido no las contaba;
    si hace falta afinar, `recal.js` (pedirlo al usuario, tarda).
    Copiado en el simulador (`prog.js` `petPow`) y en `comprobar.js` (OK).
  · EL NIVEL TAMBIÉN ES PODER Y RECOMENDADO MEDIDO (el usuario: «el oso pide 85 y me lo paso de sobra con 33»): cada nivel del personaje suma `LVPW`=5 (`lvPow`).
    `PWREC` es el recomendado TOTAL (equipo + árbol + nivel).
    Decisión del usuario (el usuario: «el recomendado no es para ganar cómodo, es el MÍNIMO para poder ganar; por debajo te tienen que dar una paliza; en el poder te lo pasas jugando con habilidades, pociones y magias»):
    medido con `tools/equilibrio/recal.js`: jugadores simulados justo antes de cada etapa, encogidos o agrandados (niveles, nivel de piezas, árbol rehecho), jugando BIEN (críticos y esquivas al 75 %, pociones, sus magias);
    recomendado = poder con el que se gana la MITAD.
    Resultado: con un 85 % del recomendado se gana 0-10 % (desde la 13; en las 8-12 aún 20-35 %), con un 115 % ~95 %; etapas 1-7 se ganan siempre.
    Colores (`powCol`): rojo por debajo del recomendado, amarillo 100-110 %, verde 110 %+.
    Simulador: `PL.powGate`=1.
    Versión intermedia de unas horas: recomendado = ganar 8 de 10 jugando normal hasta la 30 y diseño de equipo desde la 31.
    Por qué 3 por punto: el árbol completo (80 puntos) es ~20-25 % del poder recomendado a la etapa 40, parecido a lo que aporta en combate.
