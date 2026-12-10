# Arte: iconos propios del juego

Léelo al añadir iconos, recortar hojas de iconos o convertir emojis.

## ICONOS PROPIOS DEL JUEGO (plan del, pedido del usuario)
Hoy TODOS los iconos son emojis del sistema (se ven distinto según el móvil y poco bonitos).
Plan: 3 hojas de 6×6 iconos (108) de Gemini, pixel art detallado de JRPG (contorno oscuro grueso, azul noche + dorado, legibles a 32 px), fondo BLANCO liso, sin texto ni marcos, iconos separados.
Orden de lectura (izquierda→derecha, arriba→abajo) = el de abajo.
Después: recortarlos con `tools/recortar.py`/`cutlib` (cada icono = una pieza conectada, ordenados por filas), guardarlos como `src/assets/img/ic_<id>.webp` (nombres NUEVOS, ver caché),
y sustituir los emojis por `<img class="ic">` en los sitios (menú `GROUPS`/`#tabs`, `MAT`, `ITEMS`, `MG`, `HSK`, `EQ`, red de habilidades `TRSTAT`/`TRN`, estados, monedas…).
Reusar la hoja 1 como referencia de estilo al pedir las otras dos.
- HOJA 1, MENÚ Y SISTEMA: 1 batalla (espadas cruzadas), 2 personajes (dos siluetas), 3 fabricar (yunque), 4 mochila, 5 invocar (cristal mágico), 6 NPCs (mago con capucha), 7 más (engranaje), 8 incursiones (castillo),
  9 colección (libro), 10 estadísticas (gráfico de barras), 11 habilidades (red de nodos), 12 magias (gema), 13 mascotas (huella), 14 farmeo (hacha y pico), 15 taller (martillo), 16 partida (guardar), 17 tutorial (interrogación),
  18 novedades (pergamino), 19 pruebas (matraz), 20 ryo (moneda), 21 cristal de invocación, 22 estrella dorada, 23 candado, 24 punto de control (bandera), 25 mapa, 26 tienda (bolsa de monedas), 27 misión (pergamino con !),
  28 recompensa (cofre), 29 trofeo, 30 jefe (calavera con cuernos), 31 automático (robot), 32 velocidad x2 (doble flecha), 33 aviso (triángulo !), 34 hecho (✓), 35 cerrar (✕), 36 cambiar (flechas circulares).
- HOJA 2, COMBATE: 1 ataque, 2 vida, 3 defensa, 4 prob. crítico (diana), 5 daño crítico (explosión), 6 velocidad, 7 barra amarilla, 8 experiencia, 9 punto de habilidad,
  10 centro del árbol, 11 nodo de barra (+1 segmento), 12 turno (reloj), 13 Tajo sangrante, 14 Estocada venenosa, 15 Sombras, 16 Ataque final (Valerius), 17 Bendición celestial (Lyra),
  18 Provocar, 19 Tajo en cruz (ahora es el icono del Golpe quebrantador de Valerius), 20 Escudo de luz, 21 Relámpago, 22 Hielo, 23 Foco, 24 Reflejos, 25 Prisa, 26 Poción,
  27 Ultra poción, 28 Panacea, 29 Elixir, 30 Antídoto, 31 Pluma de fénix, 32 estado Veneno, 33 estado Sangrado, 34 estado Aturdido, 35 estado Provocado, 36 estado Escudo activo.
- HOJA 3, MATERIALES Y EQUIPO: 1 madera, 2 mineral, 3 colmillo de lobo, 4 piel de lobo, 5 colmillo de jabalí, 6 cuero de jabalí, 7 ala de murciélago, 8 escama de serpiente,
  9 seda de araña, 10 garra de oso, 11 gel de limo, 12 ceniza ardiente, 13 ectoplasma, 14 piedra de Ascensión, 15 esquirla arcana, 16 colmillo del Lobo alfa, 17 colmillo del Jabalí alfa,
  18 núcleo de la Bestia, 19 Joya del Carnicero, 20 y 21 (núcleo de gólem y tentáculo de kraken: quitados del juego), 22 acero del Clan, 23 sello del Clan, 24 arma (katana), 25 casco, 26 peto, 27 grebas,
  28 botas, 29 guantes, 30 anillo, 31 colgante, 32 pendientes, 33 hueco de gema vacío, 34 gema de magia, 35 mejora de pieza (subir de nivel), 36 vender (monedas en una mano).

