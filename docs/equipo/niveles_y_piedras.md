# Equipo: nivel por rareza y piedras de mejora

Léelo al tocar el nivel de las piezas, las piedras de mejora o la subida de nivel.

- NIVEL MÁXIMO POR RAREZA (orden del usuario).
  `RLV[rareza]=[mín,máx]` en src/js/ (tras `F30`): blanca 1-10, verde 11-20, azul 21-30, morada 31-40, legendaria 41-50.
  Las piezas FABRICABLES o de recompensa fija (`CRAFTED`: las de `RCP` y las `rw` de misiones) nacen en el MÍNIMO de su rareza (azul = Nv 21, morada = 31, legendaria = 41; el nivel de la plantilla `EQ[id][4]` se corrige solo al arrancar);
  las demás, incluidas las del Errante (Orin), se quedan dentro del rango (los escalones de Orin de Nv 25 y 30, que eran VERDES, pasaron a ser AZULES el por orden del usuario: Orin tiene que acabar dando lo más cercano al nivel 30, y la azul de Nv 30 es el máximo de su rareza, no se puede subir a 31+).
  Las piezas ya guardadas se llevan al rango en `eqMigrate`: se baja o sube `p.l` y las stats PLANAS al azar (a/h/d) se reescalan por `lvF(nuevo)/lvF(viejo)` (las % no dependen del nivel; la stat fija sale sola de `fixedVal`).
  Ej.: peto verde Nv 30 → Nv 20 (stats ×2/3); katana azul Nv 32 → 30;
  Rompecráneos (entonces aún «Filo de la Bestia» en algunas notas) Nv 40 → 41;
  katana de hierro verde Nv 10 → 11.
  `CRAFTED` también las saca del botín al azar de misiones sin premio fijo.
  El nivel se enseña como «Nv X (máx. Y)».
  Fórmula de stats SIN cambios (`lvF`: nivel/30 por debajo de 30, 1,1^(nivel−30) por encima), así que lo que sube con el nivel es lo mismo;
  copiado también en `tools/equilibrio/prog.js` (SIN volver a pasar el simulador, a petición del usuario).
  - PENDIENTE (lo siguiente que pidió el usuario): SUBIR de nivel las piezas, de su mínimo a su máximo (10 niveles por rareza),
    con unos objetos de mejora que se inventarán (aún sin diseñar: hasta entonces lo fabricado se queda en su nivel mínimo, es decir, más flojo que antes).
    Después, SOLO para piezas LEGENDARIAS ya al nivel 50 (ENDGAME): mejoras +I, +II, +III, +IV, +V en números romanos (estilo Black Desert: «50 I», «50 II»…).
    Idea original del usuario, que dudó si extenderlo a las moradas y al final lo dejó solo para legendarias.
