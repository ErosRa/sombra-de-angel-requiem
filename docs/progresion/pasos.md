# Pasos: etapas intermedias del Clan (HECHO y calibrado)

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
- Regla del número de pasos: uno por cada ~7 % de poder que haya que subir. Salen 23 pasos (la etapa 30, la Bestia, NO lleva pasos: tras vencerla se pasa directo a la 31, que abre el Clan y a Daren):

| tras la etapa | pasos | poder recomendado de cada paso |
|---|---|---|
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
- 31·1 2 Reclutas
- 34·1 2 Shinobi · 34·2 3 Murciélagos (anuncian al Murciélago alfa de la 35)
- 39·1 Kusarigama · 39·2 Shinobi + Kusarigama · 39·3 2 Jabalíes · 39·4 2 Lobos + Jabalí · 39·5 2 Kusarigamas ·
  39·6 2 Shinobi + Kusarigama · 39·7 3 Kusarigamas (antesala del Carnicero)
- 42·1 2 Serpientes · 44·1 Serpiente + 2 Arañas (anuncian a la Serpiente alfa) · 45·1 2 Arañas · 46·1 Shinobi + 2 Murciélagos
- 47·1 2 Kusarigamas · 48·1 Kusarigama + Shinobi · 48·2 2 Kusarigamas · 48·3 2 Shinobi + Serpiente · 48·4 Kusarigama + 2 Shinobi
- 49·1 2 Kusarigamas · 49·2 Shinobi + Kusarigama + Araña · 49·3 2 Kusarigamas + Serpiente · 49·4 3 Kusarigamas (antesala de Erik)
Si más adelante hay enemigos nuevos (con su mascota), se pueden poner en los pasos sin cambiar nada más.

## Dificultad de cada paso (cómo se calculará, igual que las etapas)
- Cada paso tiene su EQUIPO OBJETIVO a medio camino (en `tools/equilibrio/objetivo_equipo.js`), p. ej. de
  azul Nv29 (39) a morado Nv33 (40): azul Nv30 + 0/15/30/45/60/75/90 % de morado bajo.
- Su fuerza (`CLK` del paso) se mide con `escalera.js` para que con ese equipo se gane ~75 % (combate normal).
- Su poder recomendado es el de la tabla de arriba (o el que dé `escalera.js` con `pow`).
- Las etapas de siempre conservan su `CLK` y su `PWREC`: el muro (jefe 40, 49, 50…) pide exactamente lo mismo.

## Cómo funciona (código: `src/js/pasos.js`)
- Tablas: `PASOS` {etapa: [grupo de k de `FN_N`…]} (los enemigos de arriba), `PASOP` {etapa: [poder…]} (la tabla de arriba),
  `PASOK` {etapa: [CLK…]} (calibrado, ver «Calibración»). `CLK` y `PWREC` no se han tocado.
- Posición = `n*100+s` (s=0 la etapa, s≥1 el paso n·s): se ordena como un número (`px`, `pxN`, `pxS`, `pxNext`, `pxPrev`, `pxTxt`).
  `S.stage`/`S.best` siguen siendo etapas; `S.sub` = paso actual (0 = etapa entera), `S.bsub` = pasos superados tras `S.best`.
  `pxNow()` y `pxBest()` son la posición actual y la mejor; `pxCp()` el último punto de control (el último paso superado, o `cp()`).
- `foeOf(n,s)`, `grpOf(n,s)`, `grpEq(n,s)`, `grpR(n,s)`, `recPow(n,s)`: con `s>0` devuelven el enemigo, grupo y poder del paso.
  El enemigo de un paso lleva `s` y `clanK` usa `PASOK`. Nivel y premios (ryo, experiencia, materiales, mascotas, misiones) = los de
  un combate normal de su etapa N (el premio de grupo `GRPR` según el tamaño del grupo del paso).
- `boss()` es falso en un paso (sin premio de jefe ni cristales; nunca sale Valerius), también en 45·x.
- Cada paso superado es punto de control silencioso: al caer se vuelve a `pxNext(pxCp())`; se puede repetir, meter en el bucle y dejar en AFK. Al superar el primero sale una ventana que lo explica (`pasoTut`, flag `S.tutPs`). El último paso superado sigue contando aunque ya hayas superado etapas posteriores (`pxLastStep`).
  `S.route` guarda POSICIONES (al cargar, las viejas de etapa suelta pasan a `n*100`).
- `canGo`, `canLoop`, `autoOk`, `frontWarn`, `travel`, `nextStage`, `wipe`, `fightSave/Restore`, `afkCore/afkRoute/afkRate`, `matBulk`, `petKillG`
  y los botones ◀ ▶ trabajan con posiciones. En un paso nuevo (`pxNow()>pxBest()`) las habilidades van a mano.
- Al cargar (`pasoFix`, desde `load()`): se sanean `S.sub`/`S.bsub`; los pasos de etapas anteriores a `S.best` cuentan como superados; si la posición
  queda más allá de la siguiente a la mejor (p. ej. `S.best`=39 luchando la 40) pasa a 39·1.

## Mapa e interfaz
- Cada paso es una casilla estrecha (`.mn.mp`, `data-n` = posición) entre N y N+1, con su dibujo o grupo y «39·3» (sin nombre).
  Marcas como las etapas: ✔ superado, ⚔ el primero sin superar, 🔒 los siguientes. Los pasos no llevan 🚩.
- Barra de poder: «Paso 39·3 · Poder x / y»; debajo, mientras quedan pasos, «▓▓▓░░░░ al jefe» (o «a la 31» si la siguiente no es jefe).
- Al superar un paso: cartel «¡Paso 39·3!» y «Camino al jefe: 3/7» (en el último, «¡Último paso! Sigue la etapa 40»).
- Flechas ◀ ▶, mapa, «Repetir etapa» y trayectos funcionan igual con pasos.

## Calibración (2026-12-08, `tools/equilibrio`)
- El simulador trata el paso N·s como la «etapa» N+s/100 (`core.js`: `foeOf`, `grpOf`, `clanK` con `P.PASOK`, `foeStats`).
  `objetivo_equipo.js` da su equipo (clave N+s/100): entre `T[N]` y `T[N+1]` (misma rareza: nivel y fracciones repartidos; si cambia la rareza:
  piezas de N un nivel más y fracción de la siguiente de `T[N]` a 0,9). `escalera.js`: `"pasos":1` = solo pasos, `"conpasos":1` = etapas y pasos.
- Comando: `node escalera.js '{"cal":1,"pasos":1,"from":39,"to":39,"n":300,"pc":0.65,"pd":0.5}'` (objetivo 75 %, el primer paso encadena la vida de la etapa N).
- Resultado (= `PASOK`; ganaba 71-81 %):
  - 31: 1,28 — 34: 1,2 · 1,6
  - 39: 1,77 · 1,43 · 1,96 · 1,6 · 1,73 · 1,9 · 2,08
  - 42: 1,85 — 44: 1,91 — 45: 2,58 — 46: 3,23 — 47: 3,28
  - 48: 3,23 · 3,36 · 2,36 · 3,07 — 49: 4,2 · 3,84 · 3,29 · 4,47
- Irregular a propósito: el CLK depende del grupo (p. ej. 48·3 y 49·3 llevan Serpiente y dan menos CLK). Si molesta, suavizar a mano.

## Pendiente
- Probar con jugadores simulados (`PY.run`) que llegar al jefe sigue tardando lo mismo con pasos (no medido).
- Probar en móvil con equipo real.
