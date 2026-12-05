# Arte: enemigos de la Selva

Léelo al tocar el dibujo o el ataque de lobo, jabalí, murciélago, serpiente, araña u oso.

- MURCIÉLAGO (hecho; etapas 11-15, k=1, clave `murcielago`, lienzo 106×152, `--alto 100`): `python3 tools/hoja_enemigo.py murcielago reposo.jpg ataque.jpg --ancla ojo --ojos 1 --alto 100 --atk-escala 1 --colores 48`.
  Novedades de la herramienta para VOLADORES: `--ancla ojo` alinea los fotogramas por el centro de los ojos rojos (por los «pies» las puntas de las alas subían y bajaban y el cuerpo saltaba) y `--ojos 1` repinta los ojos de rojo vivo después de reducir (al reducir se apagaban y quedaban grises; la mancha roja más grande + las que están a su misma altura, para no pillar las venas rojizas de las alas).
  El alto 70 dejaba el bicho diminuto al lado del lobo (el cuerpo es pequeño, lo grande son las alas): con 100 mide como el protagonista.
  Sin `m` ni `r`.
  Limitación: el murciélago «pisa» el suelo con la punta del ala más baja (no flota con sombra aparte).
  Los colmillos blancos pegados al borde pierden algún píxel (el recorte los toma por fondo).
  PENDIENTE (idea): mascota Murciélago.
- SERPIENTE (hecho; etapas 16-20, k=7, clave `serpiente`, archivos `serpiente2_i0..3` / `serpiente2_a0..3`, lienzo 229×119; ERROR CORREGIDO el mismo día: la 1.ª vez que se cambió el ataque se sobrescribieron `serpiente_*.png` con el MISMO nombre y `w` nuevo, y en el móvil del usuario (caché) salían las imágenes viejas con el ancho nuevo = serpiente GIGANTE y con la animación vieja; ahora se llaman `serpiente2_*` y las viejas se borraron. Al cambiar un enemigo ya publicado, usar SIEMPRE un nombre nuevo, también si solo cambia el ancho):
  `python3 tools/hoja_enemigo.py serpiente2 reposo.jpg ataque2.png --alto 110 --atk-escala 1 --colores 48`.
  Alineada por la base enroscada (pies).
  ATAQUE: hoja nueva de Gemini con 4 poses, pero las 2 del medio (lanzamiento con estela de velocidad y mordisco con el cuello estirado) venían SOLAPADAS sobre la misma base y MIRANDO A LA DERECHA.
  Se separaron con un script ad hoc: componente conexo del medio partido con máscaras (cabeza del lanzamiento: x≤505 e y<240; el cuello largo: x>432; la base enroscada se reparte con una ELIPSE centro (349,372), radios 84×33, para que los cortes queden redondeados y no rectos),
  se giraron las dos horizontalmente (miran a la izquierda, hacia los aliados) y se recompusieron en una hoja nueva de 4 dibujos separados sobre fondo blanco (`ataque2.png`, ya no se conserva) que se pasó a la herramienta con `--atk-escala 1` (misma escala que la hoja de reposo, ambas de 1024 px de ancho).
  Secuencia: se tensa → se lanza (estela) → muerde (cuello estirado, llega hasta el protagonista) → vuelve con la boca abierta.
  Con esos dibujos el lienzo es ancho (229) porque el cuello se estira a la izquierda: la serpiente quieta queda ~40 px más a la derecha en la arena que con el lienzo estrecho anterior.
  Limitaciones: la estela de velocidad queda con borde «picado» (el alfa se binariza);
  la base enroscada de las poses 2 y 3 es más pequeña que en reposo (el cuerpo se desenrosca).
  Sus ojos son crema/amarillo claro: no hizo falta repintarlos.
  (La opción `--atk-de-reposo K=J` de la herramienta sigue existiendo: sustituye un dibujo del ataque por uno del reposo.)
