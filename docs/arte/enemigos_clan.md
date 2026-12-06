# Arte: enemigos del Clan y Llamarada

Léelo al tocar el limo, la Llamarada o el recluta Musaäshi.

- LIMO (hecho; Clan, k=0, clave `limo`, archivos `limo_i0..3` / `limo_a0..3`, lienzo 121×84): hojas de Gemini (reposo y ataque, ambas MIRANDO A LA DERECHA: el reposo se giró con Pillow antes de pasarlo a la herramienta y el ataque con `--flip-ataque 1`):
  `python3 tools/hoja_enemigo.py limo reposo_girado.png ataque.jpg --flip-ataque 1 --alto 70 --atk-escala 1 --unir 1 --colores 48`.
  Reposo: se hincha/aplasta despacio (`ts`:420, la base fija).
  ATAQUE = SALTO EN ARCO (opción A elegida por el usuario): retrocede y se aplasta (a0, triste) → salta (a1, gotitas) → cae estirado (a2) → se desparrama (a3, enfadado);
  mismos campos que la araña (`hop`:60, `bk`:14, `hit`:700, `dur`:1050, `dx`:140, `fit`:20, `dust0`, estela verde `trl`, `pow`:0.4 verde y burbujas `drops`) y UN campo nuevo opcional de `EN`:
  `splat` (color) = SALPICADURA de 9 gotas al aterrizar (en el aterrizaje del salto de `go()`).
  Tamaño `m`:1.1, `r`:8.
  Mascota Limo con pasiva de CURACIÓN RECIBIDA (`p:"r"`, `g:"hhah"`, `pb` 6 como las comunes; `PKEYS`: antes del Murciélago alfa; ver `docs/arte/jefes.md`).
  Probado en móvil (420 px) con Playwright.
- RECLUTA MUSAÄSHI (imágenes listas 2026-12-05; SALE desde 2026-12-05 en las etapas 36–40 del Clan (y 61–65…, con ciclo de color), sustituyendo al murciélago normal del Clan (`k=10` en `foeOf` vía `CLK_N`; defensa .3, velocidad 1; SIN botín propio todavía: `MD.n[10]=[]`) y es MASCOTA `recluta` (pasiva de ataque, tras el Murciélago alfa en `PKEYS`); ATAQUE YA PROGRAMADO (opción A «tajo en tres pasos torpes»: campos `steps:3` (pasos), `splint:1` (astillas de la espada de madera), `arc` (color del arco) en `EN`; rama `esp.steps` en `go` y función `splintFx`; polvo en cada paso y polvo+astillas muy marcados al impactar); clave `recluta` en `EN`, `src/assets/img/recluta_i0..3` / `recluta_a0..3`, lienzo 89×107):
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

## Enemigo «Llamarada» (antes «Bomba»)
- 2026-11-30, decisión del usuario: la Bomba (una bomba con mecha) se elimina y su sitio (enemigo normal k=3, zona del Clan) pasa a ser la LLAMARADA:
  monstruo volador de fuego que explota, al estilo del clásico «bomb» de Final Fantasy (bola de fuego flotante con cara).
  Nombre en `FN_N`, emoji de `FOES`, dibujo provisional de `NORMALS[3]` (bola naranja con llama arriba) y el material que suelta:
  antes «Pólvora 💣 (la sueltan las bombas)», ahora «Ceniza ardiente 🔥» (se mantiene el id interno `polvora` para no romper partidas guardadas ni la tienda de Orin).
- PENDIENTE: dibujo bueno de la Llamarada con Gemini (reposo: flota y ondula las llamas, sin tocar el suelo salvo la sombra; ataque: se hincha, se pone al rojo vivo y explota/embiste).
  Pedirlo en fondo blanco, mirando a la izquierda, 2 hojas de 4 dibujos.

## Enemigos nuevos del Clan Musaäshi
El diseño completo de las etapas 31-60 (enemigos, rasgos, jefes, botín, mascotas y fases) está en `docs/progresion/clan_31_60.md`.
