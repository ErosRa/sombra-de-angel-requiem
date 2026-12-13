# Vídeo promocional (redes sociales)
Vertical 1080x1920, unos 26 s (lo mejor para TikTok/Reels/Shorts: 20-30 s, gancho en el primer segundo). Música: la del título del juego (`titulo_requiem.mp3`, desde el segundo 10,6) y efectos de golpe en cada corte. Scripts en `tools/promo/` (se ejecutan desde una carpeta de trabajo con `vid3/` y las fuentes).
- `lib.js` + `setup.js`: Playwright abre el juego (540x960) con la partida de Pruebas, los 3 héroes al máximo y el set legendario puesto, gemas equipadas.
- `rec3.js`: graba combate automático x2, juego manual (tarjeta → habilidad, objeto → poción, magia → Relámpago), Clan, cofre, Mochila con el equipo legendario de cada héroe, habilidades, mascotas y taller; guarda las marcas de tiempo.
- `cards.py`: tarjetas de intro, «Y mucho más» y cierre; `build2.py`: cortes sobre el ritmo (unidad 0,325 s), destello, golpe de zoom, sacudida, rótulo, efectos de sonido y mezcla con ffmpeg. Los tiempos de `segs` se eligen mirando los fotogramas.
- Fuentes: Cinzel y VT323 (Google Fonts) como `cinzel.ttf` y `vt323.ttf`.
- Al forzar una etapa hay que esperar y llamar a `spawn()` aparte (si no, el enemigo sale como un bloque sin dibujo). El cofre hay que cerrarlo con un segundo toque.
- La música es de Suno en cuenta gratuita (sin derechos comerciales, ver `docs/interfaz/pantalla_inicio.md`). El MP4 no se guarda en git.

Vídeos con clips del juego o locutores: seguir también «Errores que no repetir» de `docs/marketing/podcast.md`.

## Redes: Reels y carruseles automáticos (`tools/redes/`)
- `lib.js`: abre el juego a 540x960 con partida de prueba fuerte (3 héroes máximos, set legendario, habilidades y gemas) y graba vídeo; `rotulo()` pone texto en el vídeo; `mp4()` convierte a 1080x1920 sin suavizar.
- `reels_semana1.js <dia>`: un Reel por día (golpe crítico con cámara lenta, Bestia, cofre, Relámpago, tarjetas de «Así empezó»). Salida en `src/redes/`.
- `reel_dom13.js`: Reel con letra arriba, clip real del juego grabado abajo (marco dorado) y logo al final. El logo (`logo_sombra_requiem.webp`) es RGB con fondo negro y huecos negros por dentro: NUNCA quitarle el negro (ni por brillo ni rellenando desde el borde: queda comido o con manchas); se pone tal cual sobre un fondo NEGRO PURO. `lib.js` marca `compAcero:1` para que no salga el cartel de regalo sobre los clips. `carrusel_mascotas.js`: carrusel de mascotas de la selva.
- `capturas_semana1.js` + `carruseles_semana1.js` + `carrusel.js` (plantilla 1080x1350, fuentes en `fuentes/`): capturas recortadas del juego → láminas JPEG. Las fuentes Cinzel y VT323 vienen de `@fontsource` (npm).
- Servidor necesario: `python3 -m http.server 8080 -d src`. Los scripts de `tools/promo/` que citaba esta nota no están en el repo.
