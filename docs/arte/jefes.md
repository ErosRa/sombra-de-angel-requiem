# Arte: jefes y alfas

Léelo al tocar la Bestia invocada, su Caída del cielo o los jefes alfa.

- BESTIA INVOCADA (jefe de la etapa 30, k=4, clave `bestia`; hecho; archivos `bestia2_i0..3` y `bestia2_a0..5`, lienzo 324×161, `m`:1.6, `r`:24, `ox`:85, `lx`:98, `h`:161): demonio-gárgola con alas y cola que acaba en lanza (diseño de Gemini).
  4 dibujos de reposo + 6 de ataque (decisión del usuario: jefe especial, más poses).
  El ataque venía en dos hojas de 3 (más una hoja de diseño de la que solo se usó la idea) y se reunió con `python3 tools/componer_hoja.py` en este ORDEN:
  agachado (cola arriba) → alas abiertas → cola echada atrás con estela → salto con zarpas → lanza disparada hacia delante (con rayitas de impacto) → recupera.
  Todas miran a la izquierda (no hizo falta girar).
  Comandos: `python3 tools/componer_hoja.py bestia_ataque.png "hoja1.jpg@c0" "hoja1.jpg@c1" "hoja2.jpg@640-1320" "hoja1.jpg@c2" "hoja2.jpg@0-640" "hoja2.jpg@1320-1792"` y `python3 tools/hoja_enemigo.py bestia2 reposo.jpg bestia_ataque.png --alto 120 --atk-escala 1 --colores 64 --unir 1 --huecos 1 --cuerpo-reposo 1`.
  Los tres dibujos de Gemini tenían la misma escala real aunque las hojas medían 1376 y 1792 px de ancho (se comprobó comparando el torso): escala 1.
  Herramientas nuevas: `componer_hoja.py` (reunir/reordenar/girar/escalar dibujos de varias hojas) y en `hoja_enemigo.py` `--unir 1` (las rayitas de velocidad sueltas se pegan a su dibujo en vez de contar como dibujos) y `--huecos 1` (borra el blanco ENCERRADO, como el hueco entre ala y cola, que el relleno desde fuera no quita).
  Juego: `EN.bestia` lleva `t` (6 tiempos de pose 0/760/1010/1250/1390/1630 ms), `hit` (1390 = ms en que quita vida), `dur` (1900 = duración del ataque),
  `chg` (700 = ms de CARGA), `pow` y `ts` (340 = ms por dibujo de reposo; el resto 220) y `dx` (60 px que avanza; los demás 110).
  Es UN SOLO ataque de 6 poses (no elige entre varios).
  Ahora la preparación dura ~0,8 s (anticipación, como pide «Cómo le gustan las animaciones»).
  Con `hit` el cuerpo se queda quieto mientras se prepara y solo avanza (`dx`) 300 ms antes del golpe (los enemigos sin `hit` avanzan como siempre, a los 0,4 de la animación).
  El aro azul de Esquiva perfecta (`dodgeArm`) usaba un 250 fijo: ahora se cierra en `EN[x].hit` de ese enemigo;
  son campos OPCIONALES de `EN` que se leen en el ataque del enemigo (`go()` en src/js/; por defecto 450/250/110).
  Resplandor violeta/rojo como el alfa (`setFoe`).
  Pequeños defectos: en la pose del salto el ala lejana queda con un sombreado «granulado» (es el dibujo original);
  en la tarjeta de Mascotas se ve más pequeña que las demás (el lienzo es ancho).
  TAMAÑO: ahora `m`:1.45 (primero 1.3; el usuario pidió «un poco más grande» el mismo día) → reposo ~2,2× el protagonista y con las alas abiertas llena toda la altura de la arena (m=1.8 era demasiado: se salía por arriba y tapaba a los aliados).
  `ox` (campo opcional de `EN`, en px del lienzo): desplaza la imagen a la DERECHA (`margin-right` negativo en `setFoe`);
  hace falta porque el lienzo es muy ancho (la lanza/cola se extienden a ambos lados en el ataque) y, anclado a la derecha, el bicho quedaba en medio de la arena, encima de los aliados;
  con `ox`:70 el reposo queda a la derecha y la pose de «cola atrás» se sale un poco por el borde (se recorta).
  `r`:24 = margen de distancia de los aliados al atacarle.
  Si se cambia `m`, rehacer `ox` (se mide con los límites de las poses en el lienzo).
  BALANCEO EN REPOSO (corregido el: al usuario le mareaba que el bicho se moviera de izquierda a derecha):
  en los dibujos de Gemini los pies estaban fijos pero el CUERPO entero se desplazaba ~27 px del lienzo entre dibujos (centro del cuerpo 172 / 145 / 145 / 172), y el vaivén `ESEQ` 0-1-2-3-2-1 lo balanceaba.
  Ahora `--cuerpo-reposo 1` alinea los 4 dibujos por el centro del cuerpo (filas 45-80 % de la altura): el cuerpo no se mueve y solo se mueven alas, cola y piernas.
  Imágenes renombradas a `bestia2_*` (caché del móvil).
  AJUSTE 2026-11-30 (el usuario pidió otra vez «un poco más grande» y más a la derecha): `m` 1.45→1.6 y `ox` 70→85 (en el móvil el arena mide 362 px de ancho y `sc`=7, NO 560 y `sc`=10; la colocación se midió con `getBoundingClientRect`).
  Con m=1.6 la imagen (alto 161×1,35×1,6) es más alta que la arena (300) y el cartel del nombre, que normalmente va encima de la imagen, se salía por arriba y se cortaba: campos opcionales `lx` y `h` de `EN` (en `setFoe`):
  el cartel va arriba del todo de la arena (`top = h·u − 272`, con `u`=.135·sc·m; 272 = 300 de arena − 22 de suelo − 6 de margen) y centrado a `lx` px del borde izquierdo del lienzo (98 para que, al avanzar la Bestia 60 px en el ataque, siga visible).
  CENTRO DEL CUERPO (`cx`:172, `cy`:95, opcionales en `EN`, px del lienzo; el usuario dijo que el aro del golpe crítico salía «en un sitio donde no se siente bien», demasiado a la izquierda): `C(el)` (src/js/) devuelve el centro de la caja del elemento;
  para el enemigo con `cx`/`cy` devuelve el centro de su CUERPO.
  Lo usan el aro de crítico (`crcue`), los números de daño y los efectos de golpe sobre el enemigo.
  Los demás enemigos siguen usando el centro de la imagen.
  FLUIDEZ: el usuario pidió una animación «más fluida, no más rápida».
  Se PROBÓ un fundido entre poses (la pose anterior quedaba encima y se desvanecía, `fade` 210 ms en reposo y 110 en ataque) y al usuario NO le gustó: «se siente mal, hasta marea».
  QUITADO del todo (código `enSrc` y campos `fade`/`fadeA`); NO volver a intentar el fundido entre fotogramas.
  Lo que SÍ se mantiene: se quitó a los enemigos con fotogramas el brinco CSS `bob` de 3 px con `steps(2)` cada 0,65 s (`.foe img[data-sp]{animation:none}`; las notas decían que no lo llevaban pero la regla CSS sí se lo aplicaba).
  Si se quiere más fluidez de verdad: pedir a Gemini poses intermedias (más dibujos), sin mezclar imágenes.
  CARGA Y POTENCIA (petición del usuario: «antes de atacar que se quede agachado como cargando, con un temblor, y que luego ataque con más potencia»; y «el reposo más despacio»): campos opcionales de `EN` leídos en el ataque del enemigo (`go()` en src/js/):
  `chg` = ms que se queda en la 1.ª pose (agachado) TEMBLANDO (la imagen vibra con `A` ±1→±4 px cada ~45 ms, cada vez más fuerte; el cuerpo del enemigo no avanza hasta 300 ms antes del golpe);
  `pow` = el golpe es más potente: sacudida FUERTE de la arena (±9 px), anillo y destello rojos sobre el aliado y vibración del móvil;
  NO cambia el daño (no se ha tocado el equilibrio ni el simulador; si se quiere que además pegue más, hay que simular).
  `ts` = ms por dibujo del vaivén de reposo (`enAnim`).
  Ataque total: ~0,75 s agachada cargando + 0,25 alas + 0,25 cola atrás + 0,15 salto + 0,25 lanza (golpe a 1,39 s) + 0,27 recuperar.
  PENDIENTE (idea del usuario): los dos dibujos «de espaldas» de la hoja de diseño podrían servir para una entrada especial (aparece de espaldas y se gira).
