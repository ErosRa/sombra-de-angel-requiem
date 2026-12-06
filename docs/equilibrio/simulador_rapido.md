# Pasar el simulador RÁPIDO (leer SIEMPRE antes de lanzarlo)

El 2026-12-06 una pasada tardó 1 h 30 min por hacerlo mal; la buena, con estas pautas, ~15 min. Instrucciones del simulador: `simulador.md`.

## Pautas
1. Empezar con `node tools/equilibrio/comprobar.js` (0,2 s). Si no dice OK, arreglarlo antes de nada.
2. NO lanzar de primeras el estudio completo (`estudio.js` con 20+ jugadores tarda 10-20 min y no dice POR QUÉ). Usar jugadores sueltos:
   - Fotos por días, 4-12 jugadores, 1-2 min: guion tipo `dias.js` (día en que cada jugador supera la 30, 40, 45, 50, 60; `PY.run({target:60,days:80})`, `PY.PL.onBest` guarda el día).
   - Diagnóstico de UN jugador parado: `PY.run` y volcar `G`: piezas por rareza y nivel, `G.mats`, ryo (`G.gil`), piedras, `G.ac` (ryo ganado/gastado por fuente), `R.wantRecipes(G).length`, `G.fp`, `G.grind`. Con uno o dos jugadores basta.
3. Siempre con el jugador normal calibrado: `PY.PL.pc=.65; PY.PL.pd=.5` (críticos 65 %, esquivas 50 %). Con otros valores no coincide con la calibración del Clan. Calibrar `CLK` con `escalera.js ... "from":<etapa anterior>` (si no, la primera etapa no encadena la vida y sale otro valor) y n=300.
4. Si un jugador simulado se atasca, sospechar PRIMERO del simulador, no del juego: mirar qué hace mal (qué no fabrica, qué no farmea, qué no sube) con el volcado del punto 2. En 2026-12-06 fueron 5 fallos del simulador (stat fija al subir pieza, almacén, talar para Ébano/Cerezo, no fabricar legendaria sobre morada, farmeo que retrocedía con 1 derrota).
5. Probar un cambio de número SIN editar el juego: variable de entorno que fija `C.P.xxx` antes de correr (p. ej. `UPG=30 node dias.js 6 60`). Cuando salga bien, aplicarlo al juego y a `core.js`.
6. Medir el freno mirando qué sobra y qué falta: piedras o materiales sin gastar y ryo siempre cerca de 0 = el freno es el ryo.
7. Ejecuciones largas: en segundo plano (`run_in_background`) y NO esperar con bucles de `sleep`; mientras, hacer otra cosa. Pocos jugadores y pocos días (`days:60-80` basta para ver si llega a la 60 en 30).
8. Objetivo vigente del usuario: la etapa 60 como máximo a los ~30 días de un jugador normal (hoy sale el día 24-30; ver `pendiente_equilibrio.md`).
9. Al acabar: `comprobar.js` en OK, notas al día, subir `?v=N` si se tocó `src/js/`, y avisar de lo que NO se midió.
