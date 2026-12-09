# Menú de pestañas y menús bloqueados

Otras notas: `tutoriales_guiados.md`, `pestanas.md`, `tarjetas_flotantes.md`, `estilo_visual.md`, `pantalla_inicio.md`, `pruebas.md`.

## Menú agrupado
- Abajo (móvil) o a la izquierda (PC) hay 6-7 botones de GRUPO (`GROUPS`, `syncNav` en src/js/): ⚔️ Batalla (Batalla, Incursiones, Arena) · 👥 Personajes (Estadísticas, Habilidades, Magias, Mascotas) · 🔨 Fabricar (Farmeo, Taller) · 🎒 Mochila (equipo, materiales, objetos y gemas en una pantalla) · 🔮 Obtener (Colección, Invocar) · 🧙 NPCs (oculto hasta la zona 2 o hasta conocer a Orin) · ⚙️ Más (Partida, Tutoriales, Novedades, Pruebas).
- Pruebas (oculta) se muestra solo en localhost o con una cuenta de la tabla `staff` (`devOk()`).
- Al abrir un grupo con varias pantallas salen sus pestañas en una fila arriba (`#subtabs`); cada grupo recuerda la última visitada.
- Los `.tab` ORIGINALES siguen en `#tabs` (oculto con CSS) y son los que mandan (mostrar/ocultar paneles, brillo `glow`, `hidden`): los botones de grupo y subpestañas solo les reenvían el clic.
- Añadir una pestaña: botón en `#tabs` + panel + incluirla en un grupo de `GROUPS`.
- Acompañantes: se añaden también tocando un hueco vacío de la Batalla (`compPick`). Cada uno lleva un botón 🔄 (`.swp`, esquina superior izquierda de su carta) que abre `compPick(id)` para SUSTITUIRLO por otro que esté fuera del equipo.

## Menús bloqueados (desbloqueo progresivo)
- Los menús sin desbloquear salen en GRIS con 🔒 (clase `lk` en el `.tab` original; `syncNav` la copia a los botones de grupo y subpestañas; un grupo está bloqueado si todas sus pestañas lo están). Al tocarlos sale `lockMsg` con la pista (`LKT`).
- Estado `S.unl` = {bag, eqp, sk, pet, farm, craft, mg, mkt, arena}:
  - Mochila (`eq`) = primer botín (`dropItems`, aviso `bagShow`).
  - Estadísticas y el muñeco/apartado «⚔️ Equipo» de la Mochila (gris con `.lkeq`) = primera pieza de equipo (`unlCheck`, o la primera de Orin en `qClaim` con el tutorial de equipar).
  - Habilidades = protagonista Nv 5. Mascotas = primera mascota (`petShow`). Farmeo = primer punto de control (`cpTut`). Taller = llegar al Clan/Daren (`S.npc`).
  - Magias (`S.unl.mg`, `gemUnl()`, pista `LKT.mg`) = primera gema. Mercado (`S.unl.mkt`) = jefe de la etapa 30 superado. Arena (`S.unl.arena`, grupo Batalla) = lo mismo.
- `unlMigrate()` abre lo que una partida vieja ya tenía (y marca los tutoriales como vistos).
- Añadir un menú bloqueable: entrada en `LKT` + condición en `unlCheck` (o en el evento que lo abre).
- El Taller no tiene recetas de nivel 5/10 (las da Orin): solo las de nivel 30 de la Selva (`F30`) y las azules+ del Clan; las plantillas `EQ` viejas se conservan para las piezas ya fabricadas.
- Los avisos emergentes (`POPS`) se pueden volver a ver en Más → Tutorial → «Avisos del juego».
- Brillo de la pestaña Mochila: brilla con `S.tutEq===1` solo si además hay alguna pieza en la Mochila (o una nueva mejor). En el selector «Equipar a:» de la Mochila los personajes no elegidos NO brillan.
- Brillo de Incursiones (`incGlow`, en `incursiones.js`): brilla si quedan entradas hoy y aún no has abierto la pestaña en este día (`S.inc.sn` = día visto); al abrirla se apaga hasta el lote de entradas del día siguiente. No brilla dentro de una incursión ni sin entradas.
- Brillo de Habilidades (y del grupo Personajes): brilla mientras algún personaje tenga puntos y un nodo del árbol que pueda comprar ya (`trAnyCan`, en `habilidades.js`), o Kuro tenga que elegir su primera habilidad (`skPending`). Solo brilla con puntos NUEVOS: `S.skSeen` guarda los puntos libres cuando el jugador abrió Habilidades (`trGlow`); aunque deje puntos sin gastar no vuelve a brillar hasta que gane más (subir de nivel).

## Pantalla principal
- Encima del mapa solo queda «💪 Poder X / Y» (y «🚩 etapa N» si vas por delante del punto de control). El título de la zona sale en la banda de color del mapa; el nº de victorias está en Estadísticas (bloque «General» al final de `renderStats`).
- `#stage` pinta el poder con `innerHTML` solo si cambia (`powKey`; las incursiones lo vacían para repintar); tocarlo abre `powShow` (ver `docs/equipo/poder.md`, «PODER DE EQUIPO»).
- No hay línea de crítico bajo el combate: la probabilidad se ve en Personajes → Estadísticas.
- En pantallas de 405 px o menos (muchos Samsung miden 360 px) las 3 cartas de Batalla (`.team .pc`) se encogen para caber en UNA fila (`@media (max-width:405px)` al final de `style.css`).

## Iconos de estado sobre la cabeza
- `updBadges`, clases `.sbs/.sb`: `stOf(id)` = estados de aliados (Prisa ⚡ con segundos, Reflejos 🔵 con ataques que quedan, bendición ✨ con turnos, veneno ☠ sin límite, aturdido 💫 con turnos); `foeSt()` = estados del enemigo (sangrados 🩸 y veneno ☠).
- Estado nuevo: una línea ahí (icono, g/d, turnos, texto). Iconos emoji provisionales.
- Todos van en la misma fila, uno a la derecha del otro (positivos y negativos), sin taparse; Provocar 🛡️ (borde naranja, `.sb.g.pv`) es uno más. Un estado nuevo NUNCA se dibuja suelto encima del personaje.
