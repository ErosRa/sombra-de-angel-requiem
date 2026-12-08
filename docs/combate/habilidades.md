# Combate: habilidades, magias de personaje y modo automático

Léelo al añadir o cambiar una habilidad (Kuro, Lyra, Valerius), su coste, su animación o el automático.

- HABILIDADES Y PESTAÑA «Habilidades» (`p-sk`, `renderSk`, `skClick`): `SKT[id]` = árbol (de momento solo el protagonista 26, nivel 5, elegir entre `bleed` y `venom` de `HSK`);
  `S.sk[id][nivel]` = elección; `skl(id)` = habilidad activa del personaje (para el 26 sale de `S.sk`, para los demás de `SKL`). ◀ ▶ cambian de personaje (Valerius y Lyra solo tienen su habilidad base; lo demás sale como «Pronto»).
  «Restablecer habilidades» = GRATIS por ahora (el usuario lo decidió; quizá penalización más adelante).
  Al llegar al Nv 5 sin elegir sale un aviso (`skCheck`) y la pestaña brilla.
  La habilidad usa la animación del ataque normal (`basicAttack(26,done,hsk)`) con otro color y aplica el estado al enemigo (`applyFoeSkill`).
  Estados del ENEMIGO: `FB` = sangrados (cada uno {t turnos, d daño}; dura 3, daño 0,5× golpe, se acumula hasta 4; mientras hay algún sangrado el enemigo tiene «heridas graves»: cura un 30 % menos (`GRAVE`)) y `FP` = turnos de veneno (5; 3% de la vida máxima por turno, mitad en jefes/Valerius; ataque enemigo −10% en `eAtk`).
  Se aplican al empezar cada turno del enemigo (`foeDots`), se reinician en `spawn()` y se guardan en `fightSave`.
  Números de equilibrio sin afinar con simulaciones.
- ESPADA SÍSMICA (Valerius, nodo «quake» de su red, `src/js/sismo.js`): salta, clava la espada y un terremoto golpea a TODOS los enemigos terrestres vivos (`groundFoes()`; `foeAir(e)`: los voladores —murciélago y alfa, o `fly` en `EN`— no lo sienten).
  Daño por enemigo = ataque normal × `QKM`=2,5 (con su defensa) y la barra de turno de cada golpeado retrocede `QKS`=.4. Solo se puede lanzar con 2 o más terrestres vivos (`quakeOk`); en solitario el menú la deshabilita y, si la orden ya estaba puesta, se devuelve la barra y hace un ataque normal.
  COSTE: 3 segmentos (`skCost`=1,5, como Revivir: hace falta un nodo de barra, `trNeed`; `auCan` exige `ybMax>=1,5`). El automático «Inteligente», con 2+ terrestres y la habilidad equipada, ESPERA a los 3 segmentos y la lanza; si no, sigue con el Ataque final.
  Animación (2,35 s; el simulador usa `dur=2.35`): carga 600 ms con aura y temblor (`skCharge`), salto recto, golpe seco con polvo y anillos, grietas hasta cada enemigo (`skGash`), temblor largo de la arena, y cada terrestre (el más cercano primero) recibe rocas, polvo, salto y daño. Sin dibujo propio de «espada clavada» (usa las poses de ataque de Valerius).
  Sin afinar con el simulador: `QKM` y el nodo son provisionales (el plan del simulador no la compra).
- ANIMACIÓN DE SOMBRAS (`shadowGo`, 1,7 s; el simulador usa `dur=1.7`): 0-320 ms Kuro se agacha, se oscurece y tiembla con una mancha de sombra bajo los pies; 320 humo + la arena se oscurece (~1 s); estela de humo hasta el enemigo; 560 primer tajo medio (sin número, temblor suave); pausa; 740 segundo tajo fuerte (aquí va el daño, temblor grande, vibración); contra voladores, destello violeta, el enemigo se hunde y sale «🌑 ×2»; 1000 la sombra se disipa hacia arriba; 1250 Kuro reaparece.
- SOMBRAS (Kuro, 3 puntos): daño ×`SHDM`=3 (×`SHFLY`=2 más contra voladores, ×6 en total: murciélago y murciélago alfa; ARREGLO: antes la constante se llamaba `SHM`, igual que el Escudo de luz (`SHM`=.7); como la del escudo se ejecuta después, Sombras hacía ×0,7 en vez de ×1,8; lo destapó `tools/equilibrio/comprobar.js`) del ataque que IGNORA la defensa del enemigo (no pasa por `foeRed`), gasta la barra amarilla entera (2 segmentos). Tajo sangrante y Estocada venenosa gastan solo 1 segmento (`skCost`).
  Animación solo con código (`shadowGo`): Kuro se esfuma en humo oscuro (opacidad a 0 de 200 a 900 ms), un rastro de sombra cruza hasta el enemigo, dos tajos cruzados y Kuro reaparece en su sitio.
  Números sin simular.
