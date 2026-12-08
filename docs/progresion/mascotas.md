# Progresión: mascotas

Léelo al tocar las mascotas, sus pasivas, la lista o la ficha.

- Lista: las no descubiertas van agrupadas en el desplegable «Por descubrir» (cuadrícula de siluetas, `petLockOpen`); la equipada muestra su barra de experiencia (`petXpH`). Cada mascota desbloqueada lleva su botón Equipar/Quitar en la fila (`.pinq`). Ficha de mascota (`petInfo`): ventana propia con ✕ fija arriba a la derecha (`.xcl`); se cierra también pulsando fuera. Botín en iconos (`petLootH`, ver `docs/equipo/materiales_y_taller.md`).
- Mascotas (`PETS` en src/js/): pasiva de la 1.ª ★ por mascota (`pb`): lobo y jabalí 6 %, lobo alfa y jabalí alfa 10 % (+`PSTEP`=2 por ★, `petPct(s,k)`).
  TODAS piden las mismas victorias por estrella (30/400/800/1400/2200/3200), también el lobo alfa: decisión del usuario: el alfa es mejor y quien quiera subirlo repite su etapa (la 10).
  La primera mascota que desbloqueas se equipa sola. Todas las mascotas se dibujan con el primer fotograma de su enemigo (`petSrc`; si no tiene imagen, su emoji `PEK`); `shinobi` (crítico) y `kusarigama` (ataque) ya con su dibujo; los Limitos de la División dan media victoria cada uno.
  Nivel de mascota hasta `LVMAX`; cada mascota da una subestadística al desbloquearla y otra en los niveles 10, 20 y 30 (`petN`, máx. 4).
- MASCOTA NUEVA = ENEMIGO NUEVO CON IMÁGENES BUENAS (decisión del usuario): al terminar un enemigo animado (`docs/arte/enemigos_base.md`), se añade en el mismo momento a `PETS` (clave = la de `enKey`/`EN`),
  a `PKEYS` (en su posición por etapas: lobo, jabalí, lobo alfa, murciélago…) y a `PETDROP` (`["n",k]` normal o `["b",k]` jefe; sirve para enseñar su defensa, velocidad y botín en la ficha).
  Tipo: enemigo más de ATAQUE → `p:"a"`, `g:"aaha"` (como el lobo); más DEFENSIVO → `p:"h"`, `g:"hhah"` (como el jabalí).
  Números por ahora iguales para todos: `pb` 6 % (normales) o 10 % (jefes), `u:3`/`uh:10` (6/20 los jefes), estrellas 30/400/800/1400/2200/3200.
  Se cambiarán más adelante.
  Hecho: MURCIÉLAGO (k=1, etapas 11-15, de ataque) y SERPIENTE (k=7, etapas 16-20, de ataque: es de defensa media y veneno; si el usuario la prefiere defensiva, cambiar a `p:"h"`, `g:"hhah"`).
  ARAÑA (k=8, etapas 21-25, de ataque; veneno).
  OSO (k=9, etapas 26-30, DEFENSIVO: `p:"h"`, `g:"hhah"`).
  BESTIA INVOCADA (jefe k=4, etapa 30, de ataque, `pb`:10 / `u`:6 / `uh`:20 como el lobo alfa; está al FINAL de `PKEYS`: al añadir la Araña y el Oso, ponerlo ANTES de `"bestia"` (la Araña ya está puesta antes; falta el Oso, que va después de ella y también antes de la Bestia) para respetar el orden por etapas).
  AVISO: el simulador `tools/equilibrio` NO incluye todavía al murciélago como mascota (el usuario pidió no tocarlo ni simular de momento; añadir también la serpiente, la araña, el oso y la Bestia en `core.js`/`prog.js`/`b2.js`/`porjefe.js` cuando se reajusten las mascotas).