- SEGUNDO ATAQUE DE LA BESTIA «CAÍDA DEL CIELO» (hecho; `slamGo(cb)` en src/js/, antes de `enemyTurn`; CSS `.slsh`/`.slmk` al final de style.css): ataque ESPECIAL EN ÁREA.
  Se usa la 1.ª vez al bajar al 50 % de vida y la 2.ª al 25 % (`eSlam` 0/1/2, se reinicia en `spawn`; si salta de >50 % a <25 % de golpe, usa primero la 1.ª y luego la 2.ª; no se usa con la pestaña oculta).
  Pasos (3 s en total): agachado temblando 0,64 s (a0) → alas abiertas (a1) y SALE volando por arriba de la arena (translateY −720, ya recortado por `overflow:hidden`; salto a3) → aviso en el suelo:
  cartel «⚠ ¡Cuidado!», sombra negra que CRECE bajo el equipo y marcas rojas pulsantes bajo cada aliado (~1 s) → cae (a4, lanza) a los 2,16 s: daño a TODOS los vivos = golpe normal × `SLAMK` (.6),
  anillos y destello rojos en cada aliado, sacudida fuerte de la arena (±14 px), onda de polvo y tierra por el suelo en las dos direcciones,
  vibración del móvil → recupera (a5) y después un aliado vivo al azar queda ATURDIDO (estado `STN[id]=3`, ver `docs/combate/turnos.md`; cambiado porque el usuario pidió que sea un estado de verdad, con icono y turnos).
  No se puede esquivar (no hay aro de esquiva perfecta en este ataque).
  Reutiliza los 6 dibujos `bestia2_a*`, sin imágenes nuevas.
  Equilibrio: 0,6 y los umbrales son valores PROVISIONALES, NO pasados por el simulador (orden del usuario,: «de momento dejemos las simulaciones»; pendiente simular cuando él lo pida).
