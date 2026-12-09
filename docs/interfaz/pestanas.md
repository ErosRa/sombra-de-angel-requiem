# Pestañas concretas

Otras notas: `menu.md`, `pruebas.md`, `tutoriales_guiados.md`.

## Estadísticas (`p-stats`, grupo Personajes; `renderStats`, `stBreak`)
- Desglose de ATAQUE y PV de cada personaje con ◀ ▶ (base por rareza y rol, nivel, equipo, subestadísticas de mascotas, pasiva de la mascota equipada), barra apilada de colores, lista del equipo puesto y de las mascotas.
- Un bloque por estadística: ataque, vida, defensa, velocidad y, solo para el protagonista y Valerius, prob. de crítico y daño crítico.
- `stBreak` repite la fórmula de `st()` (si cambias una, cambia la otra; el total coincide con `st`). La Mochila también muestra «Ataque total / PV total» (`#invb`). Estadística nueva: añadirla a `stBreak` y a un `stBlock`.
- Bloque «Barra amarilla» (`ybBlock`, tras Velocidad): segundos por casilla (`CMDT`/2), casillas (`ybMax`×2, con las del árbol) y tiempo para llenarla entera; va por tiempo, no por velocidad.
- Cada bloque (Ataque, Vida, Defensa…) y las secciones Equipo puesto, Mascotas y General vienen plegados: se ve el nombre y la barra, y se despliega el desglose tocando el título (`stOpen`, `data-tg`).
- Bloque «⭐ Experiencia» (`renderStats`): barra grande `.xbar.xlg`, «X / Y (Z %) · te faltan N para el nivel M».
- Bloque «General» al final: victorias.

## Magias (`tmg`, panel `p-mg`; subpestaña de Personajes)
- `renderMg`/`mgClick`, selector de personaje `mgSel`/`mgKey`, huecos y gemas de magia (`gemBlock`). Se desbloquea con la primera gema (ver `menu.md`). El tutorial de la primera gema (`GD.gem`) ilumina Personajes → Magias y señala «Equipar» dentro.
- Para invalidar el dibujo hay que poner `mgKey=""` (todos los `skKey=""` ya lo hacen también).

## Novedades (`p-about`, icono 📰, grupo Más; `aboutInit()`)
- Versión (`VERSION`), notas (`VERNOTES` en `src/textos.js`, la más nueva arriba; cada versión es una lista de frases y de cabeceras `{h:"título"}` por temas) y derechos de autor («© 2026 ErosRa. Todos los derechos reservados»; no se puede comercializar sin permiso; mismo texto en `LICENSE`).
- La versión sale de `window.CCVER` (la constante `VER` del script de la pantalla de inicio de `index.html`: ÚNICO sitio donde se sube el número). Versión nueva: subir `VER` y añadir su bloque en `VERNOTES`. El autor es el del repositorio (ErosRa); el usuario puede pedir su nombre real.
- Aviso de versión nueva: `S.verSeen` guarda la última versión vista. Si `S.verSeen!==VERSION`, la pestaña `about` lleva la clase `glow` (y el grupo «Más» por herencia, ver `syncNav`); al abrir `p-about` se guarda y se apaga. Las partidas nuevas empiezan con `verSeen=VERSION`; las antiguas brillan la primera vez. Al subir `VER` vuelve a brillar sin tocar código.

## Tutoriales (`p-tut`, ❓)
- Lista `TUTS` en src/js/ (icono, título, descripción corta, HTML). Añadir uno = una entrada nueva en `TUTS`. No hay texto de ayuda largo bajo el combate.

## Partida
- Exportar/importar la partida como código de texto `CCI1:` + base64 del JSON de `S` (`svExport`, `svImport`, `svCode()`). Al importar se sustituye `S`, se guarda y se recarga la página para que `load()` migre los campos.
- Poder de equipo (`powShow`) y la ficha de otro jugador (`frView`) llevan ✕ arriba (`popup` con 4.º parámetro `x`); ver `mejoras_ui.md`.
- Habilidades y Magias: bloques plegables con `skOpen` (poder del árbol, ayuda de uso, Automático, ayuda de gemas, descripción de cada gema).
