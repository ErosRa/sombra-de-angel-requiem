# Progresión: invocación y compañeros

Léelo al tocar la invocación, el equipo del grupo o las primeras invocaciones.

- Invocación: SOLO con cristales (3 por tirada, botón `sc`), nada de gil.
  (Radiante ELIMINADO el: antes salía 1 de cada 16 con ×2 de ataque y vida.)
  El pool son todos los personajes de `CH` menos el protagonista (26), Valerius incluido (`pull()`).
  La Colección (`buildGrid`) no muestra al protagonista.
  Los personajes suben de nivel solo con experiencia por victorias (`addXp`); ya no existe mejorar con gil.
- Equipo: el protagonista (26) va SIEMPRE fijo en el hueco 0 (carta dorada con insignia «Protagonista», no se arrastra) y hay 2 huecos de acompañantes.
  `fixTeam()` mantiene la regla (se llama en `cleanOwn`), `comps()` = acompañantes, `addComp(id)` para añadir.
  Si el protagonista farmea, deja de luchar: su hueco muestra «Farmeando» y `team()` solo devuelve a los acompañantes; al dejar de farmear vuelve al hueco 0 (`farmFree`).
- CARTAS RADIANTES ELIMINADAS (orden del usuario: «está muy roto»; un personaje se ponía el doble de fuerte solo por suerte en la invocación): se quitó la probabilidad 1/16 de `pull`, el ×2 de `st()`/`stBreak`, la etiqueta y el borde dorado de la Colección,
  el texto del tutorial/invocación, los botones de Pruebas «Radiante de Lyra/Valerius» y el segmento «Radiante» del desglose de Estadísticas (los índices de `stBlock` que marcan Equipo y pasiva pasaron de 3 y 5 a 2 y 4).
  `cleanOwn()` borra `rad` de las partidas guardadas, así que los personajes que ya eran Radiantes pierden el ×2.
  Copiado en `tools/equilibrio` (sin ejecutar el simulador).
- PRIMERAS INVOCACIONES FIJAS (pedido del usuario: con Lyra la etapa 5 cuesta demasiado): en `pull()` la 1.ª invocación (`S.pulls`=0) es SIEMPRE Valerius, la 2.ª (hacia la etapa 10) SIEMPRE Lyra y desde la 3.ª al azar sin repetidos.
  No afecta a quien ya había invocado.
  Por eso el tutorial de la habilidad del compañero (`docs/tutoriales.md`) siempre se hace con Valerius (Ataque final);
  el caso de Lyra (Bendición con golpe previo a Kuro) queda como reserva.
