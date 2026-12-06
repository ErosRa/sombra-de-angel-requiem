# Pendiente de equilibrio

Lista general del juego: `docs/pendientes.md`. Notas del tema: `simulador.md`, `resultados.md`.

- SIN pasar el estudio completo con los valores actuales: dificultad hasta la 30 (MIDA 1,5/MIDH 1,3), grupos y rasgos, farmeo reducido, ryo +25 %, equipo por personaje, magia CURA, Provocar. Al pasarlo, revisar sobre todo que en el Clan Lyra aguante con lo que cura (su cura sube con ataque, nivel y equipo) y que el jugador simulado sea más fuerte que antes por el equipo repartido (sin bajar la dificultad del Clan).
- `PWREC` 31-50 ya recalibrado (`escalera_equipo.md`); hasta la 30 sigue el valor viejo de `recal.js`.
- JUGADOR SIMULADO ARREGLADO (2026-12-06): `farmPlan` ahora elige la receta que antes se completa (el botín de jefe cuenta ÷40 porque el AFK no lo da) y `play.js` ya suelta botín de jefe en combate activo (antes `fk` lo tomaba como normal y nunca caía). Con eso llega a la 45 hacia el día 22-30 y a la 48 hacia el día 90: el cuello es el Acero del Clan y los Sellos (dorado ≈ 1.750 Acero por personaje), más los jefes (Joya del Carnicero 5 %, núcleo de la Bestia 4 %, colmillos alfa 5 %). Con la Joya al 25 % casi no cambia. DECISIÓN DEL USUARIO: ¿bajar Acero/Sellos de las recetas moradas y doradas, o subir el Acero del Clan? Medir los días hasta la 50 entonces.
- El simulador no está calibrado con la experiencia real del usuario: con el equipo de Orin en un solo personaje, él NO supera las etapas 40 y 50 y el simulador sí. Calibrar con su caso (etapa donde se atasca, nivel, equipo) antes de usarlo para medir el ritmo del equipo.
- ~25 días hasta la 50: preguntar al usuario si le parece bien. El ryo sobra poco; las piedras sobran (bajar el drop o subir su coste en morado/legendario); jefe 50 preparado solo ~42 %; jefe 40 sale fácil con el simulador (78-89 % a la 1.ª).
- Con la nueva fórmula del farmeo, la progresión simulada (días hasta la 50) puede cambiar: repasarla cuando el usuario lo pida.
- Propuesta sin aprobar (medida antes de los cambios del jefe): ataque de Valerius −20 % (`valA`=.8).
- Pasada la etapa 50 los enemigos suben a Nv 50 y el jugador se queda en 40: muro hasta que haya endgame. El equipo legendario da más vida (+165 %) que ataque (+74-87 %): igualarlo al hacer el set legendario. Mascotas futuras: subir sus subestadísticas por zona (p. ej. Clan +5/+16) para que todas pesen parecido.
- Subir `FOC_CD` si se quiere que Foco compense (`magias.md`).
- Foco, la tienda de Orin, las incursiones y el combate manual del jugador no se modelan (`simulador.md`).
