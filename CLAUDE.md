# Sombra de Ángel: Réquiem
Juego idle/RPG por turnos para navegador (y móvil), en español. Por dentro se conservan a propósito la clave de guardado `crystal-chronicles` y `dist/Crystal_Chronicles_Idle.html` (no cambiarlos). Este archivo se manda en CADA mensaje: mantenerlo CORTO. El texto completo de cada regla, con fechas y motivos: `docs/reglas.md` (leer solo la parte que toque).

## Cómo hablar con el usuario
No es programador: lenguaje sencillo, sin jerga. Si hace falta un término técnico (rama, commit, caché…), explicarlo en una frase con una comparación cotidiana. Decir qué se hizo, por qué y qué tiene que hacer él. Ante opciones, recomendar una.

## Ahorrar fichas (se le acaba el uso; ver `docs/ahorro_fichas.md`)
- Leer solo lo necesario: buscar con Grep y leer el trozo exacto. NUNCA leer un `src/js/*.js` grande ni un `docs/*.md` grande enteros.
- NO usar ayudantes (subagentes) NUNCA: gastan muchísimo uso de golpe (orden del usuario, 2026-12-05). Trabajar siempre yo solo, con Grep y leyendo el trozo exacto. Lore: buscar en `docs/lore/indice.md`; para ESCRIBIR diálogos/historia leer el archivo concreto.
- Encargos de código grandes: darle al usuario el PROMPT listo para pegar en una sesión NUEVA de Sonnet.
- ELEGIR MODELO (orden del usuario, 2026-12-06; él trabaja con Sonnet): decidirlo NADA MÁS leer el encargo, ANTES de leer archivos. Si ya se ha leído para la tarea, terminarla aquí (cambiar de modelo obligaría a leer todo otra vez).
  - Haiku: cambiar un número o un texto, tachar/apuntar pendientes, consultas sobre notas, subir versión con notas dadas. Si el encargo es solo eso → decirle «esto lo puede hacer Haiku gastando menos» y darle el prompt.
  - Sonnet: lo normal (sistemas, enemigos, animaciones, arreglos con causa clara, cambios en varios archivos).
  - Opus: diseñar un sistema grande o complicado, un fallo que Sonnet no ha arreglado al primer intento, una reorganización grande del código → decirle «mejor abre una sesión con Opus» y darle el prompt.
  - El prompt: corto, con qué hacer, qué archivos tocar y lo ya averiguado. Si yo soy Haiku y el encargo me supera, decirlo y dar el prompt para Sonnet.
- Pruebas mínimas: pocas etapas, capturas solo si hacen falta, como mucho un retoque.

## LECTURA OBLIGATORIA (antes de actuar; falló 4 veces por escribir de memoria lo que ya tenía una nota)
Si la tarea es de la izquierda, ABRIR primero lo de la derecha (entero si es corto; ahorrar fichas NO excusa saltárselo). «Ya sé lo que dice» no cuenta.
- Prompt de imágenes para Gemini → `docs/arte/enemigos_base.md` y `docs/arte/recortar.md` (plantilla).
- Enemigo/jefe nuevo, o su ataque o efectos → `docs/arte/animaciones.md` (receta) y `docs/arte/enemigos_base.md`. El ataque NUNCA se deja genérico.
- Recortar hojas → `docs/arte/recortar.md`. Rasgo o jefe → `docs/combate/rasgos.md`, `jefes.md` y `docs/progresion/clan_31_60.md`.
- Lanzar el simulador (cualquier pasada) → `docs/equilibrio/simulador_rapido.md` (pautas para no tardar 1 h) y `simulador.md`.
- Fórmula de combate o poder → `docs/equilibrio/simulador.md`. Tutorial → `docs/tutoriales.md`.
Decirle al usuario, en una línea, qué notas se han abierto.