### ICONOS NUEVOS PENDIENTES (se rellena SOLO desde aquí, a partir de las 3 hojas de arriba)
Regla (orden del usuario): cada habilidad, objeto, material, magia, estado, nodo, pestaña, etc. NUEVO que necesite su propio icono se apunta aquí EN EL MOMENTO, y mientras tanto usa un emoji PROVISIONAL (anotado entre paréntesis).
Cuando haya 32 pendientes (casi una hoja, el usuario lo cambió de 36 a 32 el), AVISAR al usuario y darle el prompt (misma parte común que las hojas 1-3, ver arriba).
Al implementarse, borrarlos de esta lista y de este apartado.
Pendientes ahora (22/32): Gema del olvido (🌀 provisional, `gema_olvido`: gema opaca y gris sin brillo), Esencia de fusión (✨ provisional, `esencia_fusion`: una chispa de luz dentro de una ampolla), pestaña «Arena» (🏟️ provisional, `ICTAB.arena`: un coliseo o dos espadas cruzadas sobre un escudo), habilidad «Luz sanadora» de Lyra (💖 provisional, `ic("lyheal")`: manos de Lyra con un corazón de luz), Pergamino del Minero, 4 rasgos, habilidad «Espada sísmica» de Valerius (🌋 provisional, `ic("quake")`: espada clavada en el suelo con grietas), 2 habilidades de jefe, 3 materiales y 7 materiales nobles (los de abajo).
Pergamino del Minero (📜 provisional, que el automático cambia por el icono de misión `ic_quest`; Mochila → Objetos y botón en Farmeo): un pergamino atado con cinta morada y un pico/cristal (el del Leñador ya tiene el suyo, `ic_scroll_wood`).
- Rasgo «División» ✂️ (Limo, `t_split`): tijeras o un limo partido en dos.
- Rasgo «Compañerismo» 📣 (Recluta, `t_squad`): megáfono o puño con cinta.
- Rasgo «Camuflaje» 🌫️ (Shinobi, `t_veil`): nube de humo o silueta que se desvanece.
- Rasgo «Cadena» ⛓️ (Kusarigama, `t_chain`): eslabones de cadena con una bola de pinchos.
- Jefe Serpiente alfa: «Muda» 🐍 (`serpChk`; serpiente que deja su piel vieja) y «Constricción» 🐍 (`serpCons`; serpiente enroscada apretando); hoy solo salen en el cartel como emoji.
- Materiales «Cinta de recluta» 🎗️ (`cinta_recluta`), «Tela de camuflaje» 🥋 (`tela_camuflaje`) y «Eslabón de cadena» ⛓️ (`eslabon_cadena`): cinta de tela atada, un trozo de tela gris con rayas y un eslabón de hierro.
- Materiales nobles (`plata` 🥈, `oro_m` «Oro» 🥇, `platino` 🏅, `roble` 🌳, `ebano` «Ébano» 🌑, `cerezo` «Cerezo sagrado» 🌸) y «Escama de la Serpiente alfa» 🐲 (`escama_serpiente_alfa`): lingotes de plata, oro y platino; troncos de roble, ébano oscuro y cerezo rosado; una escama grande de serpiente alfa.
Anotado por si se repite hoja: el BASTÓN (`ic_eq_staff`, hoja 4) salió algo fino (alto y delgado, con el cristal pequeño); sirve, pero se puede pedir otro más grueso.
(Hechos el con la hoja 4 y quitados de esta lista: Reflejos, Antídoto, colmillos de jabalí/Lobo alfa/Jabalí alfa, Personajes, Mascotas, Foco, Habilidades, katana, Defensa rota, Sanación, Bastón, Destruir, cofre, pergamino del Leñador, ala de murciélago alfa, candado, Poder, Revivir, Cura, jugadores conectados, Amigos, Chat, Social, Mercado, Ranking, Ampliar almacén y los 6 rasgos + presa.)
Candidatos a icono nuevo que aún NO existen (sin contar hasta que se necesiten): zona Selva (árbol), zona Clan (aldea), AFK (dormir), diálogo, tiempo ralentizado (reloj de arena),
dado/probabilidad, entrada de incursión (puerta), hacha, pico, fuego/Llamarada, estrella vacía, dificultad (3), victoria, derrota, revivir, mascota equipada, pieza nueva, equipar, pausa.

