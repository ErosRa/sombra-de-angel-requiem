# Ahorro de fichas (tokens): investigación del 2026-12-05

## Por qué cada vez se gasta más (medido el 2026-12-05)
1. **Las conversaciones largas.** En cada mensaje, Claude vuelve a leer TODA la conversación desde el principio. Una sesión con 40 mensajes cuesta muchísimo más que 4 sesiones de 10. Es la causa nº 1.
2. **El modelo.** Opus gasta bastante más que Sonnet, y Sonnet más que Haiku. Hay que mirar qué modelo tiene la sesión al abrirla (el 2026-12-05 una sesión iba con Opus sin que el usuario lo supiera).
3. **`src/game.js` es enorme:** 567 KB (unas 160.000 fichas), 3.832 líneas y 764 funciones en un solo archivo. Hay 22 líneas de más de 1.000 caracteres; la línea 506 (`VERNOTES`, las notas de versión) tiene 16.475. Cada vez que una búsqueda pasa por esa línea, se lee entera (unas 4.500 fichas) aunque no sirva para nada.
4. **Las notas `docs/` son muy grandes y de líneas larguísimas:** 372 KB en total (~100.000 fichas). `arte.md` 67 KB, `progresion.md` 63 KB, `combate.md` 59 KB, `equipo.md` 57 KB. Sus líneas miden ~700 caracteres de media, así que leer «un trozo» es leer muchísimo. Además, la regla de apuntar «antes: …; cambiado el …» hace que crezcan sin parar: hay 495 fechas dentro de las notas y en `progresion.md` 35 de sus 90 líneas hablan de cómo era antes. Ese historial ya lo guarda git; no hace falta repetirlo en las notas.
5. **`CLAUDE.md` pesa 19,5 KB (~5.500 fichas) y se manda en CADA mensaje.** Mucho de lo que dice está repetido en `docs/` y en las notas de memoria.
6. **El simulador copia a mano los números del juego.** Cada cambio de números se hace dos veces (juego + simulador) y luego se comprueba. Pero `tools/equilibrio/juego.js` YA sabe cargar el `game.js` real: el simulador podría leer las tablas directamente del juego y desaparecería casi todo ese trabajo doble.
7. **Ayudantes (subagentes).** Cada uno empieza de cero y vuelve a leer todo; lanzar 4 a la vez gastó del 12 % al 24 % del uso en un instante. DECISIÓN DEL USUARIO (2026-12-05): se eliminan los ayudantes, no se usan nunca (carpeta `.claude/agents` borrada).
8. **Capturas de pantalla:** cada imagen cuesta bastante. Solo cuando de verdad haga falta verla.

## Plan (por orden de ahorro / riesgo)
- [ ] A. Hábitos (sin tocar código): una tarea por sesión; abrir sesión nueva al cambiar de tema; Sonnet por defecto; Opus solo para diseñar cosas difíciles.
- [x] B. HECHO el 2026-12-05: `CLAUDE.md` de 19,5 KB a ~6 KB; el texto completo de las reglas pasó a `docs/reglas.md`.
- [x] C. HECHO el 2026-12-05: `VERNOTES` y `TUTS` (textos de ayuda) pasaron a `src/textos.js` (una entrada por línea, cargado antes de `game.js`). Las notas de versión se añaden ahora en ese archivo.
- [x] D. HECHO el 2026-12-05: el simulador lee tablas y números del juego real (`tools/equilibrio/datos.js`); solo se copian fórmulas. `comprobar.js` dice OK.
- [x] E. HECHO el 2026-12-05: `arte`, `progresion`, `combate` y `equipo` pasaron a carpetas con un archivo por tema (`docs/combate/habilidades.md`…), líneas cortas y sin el historial «antes: …». La regla de `CLAUDE.md`/`reglas.md` ahora dice: apuntar solo cómo está AHORA.
- [x] G. HECHO el 2026-12-05: `docs/equilibrio.md` y `docs/interfaz.md` pasaron a las carpetas `docs/equilibrio/` y `docs/interfaz/` (un archivo por tema, ninguno de más de ~15 KB, sin el historial «antes: …»); `docs/pendientes.md` sigue en un archivo con cada punto en 1-3 líneas (el detalle largo pasó a `combate/grupos.md`, `arte/enemigos_clan.md` y `progresion/social.md`). COMPROBADO con grep: ninguna referencia a `equilibrio.md`, `interfaz.md` ni a los números viejos de pendientes (nº 26/28) queda rota; rutas nuevas todas existen; `CLAUDE.md` actualizado.
- [ ] F. (Más adelante, más riesgo) Partir `game.js` en varios archivos por tema (combate, equipo, interfaz, datos…).

## Estado del código (resumen)
Funciona y tiene buenas ideas (el comprobador del simulador, el gancho que solo avisa si hay fallo, el probador de combate). El problema no es que esté «mal», sino que está escrito muy apretado y todo junto: para un humano y para Claude cuesta encontrar y leer solo lo necesario. Separarlo por temas y con líneas normales lo hace más fácil de leer y mucho más barato de trabajar.