- REGLA DE LOS ALFA (aclarada por el usuario,; NO volver a decir que a un alfa «le falta arte propio»):
  TODOS los alfa (Lobo, Jabalí, Murciélago…) usan el MISMO dibujo del bicho normal RECOLOREADO con su script de `tools/` (`lobo_alfa.py`, `jabali_alfa.py`, `murcielago_alfa.py`), más GRANDES (`m`), con AURA y ataques/animaciones propios.
  Eso ya es su arte terminado.
  Lo único propio extra es un material que suelta (colmillo / ala…), con su icono.
- MURCIÉLAGO ALFA (jefe y punto de control de la etapa 35, clave `murcielago_alfa`): como los demás alfa NO usa dibujo nuevo de IA,
  sino el murciélago normal RECOLOREADO con `python3 tools/murcielago_alfa.py` (cuerpo y alas carmesí oscuro, ojos pasan de rojo a AMARILLO brillante) → `murcielago_alfa_i0..3/_a0..3.png`, y más grande (`m`:1,55) con aura pulsante de alfa.
  Ataque PROPIO «chupasangre» (variante del picado `dive`): `tilt` (gira al subir y pica inclinado), `sonn`:4 (4 ondas de chillido carmesí en vez de 3),
  `drain` (al morder, gotas de sangre vuelan del aliado al murciélago y este brilla), golpe fuerte (`pow`:1) y más lento (dur 1950).
