# Combate: etapas, Valerius rival, Bestia

Léelo al tocar jefes, Valerius como enemigo, imágenes de Valerius o la Bestia invocada.

- Etapas: jefe cada 10 (`boss()`).
  Valerius como enemigo/rival (`val()`, cada 15 etapas desde la 5, daba 3 cristales) está DESACTIVADO con `VAL_ON=false`;
  el código se conserva para reactivarlo más adelante como jefe final.
  Valerius solo se consigue como personaje en la invocación.
  Sus imágenes: `valerius_idle3.png` (solo la guardia, `VIMG.guard`; el reposo ahora es la animación `valerius_vk_00..05.webp`, `VIDLE`, ver `docs/arte/personajes.md`) y `valerius_portrait3.png` (retrato, recorte ajustado) salen de `Valerius/Valerius_base_nueva.jpg` (fondo blanco quitado a mano);
  `valerius_atk.png`/`valerius_atk2.png` (los de siempre, SIN reducir) y los 3 fotogramas del tajo `VX` (`valerius_fx_*`, dibujados más grandes que el reposo: en `valSlash` su altura se multiplica por 0,86; el camino `flip` del Valerius enemigo, hoy desactivado, sigue con 1,6 sin tocar).
  AJUSTE DEL TAMAÑO (4 intentos porque se medía a ojo): al comparar la CARA al mismo zoom, `atk`/`atk2` salen casi iguales al reposo (+3 %) y los `fx` hacían falta ×0,86 (a 0,78 quedaban ~10 % pequeños)
  Para comparar: pintar cada fotograma a su tamaño real del juego con los pies alineados y mirar la altura del pelo y el tamaño de la cara,
  no la caja de la imagen (las piernas abiertas y la espada alzada engañan) salen de la hoja vieja `Valerius/Gemini_...jpg` (todas con el mismo lienzo de 378×380 y pies abajo para que no salte al cambiar de pose) y `valerius_fx_*` (golpes).
  El ATAQUE FINAL usa la hoja nueva de 8 poses `valerius_ul_00..07.webp` (todas en un lienzo de 760×404 con los pies en el mismo punto: así `pose()` en `ult()` las coloca con los pies a la altura del aliado; `UH`=125.7 para todas) (secuencia en `ult()`: carga y se agacha, se ELEVA EN VERTICAL (con polvo, onda en el suelo `groundFx`, círculo de luz `hglow` bajo él y motas que suben `motes`) y flota un instante, se lanza RECTO y rápido con impulso (bocanadas `puffs`, líneas de velocidad `streak`, estela `ghostSp`, estirón del sprite) y la espada como pinchazo; 1.er impacto a ~1700 ms = choque (30 % del daño, anillo, chispas `sparks`, efecto mediano, retroceso del enemigo `foeKnock`, destello, temblor y vibración `buzz`); luego aterriza, 2 poses de preparación y 2.º impacto fuerte (70 %, efecto grande, 2 anillos, más chispas, destello y temblor grandes). El 1.er impacto nunca mata (deja 1 PV) y `win()` se llama 800 ms DESPUÉS del 2.º impacto para que el cartel de victoria no tape el efecto) y el efecto del tajo `valerius_ef_0..2.webp` (media luna con estrella sobre FONDO NEGRO, dibujada con `mix-blend-mode:screen` en `ultFx()`: los efectos de luz se piden siempre sobre negro, no sobre blanco).
  Zonas en `ZN`, enemigos del Clan en `src/js/clan_etapas.js`.
- SEGUNDO ATAQUE DE LA BESTIA «Caída del cielo»: `slamGo()` y `eSlam` en src/js/; ataque en ÁREA al 50 % y al 25 % de vida.
  Detalle en `docs/arte/jefes.md` (BESTIA INVOCADA).
  Provisional, sin simular.
- INTRODUCCIÓN DE LA BESTIA INVOCADA: `bestiaIntro()` (al final de `spawn()`), `roarFx(big)` y `orinCine(cb)` en src/js/: cinemática de Orin la primera vez que se va a la etapa 30, rugido largo con globo de texto la primera vez y rugido corto después;
  estados en `S.cineB`.
  Detalle en `docs/orin.md` («CINEMÁTICA DE ORIN ANTES DE LA BESTIA»).
- SERPIENTE ALFA DE LAS CATACUMBAS (etapa 45, jefe k=1, clave `serpiente_alfa`; `src/js/serpiente_alfa.js`, frase `SERF.ent` en `src/textos.js`): dice su frase en un globo al empezar (`serpInit`, desde `spawn`).
  «Veneno fuerte» como la Serpiente (`poisoners`/`maybePoison` en combate.js: siempre envenena y el tic pega ×1,5).
  «Muda» 🐍 (`serpChk`, cada tic): una vez, al bajar del `MUDH`=50 % de vida se quita Hielo, Sangrado, Veneno y Defensa rota, recupera el `MUDR`=15 % y sale el cartel «¡Muda de piel!».
  «Constricción» (`serpCons`/`serpSqz`): cada `CONM`=4.º ataque suyo, si acierta (la Esquiva perfecta lo evita), el aliado queda Aturdido `CONT`=1 turno (`STN`, como la Cadena).
  Copia en `core.js` (`dmg` para la Muda, `fight` para la Constricción y el veneno); las constantes las vigila `comprobar.js`. Equilibrio PROVISIONAL (`FDEF_B[1]`, `FVEL_B[1]`; `BHPN`/`CLK` del 45 son de la fase F8).
  Ataque «Enroscarse y apretar» (`EN.serpiente_alfa.coil`, rama `esp.coil` de `enemyTurn` en magias.js): la cola barre el suelo (polvo), se desliza hasta el aliado, aros violetas se cierran sobre él (el aliado se aprieta) y lo suelta; en la Constricción dura `coil`=600 ms más y lleva 4 aros en vez de 2 (y vibración del móvil).
- EL CARNICERO DE LUNÍN (etapa 40; `src/js/carnicero.js`, frases `CARF` en `src/textos.js`): «Disfraz» (`e.dis` puesto en `carInit` desde `spawn`): sale como «Aldeano afligido» (`setFoe` pinta `EN.aldeano` y su nombre mientras `TE().mask`) y en sus turnos solo pide ayuda (`carTurn`, gancho en `enemyTurn`); lo que dice (entrada, ruegos y «¿De verdad creíais…?») sale en un globo (`globo()`, `src/js/globo.js`).
  Se descubre a su 3.er turno o en cuanto tiene el `CARP`=15 % de daño (se comprueba en su turno): cartel «¡Era él!», cambia a 🔪 y ese 1.er golpe hace +50 % (`sur`, ×`CAMA`). «Machetazo» (`carMach`): cada `CARM`=3 ataques, 2.º golpe seguido al mismo aliado (se re-arma la esquiva). Copia en `core.js`. Animación (`src/js/clan_anim.js`, `emoAtk`; dibujos `aldeano` y `carnicero` en `EN`, ver `docs/arte/enemigos_clan.md`): al descubrirse (`e.rv`) tira el sombrero, cambia de dibujo entre humo (`e.mask`=false) y salta con cartel «¡Era él!»; el ataque normal es un tajo «\\» y el 2.º golpe del Machetazo (`e.x2`) el «/», formando una X.
