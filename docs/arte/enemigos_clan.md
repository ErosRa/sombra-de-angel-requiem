# Arte: enemigos del Clan

Léelo al tocar el limo o el recluta Musaäshi. Lista de etapas y enemigos del Clan: `docs/progresion/clan_31_60.md`.

- LIMO (hecho; Clan, k=0, clave `limo`, archivos `limo_i0..3` / `limo_a0..3`, lienzo 121×84): hojas de Gemini (reposo y ataque, ambas MIRANDO A LA DERECHA: el reposo se giró con Pillow antes de pasarlo a la herramienta y el ataque con `--flip-ataque 1`):
  `python3 tools/hoja_enemigo.py limo reposo_girado.png ataque.jpg --flip-ataque 1 --alto 70 --atk-escala 1 --unir 1 --colores 48`.
  Reposo: se hincha/aplasta despacio (`ts`:420, la base fija).
  ATAQUE = SALTO EN ARCO (opción A elegida por el usuario): retrocede y se aplasta (a0, triste) → salta (a1, gotitas) → cae estirado (a2) → se desparrama (a3, enfadado);
  mismos campos que la araña (`hop`:60, `bk`:14, `hit`:700, `dur`:1050, `dx`:140, `fit`:20, `dust0`, estela verde `trl`, `pow`:0.4 verde y burbujas `drops`) y UN campo nuevo opcional de `EN`:
  `splat` (color) = SALPICADURA de 9 gotas al aterrizar (en el aterrizaje del salto de `go()`).
  Tamaño `m`:1.1, `r`:8.
  Mascota Limo con pasiva de CURACIÓN RECIBIDA (`p:"r"`, `g:"hhah"`, `pb` 6 como las comunes; `PKEYS`: antes del Murciélago alfa; ver `docs/arte/jefes.md`).
  Probado en móvil (420 px) con Playwright.
- RECLUTA MUSAÄSHI (imágenes listas 2026-12-05; SALE en las etapas 32 (×3) y 34 (con un Shinobi) del Clan, `CLN` (`k=10`; defensa .3, velocidad 1; SIN botín propio todavía: `MD.n[10]=[]`) y es MASCOTA `recluta` (pasiva de ataque, tras el Murciélago alfa en `PKEYS`); ATAQUE YA PROGRAMADO (opción A «tajo en tres pasos torpes»: campos `steps:3` (pasos), `splint:1` (astillas de la espada de madera), `arc` (color del arco) en `EN`; rama `esp.steps` en `go` y función `splintFx`; polvo en cada paso y polvo+astillas muy marcados al impactar); clave `recluta` en `EN`, `src/assets/img/recluta_i0..3` / `recluta_a0..3`, lienzo 89×107):
  chico torpe y cansado de ropa blanca de entrenamiento con barro, cinta en la frente y espada de MADERA (la espada de madera es idea nuestra, no del libro).
  Hojas de Gemini (reposo y ataque, mirando a la DERECHA: el reposo se giró con Pillow y el ataque con `--flip-ataque 1`):
  `python3 tools/hoja_enemigo.py recluta reposo_girado.png ataque.png --flip-ataque 1 --alto 100 --atk-escala 1 --unir 1 --colores 48 --sin-limpiar 1 --sin-halo 1`.
  LECCIÓN (ROPA BLANCA sobre fondo blanco): con los pasos por defecto salían AGUJEROS en los pantalones: `clean()` borraba las manchas claras de la ropa y el filtro de borde claro (≥170) comía trozos pegados a la silueta;
  por eso se añadieron a `hoja_enemigo.py` `--sin-limpiar 1` (salta `clean()`), `--sin-halo 1` (salta el filtro del borde claro), `--umbral N` (brillo mínimo del fondo, por defecto 225) y `--rellenar N` (repinta agujeros encerrados de hasta N px);
  con `--sin-limpiar 1 --sin-halo 1` quedó bien (comprobado sobre fondo azul y oscuro).
  Para que NO se coma ropa, además, que Gemini dibuje un CONTORNO oscuro alrededor.
  El ataque trae 4 poses (espada arriba con esfuerzo → temblando → tajo torpe → doblado arrastrando la espada) y NO trae el momento del impacto: se cubrirá con el movimiento y los efectos.
  Falta: colocarlo en una etapa (tramo 31-35 propuesto) y la mascota.
  IDEA DEL USUARIO: que salgan 3 reclutas a la vez (combate con varios enemigos, `docs/combate/grupos.md`, «DECISIONES Y FASES»).
- GUERRERO DE LA KUSARIGAMA (hecho; Clan, k=4, clave `kusarigama`, `kusarigama_i0..3` / `_a0..3`, lienzo 140×112): ninja gris oscuro con venda roja, cadena y guadaña. Dos hojas de Gemini que miraban a la DERECHA (reposo girado con Pillow, ataque con `--flip-ataque 1`):
  `python3 tools/hoja_enemigo.py kusarigama reposo_girado.png ataque.jpg --flip-ataque 1 --alto 90 --unir 1 --colores 48 --huecos 1` (`--huecos 1` borra el blanco encerrado por la cadena).
  Ataque (`clan_anim.js`): gira la cadena (a0-a1), lanza la bola (a2) y corta con la guadaña (a3); no se mueve (solo 12 px); solo el arco del corte es efecto del juego. Mascota `kusarigama`.
- EL CARNICERO DE LUNÍN (hecho; jefe 40, k=0 de `FN_B`, clave `carnicero`, `carnicero_i0..3` / `_a0..3`, lienzo 70×103) y su disfraz `aldeano` (`aldeano_i0..3`, 53×100, no ataca): tres hojas de Gemini que miraban a la DERECHA (`--alto 100 --unir 1 --colores 48 --huecos 1`; el aldeano se procesó con su propia hoja como «ataque» y se borraron sus `_a`).
  La hoja de ataque del asesino traía una estela blanca que partía el dibujo 3: se BORRÓ el 3.er dibujo y el 4.º se repite (`carnicero_a3` = copia de `a2`). Si se quiere el tajo dibujado, repetir esa hoja SIN estela.
  `enKey(0,true)`=`carnicero`; mientras `e.mask` se pinta `EN.aldeano` (`setFoe`). Tiempos de las poses y del ataque en `emoT()` (`clan_anim.js`), no en `EN`.
- ERIK, HIJO DE IVAR (hecho; jefe 50, k=2 de `FN_B`, claves `erik` y `erik_rot`, `erik_i0..3`, `erik2_i0..3` (sin máscara), `erik_a0..3`, lienzo 132×102): 3 hojas de Gemini que miraban a la DERECHA (reposo con máscara, ataque, reposo sin máscara).
  Las dos de reposo se juntaron en una sola de 8 dibujos para compartir lienzo; después se giraron todas las imágenes. `python3 tools/hoja_enemigo.py erik reposo8.png ataque.png --alto 100 --unir 1 --colores 48 --umbral 246 --sin-halo 1`
  (SIN `--huecos`: se comía la cara blanca de la máscara); el hueco blanco entre coleta y cuerpo se borró a mano (manchas casi blancas grandes por debajo de la cabeza). `erik_i4..7` se renombraron a `erik2_i0..3`.
