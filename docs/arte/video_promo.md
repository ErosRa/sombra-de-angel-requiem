# Vídeo promocional (redes sociales)
Vertical 1080x1920, 48 s, con música sintetizada propia. Scripts en `tools/promo/` (se ejecutan desde una carpeta de trabajo con `vid/`, `vid2/` y las fuentes).
- `lib.js` + `rec.js` + `rec2.js`: Playwright graba el juego (540x960) con la partida de Pruebas (botones `tua`, `tlmax`, `tska`, `tall`, `tf`…); `rec2.js` graba solo el farmeo.
- `cards.py`: tarjetas de intro, «Y mucho más» y cierre (logo + web); `music.py`: música; `build.py`: rótulos, cortes (los tiempos de `segs` se eligen mirando los fotogramas) y mezcla con ffmpeg.
- Fuentes: Cinzel y VT323 (Google Fonts) como `cinzel.ttf` y `vt323.ttf`.
- Si cambia el juego, regrabar y ajustar los tiempos de `segs`. El MP4 no se guarda en git (pesa 13 MB).
