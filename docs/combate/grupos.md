# Combate: varios enemigos a la vez (grupos)

Léelo al tocar grupos de enemigos, formación en la arena, objetivos, escala de aliados o muerte de enemigos.

- ESTADO DEL ENEMIGO COMO OBJETO (fase A del combate con varios enemigos, ver `docs/combate/grupos.md`, «DECISIONES Y FASES»): la vida y los estados del enemigo ya no son variables sueltas sino un objeto de la lista `EL`:
  `TE().hp`, `.FB` (sangrados, antes `FB`), `.FP` (veneno, antes `FP`), `.ICE` (hielo, antes `ICE`), `.BRK` (defensa rota, antes `BRK`), `.ult`, `.slam`.
  `spawn()` hace `EL=[newE()]`.
  Para código nuevo: leer y escribir SIEMPRE con `TE()`, nunca guardar el objeto en una variable global;
  cuando haya varios enemigos `TE()` será el objetivo y habrá que recorrer `EL`.

## VARIOS ENEMIGOS A LA VEZ (fase B)
FORMACIÓN EN DIAGONAL, REHECHA: `foeLay()` (src/js/) separa a los vivos en SUELO y AIRE y devuelve por índice de `EL`: `x`, `bt` (bottom), `m` (escala g×`FMUL`), `z`, `fl` (vuela).
SUELO: el más BAJO (alto del dibujo) delante, abajo-izquierda, y el más alto detrás (asoma);
`bottom`=22+pos×`dy` (14 móvil / 18 ancho), cada uno de atrás a la derecha del anterior con paso max(.25·ancho, ancho−.55·ancho siguiente) (enseña ≥45 %);
`FMUL`=[1,.97,.94] por posición en el suelo.
AIRE: los de `fly:1` en `EN` (murciélago) flotan sobre la formación a 22+55 % del alto del más alto del suelo (mín 82, máx arena−alto−56), repartidos en el hueco (el 2.º 26 px más alto), sin sombra (`.foe.air`).
HUECO: de `ALLYR`+8 a W−6; `g`=A/T (mín .55; si sale <.6 antes se juntan los pasos hasta .2); x0=Lx+sobra×.6.
`ALLYR` lo calcula `arena()` con la tabla `VR`/`VL` (borde visible de cada aliado en reposo, medido en el navegador).
Con grupo de enemigos los aliados se colocan casi pegados (solape ≤8 %) y `arenaKey` incluye si hay grupo.
`gsc()` devuelve la escala del enemigo [0].
`foeSlots()` aplica `bt`/`x`/`z` y desplaza el cartel con `L.lx`.
Ataques y efectos usan `getBoundingClientRect` del elemento real (`slotEl`, `C()`); `applyFoeSkill` y `provoke` ahora usan `TF()` en vez de `$("foe")`.
Se quitó `foeLift`.
En grupo el cartel es UNA línea pequeña «Araña · Nv 25» (`fLbl`).
Clase `iced` por enemigo.
No se recolocan al caer uno.
Un solo enemigo y jefes: sin cambios.
Decisiones y fases: ver «DECISIONES Y FASES» al final de esta nota.
Resumen técnico: `EL` = lista (máx. 3), `EL[0]` ataca y es `#foe`; extras en `#foe1`/`#foe2` (`slotEl`).
`TI` = objetivo, `TE()` = `EL[TI]`, `TF()` = su elemento (usar `TF()` en todo efecto del lado del OBJETIVO y `$("foe")` solo en lo del que ataca).
`autoT()` elige el de menos vida al empezar cada acción de un aliado (salvo `CQ.et`).
`foeDown()` sustituye a `win()` donde cae el objetivo: si quedan más, rota la lista; si no, `win()`.
Con un enemigo todo es idéntico a antes (`curFoe()` sigue saliendo de la etapa; `eMaxE(e)`).
Fase C: `enemyTurn(ei)` hace `TI=ei` y usa `slotEl(ei)` como atacante; cada enemigo lleva `tg` (barra de turno).
`curFoe()` en grupo devuelve `TE().f`.
Recompensas por enemigo: `foeLoot()` (al caer uno que no es el último) y `win()` (el último), con `SH()=1/EL.length`.
Diseño aprobado por el usuario (ver «Diseño de rasgos y grupos de la Selva» al final).
Código en `src/js/`, junto a `autoT`/`foeList`.
- GRUPOS: tabla `GRPS` (etapa → lista de tipos `k`) y función PURA `grpOf(n)` (devuelve la lista, con el Jabalí SIEMPRE el primero/delante, o `[]` si la etapa va con un solo enemigo; AFK y simulador la usarán).
  Selva: 8-9 Jabalí+Lobo · 12-13 Murciélago+Lobo · 14 Murciélago+Jabalí · 15 2 Murciélagos+Lobo · 17 Serpiente+Murciélago · 18 Serpiente+Jabalí · 19 Serpiente+Lobo+Murciélago · 22 Araña+Lobo · 23 Araña+Serpiente · 24 2 Arañas · 25 Araña+Jabalí+Murciélago · 27 Oso+Murciélago · 28 Oso+Araña · 29 Oso+Lobo+Serpiente.
  Clan 36-39: 3 Reclutas.
  Jefes y etapas 1-7 y 10, solos.
  `foeList()` crea cada enemigo copiando `foeOf(n)` con su `k` y su nombre (`FN_N`), así sale con su dibujo, ataque y botín propios.
