# Podcast del juego: receta

Léelo ANTES de escribir cualquier podcast. El primero, con Kai y Demon, se hizo y aprobó el 2026-12-12.
Los borradores van a la carpeta temporal y se mandan al usuario como `.txt`. Él lo convierte en audio con Muse. Pedirle a Muse que lea el guion TAL CUAL, sin inventar nada (en el podcast 01 añadió 2 minutos con frases falsas). Al recibir el audio, transcribirlo (`tools/podcast/tr.py`) y avisar de cualquier trozo que no esté en el guion. El guion FINAL aprobado se guarda en `docs/marketing/podcasts/` (`NN_locutores.txt`) y los borradores se borran.
Podcasts hechos: `01_kai_y_demon.txt`. Antes de escribir uno nuevo, mirar los anteriores para no repetir chistes.

## Locutores (cambian según el podcast)
- No siempre serán Kai y Demon: cualquier personaje del lore o del juego puede presentar (Mar, León, Van, Dim, Orin, Daren padre, Lyra, Valerius, Kuro…). Si el usuario no lo dice, proponer la pareja que mejor encaje con el tema.
- La voz y la forma de hablar de cada uno se sacan de SU ficha (`docs/lore/personajes/`; Orin en `docs/orin.md`; los del juego en `docs/lore/notas_juego.md` y `docs/arte/personajes.md`), leída entera.
- Voces ya fijadas: KAI = voz JOVEN, enérgica, impulsiva. DEMON = voz SUSURRANTE, grave, pausada (así la describe el libro), irónico.
- La voz de un personaje nuevo se apunta aquí cuando el usuario la apruebe.
- Personajes del juego que no están en el libro (Lyra la celestial, Valerius, Kuro): no inventarles un pasado.
- IMAGEN DE LOS LOCUTORES EN EL VÍDEO: estilo ilustración pintada, como sus dibujos originales (NO pixel art: excepción a la regla de Gemini, decisión del usuario). Referencias en `podcasts/locutores/` (`kai_ref.webp`, `demon_ref.webp`).
  Para que hablen se pide a Gemini EDITAR la referencia cambiando solo la boca y los ojos (mismo encuadre y fondo), una imagen por pose: boca cerrada, medio abierta, abierta y parpadeo, más gestos (risa, protesta, tiritar…). En el vídeo la boca se abre con el volumen del audio.
  Podcast 01: formato VIDEOLLAMADA (cada uno en su recuadro con su fondo, mirándose) y tono de llamada al empezar. Más adelante, opción de escena común (los dos junto a la chimenea) editando una sola imagen.

## Formato
- 5-10 min = 900-1.400 palabras de diálogo (contar con `wc -w`).
- `.txt` limpio para Muse: sin asteriscos ni almohadillas. Cada línea empieza por el NOMBRE del personaje en mayúsculas y dos puntos («KAI:», «MAR:»…). Pocas acotaciones de sonido, entre corchetes.
- Cabecera con la dirección de voz de cada locutor.
- Al final, «DESCRIPCIÓN (no se lee en voz alta)»: enlace del juego y del Discord (`docs/discord.md`). Las URL no se leen en voz alta.

## Qué leer: contexto COMPLETO y AL DÍA (en este orden)
Objetivo: saber todo lo que el juego tiene HOY y todo el lore que toque. Leer con Grep y trozos, pero sin saltarse ningún punto.
1. ACTUALIDAD (lo primero, para no contar nada viejo):
   - `git fetch origin main` y trabajar sobre `origin/main`.
   - `git log --oneline -40 origin/main` (lo hecho en los últimos días).
   - TODAS las entradas de `VERNOTES` de las últimas 2-3 semanas (`src/textos.js`), no solo la primera.
2. COMPROBAR EN EL CÓDIGO lo que se diga con números o listas:
   - héroes jugables: `grep -n "^CH\[" src/js/datos.js`
   - zonas: `ZN`
   - enemigos y jefes: `SELVA`, `CLN`/`CLJ` en `src/js/clan_etapas.js`
   - magias: `docs/equipo/magias_y_gemas.md`
   Si una nota y el código chocan, manda el código.
3. MARKETING: `estrategia.md`, `calendario_mes1.md` (qué se está anunciando estos días), `docs/redes_sociales.md`.
4. EL JUEGO, sistema por sistema (las notas enteras si son cortas):
   - `docs/interfaz/menu.md` (todas las pantallas)
   - `combate/`: turnos, efectos, habilidades, redes, rasgos, grupos, jefes
   - `progresion/`: zonas_y_mapa, clan_31_60 (mirar qué está «HECHO»), pasos, afk, farmeo, invocacion, mascotas, niveles, arena, ranking, social, nube
   - `equipo/`: incursiones, materiales_y_taller, sets_y_legendarias, magias_y_gemas, por_personaje
   - `docs/mercado.md`, `docs/orin.md`, `docs/tutoriales.md`
