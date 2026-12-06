# Pendiente de equilibrio

Lista general del juego: `docs/pendientes.md`. Notas del tema: `simulador.md`, `resultados.md`.

- SIN pasar el estudio completo con los valores actuales: dificultad hasta la 30 (MIDA 1,5/MIDH 1,3), grupos y rasgos, farmeo reducido, ryo +25 %, equipo por personaje, magia CURA, Provocar. Al pasarlo, revisar sobre todo que en el Clan Lyra aguante con lo que cura (su cura sube con ataque, nivel y equipo) y que el jugador simulado sea más fuerte que antes por el equipo repartido (sin bajar la dificultad del Clan).
- `PWREC` 31-50 ya recalibrado (`escalera_equipo.md`); hasta la 30 sigue el valor viejo de `recal.js`.
- HECHO 2026-12-06: ryo de subir pieza 50·1,127^l → 30·1,127^l (el ryo era el freno del final; piedras sobraban). Con eso la etapa 60 sale el día ~28-30 (objetivo del usuario: máximo 30 días). Antes salía el 41. Jugador simulado: ahora fabrica la legendaria aunque sustituya una morada ya subida.
- ESTUDIO 1-60 (ANTES de ese arreglo; el atasco de 200 días era del simulador, que no fabricaba las últimas legendarias) (2026-12-06, 24 jugadores, críticos 65 %, esquivas 50 %, sin incursiones): etapa 30 día 3 · 40 día 10 · 50 día 27 · 52 día 30. Normales a la 1.ª: 1-10 88 % · 11-20 64 % · 21-30 68 % · 31-40 55 % · 41-50 41 % · 51-60 27 %. Después se atasca: de 12 jugadores solo 1 completa la 60 (día 111-129); el resto se queda en la 52-58 a los 150-200 días con ~8-10 piezas moradas y ~22 legendarias. SIN DIAGNOSTICAR: qué frena las últimas piezas (candidatos: botín solo de jefe —Joya del Carnicero 5 %, colmillos alfa, núcleo—, Platino/Cerezo, piedras y ryo de subir a Nv50; el simulador gasta más ryo en tienda que en subir piezas). Antes de tocar la economía, mirar eso.
- Incursiones sin simular: el Cubil del Jabalí da como mucho ~24.000 ryo/día (Difícil), frente a ~120.000 ryo/día de un jugador del Clan; Pesadilla (30.000) pide poder ~10.300.
- El simulador no está calibrado con la experiencia real del usuario: con el equipo de Orin en un solo personaje, él NO supera las etapas 40 y 50 y el simulador sí. Calibrar con su caso (etapa donde se atasca, nivel, equipo) antes de usarlo para medir el ritmo del equipo.
- ~25 días hasta la 50: preguntar al usuario si le parece bien. El ryo sobra poco; las piedras sobran (bajar el drop o subir su coste en morado/legendario); jefe 50 preparado solo ~42 %; jefe 40 sale fácil con el simulador (78-89 % a la 1.ª).
- Con la nueva fórmula del farmeo, la progresión simulada (días hasta la 50) puede cambiar: repasarla cuando el usuario lo pida.
- Propuesta sin aprobar (medida antes de los cambios del jefe): ataque de Valerius −20 % (`valA`=.8).
- Pasada la etapa 50 los enemigos suben a Nv 50 y el jugador se queda en 40: muro hasta que haya endgame. El equipo legendario da más vida (+165 %) que ataque (+74-87 %): igualarlo al hacer el set legendario. Mascotas futuras: subir sus subestadísticas por zona (p. ej. Clan +5/+16) para que todas pesen parecido.
- Subir `FOC_CD` si se quiere que Foco compense (`magias.md`).
- Foco, la tienda de Orin, las incursiones y el combate manual del jugador no se modelan (`simulador.md`).