- NÚMEROS (constantes con índice = nº de enemigos−1): `GRPH`=[1,.6,.45] vida por enemigo, `GRPA`=[1,.72,.55] daño por enemigo (en `f.gh`/`f.ga`),
  `GRPR`=[1,1.25,1.5] premio TOTAL del grupo en ryo y experiencia (`SH()` = `GRPR[n-1]/n` es lo que da cada uno; también escala los objetos/pociones y las piezas), `GRPD`=[1,.6,.5] probabilidad del botín de MATERIALES de cada enemigo (`SD()` en `dropItems`).
- BARRAS DE TURNO ESCALONADAS: al empezar, el 2.º enemigo tiene `tg`=−.3 (30 % de retraso) y el 3.º −.6.
  La barra `#etg` se acota a 0.
- MASCOTAS: `petKill(n,f)` recibe el enemigo; en `foeLoot` (cae uno) y en `win` (cae el último) cuenta una victoria contra SU tipo.
  Las misiones (`qCount`), `S.kills` y el contador de victorias siguen contando UNA por etapa.
  AFK/`matBulk` siguen tratando la etapa como UN enemigo (se hará en otra fase).
- GUARDADO: `fightSave` apunta `gp:1` si hay grupo; al cargar, solo se restauran los aliados y los enemigos reaparecen enteros.
- `autoT()`: 1.º la presa, 2.º Murciélago vivo (rasgo Chupasangre), 3.º Jabalí vivo (Coraza), 4.º el de menos vida (empate: el primero).
- PROVOCAR CON VARIOS: `enemyTurn(ei)` ya gastaba 1 de `PROV` por turno de CUALQUIER enemigo;
  ahora además se comprobó (9 ataques de 3 enemigos → todos a Lyra) y manda sobre Cazador.
- HECHO el 2026-12-05 (fase E): AFK/sin conexión con grupos (`grpEq`, ver `docs/progresion/afk.md`) y simulador con grupos y rasgos (ver `docs/equilibrio/simulador.md`);
  `comprobar.js` dice OK.
  PENDIENTE: recalibrar `recPow` (ver `docs/equilibrio/pendiente_equilibrio.md`).
- `GRPK={28:.95,29:.8}`: multiplicador extra de vida y daño de cada enemigo de las etapas 28 y 29, aplicado en `foeList` (junto a `gh`/`ga`) y en `grpEq` (AFK);
  copia en `tools/equilibrio/core.js`.
  Ver `docs/equilibrio/resultados.md`.
- MUERTE DE ENEMIGOS (pedido del usuario): `foeDeath(el,hide)` en `src/js/` (usado por `foeDown`) pone una copia del dibujo encima que se pone blanca, tiembla y se deshace hacia arriba (760 ms).
  Sale con CADA muerte, también la del último enemigo (entonces se oculta el dibujo real hasta `spawn()`).
  Si cae el que va delante, el siguiente entra deslizándose (380 ms).
- TAMAÑO DE LOS DE ATRÁS EN GRUPO (pedido del usuario: «el lobo se ve pequeñito y feo detrás»): `FMUL`=[1,.97,.94].
  Se probó ampliar también el ancho de la formación (`R`=W/2+10), pero el murciélago se salía por el borde derecho en móvil: vuelto a W/2-12.
  (Después, el, se cambió la regla de la línea: ver «FORMACIÓN EN DIAGONAL».)
  REHECHO el 2026-12-05 (ver «FORMACIÓN EN DIAGONAL»): antes el tamaño bajaba por posición y todos encogían juntos hasta x0,4; ahora g baja a lo sumo hasta .55.
ESCALA DE ALIADOS Y BORDE: con UN enemigo los aliados usan la escala que antes tenían con grupo (cálculo `f` de `arena()` con `VR`/`VL`, fila pegada a la izquierda y casi tocándose);
con GRUPO, esa escala ×0,85 (15 % menos).
Con un enemigo muy grande solo (oso, etapa 26), `arena()` encoge a los aliados (mínimo ×0,6) para que no pasen del borde izquierdo del dibujo del enemigo.
`ALLYR` = borde del CUERPO de Valerius (`VB`={24:92}, sin la espada; el enemigo puede tapar la punta); margen de `foeLay` +4.
CORRECCIÓN: el tope por enemigo grande encogía a los aliados hasta ×0,6 con UN enemigo (lobo y oso), y se veían MÁS pequeños que con grupo.
Ahora el tope nunca baja de ×0,92 de la escala base (el grupo usa ×0,85); con el oso solo, el borde de Valerius puede rozar al oso.

