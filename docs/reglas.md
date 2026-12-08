# Reglas en detalle (sacadas de CLAUDE.md el 2026-12-05 para ahorrar fichas)
CLAUDE.md tiene el resumen de cada regla; aquí está el texto completo con sus fechas y motivos. Leer SOLO la parte que toque la tarea. Si algo choca, manda CLAUDE.md.

## Nombre del juego
Juego idle/RPG por turnos para navegador, en español, pensado para jugarse también en el móvil.
NOMBRE (decisión del usuario, 2026-11-30): «Sombra de Ángel: Réquiem» (Sombra de Ángel es el título de su libro). Se cambió porque «Crystal Chronicles» es parte de *Final Fantasy Crystal Chronicles* (Square Enix) y podía dar problemas de marca. Por dentro se conservan a propósito la clave de guardado `crystal-chronicles` (cambiarla borraría las partidas) y el archivo `dist/Crystal_Chronicles_Idle.html`. El repositorio se renombró a `sombra-de-angel-requiem` el 2026-11-30 (antes `crystal-chronicles`; el enlace viejo de Pages dejó de funcionar). Logo en `src/assets/img/logo_sombra_requiem.webp` (pantalla de inicio, ver `docs/interfaz/menu.md`).
Empezó como un único HTML hecho en el chat de claude.ai (proyecto "Juego") y se separó en archivos el 2026-11-27.

