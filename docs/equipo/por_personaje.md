# Equipo: equipo por personaje, clases y sanación

Léelo al tocar el equipo de Valerius/Lyra, clases de arma, bastón, sanación o anillos.

- EQUIPO POR PERSONAJE (idea del usuario).
  Cada personaje (Kuro 26, Valerius 24, Lyra 25) tiene sus 10 huecos.
  Kuro en `S.eq`; los demás en `S.eqc[id]` (`EQM(id)` devuelve el mapa de huecos; `eqBonus(id)` ya se aplica en `st()`/`stBreak()` a todos).
  Las piezas son COMPARTIDAS: están en la Mochila o en UN solo personaje y se pasan sin coste, así solo se farmea un set.
  - CLASE DE ARMA: solo el hueco «arma» tiene clase.
    ESPADA (katanas, `CWC`: Kuro y Valerius, comparten) o BASTÓN (Lyra y cualquier personaje futuro con bastón).
    `wcl(t)` (bastón si está en `WSTAFF`), `canUse(id,p)`.
    Bastones nuevos: Bastón de entrenamiento (blanco, nivel 5, se REGALA a Lyra al desbloquearla o al cargar partida si no tiene bastón: `giveStaff`), Bastón de roble (verde Nv 10) y Bastón de colmillo (azul Nv 32);
    los dos últimos se fabrican en el Taller (`RCP`).
    FALTA: bastones morados/legendarios.
  - QoL: fichas «Kuro / Valerius / Lyra» arriba de la Mochila (`#invch`, solo si hay más de un personaje; `invChar`);
    tocar una pieza equipada → «➡ Pasar a X» (intercambia si el otro ya lleva algo en ese hueco);
    botón «⚡ Equipar lo mejor a X» (`eqBest`, por `eqScore`; Lyra ignora el crítico, no crítica);
    el marcador «⬆ NUEVO» y el brillo de la Mochila salen si la pieza mejora a CUALQUIER personaje que pueda usarla (`eqBetter(p)`);
    el muñeco muestra el dibujo del personaje elegido.
  - Estadísticas → ficha de cada personaje: «Equipo puesto» ya sale para todos.
  - Simulador (`tools/equilibrio/prog.js` y `core.js`): ACTUALIZADO el 2026-12-02 (sin ejecutarlo para equilibrar, solo una prueba de que no falla): Kuro elige equipo primero,
    luego Valerius y Lyra con lo que sobra (`equipBest`, `charScore`), Lyra recibe el Bastón de entrenamiento gratis y fabrica bastones (`craftStaff`), las mejoras de nivel también suben piezas de los acompañantes (Kuro primero).
    NO bajar la dificultad del Clan (orden del): el usuario pasará el simulador en unos días.
- CURA DE LYRA Y SANACIÓN (ideas del usuario).
  La cura de Lyra ya NO es un % de la vida de cada aliado: es un NÚMERO FIJO = su ATAQUE × `LYK` (.55) × (1 + sanación/100), el MISMO a cada aliado (`lyHeal()`);
  la Plegaria curativa es su ataque básico, repartido en 3 pulsos (/3).
  `LYK`=.55 iguala la cura vieja sin equipo (6 % de la vida media del equipo ÷ ataque de Lyra; sale igual a todos los niveles).
  Se explica en Estadísticas → Lyra, bloque «Ataque» («su curación escala con su ataque»).
  - Por eso el BASTÓN da ATAQUE como stat fija (como las katanas) y puede traer `pa` (% ataque) y `sa` al azar.
  - SANACIÓN (`sa`, %, nombre elegido por el usuario) = multiplicador extra de la cura.
    Solo AL AZAR (`PCT.sa`: azul 4-8, morada 7-12, legendaria 10-18; prob. `RP.sa`=10 %), en anillos, colgantes, pendientes, guantes y bastones.
    `tk(t)` = tipo con clase (bastón o el normal) para el sorteo.
    Se ve en la ficha de Lyra, en la Mochila («+X % sanación») y en cada pieza.
    `eqScore` de Lyra = ataque·sanación·vida·defensa·velocidad (no crítico).
    Con piezas compartidas, un anillo con sanación puesto en Kuro no le sirve (como el crítico en Lyra): el usuario lo acepta de momento.
    Si quiere más sitios para la sanación (casco, peto…), añadirla a `SLP`.
    Icono provisional 💗 (ver `docs/arte/iconos.md`).
- BASTONES MORADO Y LEGENDARIO (pedido del usuario): `baston_alfa` (morado, Nv 36) lleva ahora 1 Ala de murciélago alfa y se añade `baston_bestia` «Cetro de Demon» (legendario, Nv 40, mismos materiales que el Rompecráneos + 2 Alas de murciélago alfa, 40 de madera).
  Copiado a `tools/equilibrio/prog.js` (sin ejecutar el simulador ni el comprobador: no hay node en este PC).
  Icono ⚕️ provisional.
- DOS ANILLOS (pedido del usuario): con los dos huecos de anillo ocupados, un anillo nuevo (equipar desde la Mochila o «Pasar a…») sustituye al PEOR de los dos:
  `eqSlotFor(ty,id,p)` prueba el nuevo en cada hueco y elige donde mejor queda el personaje (`eqScore`);
  la comparación de la ficha también se hace contra ese anillo.
  «Equipar lo mejor» (`eqBest`) ya probaba los dos huecos.
