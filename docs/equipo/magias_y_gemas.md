# Equipo: magias y gemas

Léelo al tocar las magias, las gemas, sus recetas o el apartado Magias.

- MAGIA «CURA» (pedido del usuario): magia NORMAL (1 segmento, misma probabilidad que escudo/relámpago/hielo/foco al fusionar la gema; ahora hay 5 normales y 2 raras).
  Cura `MGCURA`=45 % de la vida máxima (la poción 35 %) a un aliado vivo que ELIGES (pedido del usuario):
  al tocar Magia → Cura se abre el mismo paso de escoger aliado que con las pociones (`cmdIt="cura"`, cmdStep 2; «Volver» regresa a las magias) y se guarda en la cola como `{t:"magic",m:"cura",tg}`;
  si al llegar su turno el elegido ya no sirve, cura al de menos vida en proporción.
  Puede ser quien la lanza.
  Sin icono propio (💚 provisional, ver `docs/arte/iconos.md`).
  En el simulador: ver `docs/equilibrio/simulador.md` (regla de cuándo curar).
- MAGIAS Y GEMAS (primera versión; el usuario irá afinando): al picar mineral cada unidad tiene `FRP`=10 % de dar una «esquirla arcana»,
  PERO SOLO si el nivel de oficio de minería del personaje es ≥ `FRLV`=8 (decisión del usuario: el nivel de oficio ACTIVA las esquirlas, no sube el porcentaje; ≈0,8 h de picado y ~3 almacenes llenos hasta nivel 8; nivel 15 = 3,3 h);
  NO se dice en ningún tutorial ni descripción de dónde salen: solo lo insinúa Daren padre («con la suficiente maestría») (van DIRECTAS al inventario, material `esquirla`; `S.farm.ore.frag` es solo legado de la primera versión);
  al llegar a `GEMN`=25 el JUGADOR las FUSIONA a mano en el Inventario (toca la esquirla → «Fusionar», `gemFuse`; sale un aviso `gemWin` con la gema obtenida) y se forma una GEMA DE MAGIA al azar ( `S.gems=[{u,m}]`, `m` = clave de `MG`).
  Cada personaje tiene 2 huecos (`S.gs[id]=[u,u]`), se equipan en Habilidades (`gemBlock`, `gemEquip/gemUnequip`; una gema solo en un personaje).
  Las magias de las gemas equipadas salen en el menú de combate («✨ Magia», `cmdStep` 3) y se encolan en `CQ` como `{t:"magic",m}` (gastan la barra amarilla; `castMagic`).
  Hoy hay dos: PRISA (`MG.prisa`: los aliados vivos cargan la barra amarilla ×`HASTE`=2 durante `HASTE_T`=30 s de juego, `HT[id]` baja en `step()`; icono ⚡ con los segundos) y REFLEJOS (`MG.reflejos`): todos los aliados vivos reciben `RFL[id]=RFLN` (3);
  en cada ataque normal del enemigo (`enemyTurn`), si la víctima tiene Reflejos, el ataque se retrasa 700 ms y aparece un aro AZUL (`dodgeArm`, `.dgcue`) sobre ella que se cierra justo al impactar;
  tocar la arena en la ventana (`dodgeTap`, −260/+170 ms; si fallas, bloqueo de 1 s) = ESQUIVA PERFECTA (sin daño, `dodgeFx`);
  tras cada ataque `rflDown` resta 1 y el efecto acaba a los 3 ataques.
  Para añadir una magia: entrada en `MG` + rama en `castMagic`.
  Daren padre tiene un botón «💬 Charlar» (`darenLine`) que insinúa el farmeo de mineral.