- ANIMACIÓN DE LAS HABILIDADES DEL PROTAGONISTA: `leonRun(...,o)` con `o={pre,col,hue,k}`: antes de correr se queda `pre`=620 ms CARGANDO en la pose de espada en alto (`atkF(2)`) con temblor,
  aura de color (`skAura`), anillos que se cierran en los pies (`skRing`) y motas/burbujas (`skDrops`);
  luego corre con estela de color (`ghost(el,col)`), y en los fotogramas 3-4 se superpone una copia del sprite con `hue-rotate` recortada (`clip-path`) para teñir SOLO el arco azul del tajo (no la cara).
  Impactos propios en `skHit` (llamado desde `impact` con kind `skb`/`skv`): sangrado = dos tajos cruzados + gotas que caen; veneno = tajos finos + burbujas + nube.
  Sin destello plano rojo (al usuario no le gustaba).
  No hay golpe crítico en habilidades.
- REVIVIR (Lyra, pedido del usuario): `LSK.rev`, en la red de Lyra ocupa el hueco que era «Próximamente 4» (`"6_7"`, vuelta 7, junto a los nodos de barra; coste 6 puntos).
  Gasta 3 SEGMENTOS (1,5 barras, `skCost`).
  NO SE PUEDE DESBLOQUEAR hasta tener algún nodo de barra amarilla (`trNeed` en `trCan`; la tarjeta del nodo dice qué falta; el botón del combate sigue bloqueado como red de seguridad si se reinicia el árbol; pedido del usuario).
  SOLO UNA VEZ POR COMBATE (`REVU`; se limpia en `spawn()` y al borrar la partida; se guarda con la pelea en `rv`).
  Devuelve a la vida a TODOS los caídos con la vida COMPLETA (`revive()`, animación dorada con el pose de bendición de Lyra); a los vivos no les hace nada.
  `revCan`: Lyra viva, no usada y alguien caído.
  Si estaba en cola y al llegar su turno ya no se puede, no gasta barra y hace el ataque normal.
  Automático «Inteligente»: la usa antes que nada si alguien ha caído y la barra ya tiene 3 segmentos; en «Mis prioridades» sale en la lista de habilidades.
  Sin simular (el simulador solo tiene el hueco en `tree.js`).
- BENDICIÓN DE LYRA: turnos INDIVIDUALES.
  `BF[id]` = turnos que le quedan a cada personaje (baja 1 al terminar el turno de ESE personaje), `BUFT=3`, `bless()` la aplica a todos los vivos (Lyra +1 porque su propio turno de lanzarla ya descuenta uno), `bm(id)` = multiplicador ×1.3.
- PROVOCAR (Lyra; pedido del usuario): durante `PRT`=2 turnos del enemigo sus ataques van contra Lyra y ella recibe un 30 % menos de daño (`PRRED`=.7, valor intermedio ajustable; el usuario rechazó un 40 % porque ya tiene mucha más vida).
  COSTE: 1 segmento (media barra, `skCost`); se eligió abaratarla (y no alargarla) para poder usarla más a menudo y a la vez la Bendición;
  duración sigue en 2 turnos (si aún se queda corta, subir `PRT` a 3).
  Se desbloquea en la red de Lyra (ver `docs/combate/redes.md`) y no sustituye a la Bendición: en el menú de combate se elige dentro de «Habilidades» (`CQ.s="prov"`).
  `PROV` = turnos que quedan (se guarda en `fightSave` como `pv`), `PVA` = turno enemigo provocado;
  los ataques en área (Caída del cielo, ataque final de Valerius) siguen dando a todos, pero Lyra recibe menos.
  Se quita al caer Lyra o al cambiar de enemigo.
  El automático la usa según el modo elegido (ver «MODO AUTOMÁTICO»).
  Efecto: salto, pose de apuntar, onda dorada y polvo, el enemigo se tiñe de rojo con «❗», y mientras dura sale como un estado bueno más: cuadradito 🛡️ de borde naranja con los turnos que quedan, en la fila de estados.
  Números sin simular.
