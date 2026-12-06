# Arte: cómo se hace un enemigo animado

Léelo al añadir o cambiar un enemigo animado (tabla `EN`, herramienta de hojas).

## Enemigos con animación (hechos: todos los de la Selva: lobo, jabalí, lobo alfa, murciélago, serpiente, araña, oso y Bestia invocada; faltan los de las zonas siguientes)
- Estilo: pixel art detallado de Gemini, NO un emoji (los del Clan en `CLE_N`/`CLE_B` son provisionales).
  Se pide mirando a la izquierda, fondo blanco, y 2 hojas de 4 dibujos: reposo y ataque (la IA a veces dibuja el ataque mirando a la derecha: se gira con `--flip-ataque 1`).
- Herramienta: `python3 tools/hoja_enemigo.py <nombre> reposo.jpg ataque.jpg [--flip-ataque 1] [--alto 82]` → `src/assets/img/<nombre>_i0..3.png` y `_a0..3.png` en lienzo común con pies abajo y paleta única.
  `--alto` = alto en píxeles de dibujo (menos = píxeles más gordos; el usuario quiere que se noten como en los personajes: 82 con el lobo).
  Pegar la salida (`lienzo W H`) en `EN` de `sprites.js`.
- Juego: tabla `EN` (sprites.js: `w` = ancho del lienzo, `i` reposo, `a` ataque), `enKey(k,b)`/`enSp(k,b)` dicen qué enemigos la usan (de momento el lobo, k=2 y 5, el jabalí, k=6, el murciélago, k=1, la serpiente, k=7, la araña, k=8, el oso, k=9, y los jefes Lobo alfa, k=3 → clave "alfa", y Bestia invocada, k=4 → clave "bestia").
  El lobo alfa es el MISMO lobo recoloreado con `python3 tools/lobo_alfa.py` (pelaje negro azulado, ojos rojos dibujados en la posición `EYE` de cada fotograma), `m:1.3` = 30 % más grande,
  `r:16` = margen de distancia (`reach()`: el protagonista y Valerius frenan esos px antes, escalados por `sc/7`; sirve para enemigos grandes, para que no se metan dentro del sprite; se aplica en `dx` del ataque y en `hx` del ataque final) y resplandor violeta/rojo (filtro en `setFoe`).
  Los demás jefes siguen con el pixel art viejo.
  `EN[x].t` (opcional) = ms de cada pose del ataque (por defecto 0/90/220/360; jabalí 0/100/190/340).
  `setFoe` pone la imagen con `data-sp`, ancho = `w*.135*sc`, y NO le aplica `bob`.
  `enAnim()` (cada 60 ms, dentro de `heroAnim`) anima el reposo con `ESEQ`;
  en el ataque del enemigo se cambian las 4 poses de `a` a 0/90/220/360 ms mientras `dataset.atk` está puesto.
  La lista de etapas usa el primer fotograma.
- `EN[x].vnsh` (Shinobi): ataque de DESAPARECER en humo (la pose 2 es solo humo) y aparecer a la ESPALDA del aliado (dibujo girado) en `hit`-120 ms y volver a `hit`+330; `hit` y `t` fijan el momento.
- Para otro enemigo: añadir entrada a `EN` y su `k` en `enKey`.
  Mismo tamaño de píxel para todos (`--alto` menor = animal más pequeño: lobo 82, jabalí 70).
  Si el ataque viene en PNG con transparencia (hecho con ChatGPT), la herramienta lo detecta sola: usar `--suave 1` para conservar el polvo semitransparente y `--atk-escala N` para igualar el tamaño con el reposo (jabalí 0.9).
  Se alinea por las pezuñas, no por el polvo.
