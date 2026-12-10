# Interfaz: taller de Orin (recetas y esquirlas)

Archivo: `src/js/taller_orin.js`; se pinta dentro de la tienda de Orin (`tienda.js`, pestañas `r` y `e`). Las dos pestañas salen solo si `toUnl()` (gemas desbloqueadas o alguna esquirla).
- Solo materiales de DROP de monstruos (nada de madera, mineral ni refinados). Orin ya no vende Ceniza ardiente ni Ectoplasma (el Oscuro del Lobo está apartado y nadie los suelta).
- 📜 Recetas (`TO_R`, `toDo`): cada receta pide materiales concretos; tarjeta con tenido/necesario y botón «Canjear». Da `S.rec[magia]+1` o piedras de Ascensión. Sin límite diario (el freno son las esquirlas al usar la receta).
  Comunes (60 + 40 + 10 o 15 de un poco común): Cura, Escudo de luz, Relámpago, Hielo, Foco. Épicas: Prisa y Reflejos (4 alfa, 2 Núcleo de la Bestia, 60 común, 40 poco común). Piedras: 10 y 25.
- 🔷 Esquirlas (`TO_P`, `TO_RATE`=10, `toExch`): cada material vale puntos (común 1, poco común 2, alfa y Joya del Carnicero 30, Núcleo 60) y 10 puntos = 1 esquirla. Solo gasta las unidades necesarias (`toSpend`).
  Entran también los materiales del Clan (cinta, tela, eslabón) y, para quien los tenga, Ceniza y Ectoplasma.
- Pendiente: medir cuánto cae de Escama, Seda y Garra para ajustar cantidades.
