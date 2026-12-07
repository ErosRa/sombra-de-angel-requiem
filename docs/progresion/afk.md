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
- AFK Y SIN CONEXIÓN CON GRUPOS (fase E de los grupos; cambiado porque desde la fase D hay etapas de la Selva y del Clan con 2-3 enemigos):
  `grpEq(n)` (función pura junto a `grpOf`; copia en `tools/equilibrio/core.js` y `afkfn.js`) da el «enemigo equivalente» `{h,a}` = multiplicador de vida y de daño frente a `foeOf(n)`;
  `afkRate` los aplica (`eMaxOf(f)*q.h` y `eAtkOf(f)*q.a`).
  Vida `h` = suma de la vida de todos (n×`GRPH`); daño `a` = Σ daño_i × vida acumulada hasta que cae i ÷ vida total (la fórmula vida×daño×n(n+1)/2 para enemigos iguales),
  matando en el orden del objetivo automático (Murciélago, Jabalí, resto) y con el daño de cada uno × su velocidad frente a la del enemigo base de la etapa (ampliación mía: el lobo es un 25 % más rápido que el jabalí).
  Extras de rasgos como constantes (solo en grupos): `AFK_BAT`=1,15 (Murciélago: vida ×, se cura), `AFK_JAB`=1,1 (Jabalí con compañeros: vida ×, Coraza), `AFK_OSO`=1,15 (Oso: daño ×, Furia), `AFK_VEN`=1,1 (Serpiente o Araña: daño ×), `AFK_DIV`=1,5 (Limo: vida × por cada limo, también solo), `AFK_CMP`=1,1 (Reclutas: daño ×).
  Cazador no cuenta.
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