- El usuario da por BUENAS las 6 magias que hay (Escudo de luz, Relámpago, Hielo, Foco, Prisa, Reflejos): no añadir más hasta que lo pida.
- MAGIAS COMUNES Y RARAS + RECETAS (diseño acordado con el usuario el).
  HECHO (partes 1 y 2): `MG[m].r=1` marca las RARAS (Prisa y Reflejos: gastan la barra amarilla ENTERA, 2 segmentos);
  las COMUNES (Escudo de luz, Relámpago, Hielo, Foco) gastan MEDIA barra (`mgBar(m)` = `IBAR` .5, igual que un objeto; `qReady` y el gasto al lanzar usan `mgBar`; en el menú de combate `segTag(1|2)` y la etiqueta «Rara»).
  Fusión de 25 esquirlas al azar (`gemFuse`): con probabilidad `MGRARE`=0,15 sale una RARA (al azar entre las raras) y si no una común (al azar entre las comunes).
  Efectos (constantes junto a `MG`): Escudo de luz `SHL[id]` `SH_T`=20 s, `SHM`=0,7 (en `dealAlly`: ×0,7 al daño);
  Relámpago `RLM`=6 (daño = ataque×`bm`×6, ignora la defensa del enemigo; rayo `bolt()`);
  Hielo `ICE` `ICE_T`=12 s, `ICEM`=0,5 (en `step`, `TGE` carga a la mitad; se borra en `spawn`);
  Foco `FOT[id]` = turnos que le quedan a cada personaje, `FOC_N`=3 (se resta al acabar el turno de ESE personaje, en `done()` de `allyTurn`; el que lo lanza recibe +1 porque su turno de lanzarlo ya cuenta):
  mientras dure, `critRoll` usa `max(FOC_P=80, su prob. de crítico)` y `critArm` suma `FOC_CD`=100 puntos al daño crítico (150 % → 250 %);
  solo protagonista y Valerius tienen crítico (Lyra recibe el contador pero no hace crítico; la insignia 🎯 solo sale en ellos).
  Los temporizadores bajan en `step()` (también con el menú abierto, a cámara lenta) y se borran al viajar atrás / reiniciar.
  Insignias 🛡️/🎯 en los aliados y ❄️ en el enemigo (`stOf`/`foeSt`), cúpula dorada `.ally.shl::after`, escarcha `.foe.iced::before`.
  RECETAS (`src/js/recetas_magia.js`, estado `S.rec[magia]` = cuántas): objeto de un solo uso que da la gema FIJA de esa magia a cambio de esquirlas (`RMC`=25 común, `RMR`=45 rara).
  Se consiguen de momento en el cofre del cambio de zona (`chestEvent`, `farmeo.js`): cada objeto del cofre es una receta con probabilidad `RMP`=0,3 (solo si `gemUnl()`; si no, pergamino); la magia sale al azar con `recPick` (raras `MGRARE`).
  Mochila → Objetos: celda «Receta de X ×N»; la ficha tiene el botón «Usar (N esquirlas)» (`recDetail`, `recUse`), desactivado si faltan esquirlas. Pruebas: «+1 gema y 1 receta de cada magia».
  Además se canjean por materiales en el taller de Orin (`docs/interfaz/taller_orin.md`).
  Pendiente: decidir si además se dan en misiones o mazmorras.
  Ideas aparcadas por no mencionarlas el usuario: Renacer (revivir) y Tormenta arcana.
- APARTADO DE GEMAS BLOQUEADO (orden del usuario): en Personajes → Habilidades, el bloque «💠 Gemas de magia» (`gemBlock`) sale en GRIS con 🔒 («Bloqueado: todavía no has conseguido ninguna gema de magia», los 2 huecos vacíos y sin botones) hasta que `gemUnl()` es verdad:
  `S.gems.length>0` (tiene alguna gema, también las de Pruebas o partidas viejas) o `S.tutGem>=1` (ya fundió la primera y empezó el tutorial, que necesita el bloque abierto para enseñar «Equipar»).
  Orden: esquirlas → fundir en la Mochila → tutorial de la gema → gema → desbloqueo.
  Mientras está bloqueado NO se dice de dónde salen las esquirlas ni cuántas hacen falta (es un secreto).
  Clase `.glk` en `style.css`.
- Las gemas de magia se equipan ahora en Personajes → **Magias** (pestaña propia).
  Ver `docs/interfaz/pestanas.md`.
- FUSIÓN DE GEMAS (Plus y Plus Plus) y Gema del olvido: `docs/equipo/fusion_gemas.md`.
- Rareza de la gema (`gRar`): común verde, rara morada; se usa en la Mochila y en Personajes → Magias.