## Notas (`docs/`, leer SOLO la que toque)
`redes_sociales.md` (Instagram: reglas de publicar, SUBIR TAMBIÉN A HISTORIAS y borrar lo subido) · `marketing/` (estrategia, calendario del mes y `podcast.md`: receta de podcasts, LEER antes) · `orin.md` · `tutoriales.md` (orden de tutoriales + RECETA de tutorial forzado) · `pendientes.md` · `lore/indice.md` (solo tareas de historia; repo público: solo resúmenes) · `lore.md` · `facciones.md` · `mercado.md` · `reglas.md` · `ahorro_fichas.md`.
Carpetas con un archivo por tema (leer SOLO el que toque):
- `combate/`: `turnos` (barras, menú, x2, derrota) · `habilidades` (+ automático) · `redes` (árbol de cada personaje) · `efectos` (gestos, hielo, aro crítico) · `grupos` (varios enemigos) · `rasgos` · `jefes` (Valerius, Bestia).
- `arte/`: `enemigos_base` (receta de enemigo) · `enemigos_selva` · `enemigos_clan` · `jefes` (Bestia, alfas) · `personajes` · `animaciones` (receta de efectos) · `recortar` · `probar_en_navegador` · `iconos` (+ pendientes) · `logo`.
- `progresion/`: `guardado` · `nube` · `social` (amigos, chat, mercado) · `antitrampas` · `ranking` · `arena` (PvP automático) · `zonas_y_mapa` · `clan_31_60` (plan de enemigos y jefes del Clan) · `clan_prompts` (lo que falta del Clan + prompts) · `pasos` (etapas intermedias, diseño) · `afk` · `farmeo` · `invocacion` · `niveles` · `mascotas`.
- `interfaz/`: `mejoras_ui` (PAUTAS al crear o retocar cualquier ventana: LEER antes) · `menu` (pestañas, menús bloqueados, iconos de estado) · `pestanas` (Estadísticas, Magias, Novedades…) · `tutoriales_guiados` (motor y guías) · `tarjetas_flotantes` (MEDIDAS) · `estilo_visual` · `pantalla_inicio` · `pruebas`.
- `equilibrio/`: `simulador` · `objetivos` · `dificultad` (números de combate) · `economia` · `magias` · `resultados` · `pendiente_equilibrio`.
- `equipo/`: `recetas_plan` (HECHO; cómo queda en `materiales_y_taller`) · `estadisticas` · `niveles_y_piedras` · `incursiones` · `sets_y_legendarias` · `materiales_y_taller` · `mochila` · `magias_y_gemas` · `por_personaje` · `poder`.
Al añadir o cambiar un sistema, apuntarlo en su nota (no aquí).

## Reglas que siempre aplican (detalle en `docs/reglas.md`)
- PROPONER ANTES DE CAMBIAR (orden del usuario, 2026-12-08): números, estadísticas, personajes, enemigos o reglas del juego NO se cambian sin proponérselo primero y esperar su «sí»; arreglar un fallo no incluye tocar números. Detalle en `docs/reglas.md`.
- Nombres visibles: hablar y escribir notas con el nombre que se ve en el juego (campo `[0]` de `EQ`, `MAT`, `ITEMS`…), no el id. Sin revisar código solo para comprobarlo. La moneda se ve como «ryo» (por dentro `S.gil`).
- Notas al día: al cambiar código, corregir en el mismo momento la nota que lo describe, apuntando solo cómo está AHORA (sin «antes…»; el historial lo guarda git). Si nota y código chocan, manda el código.
- Pendientes: idea nueva → al final de `docs/pendientes.md` en el momento; hecho → borrarlo y renumerar. REVISAR SIEMPRE: cada vez que se termine o cambie algo (sistema, enemigo, nota, arreglo), buscar en `docs/pendientes.md` si lo toca y borrarlo/corregirlo EN ESE MOMENTO (orden del usuario, 2026-12-11; si no, él tiene que revisar toda la lista). Antes de recitar la lista, comprobarla contra el código y las notas. No recitarla salvo que la pida.
- Simulador (`tools/equilibrio`): igual que el juego. Números y tablas los lee solo del juego (no copiarlos). Tras tocar una FÓRMULA o regla (combate, poder, árbol), copiarla y pasar `node tools/equilibrio/comprobar.js` (OK). NO ejecutar el estudio completo salvo que lo pida él (o proponérselo).
- Dificultad: pensado para 3 personajes desde la etapa 11; desde el Clan (31+) bastante difícil (obliga a farmear y fabricar).
- NO: mazmorras (aparcadas), mejoras globales por oro, personajes que se balancean en reposo.
- QoL: en todo sistema nuevo, lo habitual a un toque tocando el propio elemento; Sí/No solo si se puede tocar sin querer. Incluir la QoL en la propuesta.
- Tarjetas flotantes nuevas: se cierran también pulsando fuera (salvo tutoriales, cinemáticas y avisos importantes).
- Ventanas largas: si llevan `.win.long` ya muestran solas «▼ Desliza para ver más» (`src/js/desliza.js`); usar esa clase y no hacer nada más.
- Diálogos: lo que diga un enemigo, jefe o personaje en combate va SIEMPRE en un globo (`globo(elemento,texto,ms)`, `src/js/globo.js`), nunca como texto suelto. Los carteles de aviso («¡Era él!») siguen siendo carteles.
- Tutoriales: poca letra, muy interactivos (receta en `docs/tutoriales.md`).
- Iconos nuevos: emoji provisional apuntado en `docs/arte/iconos.md` («ICONOS NUEVOS PENDIENTES»); al llegar a 32, avisar y darle el prompt para Gemini.
- SERVIDOR AL DÍA (comando único): tras añadir o cambiar piezas, materiales, objetos, magias, habilidades, personajes o números/reglas del combate de la Arena: `node tools/actualizar_servidor.js`. Ejecutar `docs/supabase_actualizar.sql` en Supabase (con el conector, Claude; sin él, pedírselo al usuario) y, si avisa, desplegar `arena-combate` y luego `--desplegado` (`docs/progresion/arena.md`).
- Enemigo nuevo: proponer antes 2-3 animaciones de ataque; cada uno con personalidad y efectos. LEER `docs/arte/animaciones.md` (receta) ANTES de implementar el ataque, nunca dejar el avance genérico (falló con Erik); `fit`:20 si salta/embiste; probar en móvil (420 px) con 2 aliados; meterlo también como mascota, SEA HUMANO O NO y sea jefe o normal (ver `docs/reglas.md`).
- Probar combate en el navegador: `tools/probar_combate.js`.
- Prompts de imágenes para Gemini: SIEMPRE empezar pidiendo «PIXEL ART detallado» (nunca olvidarlo; falló 2 veces; ANTES de escribirlo, leer `docs/arte/enemigos_base.md`: son hojas de 4 dibujos de reposo y de ataque, no imágenes sueltas), y seguir la plantilla de `docs/arte/recortar.md` (dibujos SEPARADOS, mirando a la DERECHA, fondo blanco, sin estelas).
- Imágenes de IA: personajes sobre BLANCO, efectos sobre NEGRO; recortar con `tools/recortar.py` / `tools/hoja_enemigo.py` leyendo antes `docs/arte/recortar.md`; decir con sinceridad si una hoja sirve.
- Versión nueva (cuando él lo diga): subir `VER` en `index.html` y añadir arriba de `VERNOTES` (en `src/textos.js`) los cambios en lenguaje sencillo. © 2026 ErosRa (archivo `LICENSE`).
- NOTAS DE VERSIÓN → SIEMPRE también en Discord (orden del usuario, 2026-12-08): al crear o cambiar `VERNOTES`, publicar/editar el mismo texto en `novedades-versión` (cómo: `docs/discord.md`).
- Quitar lo viejo del todo (código e imágenes) cuando algo nuevo lo sustituye.

