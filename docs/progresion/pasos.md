# Pasos: etapas intermedias del Clan (DISEÑO, sin hacer)

Idea del usuario (2026-12-08): en el Clan el jugador pasa días atascado subiendo equipo sin ver avance.
Quiere que SIENTA que avanza, con más etapas entre medias, pero llegando al mismo muro en el mismo tiempo.
NO se toca la dificultad: las etapas de ahora, sus jefes, `CLK`, `PWREC`, premios y Selva se quedan igual.

## Dónde está el atasco (poder recomendado `PWREC`)
Casi todo el atasco está en cuatro saltos grandes; el resto sube un 2-15 % por etapa:
- 39 → 40 (jefe, morado): 1.185 → 2.000, +69 % (~10 días de piedras y Acero).
- 48 → 49: 5.090 → 7.000, +38 %. 49 → 50 (jefe, dorado): 7.000 → 10.045, +44 %.
- 30 → 31 (+24 %), 34 → 35 (+19 %), 42 → 43 (+17 %), 44 → 45 (+18 %).
- 50-60: saltos de 1-4 %, no necesita pasos (se puede revisar cuando haya partidas reales).

## La idea: «pasos» entre etapas
- Entre la etapa N y la N+1 se meten pasos: 39 → 39·1 → 39·2 … → 39·7 → 40.
- Los números de etapa NO cambian (así no se rompe nada que dependa de ellos: premios, nivel de enemigos,
  Orin, ranking, nube, partidas guardadas). El paso es «una etapa más» para el jugador, con su casilla en el mapa.
- Regla del número de pasos: uno por cada ~7 % de poder que haya que subir. Salen 25 pasos:

| tras la etapa | pasos | poder recomendado de cada paso |
|---|---|---|
| 30 (Bestia) | 2 | 539 · 578 |
| 31 | 1 | 666 |
| 34 | 2 | 912 · 967 |
| 39 | 7 | 1265 · 1351 · 1442 · 1539 · 1644 · 1755 · 1873 |
| 42 | 1 | 2530 |
| 44 | 1 | 3231 |
| 45 (jefe) | 1 | 3763 |
| 46 | 1 | 4292 |
| 47 | 1 | 4820 |
| 48 | 4 | 5425 · 5782 · 6162 · 6568 |
| 49 | 4 | 7524 · 8088 · 8694 · 9345 |

(Poder = reparto geométrico entre `PWREC[N]` y `PWREC[N+1]`.) Ejemplo 39 → 40: hoy ~10 días sin nada nuevo;
con pasos, uno nuevo cada ~1,5 días. Llegar al jefe 40 sigue pidiendo lo mismo: todo morado.

## Enemigos de cada paso (los que ya hay, sin arte nuevo)
Combinaciones nuevas de enemigos del Clan, de uno solo a parejas y tríos, que «anuncian» lo que viene.
Números = `k` de `FN_N` (0 Limo, 1 Murciélago, 3 Shinobi, 4 Kusarigama, 5 Lobo, 6 Jabalí, 7 Serpiente, 8 Araña, 10 Recluta). Máximo 3 por grupo.
- 30·1 Recluta · 30·2 Limo + Recluta
- 31·1 2 Reclutas
- 34·1 2 Shinobi · 34·2 3 Murciélagos (anuncian al Murciélago alfa de la 35)
- 39·1 Kusarigama · 39·2 Shinobi + Kusarigama · 39·3 2 Jabalíes · 39·4 2 Lobos + Jabalí · 39·5 2 Kusarigamas ·
  39·6 2 Shinobi + Kusarigama · 39·7 3 Kusarigamas (antesala del Carnicero)
- 42·1 2 Serpientes · 44·1 Serpiente + 2 Arañas (anuncian a la Serpiente alfa) · 45·1 2 Arañas · 46·1 Shinobi + 2 Murciélagos
- 47·1 2 Kusarigamas · 48·1 Kusarigama + Shinobi · 48·2 2 Kusarigamas · 48·3 2 Shinobi + Serpiente · 48·4 Kusarigama + 2 Shinobi
- 49·1 2 Kusarigamas · 49·2 Shinobi + Kusarigama + Araña · 49·3 2 Kusarigamas + Serpiente · 49·4 3 Kusarigamas (antesala de Erik)
Si más adelante hay enemigos nuevos (con su mascota), se pueden poner en los pasos sin cambiar nada más.

