# Tarjetas flotantes: medidas y reglas

Otras notas: `menu.md`, `estilo_visual.md`.

## MEDIDAS APROBADAS (para acertar a la primera)
- Ancho máx. 360 px (92vw), letra 21 px, nombre 24 px, textos tenues 19 px, botones a todo el ancho de 21 px, ✕ de 30 px, acción principal resaltada (azul + borde dorado).
- Sale arriba si se tocó en la mitad de abajo y al revés; se cierra sola tras la acción (Equipar, Quitar).
- Modelo: la tarjeta de habilidades. Ejemplo: `#p-eq .invd.pop` en `style.css`.

## Cierre
- Regla (vale para TODA ventanita/tarjeta nueva): además de la ✕, pulsar fuera la cierra. Hecho en el menú de combate (`#cmd`), la tarjeta de equipar/quitar pieza de la Mochila (`#eqd.pop`) y la de desbloquear nodo del árbol (`.skc`): un `click` en fase de captura junto a `cmdClick`.
- `popup(html,go,out)`: con `out`=1 también se cierra pulsando fuera (la usa la ficha de mascota `petInfo`).
- EXCEPCIÓN: las importantes (tutoriales, cinemáticas, avisos que no se deben perder) SOLO se cierran con su botón.
- Tocar la carta de un personaje abre el menú de comandos (ataque, habilidades, magia, objetos); no hay atajo a Estadísticas por chocar con eso.

- AVISO «DESLIZA PARA VER MÁS» (pedido del usuario: el contenido de abajo no se descubría): `desliza.js` vigila el DOM y añade a toda `.ovl .win.long` una franja `.dzm` pegada abajo, visible solo mientras haya contenido por debajo.
  Las ventanas largas nuevas solo necesitan la clase `win long`; no hace falta código extra. La tarjeta del nodo de habilidades tiene el suyo propio (`skMore`, `.skmr`).
