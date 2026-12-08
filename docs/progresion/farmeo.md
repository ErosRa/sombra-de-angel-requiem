# Progresión: farmeo

Léelo al tocar el farmeo, el almacén, el cofre, los pergaminos o los fondos.

- Farmeo: SOLO el protagonista (26) puede farmear (`farmAssign` y `cleanOwn` lo fuerzan).
  Tiene sprites propios al talar (`FW.f`) y minar (`FW.m`), y pose quieta de combate animada (`HE.combat`, clase `.hcb`, actualizada por `heroAnim`; `LN.iax`/`LN.iw` colocan la carrera respecto a ella);
  config en `FA` (duraciones por fotograma y fotograma de golpe), `farmAnim()`.
- TRAER AL PROTAGONISTA DEL FARMEO (pedido del usuario): la carta «Farmeando» de la Batalla (`.pc.away`) es pulsable y dice «👆 Toca para traerlo»;
  al tocarla sale «¿Traer a X?» Sí/No (`farmBring` en src/js/, llamada desde `partyClick`) y con Sí se llama a `farmUnassign` (deja de farmear y vuelve al equipo, el almacén no se pierde).
  Usa el nombre actual del protagonista.
- MENÚ DE FARMEO TÁCTIL (pedido del usuario, propuesta aprobada): se controla TOCANDO el dibujo (`buildFarm`, un solo `click` delegado en `#farml`):
  escena vacía → tocar el árbol/mina asigna al protagonista (`farmAssign(j,26)`; el cartel parpadeante `.fempty` dice «👆 Toca para talar/minar»);
  escena con él trabajando → tocarla abre una burbuja `.fask` «¿Dejar de talar? ✔ ✖» (se cierra sola a los 4 s; ✔ llama a `farmUnassign`);
  el cajón `.fbox` (esquina superior izquierda, dibujado por código en `drawCrate`, con `🪵 N/100` y barra) recoge con `farmCollect` y lanza un «+N» (`fpop(j,n,1)`);
  parpadea cuando está lleno.
  Cada oficio muestra solo nivel/experiencia y producción por minuto.
  El ℹ de cada oficio (`jobInfo`) muestra la producción por nivel y, debajo (`nobleInfo`, en nobles.js), la tabla de probabilidades de metales/maderas nobles (y esquirla en el mineral) por unidad recogida; salen al tocar el cajón.
  La explicación larga va en el botón ℹ️ (`#farmi` → `farmShow`).
- EVENTO DEL COFRE Y PERGAMINOS (pedido del usuario; `chestEvent`, `useScroll`, `SCR`, `EVP`, `SCRM`, `SCRT` en src/js/ junto a `farmTick`): en `travel()`,
  si se cruza de zona (Selva 1-30 <-> Clan 31+) y `S.best` ya llegó al Clan (así NUNCA sale la primera vez; la primera ida al Clan es por victoria, no por `travel`),
  la probabilidad depende de las VICTORIAS desde el último cruce (`S.chW`, sube en `win()`; AFK y x2 cuentan): `chestP()` = 2 % (`EVP`) por victoria, tope 50 % (`EVMAX`);
  la suerte NO se pierde al cruzar sin cofre: `S.chW` solo vuelve a 0 cuando SALE un cofre (`chestRoll`). Entre dos tiradas hay `CHCD` = 2 min 30 s (`S.chT`); un cruce dentro de ese tiempo no tira.
  En la pantalla del cofre sale un «?» (brilla hasta pulsarlo la primera vez, `S.chHelp`) que enseña la explicación (`CHEST_INFO` en `textos.js`).
  Red de seguridad: máximo 3 al día (`EVDAY`, contador `itDay().c`).
  La pantalla se funde a negro y sale un cofre («Entre las sombras del camino asoma el cofre de un guerrero que nunca volvió.»; cambiada el por una del lore: la Selva de los Antiguos está llena de caídos de la guerra entre demonios y deganos; al abrirlo: «Lo que los caídos dejaron para el camino, ahora es tuyo.»),
  se toca para abrirlo y da 1 pergamino (25 % de que sean 2) de tipo Leñador o Minero al azar;
  se toca para seguir.
  Pergamino = x2 (`SCRM`) a la producción de ese oficio durante 30 min (`SCRT`) en tiempo real, también con el juego cerrado (`farmTick` cuenta doble solo el tramo dentro del efecto);
  usar otro con el efecto activo SUMA 30 min.
  Estado: `S.scr={wood,ore}` (cuántos) y `S.bst={wood,ore}` (cuándo acaba el efecto).
  Se usan desde la carta de cada oficio en Farmeo (botón + cuenta atrás «🔥 x2 · mm:ss», a un toque) o desde Mochila → Objetos → pergamino → Usar;
  si nadie farmea ese oficio pide confirmar.
  El simulador no se toca (no afecta al combate).
  Pendiente: más eventos y recompensas (`docs/pendientes.md`).