## Dificultad de cada paso (cómo se calcula, igual que las etapas)
- Cada paso tiene su EQUIPO OBJETIVO a medio camino (en `tools/equilibrio/objetivo_equipo.js`), p. ej. de
  azul Nv29 (39) a morado Nv33 (40): azul Nv30 + 0/15/30/45/60/75/90 % de morado bajo.
- Su fuerza (`CLK` del paso) se mide con `escalera.js` para que con ese equipo se gane ~75 % (combate normal).
- Su poder recomendado es el de la tabla de arriba (o el que dé `escalera.js` con `pow`).
- Las etapas de siempre conservan su `CLK` y su `PWREC`: el muro (jefe 40, 49, 50…) pide exactamente lo mismo.

## Reglas de juego
- Premios del paso = los de un combate NORMAL de su etapa N (ryo, experiencia, Acero y demás materiales,
  mascotas por cada enemigo, misiones). Nivel de los enemigos = el de N. Así no se gana más ni más rápido.
- Un paso tras un jefe (30·x, 45·x) NO es jefe: sin premio de jefe ni cristales, y nunca sale Valerius.
- Cada paso superado es un PUNTO DE CONTROL silencioso (sin cartel grande): al caer en un paso solo vuelves a
  ese paso, y desde ese momento se puede repetir, meter en el bucle y dejar en AFK como cualquier etapa superada.
  (Si no, un tramo como 36 → 40 tendría 12 combates seguidos sin descanso y sería MÁS difícil.)
- Al superar un paso: cartel corto «¡Paso 39·3!» y, si quedan, «Camino al jefe: 3/7» (sensación de avance).
- Automático: igual que las etapas, en un paso nuevo las habilidades van a mano.

## Mapa e interfaz (QoL)
- Cada paso es una casilla más estrecha entre N y N+1, con su dibujo o grupo y el número «39·3».
  Mismas marcas que las etapas: ✔ superado, ⚔ naranja el primero sin superar, 🔒 los siguientes.
- Barra de etapa: «Etapa 39·3». Flechas ◀ ▶, mapa, «Repetir etapa» y trayectos funcionan con pasos igual que con etapas.
- Bajo el número de la etapa, mientras quedan pasos: una barrita fina «▓▓▓░░░░ al jefe» (tocarla no hace nada).

## Partidas ya empezadas
- Los pasos de las etapas ANTERIORES a `S.best` cuentan como superados al cargar (nadie retrocede).
- Si el jugador está en el tramo de una etapa con pasos (p. ej. `S.best`=39 y luchando la 40), pasa a 39·1:
  son más fáciles que la 40, los gana rápido y ve avance.

## Cómo hacerlo (para Sonnet)
- Archivo nuevo `src/js/pasos.js` (antes de los que lo usen en `index.html`): tabla `PASOS` = {etapa: [grupo, grupo…]}
  con los enemigos de arriba, y `PASOK` / `PASOP` = {etapa: [CLK, …]} / {etapa: [poder, …]}.
- Estado: `S.sub` (0 = la etapa entera, 1… = paso) y `S.bsub` (pasos superados tras `S.best`), en `fresh()` y saneados en `load()`.
  `S.stage` y `S.best` siguen siendo números de etapa: así premios, niveles, Orin, ranking y nube no se tocan.
- Tocar solo lo que depende del orden: `nextStage`, `wipe`, `canGo`, `cp`/`cpAt`, `travel`, `canLoop`, trayectos (`S.route`),
  AFK (`afkRate`), `foeOf`/`grpOf` (enemigos del paso), `clanK` y `recPow` (valor del paso), `boss()` (falso en pasos),
  mapa (`buildMap`) y la barra de etapa. Comparaciones `S.stage>S.best` de «primera vez» deben tener en cuenta el paso.
- Simulador: `objetivo_equipo.js` y `escalera.js` con los pasos; calibrar `PASOK`; `node tools/equilibrio/comprobar.js`.
- Probar en móvil (420 px) el mapa con pasos.