5. LO QUE AÚN NO EXISTE: `docs/facciones.md` y `docs/pendientes.md`. Decirlo como «está en camino», nunca como hecho.
6. EL LORE:
   - `lore/indice.md`, `resumen_general.md`, `cronologia.md`, `notas_juego.md` (qué coincide con el juego y qué NO está decidido), `glosario.md`
   - las fichas ENTERAS de los locutores y de los personajes que se nombren
   - el lugar o pueblo que salga (`lore/lugares/`, `lore/pueblos/`)
   - el capítulo de `lore/historia/` de cualquier escena que se vaya a contar
7. Antes de escribir, hacer una lista para mí de «qué hay hoy en el juego» y «qué lore toca», y comprobar que no falta ningún sistema del punto 4.

## Reglas del contenido
- El juego es lo principal (lo que vendemos); el lore entra mezclado como gancho, no en bloque.
- Decir que es GRATIS, en navegador y móvil, sin instalar.
- El LIBRO también se puede leer GRATIS: está publicado en el Instagram personal del autor y estará en los enlaces del Instagram del juego (@sombradeangel.requiem). Invitar a leerlo («el libro, gratis, en los enlaces de nuestro Instagram»), sin leer URL en voz alta.
- PROHIBIDO dar a entender que el juego es solo AFK o que se juega solo mientras juegas. Sí vale decir que hay modo AFK y que el equipo sigue luchando mientras duermes.
- Kuro es el protagonista del juego (el jugador le pone nombre); Kai NO es Kuro.
- No afirmar ni insinuar que Lyra del juego sea la del libro, ni que Valerius sea Van. No decir en qué momento del libro pasa el juego.
- No revelar secretos del juego (de dónde salen las esquirlas). El final del libro se insinúa, no se cuenta.
- Solo resúmenes y citas cortas del libro.

## Tono y humor (lo que funcionó)
- Piques cariñosos entre los locutores: uno joven e impaciente, otro que lo ha visto todo.
- Usar detalles reales de las fichas:
  - Demon es MUY friolero (mantas, chimenea), bebe berbere y tiene el cuerno roto por León.
  - Kai fue espía con un tatuaje falso, lleva la cicatriz en X de Erik, su lema es «Vive como un shinobi» y su muletilla «espera y verás» (Demon se la roba).
- Ganchos de «ve a jugarlo»: buscar a Orin tras el muro de la Selva, la Arena con premios los lunes, el Discord.
- Estructura: gancho → qué es → el juego por dentro (lo más largo, con anécdotas) → lore entrelazado → lo que viene → llamada a jugar.

## Al entregar
- Lista corta de los datos que no se pudieron comprobar.
- En cada podcast nuevo, cambiar el enfoque (otro tema, otros locutores o las novedades) y no repetir chistes.

## Publicar
Podcast completo: Reel vertical en Instagram (admite hasta 20 min, pero Instagram no lo recomienda: lo ven sobre todo los seguidores), horizontal en YouTube y aviso en Discord.
Además, recortes de ~30 s del vertical (esos sí los recomienda Instagram), en lugar de Reels del calendario, no además. Plan del 01: `calendario_mes1.md`.

## Montar el vídeo (herramientas en `tools/podcast/`)
Hecho con el podcast 01. Los scripts tienen rutas fijas (audio, guion, carpeta de trabajo): cambiarlas arriba de cada uno.
1. `feat.py`: volumen por fotograma del audio (`feat.npy`). `align.py`: reparte las frases del guion sobre las pausas del audio (`lines.json`: quién habla y cuándo).
   Mejor: `tr.py` transcribe con Whisper (faster-whisper, modelo small; en la nube con `HF_HUB_DISABLE_XET=1` y huggingface permitido en el entorno), `align_w.py` casa el guion palabra a palabra, `spk.py` distingue las voces (98 % de acierto) y `turns.py` corta trozos y saca quién habla y cuándo.
2. `clips.js`: graba con Playwright clips del juego (cada magia y habilidad lanzándose, jefes, Orin, menús de taller, farmeo, mascotas…). Uno o todos: `node tools/podcast/clips.js <carpeta> hielo,valerius|todos`.
   Que lo que se ve case con lo que se dice: si hablan del Hielo, sale el Hielo lanzándose; un tema largo se parte en varios clips (`CUES` con segundos de retraso).
   Encuadre de combate: de la arena a las cartas, sin título ni etapas (`CROP`); los menús, la parte de arriba (`CROPMENU`). Si la magia sale tarde en el clip, empezar el clip más adelante (`CLIPSS`) para que salga justo al decirla.
   Para lanzar una magia que el héroe no lleva, `clips.js` se la añade solo durante la grabación.
