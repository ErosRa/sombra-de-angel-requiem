# Escalera de equipo del Clan (31-50) y poder recomendado

Notas del tema: `dificultad.md`, `objetivos.md`, `simulador.md`, `docs/equipo/poder.md`. Herramienta: `tools/equilibrio/escalera.js`; la tabla está en `tools/equilibrio/objetivo_equipo.js`.

## Idea
Para cada etapa hay un EQUIPO OBJETIVO: lo que llevan los 3 personajes (todos los huecos) para ganar ~75 % de los combates normales y ~60 % de los jefes. Con el equipo de 4 etapas antes se gana 0-25 %. El poder recomendado `PWREC` es el poder de ese equipo; la fuerza del Clan `CLK` se ha ajustado para que se cumpla.
Personajes al tope de nivel de la etapa (`lvOfStage(n-1)`, máx. 40), árbol gastado, mascotas como un jugador normal (dos subidas de nivel), sin gemas, críticos 65 %, esquivas 50 %. Cada combate empieza con la vida que queda del anterior (+25 %), como en el juego.

## Equipo objetivo (rareza · nivel de pieza · poder del equipo)
| etapa | equipo en los 3 | poder |
|---|---|---|
| 31 | verde Nv17, 85 % de huecos | 620 |
| 32 | verde Nv19 completo | 715 |
| 33-34 | verde Nv20 + 25-60 % azul (Nv21) | 780-860 |
| 35 (jefe) | azul Nv24 completo | 1025 |
| 36-39 | azul Nv25-29 | 1070-1185 |
| 40 (jefe) | morado Nv33 completo | 2000 |
| 41-44 | morado Nv34-38 | 2155-2975 |
| 45 (jefe) | morado Nv40 completo | 3510 |
| 46-48 | morado Nv40 + 30/55/85 % legendario (Nv41) | 4035-5090 |
| 49 | dorado Nv44 completo | 7000 |
| 50 (jefe) | dorado Nv48 completo (Nv50: ~90 %) | 10045 |
| 51-52 | dorado Nv48 completo | 10100-10300 |
| 53-56 | dorado Nv49 completo | 10600-11200 |
| 57-60 (jefe 60) | dorado Nv50 completo (el máximo del juego) | 11700-12050 |
`CLK` 51-60 calibrado con `escalera.js '{"cal":1,"n":300,"pc":0.65,"pd":0.5,"from":50,"to":60}'` (usar siempre pc .65 / pd .5 y `from` = la etapa anterior): 51 3,94 · 52 4,55 · 53 3,76 · 54 3,02 · 55 2,81 · 56 2,5 · 57 2,11 · 58 2,02 · 59 2,36 · 60J 1,99. Con todo dorado Nv50 y nivel 40 se ganan ~75 % las normales y ~60 % el jefe 60. Antes (CLK 3,9 plano) la 56-60 daba 0 % hasta con el máximo y el recomendado de la 60 (14.869) superaba el máximo posible (12.049).
Etapa 30 (Bestia): equipo de Orin, ver `dificultad.md`.
Comprobado: la etapa 49 con todo morado Nv40 se gana 0 %; el jefe 50 con dorado Nv44 6 %, Nv46 15 %, Nv48 68 %, Nv50 91 %.

## Selva 11-29 (misma idea)
Equipo objetivo (`objetivo_equipo.js`): blanco Nv10 hasta la 15, verde Nv11-20 y algo de azul Nv21 hacia la 29; con pocos huecos llenos (30 % en la 11 → 42 % en la 29 ≈ las 13 piezas de Orin). `CLK` ahora vale desde la 11 (`clanK` actúa en n>10), uno por etapa: 11 1,3 · 12 1,2 · 15 1,2 · 20J 1,4 · 23 1,0 · 27 1,1 · 29 1,0. Los valores salen de la medida, rebajados a mano en 11-21 porque el jugador real lleva menos equipo que el objetivo. El poder recomendado sube suave: 11 159 · 15 223 · 20 352 · 25 476 · 29 545 · 30 550 (jefe 30 con Orin Nv 28-29: ~520-530; ver `dificultad.md`). 1-10: `PWREC` rehecho a ojo (nivel y árbol ya suman ~11 por nivel).
Resultado con el jugador simulado (30 jugadores): 1-10 85 % · 11-20 60 % · 21-30 63 % a la 1.ª; jefe 10 59→96 %, jefe 20 75→95 %, jefe 30 11→79 % (a la 1.ª / preparado).

## Poder
- Poder de pieza = `PWP[rareza]` × `lvF(nivel)` (`PWP`=[30,50,75,111,162]); sigue lo que dan sus estadísticas (la fórmula vieja nivel × rareza lineal valía de más lo morado y regalaba Nv bajos: el recomendado de la 50 era ~1.570 y el equipo dorado ya lo pasaba de sobra sin poder ganar).
- Árbol (3 por punto), nivel (5 por nivel) y mascotas como antes. `recPow` tras la 50: ×1,04 por etapa.
- Hasta la 30 el recomendado no se ha tocado (las piezas azules Nv25-30 suman ~14 % más que antes).

## Coste de llegar (cuentas, jugador normal ~1.160 victorias/día)
- Subir los 30 huecos: verde 690 piedras · azul 960 · morado 1.500 · dorado (41→50) 2.700; ~139 piedras/día.
- Morado = ~20 Acero + 1 Sello (50 Acero) por pieza ≈ 2.100 Acero para los 3; dorado ≈ 60 Acero + 2-3 Sellos por pieza + Escamas de dragón (Carnicero, 25 %) ≈ 4.800 Acero; Acero 25 % de cada normal del Clan ≈ 290 al día.
- Estimación: unos 35-45 días hasta el jefe 50 de un jugador normal (la medida vieja era ~25). Sin confirmar con el usuario.

## Cómo repetir la medida
- `node escalera.js '{"lad":1,"n":150,"pc":0.65,"pd":0.5,"cfg":[[1,15]]}'`: gana con el equipo de la etapa, el de 4 antes y el de 4 después.
- `{"cal":1,"n":250,...,"from":31,"to":50}`: busca el `CLK` de cada etapa que da 75 % / 60 % (hacer 2 pasadas: cada etapa depende de la anterior). Tras cambiar el equipo objetivo, repetir y copiar a `CLK` (`base_combate.js`).
- `{"pow":1,...}`: poder del equipo objetivo → `PWREC` (`equipo.js`).
