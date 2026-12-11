# Progresión: AFK y resúmenes

Léelo al tocar el AFK, el resumen al volver o el AFK con grupos.

- ANTI-TRAMPA AL RECARGAR: el combate en curso de un tramo sin superar se guarda aparte en `localStorage["crystal-chronicles-fight"]` (`fightSave`, cada ~0,4 s y al cerrar/`pagehide`; solo escribe si algo cambió, `fsL`): etapa, equipo, PV, barra amarilla, veneno, bendición y PV del enemigo.
  `fightRestore()` (en `init`, tras `spawn`) lo recupera si coincide etapa y equipo; `win()` y `wipe()` lo borran.
  Así recargar no da vida completa para esquivar el punto de control.
- RESUMEN AL VOLVER, EXPERIENCIA (pedido del usuario): por personaje se ve «Nv a → b +N» y una barra (`.afkx`): morado fuerte = lo que tenías, morado flojo y transparente = lo que has subido;
  si subes de nivel la 1.ª barra se llena hasta el máximo y sale una 2.ª con el trozo del nivel nuevo.
- AFK (`afk(away)`): al abrir el juego, o al volver tras >30 s con la página dormida (hueco detectado en el bucle principal), se calculan las victorias de ese tiempo (máx. 8 h) a `AFK_SLOW` (0.5 = la mitad de rápido que jugando).
  Solo si `S.stage<=cp()` (etapa libre; en un tramo sin superar el punto de control sale un aviso y no hay AFK) y solo si el equipo aguanta (`afkRate().w>0`; si no, aviso y 0 victorias).
  Suma gil, `S.kills`, progreso de misiones (`qCount(k)`), victorias de mascotas (`petKill`), experiencia (`giveXp`) y materiales (`matBulk`);
  al volver sale la ventana «Mientras estabas fuera».
  (Esta nota decía antes `S.stage<=S.best`: era un error de la nota; el código usa `cp()`, igual que la regla de puntos de control.)
- CÁLCULO DE VICTORIAS (`afkRate` en `src/js/afk_sim.js`): MINI-COMBATE automático sin dibujos, `AFK_N`=16 combates con el equipo real (`st`, `eqSk`, magias de `gemsOf` con su nivel `mgLv`).
  Copia reducida de `fight` de `tools/equilibrio/core.js`: turnos con barra, habilidades (Kuro, Valerius, Lyra con Curación, Revivir, Provocar, Bendición), magias (modo Inteligente `iaMagic` o «Mis ajustes» `S.aum`), enemigos del grupo (`grpOf`/`grpFoe`).
  NO cuenta: críticos, esquivas, objetos, rasgos especiales de enemigos ni ataques de jefe, ni las reglas propias de habilidades («Mis ajustes» de habilidades: usa el Inteligente).
  Resultado: `w` = combates ganados / 16 (0 si no gana ninguno de los 4 primeros) y `t` = (segundos medios por victoria + 2) ÷ `AFK_SLOW`. Victorias = floor(ausencia ÷ t × w).
  El simulador (`afkfn.js`) usa `fight` de `core.js` con las mismas reglas (sin críticos ni objetos).
  Grupos: los enemigos van en el mini-combate uno a uno (`grpEq` y las constantes `AFK_BAT`… ya no se usan: sin quitar todavía, ver `docs/pendientes.md`).
  Premio por victoria: ryo y experiencia ×`GRPR[n-1]` (`grpR(n)`; `afkCore` y `afkRoute`; la experiencia entra en `giveXp(k*grpR)`);
  `matBulk`: tira el botín de CADA enemigo del grupo (su tipo, con duplicados) con probabilidad ×`GRPD` y las piezas sueltas (`pzBulk`) ×`GRPR`;
  mascotas (`petKillG`): una victoria por cada enemigo de su tipo (2 murciélagos = 2).
  Misiones (`qCount`) y `S.kills` siguen contando 1 por victoria.
- MASCOTAS EN EL RESUMEN DE AFK (pedido del usuario): además de estrellas y niveles, cada mascota que ganó victorias sale con su avance («700 → 800 victorias (+100) · ★2 a las 1.000»), aunque no haya subido de estrella.
- AFK CON LA PESTAÑA OCULTA (arreglado el): el navegador frena el juego en segundo plano (tras unos 5 min solo lo despierta cada minuto) y cada despertar contaba como una ausencia.
  Ahora, mientras la pestaña está oculta, el tiempo se SUMA en `AFKT` (el combate y el farmeo no avanzan por esos despertares) y se cobra con una sola llamada a `afk()` al volver;
  `save()` resta `AFKT` de `S.t` para no perderlo si se cierra.
  Además solo puede haber un resumen en pantalla (`.ovl.afkov`).
  El botón dice «Entendido» si hubo aviso de que no se consiguió nada (tramo sin superar o equipo que no puede), y «¡Genial!» si hubo premios.
- RESUMEN DEL AFK Y MISIONES (orden del usuario): la ventana «Mientras estabas fuera» (`afk()`) tiene un apartado «Misiones»: «✅ Misión completada: …» si una misión pasó a hecha durante la ausencia,
  y «📜 Misión en marcha: … · n / meta (+d mientras estabas fuera)» para las misiones de derrotar enemigos que siguen sin terminar y avanzaron.
  Para eso `afkSnap()` guarda también el progreso `qn` de cada misión.
- RESUMEN DEL AFK Y EXPERIENCIA (orden del usuario): en el apartado «Experiencia» de «Mientras estabas fuera», cada personaje enseña «+X exp · barra A% → B%» si no subió de nivel,
  «+X exp · ¡sube de nivel N → M! Barra: B%» si subió, y «(nivel tope)» / «nivel máximo» si está en su tope (`lvMax`).
  El porcentaje sale de `xp / xpNeed(nivel)`.