- ARAÑA (hecho; etapas 21-25, k=8, clave `arana`, archivos `arana_i0..3` y `arana_a0..3`, lienzo 169×132): `python3 tools/hoja_enemigo.py arana reposo.jpg ataque.jpg --alto 100 --atk-escala 1 --unir 1 --ojos 1 --cuerpo-reposo 2 --colores 48`.
  Lecciones: (1) `--atk-escala 1`: el cálculo automático de la herramienta agrandaba un 16 % el ataque (la araña medía igual en las dos hojas);
  (2) `--cuerpo-reposo 2`: igual que la Bestia, el cuerpo se desplazaba ~17 px entre dibujos de reposo y se balanceaba,
  y los dibujos de ataque tenían el cuerpo en otro sitio (saltaba al volver al reposo): `2` alinea TAMBIÉN los de ataque por el centro del cuerpo;
  (3) `--ojos 1` repinta los 8 ojos rojos; (4) `--unir 1` pega las gotas de veneno sueltas.
  Mascota Araña de ATAQUE (`PKEYS`: antes de la Bestia).
  EFECTOS (propuestos por Claude y aceptados por el usuario; cada enemigo con su personalidad): ataque = SALTO EN ARCO.
  Campos de `EN` nuevos, opcionales, en `go()`: `hop` (px de altura del salto; con él el movimiento es: retrocede `bk` px y se encoge → salta en arco → cae sobre el aliado en el golpe, `dx` px a la izquierda),
  `silk` (deja un HILO DE SEDA fino desde donde salió hasta el aliado, `.silk` en style.css, se tensa en ~0,3 s y se desvanece; se probó primero más grueso y brillante y parecía un sable de luz),
  polvo al aterrizar (`dustAt(x,y,n,sc)`, la versión sin elemento de `dust`), `pow` numérico (0,45 = sacudida de la arena suave; la Bestia 1) con `powc` (color del anillo y del destello: verde `#7be07b`) y `drops` (color de las gotas de veneno que saltan en el golpe, `skDrops`),
  `cx`/`cy`/`h` (centro del cuerpo y alto del lienzo: `C()` necesita `h`; si falta sale NaN y los efectos desaparecen).
  Tiempos: 0/330/640/860 ms, golpe 660, total 1000 ms; reposo `ts`=300.
  Tamaño `m`=1.15, `r`=14.
- OSO (hecho; etapas 26-30, k=9, clave `oso`, archivos `oso_i0..3` y `oso_a0..3`, lienzo 149×147, `m`:1.35):
  `python3 tools/hoja_enemigo.py oso reposo.jpg ataque.jpg --alto 100 --ancla trasera --colores 48` (escala del ataque AUTOMÁTICA 0,774: aquí sí era correcta, el último dibujo de ataque es el oso a cuatro patas y queda igual que el reposo; las dos hojas medían 1376 y 2000 px).
  Lecciones: (1) el oso NO se balanceaba en reposo (cuerpo 133-135 en los 4 dibujos): pidiendo en el texto «cuerpo sin desplazarse de lado a lado» Gemini ya lo hizo bien;
  (2) al ALZARSE solo tocan el suelo las patas traseras, y la alineación por «pies» (mediana de la fila inferior) lo desplazaba ~45 px a la izquierda:
  nueva opción `--ancla trasera` (alinea por el borde DERECHO de lo que toca el suelo, es decir, las patas traseras de un animal que mira a la izquierda).
  Mascota Oso DEFENSIVA (vida, como el jabalí; `PKEYS` antes de la Bestia).
  EFECTOS (propuestos por Claude, aceptados por el usuario; personalidad = pesado y aplastante): se alza sobre las patas traseras (0,32 s) y se queda RUGIENDO ~0,6 s arriba:
  `roar` = {at, x, y} (3 anillos redondos que se expanden desde la boca con `mk("ring")`, pulso del pecho con `transformOrigin` abajo-centro, temblor suave de la arena, vibración);
  luego cae con el ZARPAZO DOBLE (golpe a 0,94 s, `pow` 0,7 con anillo y destello color tierra `powc` `#e8a65a`) y `wave` = ONDA DE POLVO Y TIERRA que recorre el suelo desde el oso hasta el aliado (8 nubes `dustAt` cada 55 ms + trocitos de tierra con `skDrops`).
  Tiempos: 0/320/900/1120 ms, total 1450 ms; reposo `ts`=300; `dx`=30, `r`=12.
  (Una primera versión usaba `skRing`, anillos planos de suelo: parecía un halo sobre la cabeza.)