### ICONOS PROPIOS: ESTADO
HOJA 4: 35 iconos de `Iconos/hoja4_pendientes.jpg` (1024×1024, 6×6 casillas con LÍNEAS GRISES ~220 entre casillas; cada casilla mide 162,5 px y la rejilla empieza en 24,5 px; la casilla 36 está vacía) recortados por casillas (no por piezas conectadas),
6 px de margen para quitar las líneas, relleno de fondo desde fuera (blanco ≥212 y poco saturado), y en los iconos con aura (ala alfa, paloma, colmillos alfa, Poder, Reflejos, cofre) el halo se pasó a transparencia suave.
Nombres: `ic_reflect2`, `antidote2`, `fang_boar2`, `fang_alpha2`, `fang_boar_alpha2`, `chars2`, `pet3`, `focus2`, `skills2`, `eq_weapon2`, `lock3` (sustituyen a los viejos, que se borraron) y nuevos `st_defbreak`, `heal`, `eq_staff`, `destroy`,
`chest`, `scroll_wood`, `wing_bat_alpha`, `power`, `revive`, `cure`, `online`, `friends`, `chat`, `social`, `market`, `rank`, `storeup`, `t_hunter`, `t_armor`, `t_leech`, `t_venom`, `t_web`, `t_fury`, `mark` (rasgos y presa en `TRI`/`foeRow`).
La carpeta `Iconos/` guarda los ORIGINALES de iconos (no los carga el juego).
Pasados al automático (`EMI`): 💢 🧰 🕊 💚 🧛 🎣 🪨 ☣ 😡 📌 💪 🏪; los ambiguos (🤝 💬 ⬆ 👥 🔨 de Taller) se ponen con `ic("id")` en su sitio (menú `ICGR`/`ICTAB`, cabecera `#onl`, botón del chat, Destruir, `fup`).
El icono de Reflejos ahora sí se usa (magia, estado de la arena y texto flotante).
HECHO: las 3 hojas de Gemini (108 iconos) están recortadas en `src/assets/img/ic_<id>.webp` (128×128, lossless; se cortaron en `tools`-style con `cutlib` por casillas 6×6 y se quitó el blanco encerrado dentro de los huecos, ver abajo) y tabla `IC` en `sprites.js`.
Función `ic(id)` en src/js/ (devuelve `<img class="ic">`, o "" si no hay icono → se usa el emoji provisional).
Puestos: menú de grupos y subpestañas (`ICGR`/`ICTAB`), cabecera (ryo, cristales, colección), materiales (`MAT[k][1]`), objetos (`ITEMS[k].i`), magias (`MG[k].ic`, salvo Reflejos), habilidades (`HSK`),
equipo por tipo (`EQ[k][2]`, huecos `SLOTS`, categorías del Taller `CRC`), oficios (`JOBS`), estadísticas y red de habilidades (`TRSTAT`, centro, nodos de barra), estados/insignias (`stOf`/`foeSt`), menú de combate, huecos de gema.
`mk(...)` acepta HTML con `<img>`.
Los textos de log siguen sin icono (usan `textContent`).
Quitar blanco encerrado (huecos del anillo, colgante, red de habilidades y telaraña): solo se quita si la zona blanca está rodeada de contorno OSCURO o el icono está en `FORCE` (`silk_spider`, `skills`, `eq_ring`, `eq_pendant`);
los brillos blancos de explosiones, foco, botellas, etc. se conservan.
NOTAS DE REVISIÓN (hojas 1-3): el icono de REFLEJOS salió como una bota con rayas (igual que velocidad) y NO se usaba.
Panacea y Antídoto son botellas verdes con hoja casi iguales, y los colmillos de lobo, jabalí y sus alfas se parecen mucho (se distinguen por el tamaño del aro/base).
«Personajes» y «Mascotas» son azules sobre el azul de la barra: se les dio un brillo claro (`.tab .ti img.ic`).
FALTAN por poner (siguen con emoji): candado 🔒 en textos, bandera 🚩, ❗/📜 de misiones, ★ de estrellas, 🎁/💰, tutoriales y avisos (títulos con emoji), mascotas, jefe 💀, mapa, tienda,
trofeo… (existen como `IC.lock`, `flag`, `quest`, `reward`, `shop`, `map`, `trophy`, `boss`, `fast`, `warn`, `ok`, `close`, `swap`, `star`, `save`, `exp`, `turn`, `skillpt`, `ybar`, `gem`, `upgrade`, `sell`, `gem_empty`).

