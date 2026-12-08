# Interfaz: pautas para mejorar todas las pantallas

Léelo ANTES de crear o retocar cualquier ventana, pestaña o ficha. Objetivo del usuario (2026-12-07): mejorar TODAS las interfaces del juego como se hizo con las mascotas y las Estadísticas: menos letra, más intuitivo, desplegables.

## Pautas
- Menos texto, más iconos: lo que se pueda decir con un icono + número va así (casilla con icono y %). El texto explicativo largo va plegado o se ve al tocar.
- Desplegables: cada bloque muestra solo título + dato clave (nombre, total, barra) y se abre tocando el título (▸ cerrado / ▾ abierto). Empiezan cerrados. Receta: `stOpen`, `data-tg`, `stSec` en `src/js/pestanas.js`.
- Cada casilla tocable debe enseñar algo NUEVO (un ejemplo, un nombre completo), nunca repetir lo que ya se ve. Si lleva un % o un número, una frase corta explica qué significa («probabilidad de que caiga cada vez que ganas»).
- Acciones a la vista: lo que se hace a menudo (equipar/quitar, usar) es un botón en la propia fila de la lista, no dentro de una ficha de info.
- Estadísticas: la cabecera de cada bloque (`.sth.dsc`) es la barra-botón; la barra de colores y el desglose van debajo, sin caja alrededor.
- DESPLEGABLES QUE SE NOTEN (pedido del usuario, 2026-12-07: «se pueden pasar por alto»): todo desplegable parece un BOTÓN con borde, fondo y una flecha en CÍRCULO a la derecha (▾ azul cerrado, ▴ amarillo abierto). Clases en `style.css`: `.dsp` (barra o título; con `open` si está abierto), `.dsp.pill` (versión pequeña, p. ej. «ℹ️ Cómo se usa»), `.dsc` (solo la flecha, p. ej. en `.sth`, las recetas del Taller o las gemas). NUNCA un desplegable con solo ▸ de texto. Ejemplos: `stSec`, `autoBlock`, `renderCraft`.
- ✕ FIJA: si la ficha puede deslizarse, la ✕ va fuera de la zona que desliza (zona interior con `overflow:auto`), para poder cerrar desde cualquier punto.
- Cerrar fácil: las fichas de consulta llevan una ✕ fija arriba a la derecha (clase `.xcl`, siempre visible aunque se deslice) y se cierran también pulsando fuera. `popup(html,go,out,1)` (4.º parámetro) lo activa y quita «Entendido».
- EXCEPCIÓN, TUTORIALES SIN ✕ (decisión del usuario, 2026-12-07): los tutoriales, las cinemáticas y los avisos de «has desbloqueado…» NO llevan ✕ ni se cierran pulsando fuera: llevan solo «Entendido» abajo, porque el jugador tiene que leerlos enteros y bajar hasta el final para entender el juego. Si una ventana nueva es un tutorial, usar `popup(html,go)` normal (sin 4.º parámetro).
- TUTORIALES (revisar SIEMPRE al cambiar una pantalla): las guías buscan elementos por selector y los textos explican pasos. Dónde mirar: `eqStep` en `xp_gestos.js` (equipar/subir de nivel: usa `#p-eq button.slot[data-s]`, `.bgt[data-bc]`, `#eqd button[data-a]`, `#bgq button[data-b]`; elige el elemento VISIBLE porque el muñeco puede estar plegado), `tapHint` en `tutoriales.js` (gema: `#mgbody button[data-ge]`; habilidades: `#trv button[data-n]`, `.skc button[data-a=tgo|tunl]`), `GD` y las ventanas `xShow` (textos) y `TUTS` en `src/textos.js`. Si un elemento se duplica o se esconde, el selector debe seguir encontrando el que se ve.
- Casillas de la tira de la Mochila (`.eqstrip .slot`): son `position:relative` con `left/top:auto` para que el número de nivel (`.clv`, absoluto) quede dentro de su casilla.
- Probar siempre a 420 px de ancho con el dedo (casillas de al menos ~44 px).

## Hecho
- Estadísticas: bloques y secciones plegables.
- Ficha de mascota: botín en casillas con icono y %, ✕ arriba, botón Equipar/Quitar en la lista.
- Taller (se queda con la lista de recetas desplegables de siempre; al usuario le gustan más así): el texto de arriba es una línea + «ℹ️ Más información» plegable (`crHelp`).
- Habilidades: orden = puntos, Equipadas (con «ℹ️ Cómo se usa» al lado), «Automático» plegado justo bajo las equipadas, zoom, árbol y «Poder del árbol» SIEMPRE desplegado debajo del árbol (si ya está al final no hace falta plegarlo). Magias: «Cómo funcionan las gemas» y la descripción de cada gema van plegados (`skOpen`, `data-tg`, `tgClick` en `pestanas.js`); el árbol es más alto (460 px).
- Mochila: arriba solo la bonificación del equipo en casillas con icono (`eqChips`; el ataque y la vida totales están en Estadísticas); «Destruir sobrantes» es un desplegable con «ℹ️ Cómo funciona» dentro (`invDelInfo`); la ficha de pieza tiene la ✕ FIJA (el scroll es del contenido `.invsc`, no de la ventana); los metales y maderas nobles salen en «Recolección» (`nobKeys`); el muñeco sale SIEMPRE abierto y el jugador lo pliega con la barra «🧍 Muñeco» (`invDollOff`, `#dollbar`); plegado, los 10 huecos van en una tira (`#eqstrip`).
- Mascotas: bloque de bonus, la equipada con su barra de experiencia, y las no descubiertas en un desplegable «🔒 Por descubrir N» (`petLockOpen`) con cuadrícula de siluetas.
- Tienda de Daren y de Orin: pestañas Comprar/Vender, buscador, filtros y cuadrícula con ficha fija (`interfaz/tienda.md`).
- ✕ en: ficha de mascota, Poder de equipo, ficha de otro jugador (ranking), ficha de rival (Arena).
- Arena: elegir personajes con tarjetas con su cara (`.arpk`) y automático PvP en desplegables.

## Por hacer (revisar pantalla por pantalla; apuntar aquí lo que se vaya viendo)
- Mochila, Taller (recetas), Habilidades, Magias, Mercado, Social, Opciones, Novedades.
- Ventanas de Incursiones, Mercado y Gemas (hoy son avisos de desbloqueo con «Entendido»; valorar ✕ si se reabren desde un menú).
