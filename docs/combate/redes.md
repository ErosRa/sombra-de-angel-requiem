# Redes de habilidades (árbol de cada personaje)

Léelo al tocar el árbol de habilidades, sus nodos, puntos, equipadas o al crear la red de un personaje nuevo.

- INFO DEL NODO SOBRE LA RED (pedido del usuario): ahora, al tocar un nodo, la tarjeta sale flotando dentro de la red (`.trh>.skc`, arriba del recuadro de la red, en `treeHtml`), con una ✕ (`data-a="tclose"`) que la cierra.
  El nodo central (Inicio) no abre tarjeta.
  Si la tarjeta es larga y hay que deslizarla, sale abajo «▼ Desliza para ver más ▼» (`.skmr`, `skMore()`; se oculta al llegar al final) y la barra de desplazamiento es dorada y más ancha, para que se vea el botón de desbloquear que queda fuera de la vista.
- RED DE HABILIDADES DE KURO, VERSIÓN 2 (pedido del usuario: «más intrincada, más laberíntica, el doble de nodos, 2 puntos por nivel, 7 habilidades repartidas y solo 4 equipadas»).
  Ahora: `TRN` (nodos), `TRE` (aristas), `TRA` (vecinos), `S.tr[26]` = nodos desbloqueados, `S.tq[26]` = habilidades EQUIPADAS.
  12 brazos × 7 anillos = 84 nodos + centro.
  `TRPL`=2 puntos por nivel (`trPts` = 2×nivel − gastado; a Nv 40 hay 80).
  Nodos pequeños de 1 punto con la MITAD de valor (`TRSTAT`: +2,5 ataque, +15 vida, +1,5 defensa, +0,5 % prob. crítico, +1,5 daño crítico, +0,5 velocidad; en Estadísticas salen con decimales).
  Cada brazo tiene su estilo (`TRARM[brazo]` = [principal, secundaria]; la secundaria sale en los anillos 3 y 6).
  Es laberíntica a propósito: `TRWALL` lista «paredes» (trozos de brazo sin camino entre dos anillos) y los enlaces entre brazos vecinos solo existen donde `(brazo*5 + anillo*3) % 7 < 3`, así que hay que rodear, hay callejones sin salida y nodos «puerta».
  Verificado con un script: los 85 nodos son alcanzables; Tajo sangrante está a 3 pasos del centro, Estocada venenosa a 4, Sombras a 6, el borde a 8-9.
  7 HABILIDADES repartidas en brazos distintos (`TRSK`, 6 puntos cada una, `TRCS`): REALES Tajo sangrante (brazo 1, anillo 3), Sombras (brazo 5, anillo 5) y Estocada venenosa (brazo 8, anillo 4);
  PRÓXIMAMENTE `soon1..soon4` (brazos 3, 6, 10 y 0, anillos 6-7): nodos grises con candado (`kind:"z"`, no se pueden desbloquear; `trCan` los excluye), aún sin diseñar.
  2 nodos de BARRA AMARILLA (`TRBAR`, 10 puntos, `TRCB`, anillo 7 en los brazos 4 y 9) que dan +1 segmento cada uno (`ybMax`).
  Coste total ≈ 133 puntos > 80: hay que elegir.
  EQUIPADAS: se pueden desbloquear TODAS las habilidades pero solo llevar `TREQ`=4 equipadas;
  `kuroLearned()` = desbloqueadas, `kuroSk()` = equipadas (las que salen en combate, en el automático y en «Mis prioridades»).
  Al desbloquear una se equipa sola si hay hueco; QoL: fila de 4 huecos arriba del mapa (tocar una equipada la quita al instante, sin confirmación porque se deshace con un toque) y botón «Equipar / Quitar de las equipadas» en la ficha del nodo;
  los nodos equipados llevan una ★.
  Restablecer (gratis, con confirmación) quita nodos y equipadas.
  Interfaz: `treeHtml()` (mapa de 1280×1280 con zoom 20-150 %, que se desplaza con el dedo; nodos redondos, habilidades cuadradas moradas, barra en rombo dorado, brillo = se puede desbloquear ahora, discontinuo = pegado pero faltan puntos) en `#skbody`.
  MIGRACIÓN (`trMigrate`, `S.trV`=2, se ejecuta una vez en `cleanOwn`): se devuelven todos los puntos y se vuelven a desbloquear,
  si llegan los puntos, el camino más corto y las habilidades que ya tenías (también la elegida con el árbol viejo `S.sk[26][5]`), equipadas;
  `S.trNew` muestra un aviso «El árbol ha cambiado» con botón «Entendido».
  Combate: en el submenú «Habilidades» salen solo las EQUIPADAS y `CQ.s` guarda cuál;
  el automático usa `kKey(s)` (jefe: veneno, Sombras, sangrado; normal: sangrado, Sombras, veneno; salta el veneno si ya está puesto).
  Al lanzar una habilidad la barra baja 1 (2 segmentos), no a 0.
  Valerius y Lyra tienen su propia red (ver más abajo).
  Los ids de los nodos pequeños son `n<brazo>_<anillo>`; nombres `TRN/TRE/TRA` (OJO: `TN` ya existe en el juego = nombres de tipos de equipo).
