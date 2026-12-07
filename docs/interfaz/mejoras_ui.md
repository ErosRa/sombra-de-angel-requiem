# Interfaz: pautas para mejorar todas las pantallas

Léelo ANTES de crear o retocar cualquier ventana, pestaña o ficha. Objetivo del usuario (2026-12-07): mejorar TODAS las interfaces del juego como se hizo con las mascotas y las Estadísticas: menos letra, más intuitivo, desplegables.

## Pautas
- Menos texto, más iconos: lo que se pueda decir con un icono + número va así (casilla con icono y %). El texto explicativo largo va plegado o se ve al tocar.
- Desplegables: cada bloque muestra solo título + dato clave (nombre, total, barra) y se abre tocando el título (▸ cerrado / ▾ abierto). Empiezan cerrados. Receta: `stOpen`, `data-tg`, `stSec` en `src/js/pestanas.js`.
- Cada casilla tocable debe enseñar algo NUEVO (un ejemplo, un nombre completo), nunca repetir lo que ya se ve. Si lleva un % o un número, una frase corta explica qué significa («probabilidad de que caiga cada vez que ganas»).
- Acciones a la vista: lo que se hace a menudo (equipar/quitar, usar) es un botón en la propia fila de la lista, no dentro de una ficha de info.
- Cerrar fácil: las fichas de consulta llevan una ✕ fija arriba a la derecha (clase `.xcl`, siempre visible aunque se deslice) y se cierran también pulsando fuera. `popup(html,go,out,1)` (4.º parámetro) lo activa y quita «Entendido».
- Excepción: tutoriales, cinemáticas y avisos de «has desbloqueado…» mantienen «Entendido» abajo (hay que leerlos enteros). No ponerles ✕.
- Probar siempre a 420 px de ancho con el dedo (casillas de al menos ~44 px).

## Hecho
- Estadísticas: bloques y secciones plegables.
- Ficha de mascota: botín en casillas con icono y %, ✕ arriba, botón Equipar/Quitar en la lista.
- ✕ en: ficha de mascota, Poder de equipo, ficha de otro jugador (ranking).

## Por hacer (revisar pantalla por pantalla; apuntar aquí lo que se vaya viendo)
- Mochila, Taller (recetas), Habilidades, Magias, Mercado, Social, Opciones, Novedades.
- Ventanas de Incursiones, Mercado y Gemas (hoy son avisos de desbloqueo con «Entendido»; valorar ✕ si se reabren desde un menú).
