# Arte: animaciones y tamaños de los personajes

Léelo al tocar el reposo, la caída, la escala o la sombra de Kuro, Lyra o Valerius.

- Animación idle de Valerius: `VIDLE` (6 fotogramas `valerius_vk_NN.webp`) en `sprites.js`, secuencia ida y vuelta `VSEQ` y `valAnim()` en `game.js`;
  solo anima las imágenes con clase `vai` cuya ruta es un fotograma de `VIDLE` (el ataque y la guardia cambian el `src`, y al volver a `VIMG.idle` se reanuda).
- CON GRUPO DE ENEMIGOS: `arena()` coloca a los aliados casi pegados según su borde visible real (tablas `VR`/`VL` de píxeles opacos en reposo: 26→1..88, 24→25..112, 25→4..75, solape ~10 %; al añadir un personaje, medirlo en el navegador) y guarda `ALLYR` (borde derecho del más adelantado) para `foeLay()`
  Con un solo enemigo, igual que abajo.
- Colocación de aliados en `arena()`: se calcula con el ANCHO real del campo (`#arena.offsetWidth`: en móvil mide ~370 px, no 560, y el enemigo queda mucho más a la izquierda).
  Van de delante a atrás (con 3, el protagonista en medio), pegados a la izquierda, juntos sin tocarse (`GAP`) y lejos del enemigo;
  si no caben se encogen todos a la vez (`f`).
  Tamaño según profundidad: variable CSS `--sc` (escala por hueco `SC` × `f`) × altura base por personaje en `style.css` (`.ally .vp.ln` protagonista 126, `.vai` Valerius 139, `.ly` Lyra 116, igualadas para que midan parecido).
  Anchos visibles en `VW`/`PD`: al añadir un personaje nuevo, igualar su altura y añadir su ancho.
  Probar siempre con viewport de móvil (420) y de PC (1000).
- Animaciones y tamaño: las poses de correr/golpear/curar/ultimate (`leonRun`, `lyMake`, `valSlash`, `ult`) se escalan con `zf(el)` (= altura real del aliado / altura con la que se dibujó su animación: 140 protagonista, 114 Lyra, 130 Valerius) para medir lo mismo que el personaje quieto en su hueco.
  Al añadir un personaje con poses propias, multiplicar por `zf(el)`.
- Reposo de Lyra: 4 fotogramas `lyra_idl_0..3.png` (`LY.f` en `sprites.js`, `lyAnim()` en `game.js`, 280 ms por dibujo) y retrato `lyra_idl_p.png`;
  salen de `Lyra/lyra idl.jpg` (piernas del primer dibujo en los 4 para que no se muevan los pies).
  Imagen base para nuevas poses: `Lyra/Lyra basica.jpg`.
  En el PC no hay Python: ese recorte se hizo con un programa temporal en C# desde PowerShell.
- Curación de Lyra: `lyra_cura_0..3.png` (de `Lyra/LyraCuraNew.jpg`; lienzo común 307x498, `h` 165.5 = misma escala que el reposo).
  Los efectos de curación NO son imágenes: los dibuja el juego (`lyGlow`, `lyRing`, `lyMotes`, `plusFx`; verde).
  Pedir a Gemini solo al personaje.
- Bendición de Lyra: pose `lyra_bend.png` (apunta con el bastón) y primer plano `lyra_bend_busto.png` (de `Lyra/LyraBendicionNew.jpg`; la punta del bastón venía cortada y se completó con la del otro dibujo).
  Efectos dorados por código (mismas funciones `lyGlow`/`lyRing`/`lyMotes` con `gold`).
- REGLA DEL USUARIO: ningún personaje se balancea arriba y abajo en reposo (parecen flotar), ni el protagonista ni los que se añadan en el futuro.
  Se quitó la llamada a `bob` en `arena()`; no volver a ponerla para personajes nuevos.
  (`bob` se conserva porque aún la usan el enemigo en `spawn()` y la cara de los NPC.)
  Pueden tener animación de reposo con fotogramas (como Valerius), pero con los pies fijos en el suelo.
- Caída (muerte) de los aliados (hecho): cada personaje tiene un dibujo ARRODILLADO/derrotado (`hero_ko.png`, `valerius_ko.png`, `lyra_ko.png`, 520 px de alto, recortados con `tools/recortar.py una` y rellenando a mano el hueco blanco entre brazo y cuerpo, que el método no quita porque queda encerrado; se quitó con las componentes casi blancas ≥232 que no tocan el borde y se limpiaron restos grises).
  Tabla `KOI` (id→imagen) en `sprites.js`.
  `arena()` añade a cada aliado un `<img class="kox k<id>">` oculto;
  con `.ally.ko` se muestra (en gris, `brightness` con `--dk`) y se oculta el `.vp` de pie (`visibility:hidden`, así los animadores de `src` —`valAnim`, `lyAnim`, `heroAnim`— no chocan).
  Alturas en `style.css` (`.kox.k26` 92 px, `.k24` 100, `.k25` 102 con `bottom` negativo porque su bastón queda en el suelo por delante de las botas), × `--sc`.
  Animación `koFall(x)` (en `game.js`, con `A()`): baja ~30 px con un golpe contra el suelo (~0,5 s);
  solo se lanza si el aliado estaba en pie al pintar (`x._k===false`), no al reconstruir la arena con alguien ya caído.
  AL AÑADIR UN PERSONAJE NUEVO: hacerle su dibujo agachado y apuntarlo en `KOI` y `.kox.k<id>`, o desaparecerá al caer.
  Celebración de victoria (`vShow`): los aliados saltan SOLO si están vivos; los caídos se quedan de rodillas.
  Al revivir (pluma de fénix) vuelve de golpe el dibujo de pie, sin animación de levantarse (se podría añadir).
- Tamaño del protagonista al correr y atacar (arreglado): parado mide 126 px (`.ln`), pero `zf()` divide entre 140 y los dibujos de carrera/ataque (`LN.rh`=118,3 y `LN.atk[].h`) se medían para ese 140,
  así que corriendo medía 106 y atacando 93-113 (se veía hasta un 25 % más pequeño).
  En `leonRun` ahora usan `zs=z*140/118.3` (corriendo = 126, igual que parado; los golpes quedan 110-134 según la pose).
  Los efectos (`dust`, `skCharge`…) siguen con `z`.
  Si se cambia la altura `.ln` de reposo, repasar esto.
- Aspecto de suelo: sombra bajo los pies = `.ally::before` (ancho `--vw` según el personaje, se mueve con el aliado al correr);
  los de atrás se oscurecen con `--dk` (1 / .93 / .86); nubecita de polvo `dust(el,n)` (clase `.dst`) al arrancar y al frenar la carrera del protagonista.
  Valerius: polvo y rastro de imágenes fantasma SOLO al ir hacia delante (`ghost`/`trail`, capa `#ghl` detrás de los aliados) y polvo en los pies durante la ida y al frenar;
  al volver, sin rastro.
  Suelo por mapa: cada entrada de `ZN` tiene `gnd` = altura (px desde abajo) hasta donde se puede colocar al personaje de más atrás sin salirse de la tierra (Selva 46, Clan 56);
  `arena()` reparte las alturas de los huecos con él.
  AL AÑADIR UN MAPA: mirar su imagen y poner su `gnd`.
  Pendiente (ideas): tinte de color del suelo.
