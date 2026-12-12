# Redes sociales (Instagram)
Cuenta: @sombradeangel.requiem, conectada con el conector «Windsor.ai for Social Media» (plan de prueba). Web del juego en la bio.
- Ritmo: un vídeo (Reel) e imágenes (carrusel) al día.
- Hashtags: Reels/vídeos, máximo 5. Publicaciones de imágenes (carrusel o una sola), se pueden poner más de 5 (comprobado por el usuario, 2026-12-08): usar unos 10-15 relevantes. Escribirlos siempre con `#`.
- La API de Instagram publica al instante: no programa. Cada acción se confirma con el usuario antes de publicar.
- Los vídeos e imágenes han de estar en una dirección pública. Se cuelgan en `src/redes/` y se usan por `https://raw.githubusercontent.com/erosra/sombra-de-angel-requiem/main/src/redes/<archivo>`.
- Cuando ya están publicadas, BORRAR SIEMPRE esas imágenes y vídeos del repositorio (`src/redes/`) y las copias en `promo/` (orden del usuario, 2026-12-08).
- Antes de repetir una publicación tras un «timeout» del conector, comprobar con `get_data` (campos `media_id`, `timestamp`, `media_permalink`): suele haberse publicado.
- El primer fotograma es la portada por defecto: que no sea blanco ni negro.
- Imágenes del feed: 4:5 (1080x1350), JPEG. Vídeo/Reel: 9:16. Receta del vídeo: `docs/arte/video_promo.md`.
- HISTORIAS (regla del usuario, 2026-12-08): TODO lo que se publique en Instagram (Reel, carrusel o imagen) se sube TAMBIÉN a historias el mismo día, con las mismas imágenes o el mismo vídeo. Orden: primero el Reel entero, luego las imágenes del carrusel (las mejores, unas 5-6).
  - Imágenes: `node tools/redes/historia.js entrada.jpg salida.jpg` (1080x1920, fondo desenfocado, marco dorado, «Juega gratis · enlace en la bio»). Vídeo: el mismo MP4 del Reel (3-60 s).
  - Se publican con `create_story` (una imagen o vídeo por historia), igual que lo demás: subir a `src/redes/`, publicar y BORRAR. Los archivos de los Reels y carruseles se guardan hasta haber hecho también las historias.
  - Las historias no admiten texto ni enlace pulsable por la API: el texto va dentro de la imagen y se dice «enlace en la bio». Duran 24 h.
Plan de marketing del mes 1: `docs/marketing/estrategia.md` y `calendario_mes1.md`.
- PROHIBIDO en cualquier texto de marketing (posts, estados, mensajes, vídeos, imágenes): decir que el equipo/grupo «pelea solo» o «lucha solo». No es verdad (orden del usuario, 2026-12-08). Sí se puede decir que hay modo AFK y que el equipo sigue luchando mientras duermes o no estás; lo prohibido es dar a entender que el juego es solo AFK.
- Imagen lista para publicar: `src/redes/estado_logo.jpg` (logo + «Juega gratis» + enlace, 1080x1920). Ya usada en el estado de WhatsApp; PENDIENTE de subir a Instagram (feed y/o historia). No borrarla hasta publicarla.