- PASIVAS DISTINTAS POR MASCOTA (pedido del usuario, tabla aprobada por él): `PETS[k].p` ya no es `"a"`/`"h"` sino una cadena de códigos: `a` ataque, `h` vida,
  `d` defensa, `v` velocidad, `c` probabilidad de crítico (se suman PUNTOS a la base 20), `t` daño de veneno y sangrado del protagonista (`foeDots`), `x` experiencia ganada extra (`giveXp`), `s` probabilidad de que falle un ataque enemigo (Sigilo, `enemyTurn`), `k` fracción del daño recibido que se devuelve al atacante (Contragolpe, `petCounter`).
  `pw` = peso de cada código sobre `petPct` (por defecto 1; segundo código ×0,5; Bestia ×1 y ×1; los jefes ÚNICOS (sin versión normal) deben ser algo más fuertes que los alfa, así que las próximas mascotas de jefe único llevan pb 10 y pw = [1,1]).
  `petBonus()` devuelve `{a,h,d,v,c,t,x,s,k}`; `st()` aplica `d`, `v` y `c` (y `stBreak` los enseña como «Mascota equipada (pasiva)»).
  Textos con `petTxt(k,s,corto)`.
  Reparto: lobo a · jabalí h · lobo alfa ac · murciélago v · serpiente c · jabalí alfa hd · araña t · oso d · bestia ah · serpiente alfa ch (`pw` [1,.5], `pb` 10, `u` 6, `uh` 20; `PETDROP` `["b",1]`, dibujo `EN.serpiente_alfa`).
  Clan: limo r · recluta x (Instrucción) · shinobi cs (crítico + Sigilo) · kusarigama ak (ataque + Contragolpe) · CARNICERO `at` (ataque y daño de veneno/sangrado: el machete hace heridas) · ERIK `dv` (defensa y velocidad: la máscara y su rapidez al romperse); los dos con `pw` [1,1], `pb` 10, `u` 6, `uh` 20, `PETDROP` `["b",0]` y `["b",2]`. Cuentan victorias del Carnicero (etapa 40) y de Erik (50 y 60).
  REGLA (decisión del usuario, 2026-12-06): TODOS los enemigos son mascota, también los humanos y los jefes únicos. Apartados (no salen, sin mascota hasta retomarlos): Oscuro del Lobo, Lobo de la noche roja y Nika.
  Números base sin cambios (6 % normales, 10 % jefes, +2 por ★).
  Las subestadísticas (+3 ataque / +10 vida) NO se cambiaron.
  El simulador `tools/equilibrio` no conoce estas pasivas nuevas (pendiente cuando se reajusten las mascotas).
- PASIVA DEL LIMO: CURACIÓN RECIBIDA (idea del usuario; propuse una regeneración tras cada victoria y la rechazó por complicada): código `r` en `PCODE`;
  la pasiva SUBE un % toda curación que reciben los aliados: 6 % con la 1.ª ★ y +2 por ★ (16 % con 6★), como las demás comunes.
  `hmul()` (src/js/) = 1 + `petBonus().r` y se aplica en `healNow` (cura de Lyra, ataque y habilidad), pociones y superpociones (`applyItem`), magia Cura (`MGCURA`) y en `afkRate` (la cura de Lyra del AFK).
  LO NUEVO QUE CURE DEBE MULTIPLICAR POR `hmul()` (decisión del usuario: se potenciará con el Limo).
  NO la afectan: el elixir (llena todo), el Fénix (revive al 30 %), el +25 % de vida al pasar de etapa y la vida que se recupera tras una incursión (no son curaciones activas; si el usuario las quiere, tocar también `afkRate`).
  En el poder (`petPow`) cuenta como crítico y veneno (`PETPQ`).
  Simulador al día (`core.js` `hmul`, `afkfn.js`, `prog.js`, `real.js`); `comprobar.js` OK.
- MASCOTA POR DESCUBRIR (pedido del usuario): en la ficha de una mascota sin desbloquear, la pasiva y las subestadísticas salen como «??? (por descubrir)»;
  al desbloquearla se ve todo.