## Reglas y decisiones del usuario que siempre aplican
- MONEDA: la moneda se llama «ryo» (nombre elegido por el usuario el 2026-12-06; antes «oro»). «Gil» es de Final Fantasy. Solo cambia el texto visible: por dentro sigue `S.gil` y el id `gil`. El metal «Oro» (`oro_m`) es otra cosa y se llama igual.
- DIFICULTAD (decisión del usuario, 2026-11-30): el juego está pensado para 3 personajes desde la etapa 11; desde el Clan (31+) debe ser bastante difícil para obligar a farmear y fabricar equipo, que es lo que lo compensa. Ver `docs/equilibrio/objetivos.md`.
- LAS MAZMORRAS ESTÁN APARCADAS: no proponerlas ni empezarlas hasta que el usuario lo diga.
- NO existe sistema de mejoras globales por gil (Armería/Armaduras/Saqueo): no volver a añadirlo.
- Ningún personaje se balancea arriba y abajo en reposo (parecen flotar). Animación de reposo con fotogramas sí, con los pies fijos.
- CALIDAD DE VIDA / QoL (orden del usuario, 2026-12-01): en cada sistema nuevo o cambiado, dejar de base TODA la calidad de vida posible y valorar más: que lo habitual se haga a un toque, tocando directamente el elemento (carta, dibujo) en vez de recorrer menús o botones de texto, con confirmación Sí/No solo si se puede tocar sin querer. Ejemplos ya hechos: menú de farmeo táctil, tocar la carta «Farmeando» para traer al protagonista, pestaña propia de Magias. Al proponer un sistema, incluir en la propuesta su QoL.
- NOMBRES VISIBLES (corrección del usuario, 2026-12-01): en notas y al hablar con el usuario usar SIEMPRE el nombre que se ve en el juego (campo `[0]` de `EQ`, `MAT`, `ITEMS`…), NO el id interno de la receta ni un nombre viejo. Ejemplo: la katana legendaria se llama «Rompecráneos» (id interno `filo_bestia`; antes «Filo de la Bestia»). NO ir a revisar el código para comprobar nombres (sería lento, orden del usuario): si no estoy seguro del nombre visible, nombrar la cosa sin nombre propio («la katana legendaria») o preguntarle; y si el nombre sale de leer código que ya estoy tocando, usar el campo visible y no el id.
- ICONOS NUEVOS (orden del usuario, 2026-12-01): todo icono nuevo (habilidad, objeto, material, magia, estado, nodo…) usa un emoji PROVISIONAL y se apunta EN EL MOMENTO en `docs/arte/iconos.md` («ICONOS NUEVOS PENDIENTES», con su emoji provisional). Cuando haya 32 pendientes AVISAR al usuario (él lo fijó en 32 el 2026-12-01) y darle el prompt para Gemini. Mientras llegan las 3 hojas del plan («ICONOS PROPIOS»), seguir igual.
- TUTORIALES (decisión del usuario, 2026-12-04): con POCA LETRA y muy INTERACTIVOS (iluminar lo que hay que tocar, capa gris con hueco, cartel corto), como los de invocar, poción, habilidad del compañero, barra de etapas y bucle. Receta en `docs/tutoriales.md`.
- TARJETAS FLOTANTES (orden del usuario, 2026-12-04): TODA ventanita o tarjeta nueva que se abra se cierra TAMBIÉN pulsando fuera (además de la ✕). Solo las importantes (tutoriales, cinemáticas, avisos que no se deben perder) se cierran únicamente con su botón. Detalle en `docs/interfaz/menu.md`.
- SERVIDOR AL DÍA: el servidor solo acepta en el mercado y en la Arena lo que está en sus listas (`market_keys`, `arena_lista`), y la Arena combate con su copia de `arena_sim.js`. Al añadir o cambiar piezas, materiales, objetos, magias, habilidades, personajes, `RLV`/`NST` o números del combate de la Arena: `node tools/actualizar_servidor.js`, ejecutar `docs/supabase_actualizar.sql` en Supabase (Claude con el conector; sin él, el usuario lo pega) y desplegar `arena-combate` si lo avisa. Si no: «Ese objeto no se puede vender» o «Equipo no válido». Ver `docs/progresion/arena.md`.
- Quitar lo viejo del todo (código e imágenes) cuando algo nuevo lo sustituye.
- SIMULADOR (orden del usuario, 2026-11-30): NO ejecutarlo en cada cambio (tarda demasiado). Calcular a ojo o con cuentas sencillas. Solo se ejecuta cuando él lo pida, o si Claude lo cree necesario, se lo PROPONE y él acepta. Sí copiar a `tools/equilibrio` los cambios de fórmulas y números en el mismo momento . Ver `docs/equilibrio/simulador.md`. EL SIMULADOR SIEMPRE AL DÍA Y EXACTAMENTE IGUAL QUE EL JUEGO (orden del usuario, 2026-12-02): tras tocar números, tablas, habilidades, árbol o reglas, copiarlo al simulador y pasar `node tools/equilibrio/comprobar.js` (compara con el `src/js/` real; debe decir OK).
- NOTAS AL DÍA (orden del usuario, 2026-11-29): cada vez que cambies el código, corrige EN EL MISMO MOMENTO la nota de `docs/*.md` que lo describa para que coincida con el código. Apunta SOLO cómo está AHORA, con líneas cortas y de un solo tema: NO apuntes cómo estaba antes ni «antes: …; cambiado el …» (git ya guarda el historial; orden del usuario, 2026-12-05). Si el tema no tiene archivo, crea uno pequeño. Si una nota y el código no coinciden, manda el código: corregir la nota.
- Estado `S`: al añadir campos, darles valor por defecto en `fresh()` y fusionarlos en `load()` para no romper partidas viejas.
- Código de combate/efectos: usar SIEMPRE `ST(...)` en vez de `setTimeout`, `A(...)` para animar y `GT()` en vez de `Date.now()` (velocidad x2; ver `docs/combate/turnos.md`).
- NO poner `z-index`/`opacity`/`transform`/`filter` al contenedor `.fx` (rompe `mix-blend-mode` y salen cajas negras; ver `docs/combate/efectos.md`).
- `stBreak` repite la fórmula de `st()`: si cambias una, cambia la otra.
- Recortar imágenes de IA (fondo blanco): usar SIEMPRE el método probado de `tools/recortar.py` (personajes) o `tools/hoja_enemigo.py` (enemigos), y LEER ANTES `docs/arte/recortar.md` (pasos, revisión sobre fondo azul y oscuro, nombre nuevo).
- ANIMACIONES CON EFECTOS (orden del usuario, 2026-11-30): en cada enemigo/jefe nuevo NO basta con poner los fotogramas: pensar también en efectos y feedback (golpe con peso, aura en jefes, reposo lento y sin balanceo lateral, y efectos de movimiento: estela/rastro, polvo, líneas de velocidad, aro de luz al hacer dash…). Cada enemigo tiene que tener SU propia personalidad: la carga con temblor es solo una opción (la usa la Bestia), NO es obligatoria; hay otras (salto, zarpazo, embestida, escupir, pisotón…). Tomar como ejemplo la Bestia invocada, las habilidades del protagonista y el ataque final de Valerius. Nunca fundir fotogramas (marea). Receta en `docs/arte/animaciones.md` («RECETA PARA ANIMACIONES NUEVAS»).
- ENEMIGOS QUE SALTAN/EMBISTEN (2026-11-30): ponerles `fit`:20 en `EN` para que NO se pasen del aliado ni se salgan por el borde izquierdo de la arena (en el móvil la arena es más estrecha; le pasó al lobo alfa). Probar siempre en móvil (420 px) con 2 aliados. Ver `docs/arte/animaciones.md` («RECETA PARA ANIMACIONES NUEVAS», punto 8).
- VERSIÓN Y DERECHOS DE AUTOR (orden del usuario, 2026-11-30): el juego tiene derechos de autor (© 2026 ErosRa, todos los derechos reservados, NO comercializable sin permiso; archivo `LICENSE` y pestaña «Novedades» en Más; antes «Acerca de», renombrada el 2026-12-01). Pestaña «Novedades» (`p-about`) = `aboutInit()` en src/js/ con `VERNOTES` (la versión sale de `VER` del script de la pantalla de inicio de index.html: «Alfa 0.4», acceso anticipado; antes «Alfa 0.3.2», «Alfa 0.3.1», «Alfa 0.3», «Alfa 0.2.5», «Alfa 0.2.1», «Alfa 0.2» y «Alfa 0.1»). CADA VEZ que el usuario diga que hacemos una VERSIÓN NUEVA: subir `VER` (index.html) y añadir ARRIBA de `VERNOTES` un bloque con sus últimos cambios (en lenguaje sencillo). AVISO AUTOMÁTICO (pedido del usuario, 2026-12-01): al subir `VER` la pestaña «Novedades» y su grupo «Más» BRILLAN solos hasta que el jugador abre las notas (`S.verSeen` frente a `VERSION`, en `render`); en partida nueva no brillan. No hay que hacer nada más.
- MASCOTAS (decisión del usuario, 2026-11-30): cada enemigo nuevo con imágenes buenas se mete TAMBIÉN como mascota, en su posición (por orden de etapas, en `PKEYS`). Si es más de ATAQUE (como el lobo): pasiva de ataque (`p:"a"`, `g:"aaha"`); si es más DEFENSIVO (como el jabalí): pasiva de vida (`p:"h"`, `g:"hhah"`). Pasiva `pb` 6 % los normales, 10 % los jefes (+2 por ★). De momento NO se toca el simulador por las mascotas nuevas (orden del usuario: se reajustarán más adelante). Ver `docs/progresion/mascotas.md`.
- PROBAR ENEMIGOS/COMBATE EN EL NAVEGADOR (orden del usuario, 2026-12-05): usar `tools/probar_combate.js` (salta solo la pantalla de inicio, el nombre del protagonista y los tutoriales forzados); detalle en `docs/arte/probar_en_navegador.md` («PROBAR UN ENEMIGO EN EL NAVEGADOR»). No volver a tantear pantallas.
- Imágenes de IA: personajes sobre fondo BLANCO, efectos de luz sobre NEGRO; decir con sinceridad si una hoja sirve antes de implementarla (ver `docs/arte/iconos.md`).