- JABALÍ ALFA HECHO (jefe de la etapa 20, clave `jabali_alfa`, `k`=5 de los jefes de la Selva):
  el MISMO sprite del jabalí recoloreado con `python3 tools/jabali_alfa.py` (piel casi negra rojiza, ojos rojos buscados en una ventana alrededor de `EYE`; archivos `jabali_alfa_i0..3`/`_a0..3`, 128×73).
  `foeOf` (`k=b?(n>=30?4:n>=20?5:3)`), `enKey` (b y k===5), `FN_B[5]`="Jabalí alfa", `FDEF_B[5]`=1.3 y `FVEL_B[5]`=.92 (¡provisionales, sin simular!), `BHPN[20]`=1.25 (ya existía).
  Aura violeta/roja que pulsa (como el lobo alfa; `setFoe` reconoce claves acabadas en «alfa»).
  ATAQUE «CARGA DEVASTADORA» (aprobado por el usuario): como el jabalí pero MÁS: `scr`:1100 escarbando con `scq` (la arena TIEMBLA mientras escarba),
  `dust0`:1.8 (nube de polvo grande al arrancar; ahora `dust0` en la embestida recta es un MULTIPLICADOR del tamaño),
  estela roja `trl`, `wave` (onda de tierra), `push`:34 (empuja al aliado más del doble que el jabalí), `pow`:1 (sacudida fuerte), `m`:1.3, `fit`:20, `t` 0/1200/1350/1700, `hit` 1500, `dur` 2050, `dx` 180.
  MASCOTA `jabali_alfa` (`PETS`: defensiva, `p:"h"`, `g:"hhah"`, `pb`:10, `u`:6, `uh`:20; en `PKEYS` entre la serpiente y la araña por orden de etapas; `PETDROP` `["b",5]`).
  BOTÍN: material nuevo `colmillo_jabali_alfa` (Colmillo del Jabalí alfa, 120 gil, nivel 3, muy raro, 5 % por victoria; en `MAT`, `MD.b[5]` junto con colmillo de jabalí 60 % y cuero de jabalí 50 %, en la tienda de Orin y en el apartado «De jefes» de la Mochila).
  HECHO: lo usan el Peto y el Yelmo del Jabalí alfa (`docs/equipo/materiales_y_taller.md`); simular el equilibrio del jefe de la etapa 20 (aún sin pasar el simulador).

## PLAN: JEFES «ALFA» DE LOS MONSTRUOS ANTIGUOS (idea del usuario,; NO implementado)
Cada 10 etapas hay un jefe.
Hoy: etapas 10 y 20 = Lobo alfa (el mismo, `k=3`), 30 = Bestia invocada (`k=4`), y desde el Clan (31+) los jefes eran PROVISIONALES: Dragón, Gólem y Kraken (`FN_B[0..2]`, dibujo pixel viejo; `k=(n/10-1)%3`).
El usuario quiere que cada jefe sea el «ALFA» de uno de los monstruos, en el orden de los monstruos de la Selva, y que se borren del todo los provisionales:
- Etapa 10: Lobo alfa (ya está).
  Etapa 20: JABALÍ ALFA (HECHO el, ver arriba).
  Etapa 30: Bestia invocada (se queda).
  Etapa 40: MURCIÉLAGO ALFA.
  Etapa 50: SERPIENTE ALFA («el siguiente tocaría…»; el orden es el de aparición en la Selva: lobo, jabalí, [bestia], murciélago, serpiente, araña, oso).
- «Quita hasta el nivel 50 y ya está, no añadas nada más»: hacerlo SOLO hasta la etapa 50 (y borrar Dragón, Gólem y Kraken).
  Hay que decidir qué pasa DESPUÉS de la 50 (no se ha pedido nada: probablemente repetir los alfas en ciclo, o dejarlo vacío) y confirmarlo con el usuario.
- Cómo se hace un alfa (receta del Lobo alfa): el MISMO sprite del monstruo recoloreado con un script (`tools/lobo_alfa.py`: pelaje negro azulado, ojos rojos…), `m`:1.3, `r`:16, resplandor violeta/rojo (`setFoe`, ya generalizado),
  nombre en `FN_B`, entradas en `enKey`, `EN`, drops de jefe `MD.b`, `FDEF_B`/`FVEL_B` y `BHPN`/`BLVZ` (vida/nivel de jefe por etapa; hoy `BHPN`: 10→0,75 · 20→1,25 · 30→0,62 · 40→0,9).
  Cada alfa NUEVO es TAMBIÉN una MASCOTA (regla del usuario: jefes 10 %, `u`:6/`uh`:20; de ataque o defensiva según su monstruo) y debe llevar sus efectos propios (ver «RECETA PARA ANIMACIONES NUEVAS»).
- Recomendación de Claude: hacer ANTES la «REVISIÓN DE LOS ENEMIGOS ANTERIORES» (jabalí, murciélago, serpiente…): los alfas se derivan de esos sprites y heredarán las mejoras de animación.
