# Plan de marketing: estrategia (mes 1: 10 dic 2026 – 8 ene 2027; el 9 dic el usuario publica contenido ya hecho)
Estado: APROBADO por el usuario (2026-12-08). Calendario día a día: `docs/marketing/calendario_mes1.md`.
Reglas de publicar en Instagram (hashtags, borrar lo subido, URL pública): `docs/redes_sociales.md`.

## 1. Objetivo del mes
Que la gente JUEGUE (no solo que siga la cuenta). Instagram es el escaparate; la meta es la web del juego.
Metas realistas para una cuenta nueva (revisarlas en la semana 2):
- Instagram: 150–300 seguidores; al menos 1 Reel con más de 1.000 reproducciones.
- Jugadores: +50 cuentas nuevas en el juego en el mes (se mide en Supabase, ver punto 7).
- Comunidad: un sitio donde hablar con los jugadores (Discord) con 20+ personas.

## 2. A quién le hablamos
- Hispanohablantes (España y Latinoamérica), 16–35 años, que juegan en el móvil en ratos libres.
- Les gusta: pixel art, RPG por turnos, juegos idle/incrementales, fantasía oscura, gratis y sin instalar.
- Mensaje en una frase: «RPG de fantasía oscura en pixel art, gratis y en el navegador: combates por turnos, jefes y equipo legendario».

## 3. Pilares de contenido (de qué hablamos)
1. COMBATE (40 %): jefes, golpes críticos, combos, x2 automático, Arena. Es lo que más engancha en vídeo.
2. MUNDO Y LORE (25 %): personajes, Yuga, los clanes, frases del libro (solo resúmenes y citas cortas).
3. PIXEL ART (15 %): un enemigo de cerca, sus animaciones, «antes y después» del equipo legendario.
4. DIARIO DE DESARROLLO (10 %): novedades de versión, «lo próximo», encuestas para decidir cosas.
5. COMUNIDAD (10 %): retos («¿quién llega a la etapa 30?»), ranking de la Arena, preguntas, memes.
Cuidado: en el mundo del pixel art hay mucho rechazo a las imágenes hechas con IA. No mostrar el proceso con Gemini
como contenido ni decir «dibujado a mano». Enseñar el juego terminado.

## 4. Ritmo recomendado (sostenible)
- Reel: TODOS los días, corto (7–15 s), con gancho en el primer segundo y texto grande en pantalla.
- Carrusel: TODOS los días (decisión del usuario). Si un día no da tiempo, vale una imagen suelta.
- Historia (story): todos los días; barata de hacer (una captura, una encuesta, el Reel compartido).
- Hora de publicar: 19:00–21:00 hora de España (pilla la tarde de Latinoamérica).
- Hashtags: máximo 5. Juegos de 5 para ir rotando:
  - A (combate): #pixelart #indiegame #rpgporturnos #juegoindie #gamedev
  - B (lore): #fantasiaoscura #pixelart #rpg #juegoindie #lore
  - C (idle): #idlegame #juegosgratis #rpgporturnos #pixelart #indiedev
  - D (diario): #indiedev #devlog #pixelart #juegoindie #juegoindieespañol
- Cada texto acaba con una llamada: «Juega gratis: enlace en la bio» o una pregunta para que comenten.

## 5. Más allá de Instagram (en general)
Por orden de importancia:
1. TikTok y YouTube Shorts: el MISMO Reel, sin coste extra. TikTok es donde más crecen los juegos pequeños.
   El conector Windsor ya ofrece TikTok, YouTube, Threads y Facebook, pero hoy solo está conectado Instagram.
   Mientras no se conecten, el usuario sube el vídeo a mano desde el móvil (el texto se le da hecho).
2. itch.io: colgar el juego (versión web) gratis. Es la tienda de juegos indie; los de tipo idle tienen mucho público.
3. Reddit (leer antes las normas de cada sitio; nada de anuncios repetidos):
   - r/incremental_games (el más importante para un idle; tiene un hilo semanal de «Feedback Friday»).
   - r/WebGames, r/IndieGaming, r/IndieDev (el sábado, «Screenshot Saturday» en r/gamedev).
   - En español: r/videojuegos, r/es (con un post honesto de «he hecho este juego»).