### EMOJI → ICONO AUTOMÁTICO
`emoStart()` (src/js/, tras la precarga `ICIM`): un `MutationObserver` convierte en la imagen de `IC` los emojis SIN ambigüedad de CUALQUIER texto del juego (menús, popups, log, tutoriales, fx),
según la tabla `EMI` (🔒→lock, 🚩→flag, 🔷→shard, 🌠→ascstone, 📜→quest, 🌟→skills, 💠→gem, 🐾→pet, 🩸→st_bleed, ☠→st_poison, 💫→st_stun, ⚔→battle, 🗡→atk, ❤→hp, 🛡→def, 🎯→crit, 💥→critdmg… y ⛏️→farm / ⛏→ore).
NO convierte los ambiguos (⚡ 🧪 🔥 🔵 ✨ ★ ☆ 👆 ➕ ↺ flechas…), que se quedan como emoji hasta que haya icono propio (o son glifos de texto).
No toca `<option>`, `<textarea>`, `<script>`, `<style>` ni atributos (`title`, `aria-label`).
Para añadir un icono nuevo a este sistema: entrada en `IC` (sprites.js) y en `EMI`.
- CANDADO EN CSS: el candado de los menús bloqueados lo dibuja el CSS (`.tab.lk .ti::after`, `.crsub.lk::after`, `.bgt.lk::after`, `.mn.lock::after`), no el texto, así que el cambio automático de emojis NO lo tocaba y seguía siendo el emoji 🔒.
  Esas reglas usan `background:url(assets/img/ic_lock4.webp)` (igual que `IC.lock` en sprites.js).
  OJO: `build.ps1` mete el CSS dentro del HTML único; si el usuario pide `dist/`, comprobar que esa ruta de imagen del CSS también se incrusta (hoy solo se sabe que lo hace con las de HTML/JS).
  Cualquier otro icono dibujado con `content:"emoji"` en CSS necesita el mismo cambio a mano.
- RECORTE REPETIDO: el interior del arco del CANDADO, el centro del ENGRANAJE y el hueco entre dedos de la HUELLA seguían con fondo blanco;
  se recortaron otra vez con `FORCE` ampliado (`lock`, `more`, `pet`; mínimo 60 px en el candado para no quitar los brillos del arco) y se guardaron con NOMBRE NUEVO (`ic_more2.webp`, `ic_pet2.webp`, por la caché).
  Si otro icono muestra blanco encerrado, añadirlo a `FORCE` y repetir el recorte.
- CANDADO EN LOS BOTONES DE BATALLA (pregunta del usuario): «Auto habilidades», «Repetir etapa» y «Velocidad x2» bloqueados ahora ponen el candado NUEVO directamente con `LKI()` (imagen `IC.lock`), en vez de escribir el emoji 🔒 y esperar al cambio automático.
- CANDADO, REGRESIÓN (2026-12-07): reapareció el candado con el hueco del arco en BLANCO opaco. El historial de git está aplastado y no dice cuándo volvió.
  Arreglo: relleno del blanco encerrado del arco → `ic_lock4.webp` (nombre nuevo; ya no queda ningún otro `ic_lock*`). Al recortar hojas de iconos, NO regenerar `lock`
  sin `FORCE`, y tras cualquier recorte mirar el candado sobre fondo de color: el arco debe verse transparente. Si se cambia, NOMBRE NUEVO y actualizar style.css (3 sitios) y sprites.js.
