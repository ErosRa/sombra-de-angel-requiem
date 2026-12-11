# Interfaz: taller de Orin (recetas y piedras)

Archivo: `src/js/taller_orin.js`; se pinta dentro de la tienda de Orin (`tienda.js`, pestañas `r` y `e`). Las dos pestañas son la recompensa de la misión del ala (`S.orinAla===2`, `docs/orin.md`): «Recetas» además con `toUnl()` (gemas o alguna esquirla) y «Piedras» con `toUnlP()` (equipo abierto).
- Solo materiales de DROP de monstruos (nada de madera, mineral ni refinados). Orin ya no vende Ceniza ardiente ni Ectoplasma (el Oscuro del Lobo está apartado y nadie los suelta).
- 📜 Recetas (`TO_R`, `toDo`): cada receta pide materiales concretos; tarjeta con tenido/necesario y botón «Canjear». Da `S.rec[magia]+1`. Sin límite diario (el freno son las esquirlas al usar la receta).
  Comunes (60 + 40 + 10 o 15 de un poco común): Cura, Escudo de luz, Relámpago, Hielo, Foco. Épicas: Prisa y Reflejos (4 alfa, 2 Núcleo de la Bestia, 60 común, 40 poco común). 
- 🌠 Piedras (sale con `S.unl.eqp`): arriba el botón ℹ️ «Cómo funciona» (`TO_INFO`, `SHST.orin.inf`) y debajo el canje por puntos (`TO_P`, `TO_RATE`=5, `toExch`): común 1, poco común 2, alfa y Joya del Carnicero 30, Núcleo 60; 5 puntos = 1 Piedra de Ascensión.
  Solo gasta las unidades necesarias (`toSpend`). Entran los materiales del Clan (cinta, tela, eslabón) y, para quien los tenga, Ceniza y Ectoplasma. Las esquirlas NO se canjean: salen solo del mineral.
- Ofertas extra: «Receta de Gema del olvido» (solo con la misión de Daren en marcha y una sola vez, `S.olGot`) y «✨ Esencia de fusión» (tras la misión de Daren). Ver `docs/equipo/fusion_gemas.md`.
- Pendiente: medir cuánto cae de Escama, Seda y Garra para ajustar cantidades.
