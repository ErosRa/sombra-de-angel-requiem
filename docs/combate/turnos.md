# Combate: turnos, menú, velocidad y derrota

Léelo al tocar las barras de turno, el menú de combate, la velocidad x2, la cámara lenta, la derrota o el aturdimiento.

- Combate por turnos con barras de turno (`TGA`, `TGE`), barra amarilla de habilidad (`YB`), menú de comandos que PARA el combate que se puede abrir AUNQUE la barra amarilla no esté cargada:
  la acción elegida queda en cola (`CQ`) y se usa sola en el primer turno con la barra llena (tocar la carta de nuevo la cancela).
  El menú (`#cmd`) se dibuja ENCIMA de las cartas (contenedor `.tmw`, anclado abajo y creciendo hacia arriba, objetos en 2 columnas) para no tener que bajar la pantalla y seguir viendo la arena.
  El giro de carta se probó y se QUITÓ (al usuario le mareaba); ahora al tocar una carta hace efecto de botón (`pressFx`: se hunde y vibra 120 ms antes de abrir).
  Mientras el menú está abierto las cartas se ocultan (`.tmw.cm`, menú opaco) y el menú lleva arriba una franja con la vida y la barra amarilla de cada aliado (`cmdStrip`/`updStrip`, se actualiza en vivo).
  Al elegir objetivo de un objeto, esas mismas tarjetas son los botones («escoge un aliado»; `cmdStrip(true)`, deshabilitadas si no es válido: Pluma de fénix solo en caídos, el resto solo en vivos), críticos tocando el aro dorado (`critTap`).
- TENSIÓN CON EL MENÚ ABIERTO (pedido del usuario): `tenseFx()` pone `.tense` en `#aw` y `.sel` en el aliado que va a actuar (`cmdFor`); CSS `tens`/`tensf`/`tensg`:
  los aliados tiemblan flojito y despacio (todos igual); el elegido lleva el suelo dorado latiendo y 6 chispitas doradas (`.chp`, animación `tensc`) y los demás van algo apagados, los enemigos casi nada. `syncAnim` y `slowFx` respetan las animaciones `tens*` (van a velocidad real).
- VELOCIDAD x2 (botón `tspd`, `S.fast`; solo en etapas libres, `canLoop()`; `spdUpd()` en cada `render()` la apaga sola en un tramo sin superar y fija `SPD` = 1 o 2).
  Todo lo del combate usa `SPD`: `tick` multiplica el tiempo, `A()` pone `playbackRate=SPD` a las animaciones, `syncAnim()` (cada 60 ms en `heroAnim`) hace lo mismo con las animaciones CSS, y `ST(f,ms)` = `setTimeout(f,ms/SPD)`.
  REGLA: en código de combate/efectos usar SIEMPRE `ST(...)` en vez de `setTimeout(...)` y `A(...)` para animar (no `el.animate` directo), y `GT()` (reloj de juego) en vez de `Date.now()` para animar fotogramas.
  Excepciones a propósito: pulsación larga de arrastre, AFK y farmeo de materiales (tiempo real).
  No poner duraciones CSS ya divididas por `SPD` (se aceleraría dos veces).
  El aro de crítico escala su ventana y su recarga con `SPD`.
  Medido: x2 = exactamente el doble de victorias, y el ataque final de Valerius dura la mitad (825 vs 1650 ms).
- VENTANAS QUE NO VAN A x2 (pedido del usuario): `inArena(e)` decide si un elemento sigue el reloj del combate (`GT()`, `playbackRate`=`SPD`): cuenta como arena todo lo que está en `#aw` o fuera de un `.panel` (por ejemplo las ventanas `.ovl` colgadas del body).
  Las ventanas que deben ir siempre a velocidad normal llevan la clase `nospd`, que `inArena` excluye (también en `clk` y `syncAnim`).
  Hoy la usa el perfil de un amigo o del ranking (`frView`): antes, con la velocidad x2 puesta, sus personajes se movían a x2.
  Cualquier ventana nueva con personajes animados que no sea del combate debe llevar `nospd`.
- PAUSA CON EL MENÚ (pedido del usuario): con el menú de órdenes abierto y la Batalla visible el tiempo está PARADO de verdad: `tick` no avanza (ni barras ni turnos nuevos) y `SPD` = x1/x2 × `VSLOW`=.001
  (temporizadores `ST` y animaciones de un ataque a medias congelados). Para que parezca cámara lenta, `syncAnim` deja las animaciones en bucle (marcas) a .15 y las poses de reposo (cambio de dibujo) siguen con su propio reloj `IT()`/`clkI(e)` a .15 y el aviso «TIEMPO RALENTIZADO» + tinte (`slowFx`).
  Con la Batalla oculta y el menú abierto las barras siguen con `SLOW`=.02.
  Para poder cambiar a mitad de un ataque, `ST` es un temporizador propio reprogramable (`TM`, `setSpd`); cancelar con `STC`, nunca `clearTimeout`.
  Las ventanas de crítico/esquiva/tutorial se desplazan igual.
