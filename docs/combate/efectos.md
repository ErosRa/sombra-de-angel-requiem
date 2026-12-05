# Combate: gestos, efectos visuales y arena

Léelo al tocar gestos de lanzar, efectos (hielo, aro crítico), escala de la arena o iconos de estado del enemigo.

- ENEMIGOS SIN DIBUJOS DE ATAQUE (pedido del usuario: «el limo no tiene ninguna animación de ataque»): limo, llamarada,
  fantasma y los jefes provisionales (Dragón, Gólem, Kraken) no tienen entrada en `EN`, así que `enemyTurn` usa la rama genérica (último `else` antes de `if(isV)`).
  Ahora: se echa atrás, embiste hasta el aliado atacado (distancia calculada con `C(foe)` y `C(vic)`, entre 50 y 300 px), golpea con un giro, levanta un poco de polvo y vuelve;
  el golpe sigue cayendo a los 250 ms.
  Es provisional hasta tener sus dibujos (entonces `EN` y la receta de `docs/arte/enemigos_base.md`).
- SEGUNDO ARREGLO DE «EL PERSONAJE DESAPARECE» (el usuario seguía viéndolo con Lyra lanzando objetos): la causa más probable era que, al CAMBIAR de pose,
  se cambiaba el `src` de la misma `<img>` y el navegador la dejaba en blanco hasta decodificar la nueva (con el dibujo de reposo ya oculto = nadie visible; peor en móviles lentos).
  Ahora `imgSet(urls,cb)` crea una `<img class="vx">` por pose, las DECODIFICA (`decode()`) antes de nada y solo entonces `gesture` y `valSlash` ocultan el reposo;
  cambiar de pose es solo mostrar/ocultar.
  Si no cargan a tiempo, el personaje se queda en reposo (nunca invisible).
  Comprobado en navegador contando instantes sin dibujo visible (0 en Lyra objeto/magia y Valerius ataque/objeto), pero el fallo original solo salía en el móvil: si vuelve, mirar `leonRun` (Kuro), que todavía cambia `src` entre fotogramas (`runF`/`atkF`).
- GESTO AL USAR UN OBJETO + ARREGLOS (pedido del usuario): `castMagic` ahora llama a `gesture(id,col,ms,go)` (aura + dibujo de lanzar `MGP`),
  que también usa `useItem` con `ms`=330 (más corto que las magias, 550): el personaje hace el mismo gesto, sale el icono del objeto (`ITEMS[k].i`) volando hasta el objetivo y luego el efecto (curación, etc.).
  Antes `useItem` solo hacía un saltito de 14 px del personaje.
  ARREGLOS: (1) Lyra se veía ~13 % más pequeña al lanzar: `MGI[25]` tenía mal `cf` (.864; correcto .99, su pelo llega a la fila 3 de `lyra_idl_0.png`) y `hx` (.38);
  (2) el personaje desaparecía un instante al lanzar/atacar: el dibujo de reposo se ocultaba antes de que cargara la imagen nueva.
  Ahora `gesture` y `valSlash` solo ocultan el reposo cuando la imagen nueva YA ha cargado (`complete`/`onload`) y se precargan `MGP`, `VX`, `VIMG` y `LN` (`MGIM`, `VXIM`, `VMIM`, `LNIM`).
- ESCALA DE LA ARENA EN EL GESTO: en PC la arena va escalada con `transform` (~1,35).
  `gesture` medía con `getBoundingClientRect` (ya escalado) y ponía esos px dentro de la arena (se escalaban otra vez): el dibujo de lanzar salía ~35 % más grande (Lyra «se hacía enorme» con objetos y magias).
  Ahora divide por `sc=R.height/vp.offsetHeight` y usa `vp.offsetHeight*cf`.
  Regla: dentro de la arena, medidas de pantalla siempre entre su escala.
- ICONOS DE ESTADO DEL ENEMIGO MUY ALTOS: los iconos (`.sbs`) cuelgan de la parte de arriba de la caja del enemigo;
  los fotogramas del Murciélago alfa tienen mucho hueco vacío arriba (su cuerpo empieza hacia el 30 % de la altura), así que los iconos de veneno/sangrado salían flotando muy arriba.
  Ahora `EN[x].by` (fracción de la altura) baja los iconos esa parte (`updBadges`); el Murciélago alfa lleva `by:.27`.
  Si otro enemigo tiene el mismo problema, ponerle `by`.
  ENEMIGOS MUY ALTOS (el oso): al revés, su dibujo empieza casi en el borde de arriba de la arena (en PC) y los iconos quedaban fuera, cortados.
  Ahora `updBadges` limita el margen para que los iconos queden siempre al menos 12 px dentro de la arena (`f.offsetTop-alto de los iconos-12`; usa `offsetTop`, que no cambia con las animaciones, así no tiemblan).
  Vale para cualquier enemigo grande sin tocar `EN`.