- RED DE VALERIUS (pedido del usuario: «que el diseño del laberinto sea diferente en cada personaje»): el código de la red es GENÉRICO por personaje:
  `TRCFG[id]` define cada red (`mode`, brazos `na`, anillos `nr`, estadísticas por brazo `arm`, habilidades `sk`, barras `bar`, costes propios `cost`, paredes `wall`), `trBuild(id)` la construye en `TRG[id]` = {N nodos, E aristas, A vecinos, cx};
  `S.tr[id]` / `S.tq[id]` guardan desbloqueados y equipados de cada uno;
  `skInfo(id,k)`, `trLearned(id)`, `eqSk(id)` (envoltorios `kuroSk()` y `vSk()`).
  KURO = TELARAÑA (`mode:"web"`, 12 brazos × 7 anillos).
  VALERIUS = LABERINTO CIRCULAR (`mode:"maze"`, 8 brazos × 10 anillos = 80 nodos + centro, mapa de 1440): cada anillo es un muro con 2 huecos y solo se pasa de un anillo al siguiente por unas pocas «puertas» (`(brazo*3+anillo*2+anillo²) % 8` ∈ {3,4,7});
  si algún nodo queda aislado, `trBuild` abre una puerta (hoy 2 nodos).
  Verificado con script: los 81 nodos son alcanzables, el camino más largo al centro es de 16 pasos.
  Estadísticas por brazo más de tanque/ataque (defensa, vida, ataque; poca velocidad y crítico).
  7 HABILIDADES: REALES `ult` (Ataque final, brazo 3 anillo 1, pegada al centro, coste 2 en vez de 6 para que Valerius no se quede sin su habilidad básica) y `cross` (Golpe quebrantador, brazo 6 anillo 4, a 8 pasos del centro: 7 nodos + 6 = 13 puntos);
  PRÓXIMAMENTE `soon1..soon5` en gris repartidas por el resto;
  2 nodos de barra amarilla (anillo 10).
  Coste total ≈ 80 nodos − 9 + 2 + 6 + 30 + 20 ≈ 130 puntos frente a 80 en Nv 40.
  Máx.
  4 equipadas, igual que Kuro.
  COMBATE: `skl(24)` = primera equipada; `vKey(s)` decide qué lanza ("" = Ataque final si está equipado, si no la primera equipada);
  el menú de combate de Valerius lista solo sus equipadas; el automático «Inteligente» usa `vKey("")` y no repite el Golpe quebrantador mientras dura su efecto (`BRK>0`).
  MIGRACIÓN (`trInit24`, `S.trVal`; se ejecuta una vez en `cleanOwn`/`fixTeam`/`addComp`, también al invocar a Valerius): se le desbloquea el Ataque final y, si tenía Nv ≥ 10, el camino y el Golpe quebrantador si le llegan los puntos.
  Valerius ya no usa el árbol sencillo (ver «RED DE LYRA» para Lyra).