## DECISIONES Y FASES (combate con varios enemigos)
Decisiones aprobadas por el usuario: hasta 3 enemigos, cada uno con SU vida, estados, velocidad y turnos, para que cada enemigo tenga habilidades distintas que haya que parar con magias, pociones o habilidades.
1. OBJETIVO: los ataques BÁSICOS de los aliados van SOLOS al enemigo con menos vida (empate: el primero de la fila); no hay que tocar enemigos para atacar. Solo las HABILIDADES de un objetivo piden elegir a quién; las que golpean a todos se lanzan sin preguntar.
2. Máx. 3 (los jefes siguen solos). 3. Habilidades de varios objetivos: más adelante.
4. Cada enemigo da su ryo/exp/botín; la etapa se pasa al caer todos; grupos más flojos por enemigo.
5. Cada uno ataca según su velocidad; el aro de esquiva sale del que ataca. 6. Estados por enemigo. 7. En móvil (420 px) se dibujan más pequeños si no caben.

Fases (todas hechas y en `main`):
- A) El estado del enemigo (`eHP`, `FB`, `FP`, `ICE`, `BRK`, `eUlt`, `eSlam`) es un objeto por enemigo en la lista `EL` (`newE()`, `TE()`); `spawn()` crea la lista nueva (sin estados fantasma).
- B) `EL` guarda `f` (descriptor); `TI` = objetivo; el [0] ataca (#foe) y los extras salen en #foe1/#foe2 (`foeSlots`, `drawX`, escala `gsc()`, mini barra `.ehm`, marca ▼ en el objetivo). Habilidades de un objetivo (protagonista y Valerius, no Lyra): paso 5 del menú de comandos o tocar al enemigo (`CQ[id].et`, `pickEnemy`). Al caer uno pasa al final y el siguiente vivo ataca (`foeDown`). Prueba: botón «Enemigos extra» de Pruebas (`DEVG`).
- C) Cada enemigo tiene su barra de turno (`e.tg`, velocidad `eTimeE`) y ataca con su dibujo (`enemyTurn(ei)`); veneno/sangrado se aplican en SU turno; el hielo se deshiela en todos. Recompensas: `foeLoot` da `1/n` del ryo y la exp de la etapa y tira su botín (probabilidades ×`SH()`); el cartel de victoria suma el ryo del grupo (`GRG`). Provocar de Lyra vale para todo el grupo. Un grupo a medias al recargar reaparece entero (`gp` en `fightSave`).
- D) Grupos y rasgos de Selva y Clan (arriba y `rasgos.md`): `GRPS`/`grpOf`, `GRPH`/`GRPA`, premios `GRPR`/`GRPD`, barras escalonadas, presa.
- E) AFK/sin conexión y simulador con grupos (`grpEq`; `comprobar.js` OK; resultados en `docs/equilibrio/resultados.md`). Falta recalibrar `recPow` con `recal.js`.

Riesgos a vigilar al tocar el combate: `eHP/eMax()` se lee en ~30 sitios; estados fantasma entre enemigos si se olvida reiniciar uno; `busy/gen` globales con 3 turnos de enemigo (hay que serializar); Provocar (`PVA`) con varios enemigos; el tutorial de la Bestia usa `#foe`.

## Diseño de rasgos y grupos de la Selva (aprobado)
- Rasgos (solo normales; icono encima del enemigo, tocarlo explica qué hace y cómo pararlo; cartel corto la 1.ª vez): detalle en `rasgos.md`. En la Selva SOLO envenena la serpiente.
- Dureza: daño recibido frente a 1 enemigo ≈ vida×daño×n(n+1)/2 (pareja ×1,3, trío ×1,5). Números: pareja 60 % vida / 72 % daño; trío y reclutas del Clan 45 % / 55 %. Barras escalonadas (2.º 30 % de retraso, 3.º 60 %), jabalí delante. Premios: pareja ×1,25 de ryo y exp, trío ×1,5; cada enemigo suelta SU botín.
- QoL: marcar presa con un toque (los básicos van a ella hasta que cae); objetivo automático murciélago > jabalí > menos vida; Provocar afecta a todo el grupo.
- Los números de `GRPH`/`GRPA` se pueden suavizar según el estudio (`docs/equilibrio/resultados.md`) si el usuario lo decide.