## REVISIÓN DE LOS ENEMIGOS ANTERIORES (pendiente, pedido por el usuario el)
(El segundo ataque de la Bestia ya está hecho.)
Los primeros enemigos animados (lobo, jabalí, lobo alfa, murciélago, serpiente) se hicieron SIN los efectos que se han ido introduciendo con la Bestia, la Araña y el Oso.
Objetivo: que TODOS se vean igual de bien trabajados.
Qué mirar en cada uno (proponer al usuario cuáles le gustan, cada enemigo con su personalidad, ver «RECETA PARA ANIMACIONES NUEVAS»): anticipación visible antes de atacar (hoy duran ~0,1 s), golpe con peso (`pow`/`powc`: sacudida, anillo, destello, gotas),
efectos de movimiento (estela, polvo al arrancar y frenar, líneas de velocidad), aura en jefes (el lobo alfa ya tiene), reposo estable y lento (`--cuerpo-reposo`, `ts`), cuerpo del enemigo como centro de los efectos (`cx`/`cy`/`h`), tamaño y colocación.
Ideas de partida (solo ideas): lobo = embestida con polvo y zarpazo;
jabalí = embestida con cabezazo, tierra que salta; lobo alfa = aullido con ondas + estela violeta;
murciélago = picado con estela morada; serpiente = escupe gotas de veneno / hilos de veneno.
Algunos necesitarán imágenes nuevas (más poses); otros solo código.
Hay que adaptar `ghost`/`trail` (ahora solo para aliados) para que funcionen con enemigos.
PROGRESO DE LA REVISIÓN .
Decisión del usuario: se revisan SOLO los monstruos principales; los ALFA (de momento el lobo alfa) se dejan para más adelante.
Orden: lobo (hecho) → jabalí (hecho) → murciélago (hecho) → serpiente (hecha) (uno cada vez, el usuario lo mira en `main` antes del siguiente).
- LOBO HECHO: ataque = ZARPAZO CON ARRANCADA, solo código (los 4 dibujos de ataque ya servían: agachado / salto / salto con la boca abierta / aterrizaje).
  `EN.lobo` (sprites.js): `hop`:45 + `bk`:18 (retrocede y se agacha, luego salta en arco; mismo mecanismo que la Araña), `t` 0/450/640/1000,
  `hit` 900, `dur` 1300, `dx` 150, `ts` 300 (reposo más lento; el cuerpo ya no se balanceaba), `cx`/`cy`/`h` (centro del cuerpo).
  Campos NUEVOS opcionales de `EN` (src/js/, `go()`): `dust0` (polvo también al ARRANCAR el salto; al caer ya lo había),
  `trl` (color de la ESTELA: copias teñidas del enemigo que se quedan atrás durante el salto; `ghost`/`trail` ahora aceptan enemigos —selector `img[data-sp]`— y un parámetro `dr` con el sentido en que se desliza la copia, +12 para los que van a la izquierda) y `claw` (color de tres ZARPAZOS paralelos sobre el aliado, `clawFx`, `.claw` en style.css).
  Golpe: `pow` .45 con `powc` gris claro.
  Mismas campos reutilizables para el jabalí (`dust0`, `trl`) y otros.
- LOBO ALFA HECHO (antes aparcado): AULLIDO + salto más fuerte, solo código.
  Campo nuevo `howl` (ms) en `EN` (`howlFx()` en src/js/, justo antes de `enemyTurn`; el aro de esquiva espera `howl` ms más): antes de atacar el alfa se queda erguido 0,9 s con el pecho hinchado,
  saltan 3 pares de ANILLOS violeta y rojo desde la boca (`hx`/`hy` = boca en px del lienzo, `howlc` color), un AURA violeta y un temblor suave de la arena.
  Luego, igual que el lobo pero más fuerte: `hop`:55, `dx`:170, estela violeta `trl`, polvo `dust0`, zarpazos rojos `claw`, `pow`:1 con `powc` violeta.
  Además el AURA del alfa ahora PULSA (animación infinita de `filter` en la imagen, en `setFoe`, solo para `alfa`).
  No cambia el daño.
  CORREGIDO el mismo día: en el móvil el alfa se pasaba de largo y se salía por el borde izquierdo (quedaba «cortado» por la pared de la arena; el salto era fijo, `dx`:170, y la arena del móvil es más estrecha: ~366 px vs 560) → campo nuevo `fit` (px de solape; `fitDx()` en src/js/, lo usan lobo, alfa, jabalí, araña y murciélago):
  el avance se limita a llegar como mucho al centro del aliado menos `fit` (mínimo 30 px), así que cae SOBRE el aliado, no más allá.