- GESTO AL LANZAR UNA MAGIA (aprobado por el usuario; dibujos de Gemini añadidos el mismo día):
  `castMagic(id,m,done)` hace primero una CARGA de `MGPRE`=550 ms (aura, 2 anillos que se cierran en los pies y motas del color de la magia, `MGCOL[m]`) con el DIBUJO de lanzar del personaje (`MGP[id]` en `sprites.js`, `mg_kuro_0/1`, `mg_lyra_0/1`, `mg_valerius_0/1`: [0] concentrándose y [1] soltando, cambia al 55 % de la carga).
  Kuro: sellos de manos y luego palma abierta; Lyra: manos en el pecho y luego bastón + palma abierta; Valerius: espada clavada con las dos manos y luego palma abierta.
  El dibujo se pone encima del de reposo (que se oculta con `visibility`) igualando el alto del personaje (`MGI[id].cf`) y la posición de la cabeza (`MGI[id].hx`, `MGP.ax`);
  se quita 450 ms después del destello.
  Luego sale el efecto de siempre (`castMagicFx`, sin cambios).
  Con la pestaña oculta (`hdn()`) no hay gesto.
  RETOQUES a las hojas de Gemini (recortadas con `tools/recortar.py una` por mitades): Lyra A (concentrándose) venía con la gema del bastón FLOTANDO sin bastón, se descartó la gema (queda sin bastón: pendiente rehacerla con Gemini si molesta);
  Kuro B traía la katana desenvainada flotando delante de las piernas: se borró y se rellenó el pantalón por columnas (queda alguna raya fina);
  se quitaron huecos blancos encerrados (Lyra B, Valerius A).
  Quedan manchitas casi invisibles al tamaño del juego.
- HIELO, 3.ª VERSIÓN CON IMÁGENES (pedido del usuario; hoja de Gemini sobre fondo NEGRO en `Efectos/Hielo_hoja.jpg`):
  las dos primeras versiones eran dibujo vectorial/degradados y desentonaban con el arte (suelo falso, efecto pegado al enemigo que se movía al atacar, triángulos).
  Ahora (`icyEdge`, `iceFx`, `FXI` en sprites.js, `#icefr` en style.css): mientras dura el hielo hay en el BORDE DERECHO de la arena (fijo, NO sigue al enemigo) tres racimos de cristal que crecen del suelo con rebote (`ic1`, `ic2`, `ic3`),
  escarcha de esquina arriba a la derecha (`icc`, la imagen está volteada), una niebla fría suave (`.icg`) y destellos que parpadean (`.tw`);
  al acabar se desvanece (`.out`).
  Al lanzar: ola de frío, nieve con copos de la hoja (`.icesn`) y destellos en estrella (`.glint`), y el enemigo parpadea y toma un tinte frío (`.foe.iced img`).
  Recortes: `src/assets/img/fx_ice*.png` (PNG con transparencia calculada desde el negro: alfa = el canal más claro, color sin multiplicar; hecho con System.Drawing de PowerShell porque en este PC no hay Python; se borraron a mano los trozos de otras piezas que se colaban en los recortes del racimo 1, racimo 2 y esquina).
  SIN USAR de la hoja: la banda larga de escarcha (tenía un trozo rayado raro a la izquierda) y un par de destellos y copos.
  Si se cambia la hoja, repetir el recorte.
  ENEMIGO EN CÁMARA LENTA CON HIELO (pedido del usuario): mientras dura el hielo, el ataque del enemigo se ve a la mitad de velocidad (`ICEM`):
  `spdUpd()` multiplica `SPD` por `ICEM` mientras `busy&&ACTOR==="e"&&ICE>0` (se llama al empezar y al acabar `enemyTurn`), así frena a la vez animaciones y temporizadores (`A`, `ST`) y no se descuadran.
  Las barras y el reloj del hielo usan `BSPD`, no `SPD`, y no cambian.
  El reposo del enemigo (`enAnim`) también cambia de fotograma al doble de lento.
- OJO CON LAS CAPAS (error del): NO poner `z-index` (ni `opacity`, `transform`, `filter`, `isolation`…) al contenedor `.fx`:
  crearía un contexto de apilado propio y los efectos con `mix-blend-mode:screen` (el ataque final de Valerius `ultFx`, `.skg`…) dejarían de mezclarse con el fondo y se verían las cajas NEGRAS de las imágenes.
  Si algo del `.fx` debe quedar por encima del cartel de victoria (`.vict`, z-index 9), darle `z-index` al propio elemento hijo (p. ej. `.fx span.drp` z-index 12), no al contenedor.
- ARO DEL CRÍTICO Y DE LA ESQUIVA PERFECTA CON CÍRCULO DE PUNTERÍA (pedido del usuario: «el círculo del crítico no se entiende del todo»):
  el aro grande (`.crcue`, amarillo en el crítico, azul en la esquiva `.dgcue`) se encoge hasta un CÍRCULO PEQUEÑO BLANCO FIJO en el centro (`.crcue::before`, del tamaño final del aro): hay que tocar cuando el aro llega a él.
  Ahora se encoge cambiando `width/height` con las variables `--a` (inicio) y `--b` (final): crítico 255→63 px, esquiva 187→46 px.
  Los tiempos de la ventana de toque no han cambiado.