- AMPLIAR EL ALMACÉN DEL FARMEO (pedido del usuario: «se llena en un momento», sobre todo con pergamino; propuesta A aprobada con sus números): cada oficio tiene su nivel de almacén `S.fcap[j]` (0-8, `fresh()` y `load()`);
  `fcap(j)` = capacidad: `FCAPS`=100/200/350/550/800/1100/1500/2000/2500;
  coste de cada nivel en ORO `FUPO`=300/800/2000/4500/9000/16000/28000/45000 y en el MATERIAL PROPIO `FUPM`=60/120/200/320/480/700/1000/1400 (se paga de la mochila y, si falta, del almacén).
  Botón ⬆ en la cabecera de cada oficio (`farmUp`): tarjeta «Capacidad 100 → 200», ryo y material con lo que tienes, Ampliar / Ahora no, se cierra pulsando fuera;
  el ⬆ BRILLA cuando ya llega para pagarlo y desaparece en el nivel 8.
  Tocar la CAJA sigue siendo «recoger» (la acción habitual; por eso la ampliación va en un botón aparte y no en la caja, como se había propuesto al principio).
  Calibrado con el ryo de una victoria NORMAL (~110 en la etapa 32, ~235 en la 42, ~370 en la 48; el usuario corrigió que yo había contado la recompensa de un JEFE, 1610 en la 40): todo el almacén cuesta ~105.000 de ryo (~500 victorias).
  A 2500 un protagonista de oficio 1 tarda ~8 h en llenarlo (igual que el tope del ryo offline) y uno de oficio 15 unas 3-4 h.
  SIMULADOR: el farmeo del simulador sigue con el tope base (100, `P.FCAP`), sin ampliaciones;
  entra en el pendiente «enseñar al simulador a farmear» (nº 7b del equilibrio).
  Sin objetos nuevos, así que NO hace falta tocar `market_keys`.
- FONDOS DEL FARMEO (imágenes de Gemini elegidas por el usuario): `fbg(j)` devuelve `assets/img/farm_bg_wood.webp` (claro de bosque al atardecer) o `farm_bg_ore.webp` (cueva con raíles), 760×612 (recortadas de 1152×928).
  Se quitó el `fbgc` (caché del canvas).
- MINERAL DEL FARMEO (pedido del usuario): con la escena vacía el mineral es el mismo montón que sale al minar: `FW.rock` = `farm_13.png`, recortado de `farm_09.png` (lienzo 340×340, solo el montón; se coloca igual que `FW.tree` con la clase `.ftr`).
  El cartel «Toca para minar/talar» va ARRIBA para no tapar el dibujo.
- Farmeo de madera/mineral que avanza con el juego cerrado (`farmTick`) hasta llenar el almacén (`FCAP`=100 por material de base; AMPLIABLE, ver «AMPLIAR EL ALMACÉN» más abajo).
  Ritmo base (`JOBS`): madera 1/31 por s, mineral 1/32 por s (NERFEADO a petición del usuario; al nivel 15 tarda ~8 h en llenar los 2500 de madera y ~8,3 h los de mineral, y al nivel 1 más de 21 h; el 100 de base se llena en ~51 min al nivel 1), +12 % por nivel de oficio hasta `FLMAX`=15.
  Gil offline al volver: máximo 8 h (`init`).