## Código
- `src/js/*.js` (la lógica, 25 archivos por tema; mapa en `docs/ahorro_fichas.md` punto F; se cargan en el orden de `index.html`, sin IIFE: todo es global), `src/index.html`, `src/style.css`, `src/sprites.js`, `src/assets/img/`. No tocar `backup/` ni editar `dist/` a mano. Estilo ES5 (`var`, funciones cortas), todo el texto en español, táctil.
- ESCRIBIR PARA LEER BARATO (orden del usuario, 2026-12-05), en todo lo nuevo o lo que se toque: líneas de código de 160 caracteres como mucho; tablas con una entrada por línea; textos largos (ayudas, notas de versión, diálogos) en `src/textos.js`, no en `game.js`; comentarios cortos y sin fechas ni historia (eso lo guarda git). Notas `docs/`: un tema por archivo, párrafos cortos y, si un archivo pasa de ~15 KB, partirlo. No reformatear de golpe el código viejo: se arregla el trozo que se toca.
- REPARTIR EN ARCHIVOS (orden del usuario, 2026-12-05): cada sistema nuevo en su propio archivo de `src/js/` (añadir su `<script>` en `index.html` antes de `arranque.js`); tablas de datos y textos nuevos en archivos aparte (como `src/textos.js`). Si un archivo pasa de ~60 KB, partirlo. Lo que se ejecuta al cargar va en `arranque.js` o llama solo a funciones de su archivo o de uno anterior.
- Estado `S`: campo nuevo con valor por defecto en `fresh()` y fusionado en `load()`.
- Combate/efectos: `ST(...)` en vez de `setTimeout`, `A(...)` para animar, `GT()` en vez de `Date.now()`. Sin `z-index`/`opacity`/`transform`/`filter` en `.fx`. `stBreak` repite la fórmula de `st()`.
- Caché: al cambiar `style.css`, `sprites.js` o un `src/js/*.js`, subir el `?v=N` en `index.html` (el mismo para todos los `js/`). Imagen cambiada = nombre nuevo (sin `?v=`).

## Nube, git y pruebas
- Probar: `python3 -m http.server 8080 -d src` (en PC: `serve.ps1`). No hace falta `build.ps1` salvo que pida el archivo único.
- En la nube, AL EMPEZAR y sin comentarlo: `git fetch origin main` y poner el `main` local igual que `origin/main` (`git branch -f main origin/main`, o `git checkout -B main origin/main` si estás en él). El `main` local de una sesión nueva viene viejo; así no salta el aviso.
- En la nube: al terminar, fusionar en `main` y subir SIN preguntar, y decir al principio de la respuesta si ya está en `main`. En el PC: `git pull` antes y PREGUNTAR antes de subir.
- Web: https://erosra.github.io/sombra-de-angel-requiem/ (Pages sirve `src/`). No explicarle lo que tarda Pages en publicar. El artefacto de claude.ai ya no se mantiene.
