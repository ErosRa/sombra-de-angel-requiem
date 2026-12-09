# Estilo visual de cartas, cabecera y pedestales

Todo al final de `style.css`. Otras notas: `tarjetas_flotantes.md`, `menu.md`.

- CARTAS DEL EQUIPO (`.pc` bajo la arena): marco dorado con doble borde interior y fondo con resplandor del color del personaje (`--c`), círculo brillante que pulsa bajo los pies (`.e::before`), nombre en mayúsculas doradas con rayita de adorno (solo la primera palabra: «Lyra», no «Lyra la celestial») y nivel en pastilla arriba a la derecha. El dibujo baja 16 px para que la pastilla no tape la cabeza. Conservan `rdy` (brillo al estar listo), `ko` (gris), `qd`.
- CARTA CAÍDA: al caer, `.pc.ko` se pone gris y cambia el dibujo de pie (`.vp`, oculto) por el agachado `KOI` (`img.kox`, 54 px) con la caída animada `koFall` como en la arena (solo al pasar de vivo a caído, vía `c._k` en `updParty`).
- PEDESTAL Y MARCO en otras pantallas (mismo estilo): retrato de Estadísticas (`.stf`), cartas de Colección e Invocación (`.card` con dibujo; nombre dorado en mayúsculas) y el muñeco de la Mochila (`.doll`, pedestal dorado). Las cartas de mascotas y otras `.card` sin dibujo no cambian.
- CABECERA (`.top`: título y contadores de ryo/cristales/colección): marco fino dorado con doble borde interior, título pequeño en mayúsculas espaciadas con degradado dorado y línea de adorno debajo, contadores (20 px) en fila debajo.

- La arena lleva `overflow-anchor:none` (`style.css`): si no, el navegador la usa para «sujetar» la pantalla y, al golpear, la página sube sola (se notaba sobre todo en las incursiones).