- PIEDRAS DE MEJORA Y SUBIDA DE NIVEL — HECHO .
  Material `piedra_mejora` («Piedra de Ascensión» 🌠, nombre provisional del usuario-épico, rareza azul, precio 0 = no se vende; grupo «Mejora» de la Mochila).
  La sueltan TODOS los monstruos: normales `PDM_N`=12 % por victoria, jefes `PDM_B`=20 %, y 1 segura solo la primera vez que se vence a cada jefe;
  se añaden a `MD` justo tras `RCP` en src/js/, así que también salen en el AFK (`matBulk`) y en la ficha de botín de las mascotas.
  SUBIR DE NIVEL (solo piezas EQUIPADAS: Mochila → tocar la pieza en el muñeco → «Subir de nivel»): `upBlock` (panel con coste, stats que quedarían y botón), `eqUp`,
  `upCost(p)` = {piedras `stoneL(nivel)` = `round(1+0,1·nivel+8·(nivel/50)^6)` (2 en el 10, 3 en el 20, 4 en el 30, 7 en el 40, 14 en el 49; una pieza de punta a punta de su rareza: blanca 14, verde 23, azul 32, morada 50, legendaria 90), ryo `round(50·1,127^nivel)` (verde ~3.000, azul ~9.500, morada ~31.000, legendaria ~102.000 por pieza; bajado a la mitad desde `100·1,127^nivel` porque en el Clan el ryo era lo que más frenaba)}.
  HISTORIA: piedras `1+floor(nivel/10)` → triplicado el 2026-11-30 (escalones 6/9/12/15) → `round(3+0,2·nivel+30·(nivel/50)^6)` el 2026-12-02 → bajado a ~1/3 ese mismo día tras el estudio de equilibrio,
  porque un jugador normal (4 ratos de 20 min) tardaba ~12 días en subir el verde de los 3 y ~56 en el legendario (objetivo del usuario: verde 3-4 días, legendario 2-3 semanas; ahora ~5 y ~19 días).
  Ryo: `20·nivel·1,12^nivel` → `11·nivel·1,13^nivel`  → `100·1,127^nivel` (estudio: el ryo era el cuello de botella, azul ~20 días, morado ~43, legendario ~87; ahora ~7, ~10 y ~15),
  `upPiece` (la pieza sube 1 nivel y las stats planas al azar a/h/d se reescalan con `lvF`; la fija sale sola).
  Se para en el máximo de su rareza (`RLV`).
  Con la PRIMERA pieza de Orin se regalan 3 piedras (`qClaim`) y el protagonista ya tiene ryo; la primera pieza de Orin es blanca de Nv 5 (escalón 0).
  TUTORIAL: tras el de equipar, al equipar la primera pieza (`S.tutEq` 1→2) sale `upShow` (`S.tutUp`=1; el botón «Subir de nivel» brilla con `gd` hasta usarlo, entonces `S.tutUp`=2);
  también hay una entrada en Más → Tutoriales («Mejorar el equipo»).
  En Pruebas hay un botón «+10 piedras de mejora».
  NÚMEROS SIN CALIBRAR (drop 6 %, coste de piedras y de ryo): el usuario dijo que no se simule de momento;
  deben ajustarse luego para que el drop NO baste para subir todo el equipo (hecho a propósito).
  Detalle redondeo: a niveles bajos las stats planas son pequeñas y al redondear algunos niveles seguidos pueden mostrar el mismo valor.
  · FICHA DE PIEZA EQUIPADA (`upBlock`, poca letra): nombre con el color de su rareza (tipo y rareza al mantener pulsado), barra «Nv x/máx», stats con «+9 ➜ +10», costes en casillas con icono (rojas si faltan) y dos botones en fila «⬆ Nv X» y «⏫ Nv Y» (el segundo pide «✔ Confirmar»: muestra el gasto total, el tramo que se ganará en la barra en dorado transparente y las stats finales). «↩ Quitar» y «➡ personaje» van debajo, pequeños.
    Al máximo se queda un botón apagado «Nivel máximo».
    Además, durante 0,8 s tras «Subir de nivel» se ignoran «Quitar» y «Pasar a…» (`UPT`).
  · «⏫ Subir al máximo: Nv X» (`eqUpMax`, `upMaxLv`; el 1.er toque muestra lo que gastarás y pide «✔ Confirmar»): sube de golpe hasta donde lleguen piedras y ryo (o el máximo de la rareza); solo sale si se pueden subir 2+ niveles. Al subir, la ventana de la pieza conserva el scroll (`invScK` en `renderInv`).
  - FALTA: otra piedra distinta por tramos (ver abajo), +I…+V del endgame, las incursiones, equipar/subir también piezas de la Mochila si el usuario lo pide.
- PIEDRAS DE MEJORA — IDEAS ACORDADAS ANTES: para subir de nivel las piezas (ver «NIVEL MÁXIMO POR RAREZA»).
  - UNA SOLA piedra de mejora para TODO el equipo (armas, armaduras y joyas), salvo que resulte demasiado tedioso.
    Para los primeros niveles vale esa piedra; el usuario habló de crear más adelante otra piedra distinta «a partir del nivel 5» / después de los primeros 10 niveles,
    y de usar otro tipo de material para los niveles de 50 hacia arriba (las mejoras +I…+V del endgame).
    La frase del usuario fue ambigua: PREGUNTARLE qué tramos usan qué piedra antes de implementarlo.
  - CÓMO SE CONSIGUEN (por ahora, 2 vías): (1) DROP DE TODOS LOS MONSTRUOS, en cantidad PEQUEÑA: sirve para subir un poco las piezas básicas,
    pero NO debe bastar para subir todo el equipo 10 niveles solo con eso (hay que ajustar la probabilidad con el simulador cuando él lo pida).
    (2) INCURSIONES (ver abajo), donde caen muchas.