## Estructura
- `src/index.html` – HTML de la interfaz (menú agrupado: Batalla, Personajes (Estadísticas, Habilidades, Magias, Mascotas), Fabricar (Farmeo, Taller), Mochila, Obtener (Colección, Invocar), NPCs, Más (Partida, Tutoriales, Pruebas); ver `docs/interfaz/menu.md`). El menú es una barra fija abajo en móvil y una columna a la izquierda en pantallas anchas (CSS al final de `style.css`).
- `src/style.css` – estilos (estética JRPG azul con fuentes Cinzel/VT323).
- `src/sprites.js` – tablas globales de imágenes: `VIMG` (Valerius), `VX` (golpes de Valerius), `LY` (Lyra), `LN` (Leon), `FW` (farmeo: `f` talar, `m` minar, `tree`). Solo rutas a `assets/img/`.
- `src/js/*.js` – la lógica, repartida por temas (mapa en `docs/ahorro_fichas.md`, punto F), scripts normales en ámbito global. El fondo de zona está en `ZBG`.
- `src/assets/img/` – sprites y fondos usados por el juego.
- `Efectos/` – hojas ORIGINALES de efectos hechas con Gemini (p. ej. `Hielo_hoja.jpg`), de donde se recortan las imágenes de `src/assets/img/fx_*`. No las carga el juego.
- `Iconos/` – hojas ORIGINALES de iconos de Gemini (no las carga el juego; recortes en `src/assets/img/ic_*`).
- `Leon/`, `Lyra/`, `Valerius/`, `Escenarios/` – arte original de partida (no lo carga el juego directamente).
- `backup/` – HTML original antes de separar. No tocar.
- `dist/Crystal_Chronicles_Idle.html` – versión de un solo archivo, GENERADA. No editar a mano.
- `docs/` – notas técnicas por tema (ver arriba).