- RED DE LYRA (pedido del usuario; tercer diseño de laberinto): ESPIRAL (`mode:"spiral"` en `TRCFG[25]`): un solo camino largo que gira alrededor del centro (10 nodos por vuelta × 8 vueltas = 80 nodos + centro, mapa de 1560),
  con 9 cortes en el camino (`brk`, índices del camino) y atajos entre vueltas vecinas (donde `(brazo*7+vuelta*3) % 10` ∈ {1,6});
  al centro se entra por 4 sitios (`entry`).
  Estadísticas más de apoyo (vida, defensa, velocidad; pocos ataque y crítico).
  7 HABILIDADES: REALES `bless` (Bendición celestial, brazo 3 vuelta 1, pegada al centro, coste 2) y `prov` (Provocar, brazo 7 vuelta 5, a 9 pasos del centro: 8 nodos + 6 = 14 puntos);
  PRÓXIMAMENTE `soon1..soon5` en gris, colocadas A PROPÓSITO en callejones sin salida (en una espiral, que una gris estuviera en medio del camino dejaría media red sin poder alcanzar);
  2 nodos de barra amarilla al final del camino.
  Verificado con script: los 81 nodos alcanzables, el más lejano a 25 pasos.
  COMBATE: `skl(25)` = primera equipada, `lKey(s)` ("" = la Bendición si está equipada, si no la primera equipada), `provOk(id)` = Provocar equipada;
  el automático «Inteligente» de Lyra provoca si un compañero baja de media vida y ella está por encima, si no lanza la Bendición (solo si la lleva equipada).
  MIGRACIÓN (`trInit25`, `S.trV25`): se le desbloquea la Bendición y, si tenía Nv ≥ 10, el camino y Provocar si le llegan los puntos.
  REGLA GENERAL DE `trBuild`: las habilidades «Próximamente» (nodos grises `kind:"z"`) no se pueden atravesar, así que si dejan nodos aislados el código abre una puerta hasta ellos (en Kuro hizo falta para 3 nodos).
  QUITADO por obsoleto: el árbol sencillo de 2 ramas (`skNodes`, `SKE`, `SKL`, estilos `.tree`/`.tn`): los tres personajes usan ya su red (`TRG`).
  Si se añade un personaje nuevo, hay que darle su `TRCFG`.
- ZOOM Y ARRASTRE DE LA RED (pedido del usuario): barra con «−», deslizador (25-150 %), «+» y «Ver todo» (`trFit`, encaja el mapa entero en la ventana);
  rueda del ratón (`trWheel`, sobre el puntero), PELLIZCO con dos dedos (`trDown/trMove/trUp` con `pointer events`, zoom centrado entre los dedos) y arrastre con un dedo o el ratón para moverse (se distingue de un toque con 6 px; un arrastre no selecciona el nodo: clic en captura con `trMoved`).
  `trZ` (0,25-1,5; por defecto 0,75) se recuerda en `localStorage` (`cc-trz`).
  `.trv` lleva `touch-action:none` (el navegador no hace scroll ni zoom ahí; la página se desplaza desde fuera del mapa).
  Estructura: `.trw` (mide 1200×zoom, para que el scroll cuadre) > `.trc` (1200 px, `transform:scale`).
  `trZoomAt(z,x,y)` mantiene fijo el punto bajo el cursor.
- CAMINO RÁPIDO EN LAS REDES (pedido del usuario; QoL): al tocar un nodo lejano (no pegado a uno desbloqueado) la tarjeta ya no dice solo «Bloqueado»: avisa de cuántos nodos del camino hay que desbloquear antes y del total de puntos,
  y si llegan sale el botón «Desbloquear el camino» (`trGo`, usa `trPath`, el camino más corto por nodos pequeños) o, si no llegan, avisa «No llegas hasta aquí: te faltan N puntos» y el botón «Acercarme todo lo posible (P puntos)» (mismo `trGo`) desbloquea desde el centro tantos nodos del camino como permitan los puntos (la habilidad final solo si llega el camino entero).
  Si el nodo tiene requisito (`trNeed`, Revivir) manda el requisito.
- HUECOS DE HABILIDADES EQUIPADAS (pedido del usuario): en Habilidades, los 4 huecos de «Equipadas» ahora se tocan.
  Hueco libre (＋ «elegir», solo si hay desbloqueadas sin equipar) → `skPick` abre la lista de desbloqueadas y al tocar una se equipa;
  hueco con habilidad → `skAskDel` pide Sí/No antes de quitarla.
  El botón «Quitar de las equipadas» de la ficha del nodo sigue directo.
- RESUMEN DEL ÁRBOL (pedido del usuario): en Habilidades, bajo la fila de puntos, el cuadro `.trs` «✨ Poder del árbol» (en `treeHtml`) suma las estadísticas de los nodos desbloqueados (`trBonus`: ataque, vida, defensa, crítico, daño crítico, velocidad y segmentos de barra amarilla) y lista las habilidades desbloqueadas.
- REDES IGUALADAS (pedido del usuario: que la build la elija el jugador y no venga medio hecha): las tres redes (Kuro, Valerius, Lyra) tienen EXACTAMENTE 72 nodos pequeños, 12 de cada estadística (ataque, vida, defensa, velocidad, crítico, daño crítico).
  El tipo de cada nodo se reparte al azar con semilla fija (`STT` en `trBuild`), así que el diseño y los caminos siguen siendo distintos.
  Kuro pierde 3 nodos del anillo 7 (`del`); Valerius y Lyra ganan 1 (`ex`: 1_11 y 1_9).
  Partidas viejas: los nodos comprados que cambien de tipo cambian de estadística (no se pierden puntos).
  Copiado a `tools/equilibrio/tree.js` (comprobar.js sin ejecutar: no hay Node en el PC).
  Con todo el árbol de nivel 31 por el botón de Pruebas salen unos +30 de ataque.
