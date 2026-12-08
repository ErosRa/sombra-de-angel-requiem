# Vídeo promocional (redes sociales)
Vertical 1080x1920, unos 26 s (lo mejor para TikTok/Reels/Shorts: 20-30 s, gancho en el primer segundo). Música: la del título del juego (`titulo_requiem.mp3`, desde el segundo 10,6) y efectos de golpe en cada corte. Scripts en `tools/promo/` (se ejecutan desde una carpeta de trabajo con `vid3/` y las fuentes).
- `lib.js` + `setup.js`: Playwright abre el juego (540x960) con la partida de Pruebas, los 3 héroes al máximo y el set legendario puesto, gemas equipadas.
- `rec3.js`: graba combate automático x2, juego manual (tarjeta → habilidad, objeto → poción, magia → Relámpago), Clan, cofre, Mochila con el equipo legendario de cada héroe, habilidades, mascotas y taller; guarda las marcas de tiempo.
- `cards.py`: tarjetas de intro, «Y mucho más» y cierre; `build2.py`: cortes sobre el ritmo (unidad 0,325 s), destello, golpe de zoom, sacudida, rótulo, efectos de sonido y mezcla con ffmpeg. Los tiempos de `segs` se eligen mirando los fotogramas.
- Fuentes: Cinzel y VT323 (Google Fonts) como `cinzel.ttf` y `vt323.ttf`.
- Al forzar una etapa hay que esperar y llamar a `spawn()` aparte (si no, el enemigo sale como un bloque sin dibujo). El cofre hay que cerrarlo con un segundo toque.
- La música es de Suno en cuenta gratuita (sin derechos comerciales, ver `docs/interfaz/pantalla_inicio.md`). El MP4 no se guarda en git.
