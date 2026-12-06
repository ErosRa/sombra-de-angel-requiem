# Equipo: sets, legendarias y endgame

Léelo al tocar el set del Clan, legendarias, mejora de rareza o recetas legendarias.

- SET DE NIVEL 30 Y ARMADURA DEL CLAN.
  `F30` (en src/js/, tras `RCP`) = 9 piezas verdes de nivel 30 «…de la Selva» fabricables con materiales de la Selva (una por hueco; ids `f30_<hueco>`).
  NUEVAS piezas de crafteo de más de nivel 30 que faltaban en ropa (piden acero/sello del Clan, así que salen de la etapa 31): Grebas del Clan,
  Botas del Clan y Guantes del Clan (azules, nivel 32) y Peto del Jabalí alfa y Yelmo del Jabalí alfa (moradas, nivel 36; usan `colmillo_jabali_alfa`, 2 y 1 unidades).
  Con esto hay pieza fabricable de más de nivel 30 en todos los huecos.
  RENOMBRADO: la katana legendaria `filo_bestia` pasó de llamarse «Filo de la Bestia» a «Rompecráneos» (orden del usuario; el id y la receta no cambian).
- ENDGAME: LEGENDARIAS DE TIER 2 Y MEJORA DE RAREZA — DISEÑO DEL USUARIO, SIN HACER (es importante, no perderlo).
  Es la idea del «set de crafteo que se mejora de rareza» que el usuario había olvidado, y empieza SOLO a partir de lo legendario (blanca→verde→azul→morada se siguen fabricando como hasta ahora, cada una con sus recetas del Taller).
  Es para el ENDGAME.
  - Las armas con NOMBRE PROPIO son las legendarias (hoy: el Rompecráneos).
    Cada legendaria de tier 1 tendrá su sucesora, la legendaria de TIER 2 (más fuerte).
  - Para conseguir la de tier 2 hay que TENER la de tier 1 y GASTARLA como material de mejora (p. ej. Rompecráneos → arma legendaria de tier 2);
    además de los demás materiales que se decidan.
  - Las ESTADÍSTICAS AL AZAR de la pieza vieja (las que el jugador ya «hizo a medida» con el sistema de azar: crítico, ataque, etc.)
    SE CONSERVAN en la pieza nueva.
    Hay que decidir al diseñarlo: cómo se ajustan los valores a la rareza/nivel nueva (probablemente se re-escalan como hace `upPiece` con las planas), la stat fija sale sola de la plantilla nueva, y qué pasa con el nivel de la pieza.
  - Hay que decidir (preguntar al usuario antes de hacerlo): nombres de las armas de tier 2, si el mismo sistema sirve para armaduras y joyas legendarias, qué otros materiales piden,
    si funciona con espadas y bastones (el bastón legendario de Lyra), y la interacción con «Destruir sobrantes» (las legendarias ya están excluidas de destruir en bloque, ver «DESTRUIR EQUIPO SOBRANTE»).
- LEGENDARIAS DEL PROTAGONISTA (pedido del usuario: en la etapa 50 hay que llevar al protagonista todo legendario).
  Nombres PROVISIONALES (puestos por Claude, lore de los musaäshi): Casco del viento blanco, Coraza del viento blanco, Grebas del viento blanco, Botas del viento blanco, Puños del viento blanco,
  Anillo del juramento, Colgante del juramento, Pendiente de juramento (con la katana Rompecráneos y el Cetro de Demon hay pieza legendaria en todos los huecos).
  Receta: Platino + Cerezo sagrado (menos las joyas, que no llevan madera) + Joya del Carnicero (1-3) o Núcleo de la Bestia + material temático en cantidad (Cinta de recluta, Eslabón de cadena, Tela de camuflaje, Escama de serpiente, Gel de limo, Seda de araña) + 2-3 Sellos del Clan. Sin Acero, Mineral ni Madera comunes.
  Detalle de cada una en `RCP` y en `materiales_y_taller.md` («RECETAS CON PERSONALIDAD»). La Joya del Carnicero (jefe 40) cae al 5 %; la Escama de la Serpiente alfa (jefe 45, anillo y pendiente) al 5 %.
  REGLA SIN TRAMPA: lo necesario para el set legendario de la etapa 50 sale SIEMPRE de etapas anteriores a la 50 (alfas, Bestia, Carnicero 40, Serpiente 45); nunca botín de Erik.
- BOTÍN QUE USAN LAS LEGENDARIAS: antes del plan de recetas se pedían cientos de mineral, madera y acero; ahora son pocas unidades de nobles (Platino, Cerezo), el material temático en cantidad moderada y los Sellos. El Acero del Clan ya no entra en las moradas ni legendarias (el Sello es Acero fundido).
  Los materiales raros (Joya del Carnicero, Núcleo, colmillos y alas de alfa, Escama de la Serpiente alfa, Sellos) llevan suerte garantizada (ver `materiales_y_taller.md`).
- DEFENSA LEGENDARIA NERFEADA (pedido del usuario: un set legendario a Nv 50 volvía al personaje demasiado tanque).
  `FLAT.d` legendaria: 86 → 45 (solo la columna legendaria).
  Cuenta a ojo: casco y grebas fijas a Nv 50 daban 2×579 de defensa (≈70 % de reducción frente a un enemigo de nivel 50, cerca del tope del 75 %);
  ahora 2×303 (≈55 %): el daño recibido pasa de ~30 % a ~45 %.
  También baja la defensa al azar de las legendarias (la mitad de FLAT).
  Copiado a `tools/equilibrio/prog.js` (simulador sin ejecutar).
  Si sigue tanque, bajar a 35.
