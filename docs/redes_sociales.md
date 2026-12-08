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
Plan de marketing del mes 1: `docs/marketing/estrategia.md` y `calendario_mes1.md`.