- GOLPE QUEBRANTADOR (Valerius; elegido por el usuario entre 4 ideas que le propuse: Tajo en cruz, Guardia de acero, Golpe quebrantador y Grito de guerra):
  dos cortes violeta en X (`crossCut`, `xCut`; el icono es el de «Tajo en cruz», `ic("cross")`, y esa fue la condición del usuario: usar ese icono y esa animación) que hacen `XRM`=1,5 veces el daño de su ataque normal (mitad y mitad) y ROMPEN la defensa del enemigo:
  `BRK` = turnos del enemigo que quedan (`BRT`=3, baja 1 al empezar cada turno enemigo, se reinicia en `spawn`, se guarda en el combate guardado como `bk`);
  mientras `BRK>0`, `foeRed` calcula la reducción con la defensa del enemigo × `1-BRKD` (BRKD=0,75: su defensa BAJA un 75 %, p. ej. un jefe del 17 % queda en ≈5 %), y TODO el equipo hace más daño directo (no afecta a sangrado ni veneno).
  Un PORCENTAJE alto (75 %, o 65 %) para que hoy sea una ayuda pequeña (la defensa enemiga actual es baja: ≈5 % normales, ≈17 % jefes) y en el futuro, con jefes de mucha más defensa, sea una ayuda grande.
  COSTE: solo 1 segmento (media barra, `IBAR`) en vez de la entera (`skCost(id,s)`; lo usan `qReady`, el reparto de turno, el automático —que solo lanza si llega al coste— y el menú, que muestra 1 segmento).
  CARGA PREVIA (pedida por el usuario, como las habilidades de Kuro): `P`=560 ms quieto con aura violeta, anillos hacia dentro, brasas, temblor y brillo (`skCharge`, que ahora admite el nombre de la habilidad) ANTES de ir hacia el enemigo;
  el resto de tiempos van +`P`.
  Se desbloquea en la red de Valerius.
  No sale si el enemigo muere con el primer corte (no hay nada que romper).
  El automático «Inteligente» lo usa contra jefes (o enemigos con defensa >10 %) si `BRK<=0`; en «Mis prioridades» (`auCan(id,"cross")` exige `BRK<=0`) o a mano también.
  Estado visible en el enemigo: 💢 con los turnos (emoji provisional).
  Números a ojo, sin simulador.
- ETIQUETAS DE SEGMENTOS (pedido del usuario): cada habilidad, magia y objeto muestra SU coste en segmentos de barra amarilla (`segTag(n)`, ahora dibuja de 1 a 4 casillas; habrá habilidades de 3 y 4 segmentos cuando la barra crezca).
  Los botones de grupo «Habilidades» y «Magia» del menú de combate YA NO llevan etiqueta; «Objeto» sí lleva 1, porque todos los objetos cuestan siempre 1.
  El coste de una habilidad es `skCost(id,s)*2` segmentos (`skCost` va en unidades de barra: 1 = barra entera = 2 segmentos).
- SUBMENÚ «HABILIDADES» (pedido del usuario; `cmdStep===4` en `renderCmd`): el menú de combate tiene Habilidades / Objeto / Magia.
  Dentro de Habilidades hay SIEMPRE dos huecos: la primera (Kuro antes del Nv 5 o sin elegir: candado con la explicación) y la segunda (Lyra: Provocar, o «🔒 Provocar · Nivel 10»; Kuro y Valerius: sus habilidades equipadas de la red, o «🔒 Equipa/Desbloquea una habilidad»).
  Al diseñar una habilidad nueva, rellenar su hueco.