- BARRAS SIN PAUSA (el usuario eligió esta opción para un combate más rápido): las barras de turno (`TGA`, `TGE`) siguen llenándose mientras otro actúa;
  solo no sube la de quien está actuando (`ACTOR` en src/js/: id del aliado o `"e"`).
  Con varios en cola actúa primero la barra más pasada.
  Efectos a vigilar: a ojo es un 30-40 % más rápido; en rondas con muchas animaciones la velocidad de cada uno pesa menos, y la barra amarilla (va por tiempo) carga algo menos por turno.
  Sin simular.
  Los cartelones y tutoriales (`tutPause`, `TCW`, victoria/derrota) siguen parando todo.
- UNA ACCIÓN CADA VEZ: aunque dos barras se llenen a la vez, nunca actúan dos a la vez (`busy`): la segunda espera a que acabe la animación de la primera (ataque, habilidad, objeto, magia o enemigo).
  Quien añada una acción nueva debe llamar a `done()` al TERMINAR su animación.
  Con el menú abierto, las barras que ya estaban llenas sí actúan (a cámara lenta).
- AUTO HABILIDADES BLOQUEADO LA PRIMERA VEZ (idea del usuario): `autoOk()`: en etapas normales solo funciona si la etapa ya se superó alguna vez (`S.stage<=S.best`, aunque no se haya llegado al punto de control);
  en una incursión, solo si ya se superó entera (cualquier dificultad, como la velocidad x2).
  Bloqueado, el botón sale «Auto habilidades 🔒» y al tocarlo se explica (`autoLockPop`); NO se borra la preferencia `S.auto`.
  Quien lo tenía activado ve ese aviso una sola vez (`S.tutAuto`) la primera vez que se le llena una barra en un tramo bloqueado.
- DERROTA (hecho): al caer los tres, `wipe()` ya no cura y reaparece al instante.
  Fija la etapa nueva en el acto (`cp()+1` si se había pasado el punto de control; si no, una etapa atrás; así recargar no sirve para esquivar la caída), pone `lose=1` (para `tick`, el aviso de crítico, los ataques del enemigo y el guardado `fightSave`),
  oculta al enemigo y muestra `defShow` (cartel «DERROTA», tono apagado azul-gris, `.vict.lose` en `style.css`; el texto dice si vuelves al punto de control o solo retrocedes una etapa).
  Los tres se quedan arrodillados `LOSE_MS` (3,2 s, con `ST`) y entonces se curan al máximo y `spawn()` empieza el combate.
  `spawn()` también cancela el cartel (p. ej. si viajas con ◀ ▶ durante la derrota).
- ESTADO ATURDIDO (pedido del usuario): `STN[id]` = turnos de aturdimiento que le quedan a un aliado (de momento 3, lo pone la Caída del cielo de la Bestia).
  Cuando le toca actuar (`allyTurn`, justo después del veneno) NO actúa: gasta 1 turno, su barra azul vuelve a empezar y sale «💫 Aturdido» con un temblor.
  Las barras (amarilla incluida) siguen cargando y se conservan, y las órdenes en espera (`CQ`) se mantienen: cuando se le pasa, puede actuar.
  Icono 💫 con el número de turnos sobre la cabeza (`stOf`) y «💫 Aturdido (n)» en su carta.
  Se cura con la PANACEA (`applyItem`; el antídoto solo cura el veneno). La Panacea actúa sobre TODO el equipo vivo (veneno, aturdimiento y telaraña) con un solo uso, sin escoger objetivo (`useItem`; el simulador igual: acciones `cure`/`cureweb` de `core.js`).
  Se borra al ganar/perder/caer, se guarda con el combate (`sn`).
  PENDIENTE (el usuario lo hará más adelante): otras formas de curarlo (otro objeto, una magia…) y que otros enemigos lo usen.
  Sin simular.
- CURACIÓN AL PASAR DE ETAPA (pedido del usuario): en `nextStage` solo se cura todo al máximo si repites la misma etapa (`S.loop` en etapa libre).
  Al pasar a la siguiente, aunque ya la hayas superado, la vida se mantiene (+25 % y los caídos al 30 %), igual que en etapas nuevas.
  Probar jugando en una etapa superada con «Repetir etapa» en NO.
- AVISO AL LLEGAR A LA ETAPA SIN SUPERAR (pedido del usuario): si el modo automático está en SÍ y llegas a una etapa nueva (`S.stage>S.best`) desde una superada,
  `frontWarn()` (tras `spawn` en `nextStage`) PAUSA el combate (`tutPause`) con la ventana «¡Has llegado a tu etapa N! Aquí no puedes usar habilidades automáticas… Continuar».
  Sale una vez por llegada (`FRW` se rearma al estar en una etapa superada); no sale en incursiones.
  Pendiente: no salta al viajar desde el mapa a la etapa nueva (solo al avanzar).
- CERRAR EL MENÚ DE HABILIDADES/OBJETOS TOCANDO FUERA (pedido del usuario): un `click` en fase de captura sobre `document` (junto a `cmdClick`) llama a `closeCmd()` si el toque no cae dentro de `#cmd` ni de `#team` (tocar otra carta sigue siendo cosa de `partyClick`).

- TOQUE SOBRE UN ENEMIGO: con el menú en «escoger enemigo» (`cmdStep===5`) el cierre al pulsar fuera NO salta si el toque cae en un `.foe`; el clic que sigue a un toque gastado en un aro (crítico o esquiva, `tapEat` en `xp_gestos.js`) no marca presa (700 ms).