- VALORES DE LOS NODOS SUBIDOS (pedido del usuario): el árbol daba ~30 de ataque (3 % de 1.040) y quedaba residual.
  Por nodo pequeño: ataque 15, vida 90, defensa 4, daño crítico 3; crítico (.5) y velocidad (.5) igual.
  Objetivo: árbol completo = 15-20 % del ataque al nivel 40 con equipo verde.
  Copiado a tools/equilibrio/tree.js (TRSTAT); pendiente pasar comprobar.js desde una sesión con Node.
- RECETA PARA UNA RED NUEVA (personaje nuevo; resumen de las reglas dispersas de arriba):
  1. Diseño propio y distinto de las otras (Kuro telaraña, Valerius laberinto circular, Lyra espiral): nueva entrada en `TRCFG[id]` y se construye con `trBuild`.
  2. IGUALDAD: exactamente 72 nodos pequeños (`kind s`, coste 1), 12 de cada estadística (a, h, d, v, c, pc), repartidos al azar con semilla (`STT`).
    Si la rejilla da otro número, quitar nodos con `del` o añadir con `ex`.
    Así la build la elige el jugador, no el diseño.
  3. Habilidades: 7 nodos de habilidad (las reales + el resto en gris «Próximamente»), máx. 4 equipadas (`TREQ`);
    barras amarillas (`b`) y centro (`c`) como en las otras; costes 1/2/6/10 puntos;
    2 puntos por nivel (`TRPL`).
  4. Valores por nodo pequeño (`TRSTAT`, iguales para todos): ataque 15, vida 90, defensa 4, daño crítico 3, crítico 0,5, velocidad 0,5.
  5. Todos los nodos deben ser alcanzables (hay bucle de seguridad en `trBuild`); mirar el mapa en el móvil (420 px).
  6. Copiar la red a `tools/equilibrio/tree.js` y pasar `node tools/equilibrio/comprobar.js` (debe decir OK; hace falta Node: sesión del móvil/nube).
  7. Pruebas: añadir la prioridad de estadísticas del personaje en `TPRI` (botón «Rellenar el árbol»).
  8. Guardado: `S.tr[id]` y `S.tq[id]` con valor por defecto en `fresh()` y fusionados en `load()`.
- DEFENSA FUERTE EN LOS EXTREMOS DE LAS REDES (idea del usuario: la defensa del árbol era mínima frente al equipo legendario/morado):
  de los 12 nodos de defensa de cada red, `TRDF`=4 se colocan en los 2 anillos de fuera (`ring ≥ nr-1`, end game) y dan `TRDV`=45 cada uno (el nodo lleva `val` y `big`);
  los otros 8 siguen en +4.
  Red completa: 4×45 + 8×4 = 212 de defensa (≈ una pieza legendaria).
  Se hace en `trBuild` justo tras repartir los tipos (`FD` = claves fuertes): solo se INTERCAMBIAN tipos de nodo con otros de los anillos exteriores, así que siguen siendo 12 de cada estadística y el reparto sigue fijo por personaje.
  `trBonus` suma `x.val`.
  Copiado a `tools/equilibrio/tree.js`; `comprobar.js` dice OK.
  Partidas viejas: los nodos comprados que cambien de tipo cambian de estadística, no se pierden puntos.
  Con 80 puntos a Nv 40 no llegas a todo: los fuertes se alcanzan tarde.
  Si sigue corto, subir `TRDV` (60 → 252 en total); si sobra, bajarlo.
  Números a ojo.
- Red de Lyra: el hueco `"3_4"` (antes «Próximamente 2») es ahora `heal` (Luz sanadora, ver `habilidades.md`).

- Nodo de defensa FUERTE (+45, `N.big`): botón con clase `fd` (`pestanas.js`, CSS `.tn2.fd`): más grande, marco naranja de cuadrado redondeado y escudo teñido, para distinguirlo de los pequeños (+4).