- FICHA DE MASCOTA (pedido del usuario: no se entendía): dos recuadros causa → efecto.
  Dorado `.pbs`: ★ suben con VICTORIAS → PASIVA.
  Morado `.pbl`: NIVEL sube con EXPERIENCIA → SUBESTADÍSTICAS (debajo de la pasiva, con barra de experiencia).
  Después van las estadísticas del enemigo y el botín.
  En móvil la imagen va arriba.
- CARTEL DE LA MASCOTA EN LA ARENA (`#petb`, `renderPets`): sale arriba a la IZQUIERDA de la arena con la mascota equipada y su pasiva.
  Si choca con el nombre de un enemigo (`.ename`), se pasa arriba a la DERECHA (clase `r`, `petbSide`, mirado cada 0,4 s).
- LISTA DE MASCOTAS COMPACTA (idea de un amigo del usuario: «tardo media hora en bajar»; aprobada por el usuario): en Personajes → Mascotas cada mascota es UNA FILA (`renderPets`): dibujo, nombre, ★, pasiva corta, nivel y subestadística;
  las no descubiertas, «???» y sus victorias (x / 30).
  La equipada va PRIMERA.
  Tocar el DIBUJO equipa/quita (un toque); el botón ℹ️ o el nombre abre `petInfo` (ventana con los recuadros de victorias/pasiva y nivel/subestadísticas, stats del enemigo, botín y botón Equipar/Quitar).
- LISTA DE MASCOTAS SIN ESCALA (pedido del usuario: el Murciélago alfa se veía por encima de su rectángulo): en la fila de `renderPets` ya no se aplica `EN[k].m` (era para la arena; el Murciélago alfa ×1,55 y el Oso ×1,35 se salían);
  la imagen se ajusta al recuadro de 56×46 px.
  La ficha (`petInfo`) no se tocó.
- BOTÓN ℹ DE LOS OFICIOS (pedido del usuario): en la cabecera de cada tarjeta de Farmeo (Talar, Minar) hay un botón ℹ (.finf, data-inf) que abre jobInfo(j):
  tabla Nivel / producción por minuto / práctica para subir (niveles 1-FLMAX), con el nivel del personaje asignado resaltado.
  Usa la misma fórmula que Rate (base·(1+0,12·(nivel−1)), sin pergamino) y Need; se cierra con «Entendido» o pulsando fuera.
- PREMIOS Y MASCOTAS CON GRUPOS: `SH()` = `GRPR[n-1]/n` (pareja ×1,25, trío ×1,5 de ryo y experiencia de la etapa repartidos entre los enemigos);
  el botín de materiales de cada enemigo (`matDrops` de SU tipo) sale con `SD()` = `GRPD` (×.6 pareja, ×.5 trío).
  Cada enemigo caído cuenta como una victoria contra SU tipo para las mascotas (`petKill(1,f)`, antes una por etapa con el enemigo de la etapa).
  Detalle en `docs/combate/grupos.md` («RASGOS DE LOS ENEMIGOS Y GRUPOS DE LA SELVA»).
- Botín en la ficha (`petLootH`): las mascotas de enemigos del Clan (zona 2) suman al botín `ZD`: Acero del Clan (todas) y Sello del Clan (solo jefes). Acero y Sello NO tienen apartado propio «del Clan» en la Mochila.

## Qué mascota ha subido (`S.petUp`)
- Al subir de ★ o llegar a nivel 10/20/30 (nueva subestadística), `petKill`/`petXp` apuntan la mascota en `S.petUp` (además de `S.petNew`, que ilumina la pestaña).
- Al abrir Mascotas la pestaña deja de brillar, pero la FILA de cada mascota apuntada sigue brillando (`.pet.row.nup`) hasta tocarla (dibujo, nombre, Equipar o ℹ️).