## Comandos
- Probar: `powershell -ExecutionPolicy Bypass -File serve.ps1` → http://localhost:8080/ (en Claude Code: preview "juego").
- Generar el HTML único: `powershell -ExecutionPolicy Bypass -File build.ps1` → `dist/`. Solo si el usuario pide el archivo único; para jugar no hace falta.
- Las imágenes NO llevan `?v=N`: si se cambia una imagen existente, guardarla con un NOMBRE NUEVO (p. ej. `valerius_idle3.png`) y actualizar la ruta; si no, los móviles siguen mostrando la vieja en caché.
- `build.ps1` sustituye cada `assets/img/<nombre>.<png|jpg|webp|gif>` por un data URI, así que las imágenes nuevas deben referenciarse con esa ruta exacta.
- `index.html` carga `style.css?v=N`, `sprites.js?v=N` y `js/*.js?v=N`: al cambiar esos archivos, subir N para que los móviles no se queden con la versión vieja en caché (GitHub Pages cachea 10 min y algunos navegadores más). `build.ps1` quita el `?v=N` al incrustar.
- `.ps1` con acentos: guardar en UTF-8 con BOM (PowerShell 5.1).

## Móvil y nube
- Repositorio: https://github.com/ErosRa/sombra-de-angel-requiem (público, rama `main`).
- Web jugable (GitHub Pages, se actualiza sola al llegar cambios a `main`): https://erosra.github.io/sombra-de-angel-requiem/ — el `index.html` de la raíz redirige a `src/`.
- El usuario trabaja a menudo desde el móvil en sesiones de Claude Code en la nube (Linux, sin PowerShell):
  - Editar solo `src/`. No hace falta ejecutar `build.ps1`: Pages sirve `src/` directamente.
  - Probar con `python3 -m http.server 8080 -d src`.
  - Al terminar un cambio, llevarlo a `main` SIEMPRE y directamente, sin preguntar antes (orden explícita del usuario, repetida el 2026-11-28): fusionar la rama de trabajo en `main` y subirla. Después INFORMAR siempre de si el cambio ya está en `main` o no (dicho claro y al principio de la respuesta; no preguntar, solo informar).
  - LISTA DE PENDIENTES: vive en `docs/pendientes.md` (movida allí el 2026-12-02 para que `CLAUDE.md` pese menos en cada mensaje; antes estaba aquí). Abrirla SOLO cuando el usuario la pida, al terminar una tarea (para tacharla) o al apuntar una idea nueva.
  - MANTENER LA LISTA AL DÍA (orden del usuario, 2026-11-30): al terminar algo de la lista, BORRARLO de ella en el mismo momento (para que no parezca que falta); si surge una idea o tarea nueva, AÑADIRLA a la lista en el mismo momento. NUMERACIÓN SEGUIDA (orden del usuario, 2026-12-02): al borrar uno (hecho o desechado), renumerar los demás sin saltos; los nuevos van al final. Ya hechos y fuera de la lista: checkpoints, magias equipables y esquiva perfecta (Reflejos), mascotas, animación de muerte (personajes arrodillados), cartel de derrota. NO recitarle la lista tras cada cambio (orden del usuario, 2026-11-30): solo mostrársela cuando él la pida.
  - No explicarle que Pages tarda en publicar: ya lo sabe y normalmente son segundos. No repetir ese aviso ni lo de cerrar y reabrir la pestaña.
- En el PC: `git pull` antes de empezar para traer lo hecho desde el móvil. Al terminar un cambio en el PC, probarlo en el preview "juego" y PREGUNTAR antes de hacer commit y push a `main` (al revés que en la nube).
- El usuario solo juega en GitHub Pages. El artefacto de claude.ai ya no se mantiene: no regenerarlo ni publicarlo.
- Cada sitio (PC local, Pages) guarda su propia partida en localStorage.

## Convenciones
- Todo el texto del juego en español.
- Código compacto estilo ES5 (`var`, funciones cortas): mantener el mismo estilo.
- Debe funcionar en pantallas táctiles de móvil (pointer events, `viewport-fit=cover`).
- Batería: `render()` corre cada 0,1 s (no con el juego oculto). Toda función de pestaña que llame debe salir al principio si su panel está oculto
  y no rehacer `innerHTML` si no cambió (clave o texto guardado). `heroAnim` no hace nada con el juego oculto.

## Proponer antes de cambiar números (2026-12-08)
Cualquier cambio de estadísticas, números, personajes, enemigos o reglas del juego: primero se le hace la PROPUESTA (qué, valor y por qué), él piensa y acepta o no, y solo entonces se aplica.
Motivo: se aplicó lo pedido y luego quiso quitar un turno de la Luz sanadora porque ya curaba al lanzarla; otra vez se subió el murciélago sin pedirlo cuando el fallo era la fórmula.
Al arreglar un fallo no se tocan los números; si el arreglo exige cambiar uno, se propone aparte.