4. Discord: un servidor pequeño (anuncios, ideas, errores). Enlace en la bio y dentro del juego.
5. Dentro del juego (encargos de código para Sonnet, solo si el usuario los aprueba):
   - Botón «Síguenos» (Instagram/Discord) en Más → Novedades.
   - Botón «Compartir» tras ganar a un jefe: genera una imagen bonita con el resultado para enviarla.
   - Evento de Navidad pequeño (cofre u objeto navideño hasta el 6 ene): SOLO si en las semanas 1–2 llegan
     jugadores nuevos. Se decide el lunes 21 dic mirando los Resultados; si no, no se hace.
6. Colaboraciones: escribir a 5–10 cuentas pequeñas en español de pixel art o juegos indie (1.000–20.000 seguidores)
   ofreciendo que prueben el juego. Mejor en la semana 3–4, con ya bastantes publicaciones en la cuenta.

## 6. Cómo se trabaja (para gastar pocas fichas)
- LUNES (sesión con Sonnet, «lote de la semana»): mira cómo fue la semana anterior (punto 7), prepara TODO lo de la
  semana (vídeos, carruseles, textos), lo deja en `src/redes/` y apunta los textos en el calendario.
- CADA DÍA (sesión con Haiku, 2 minutos): publica lo de ese día del calendario, enseña antes y pide «sí»,
  comprueba que salió, borra los archivos publicados, marca ✅ en el calendario y contesta comentarios.
- La API de Instagram no programa publicaciones: si un día no se abre sesión, el usuario puede publicar a mano
  desde el móvil con el texto del calendario.
- Plantillas reutilizables (primer encargo del lunes 1): un script que haga carruseles 1080x1350 con el estilo del
  juego (fuentes Cinzel y VT323, marco oscuro) a partir de capturas, para no diseñar cada uno desde cero.
  Los Reels salen de los scripts de `tools/promo/` (receta en `docs/arte/video_promo.md`), grabando clips cortos.

Prompt del lunes (Sonnet):
> Lote de marketing de la semana N. Lee `docs/marketing/estrategia.md` y la semana N de `calendario_mes1.md`.
> 1) Saca con el conector las métricas de las publicaciones de la semana anterior y apúntalas en el calendario.
> 2) Prepara los Reels, carruseles e imágenes de la semana en `src/redes/`, escribe cada texto con 5 hashtags
> en el calendario y súbelo todo a main. No publiques nada.

Prompt diario (Haiku):
> Publica en Instagram lo del día de hoy de `docs/marketing/calendario_mes1.md`, siguiendo `docs/redes_sociales.md`.
> Enséñamelo antes y espera mi sí. Publica también las historias del día (reglas en `redes_sociales.md`). Luego borra lo publicado, marca ✅ en el calendario y súbelo a main.

## 7. Cómo medimos
- Cada lunes, con el conector: alcance, reproducciones, guardados, compartidos y seguidores de cada publicación.
  Se apuntan en la tabla de «Resultados» del calendario.
- Jugadores nuevos por semana: contar en Supabase las cuentas creadas (Sonnet busca la tabla la primera vez).
- Regla para decidir: lo que más se COMPARTE y GUARDA se repite; lo que no llega a la mitad de la media, se cambia.
- Lo que más importa no son los «me gusta», sino: compartidos, guardados, visitas al enlace y partidas nuevas.

## 8. Riesgos
- El conector está en plan de prueba (Trial): si caduca, se publica a mano con los textos del calendario.
- Producir un Reel y un carrusel al día cuesta fichas: por eso se hacen todos juntos el lunes y son cortos.
- Que la web falle el día de más visitas: antes de cada publicación fuerte, abrir el juego y comprobarlo.