3. `build.py`: vídeo base con un tramo por tema (`CUES`: frase del guion → clip del juego, imagen o reel de `src/redes/`, fondo y título). `LAYOUT=h` (1920x1080, YouTube) o `LAYOUT=v` (1080x1920, Instagram).
4. `call.py` (mismo `LAYOUT`): videollamada encima. Tono de llamada de 5 s, recuadros grandes en la intro, en las charlas y en el final; durante el juego, pequeños arriba (a la derecha en horizontal, los dos arriba en vertical).
   La boca sigue el volumen del audio y hay parpadeos al azar. Los gestos (risa, protesta, pícaro, tiritar) van ligados a frases concretas del guion.
5. `recortes.py`: recortes de ~30 s del vertical para Instagram (subtítulos de Whisper corregidos, DORADOS en la franja oscura de abajo; frase gancho 2,5 s, «enlace en la bio», cierre de 2 s).
Fuentes: Cinzel y VT323 de `tools/redes/fuentes/`, convertidas a .ttf con fontTools. El MP4 no se guarda en git.

## Orden rápido del vídeo (podcast 01: ~1 h de máquina)
1. Audio de Muse → `tr.py` + `align_w.py` + `spk.py` + `turns.py` (quién habla y cuándo). Avisar al usuario de lo que Muse inventó y quitar lo que él diga.
2. Servidor del juego en marcha (`python3 -m http.server 8080 -d src`; comprobarlo con `curl`: si se cae, `clips.js` se queda colgado sin avisar).
3. `clips.js … todos` (~25 min) y REVISAR cada clip con una hoja de fotogramas (`ffmpeg … fps=4,crop=…,tile=6x4` con la hora encima).
4. `CUES` de `build.py`: un clip por cosa nombrada. Montar `h` y `v` a la vez (~15 min). Revisar fotogramas sueltos de los momentos clave.
5. Pasar al usuario los minutos exactos para que revise; luego `recortes.py` (~5 min los 7) y revisar sus subtítulos impresos.

## Errores que no repetir (y su arreglo)
- MAGIA QUE NO SALE: si el héroe no lleva esa gema, el juego cambia la orden por un ataque normal y no se ve nada. Arreglo: `cola()` de `clips.js` se la añade durante la grabación. Comprobar SIEMPRE en la hoja que la magia se ve.
- MAGIA A DESTIEMPO: el clip se repite desde el principio y la magia salía a los 3 s. Arreglo: medir en la hoja el segundo exacto y ponerlo en `CLIPSS` (que salga ~1 s después de decirla).
- CARTELES QUE TAPAN: el regalo de compensación y los tutoriales («Entendido», «Continuar») tapaban los clips. `clips.js` los cierra solo (al cargar y cada 0,25 s).
- ENCUADRE: no enseñar la cabecera (título, ryo, etapas); en combate, de la arena a las cartas para ver cómo se eligen habilidad y magia.
- DIBUJOS PEQUEÑOS: recortar el borde vacío del sprite (`getbbox`) antes de agrandarlo (Erik salía diminuto).
- CLIP QUE NO SIRVE: si no se ve lo que se nombra (el Lobo alfa, o el equipo gana al instante en etapas bajas), usar el dibujo. Arena, ranking y mercado necesitan cuenta: cartel de texto.
- LOCUTORES: la pose de tiritar (manta) SOLO mientras escucha, nunca al hablar; boca casi siempre a medias, la muy abierta rara vez; sincronía con Whisper, nunca repartiendo el tiempo a ojo.
- VISTA PREVIA ENGAÑOSA: `ffmpeg -ss T -i vídeo` (salto rápido) a veces enseña un fotograma sin los locutores; para comprobar, `-i vídeo -ss T`.
- RECORTES: tiempos sacados de las frases del guion (`R0` en `recortes.py`), no a ojo, y sin que se cuele media frase de antes o de después. Whisper escribe mal nombres (Drackan, Kaikías, musaäshi, Erik, Ivar, Habenqui…): añadirlos a `TX`. El subtítulo dice lo que dice la voz, aunque sea «descripción».
- SUBTÍTULOS: blancos en el centro no se leían y tapaban la imagen. Van dorados (como el logo), con borde negro, en una franja oscura abajo que no tapa el título ni el clip.
- BORRAR LO VIEJO: al rehacer un vídeo o recorte, borrar la versión anterior y las vistas previas de la carpeta de trabajo; solo quedan los vídeos buenos.