- JABALÍ HECHO: ataque = EMBESTIDA CON CABEZAZO, solo código (dibujos: a0 cabeza baja, a1 y a2 carrera, a3 frenada).
  `EN.jabali`: `scr`:600 (ESCARBA el suelo 0,6 s en la pose de cabeza baja: la imagen da golpecitos y salta tierra y polvo delante de las patas), luego avanza `dx`:140 en línea recta los últimos 300 ms antes del golpe (`hit`:950, `dur`:1450, `t` 0/650/800/1100),
  con `dust0` (polvo al arrancar), `trl` (estela marrón `#a8886a`), `wave` (onda de polvo y tierra por el suelo hasta el aliado, como el Oso), `push`:16 y `pow` .7 con `powc` tierra.
  Campos NUEVOS de `EN` en `go()`: `scr` (ms de escarbar), `push` (px: el golpe EMPUJA al aliado hacia atrás con `translate`), y `dust0`/`trl` ahora también funcionan en la embestida recta.
  `ts`:300, `cx`/`cy`/`h`.
- MURCIÉLAGO HECHO: ataque = PICADO, solo código.
  Dibujos de ataque (a0 alas plegadas, a1 alas arriba, a2 garras por delante, a3 alas arriba) usados FUERA de orden con el campo nuevo `ord` (qué dibujo `a` va en cada hueco de `t`):
  `t` 0/450/740/980/1150 con `ord` 1/3/0/2/3 = alas arriba al subir → alas arriba en el aire → alas PLEGADAS al caer en picado → GARRAS en el golpe → recupera.
  `EN.murcielago`: `dive`:60 (px que sube; campo nuevo, tercer tipo de movimiento junto a `hop` y la embestida recta: sube y se echa atrás `rise` ms, se queda en el aire hasta `hov` ms y baja en diagonal a `dx`:150 hasta el aliado en el golpe `hit`:1000, `dur`:1450),
  `sonic` (color de las ONDAS SONORAS: 3 anillos desde la cabeza mientras está en el aire), al lanzarse `trl` (estela morada) y 6 LÍNEAS DE VELOCIDAD (`.spd` de style.css, rotadas según la diagonal), `pow` .5 con `powc` morado, `ts`:260, `cx`/`cy`/`h`.
  Sin polvo (vuela).
- SERPIENTE HECHA: ataque = SE ENROSCA COMO UN MUELLE Y MUERDE, solo código (a0 enroscada, a1 estirándose, a2 lanzada con la boca abierta, a3 recupera).
  `EN.serpiente`: `sq`:.86 (campo nuevo: se AGACHA/comprime el cuerpo poco a poco hasta `sqt`:540 ms —escala vertical .86 con origen en el suelo—, se SUELTA de golpe a los `rel`:700 ms y estira `dx`:50), `t` 0/560/700/980, `hit` 800, `dur` 1300;
  `trl` (estela verde en la mordida), `spit` (campo nuevo: 5 GOTAS verdes que salen de la boca volando en arco hasta el aliado, antes del golpe), `drops` (burbujas de veneno en el aliado al morder), `pow` .45 con `powc` verde, `ts`:300, `cx`/`cy`/`h`.
  Ya aplica veneno como antes.
- REVISIÓN DE LOS MONSTRUOS ANTIGUOS TERMINADA (lobo, jabalí, murciélago, serpiente); el LOBO ALFA queda aparcado (ver arriba).
- LOBO MÁS GRANDE: la entrada `lobo` de `EN` (`sprites.js`) lleva `m:1.15` (el alfa no).
  Todo lo que usa la escala del enemigo (`spawn`, `drawX`, `foeLay`) ya lee `sp.m||1`, así que nada dependía de que el lobo no lo tuviera.
