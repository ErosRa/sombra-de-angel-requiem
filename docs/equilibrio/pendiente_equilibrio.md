# Pendiente de equilibrio

Lista general del juego: `docs/pendientes.md`. Notas del tema: `simulador.md`, `resultados.md`.

- SIN pasar el estudio completo con los valores actuales: dificultad hasta la 30 (MIDA 1,5/MIDH 1,3), grupos y rasgos, farmeo reducido, oro +25 %, equipo por personaje, magia CURA, Provocar. Al pasarlo, revisar sobre todo que en el Clan Lyra aguante con lo que cura (su cura sube con ataque, nivel y equipo) y que el jugador simulado sea más fuerte que antes por el equipo repartido (sin bajar la dificultad del Clan).
- Recalibrar `recPow`/`PWREC` con `recal.js` (mascotas y grupos aún no recalibrados); pedirlo cuando el usuario lo diga.
- El simulador no está calibrado con la experiencia real del usuario: con el equipo de Orin en un solo personaje, él NO supera las etapas 40 y 50 y el simulador sí. Calibrar con su caso (etapa donde se atasca, nivel, equipo) antes de usarlo para medir el ritmo del equipo.
- ~25 días hasta la 50: preguntar al usuario si le parece bien. El oro sobra poco; las piedras sobran (bajar el drop o subir su coste en morado/legendario); jefe 50 preparado solo ~42 %; jefe 40 sale fácil con el simulador (78-89 % a la 1.ª).
- Con la nueva fórmula del farmeo, la progresión simulada (días hasta la 50) puede cambiar: repasarla cuando el usuario lo pida.
- Propuesta sin aprobar (medida antes de los cambios del jefe): ataque de Valerius −20 % (`valA`=.8).
- Pasada la etapa 50 los enemigos suben a Nv 50 y el jugador se queda en 40: muro hasta que haya endgame. El equipo legendario da más vida (+165 %) que ataque (+74-87 %): igualarlo al hacer el set legendario. Mascotas futuras: subir sus subestadísticas por zona (p. ej. Clan +5/+16) para que todas pesen parecido.
- Subir `FOC_CD` si se quiere que Foco compense (`magias.md`).
- Foco, la tienda de Orin, las incursiones y el combate manual del jugador no se modelan (`simulador.md`).
