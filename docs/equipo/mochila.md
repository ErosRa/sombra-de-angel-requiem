# Equipo: mochila e inventario

Léelo al tocar la mochila, la tarjeta de pieza, el selector de personaje o el brillo de la mochila.

- MOCHILA (pestaña `eq`, panel `p-eq`): antes solo del protagonista; desde el 2026-12-02 cada personaje tiene su muñeco (ver «EQUIPO POR PERSONAJE»).
  Arriba, el muñeco en el centro (`HE.idle`, 4 fotogramas `hero_idle_*.png`, animados en `heroAnim`) con los 10 huecos alrededor (`SLOTS`: casco, peto, piernas, botas, guantes, anillo1, anillo2, colgante, pendientes, arma; clases `.sl-<hueco>` en `style.css`),
  la línea `#invb` (bonificación del equipo y ataque/PV totales) y el cuadro de datos `invDetail()` (`#eqd`).
  Debajo, `bagHtml()` (`#bgq`) con apartados `invCat`: ⚔️ Equipo (piezas SIN equipar, filtro por hueco `invTy`; se equipan con «Equipar», `eqPut`; bloqueado hasta `ul("eqp")`),
  🧱 Materiales (por tipo `MGRP`: Recolección / Mejora / Misión (Gema del olvido) / De enemigos / De jefes; Acero y Sello del Clan van en «De enemigos», sin apartado propio), 🧪 Objetos y 💠 Gemas.
  Todo lo pinta `renderInv()`.
  Al añadir un material de jefe o de una zona nueva, apuntarlo en `MGRP`.
  `S.eq` (hueco→pieza) y `S.bag` (LISTA de piezas guardadas).
  Las piezas (`EQ` = plantillas [nombre, tipo, icono, rareza, nivel de armamento]) son ÚNICAS: ver «ESTADÍSTICAS Y PIEZAS DE EQUIPO»; `eqBonus()` se aplica en `st(26)`.
  Los iconos de las piezas son emoji provisionales; las piezas se consiguen con las misiones de Orin, con la misión de crafteo de Daren y fabricándolas en el Taller (Pruebas también las da).
- PIEZA NUEVA Y MEJOR (idea del usuario): `rollPiece` marca cada pieza conseguida con `n:1` (misiones de Orin, Daren, Taller, botín).
  En la Mochila, una pieza con `n` solo se resalta (borde dorado que parpadea + etiqueta «⬆ NUEVO» en `style.css`, `.cell[data-nw]`; no usa verde para no confundirse con la rareza) si además MEJORA lo equipado:
  `eqBetter(p)` se la pone en su hueco (en anillos prueba los dos) y compara `eqScore()` = ataque × (1 + prob. crítico × (1 + daño crítico)) × vida ÷ (1 − reducción por defensa frente al enemigo de la etapa actual) × velocidad;
  mejora si sube más de un 0,05 %.
  Si es peor, no se marca nada.
  Las marcadas salen primero en la lista y el apartado «Equipo» muestra «⬆N».
  Al tocar la pieza (o equiparla) se quita `n` y el detalle dice «⬆ Mejora tu equipo actual» si lo mejora.
  Partidas viejas: sus piezas no tienen `n`, así que no salen como nuevas.
  Si se cambian las fórmulas de `st()`, `eqScore` las recoge solo (usa `st(26)`), pero conviene revisar los pesos.
- NIVEL EN LA ESQUINA (pedido del usuario): cada pieza lleva su nivel en la esquina superior izquierda de su icono, tanto equipada (huecos del muñeco) como guardada en la Mochila (`lvTag`, clase `.clv`).
- MOCHILA ILUMINADA (pedido del usuario): el botón «Mochila» del menú brilla mientras haya dentro una pieza marcada «NUEVO» (nueva y mejor que lo puesto), venga de Orin, del Taller o de misiones;
  se apaga al tocarla o equiparla.
  Materiales y objetos de combate no lo encienden (caen casi en cada combate).
- PROBABILIDAD DE LOS OBJETOS (pedido del usuario): al tocar un objeto en la Mochila sale su % de botín (enemigos normales y jefes ×3), calculado desde `DROPS` (`itemDropTxt`)
- SELECTOR DE PERSONAJE EN LA MOCHILA MÁS EVIDENTE (cambiado a petición del usuario): `#invch` ahora es un recuadro con la etiqueta «👥 Equipar a:», botones más grandes (el brillo dorado que probé en los no elegidos se quitó a petición del usuario).
  El tutorial de equipar (`eqShow`) añade una línea que avisa de que, con más compañeros, aparecen esos botones.
  Solo se ven con 2 o más personajes.
- MOCHILA: TARJETA FLOTANTE, DOBLE TOQUE Y BRILLO DEL NOMBRE (pedido del usuario).
  (1) Al tocar una pieza (de la lista o puesta en el muñeco) sus datos y botones (Equipar, Subir nivel, Quitar, Pasar a…, Destruir) salen en una tarjeta FLOTANTE (`#eqd.pop`, `invPop`: arriba si tocaste en la mitad de abajo de la pantalla y al revés, para no tapar la pieza), con ✕ para cerrarla (`data-a="iclose"`).
  Materiales, objetos y gemas siguen mostrando su ficha abajo.
  (2) DOBLE TOQUE (dos toques en <500 ms a la misma pieza, `invLast`): si el hueco de ese personaje está libre y puede usarla, la equipa sola (`eqPut(u,1)`, sin abrir la tarjeta).
  Si el hueco está ocupado, solo abre la tarjeta.
  (3) El nombre del personaje en «Equipar a:» BRILLA (`.bgc.gl`) solo si le falta una pieza en un hueco y hay en la Mochila alguna que pueda usar en ese hueco (`eqFill`).
- TARJETA DE PIEZA MÁS GRANDE (pedido del usuario): (AJUSTADO después: era demasiado grande, quedó en letra 21 px, nombre 24 px, tarjeta de 360 px como la de las habilidades) botones a todo el ancho,
  «Equipar» y «Subir de nivel» resaltados en azul con borde dorado, ✕ de 40 px y fondo en degradado.
  CSS al final de `style.css`.
- EQUIPAR / QUITAR CIERRAN LA TARJETA (pedido del usuario): tras «Equipar» o «Quitar» la tarjeta flotante se cierra (`invSel=null`)