- MODO AUTOMÁTICO POR PERSONAJE (pedido del usuario; `S.au[id]={m,r}`, `auPick`): en Personajes → Habilidades, apartado «🤖 Automático» (`autoBlock`).
  «Inteligente» (por defecto): decide la IA de `src/js/auto_ia.js` (`iaSkill`); reglas en `docs/combate/auto_ia.md`.
  «Mis prioridades»: hasta `AUMAX`=5 reglas «Si… (`AUC`) → Lanza (habilidad o Guardar la barra)», con ▲ ▼ ✕;
  se miran de arriba abajo y manda la primera que se cumple y se puede usar;
  si ninguna, guarda la barra.
- LUZ SANADORA (Lyra, pedido del usuario): `LSK.heal`, código en `src/js/lyra_cura.js`; en su red ocupa el hueco `"3_4"` (18 puntos con el camino).
  Gasta 1 segmento (`skCost`=`IBAR`, como Provocar). Al lanzarla `LYH`=`LYHT`+1 (el turno del lanzamiento cuenta; se descuenta en `done` de Lyra): dura 2 turnos suyos. Al lanzarla también cura una vez `lyHeal()` (ya x `LYHM`) a cada aliado vivo, en ese mismo turno (también en la Arena, `arena_sim.js`).
  Mientras dura: `lyHeal()` (su cura básica) x `LYHM`(3) = más o menos el 50 % de la vida de cada aliado en los 3 turnos (la cura base ronda el 6 % de la vida por turno);
  magia Cura (`magias.js`) de CUALQUIER aliado x `LYHP`(1,4) vía `lhPot()`; pociones y ultrapociones (`useItem`, `pall`) curan a TODOS los aliados vivos con su % normal (sin extra). No se puede relanzar mientras dura (`auCan`).
  Automático: la lanza si algún aliado baja del 60 % (`auPick`, antes que Bendición). Se guarda con la pelea (`lh`). Insignia 💖 en los aliados (`stOf`).
  PENDIENTE: el simulador (`tools/equilibrio`) aún no la usa; icono propio `lyheal` (💖 provisional, apuntado en `docs/arte/iconos.md`).
- OBJETOS AUTOMÁTICOS (`src/js/auto_objetos.js`, `S.aui[k]={on,t,r}`): en Personajes → Habilidades, apartado «🎒 Objetos automáticos» (`auiBlock`), común a todos los personajes.
  Por objeto: interruptor Sí/No, umbral de vida (Poción 40 %, Ultra poción 25 %, Elixir: media del equipo 30 %) y «Guardar al menos N» en la mochila.
  Antídoto: aliado envenenado. Panacea: 2+ aliados con estado malo. Pluma de fénix: aliado caído (no si Lyra puede revivir).
  Solo Poción viene activada por defecto. `auItem()` se mira en `combate.js` ANTES que `auPick`, con la barra llena del actor (gasta `IBAR` como un objeto a mano) y solo si `autoOk()`.
- MAGIAS AUTOMÁTICAS (`src/js/auto_magias.js`, `S.aum[m]={on,c}`): apartado «✨ Magias automáticas» (`aumBlock`), debajo de los objetos. Todo apagado por defecto.
  Cura (si alguien baja del 40/50/60 %), Escudo de luz, Hielo y Prisa (siempre que no estén puestos, o solo contra jefes), Relámpago (siempre, solo jefes, o enemigo con más del 50 %).
  Reflejos y Foco NO (son manuales: aro y crítico). La lanza quien tenga la gema (`magics(id)`) con barra suficiente (`mgBar`); `auMagic(id)` va en `combate.js` tras los objetos y antes que `auPick`.
  Lyra no lanza magia automática si puede revivir (`auCan(25,"rev")`).
- CONDICIONES DE «MIS PRIORIDADES» (`AUC` en `pestanas.js`, evaluadas en `auCond`): vida de compañeros / propia / del enemigo, jefe, barra llena (`full`), compañero envenenado (`psn`) o aturdido/atrapado (`stn`),
  compañero caído (`down`), solo un compañero vivo (`alone`), sin Escudo de luz (`nosh`), sin Provocar (`nopv`), sin Luz sanadora (`nolh`), 2+ enemigos (`manyf`), un solo enemigo (`lastf`), enemigo sin veneno (`nofp`).
- IA «INTELIGENTE» de habilidades, objetos y magias: `docs/combate/auto_ia.md`.
