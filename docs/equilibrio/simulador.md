# Simulador de equilibrio (`tools/equilibrio`)

Instrucciones de uso: `tools/equilibrio/LEEME.md`. ANTES DE LANZARLO: `simulador_rapido.md`. Otras notas del tema: `objetivos.md`, `dificultad.md`, `economia.md`, `magias.md`, `resultados.md`, `pendiente_equilibrio.md`.

## Qué es
- Copia en Node de las FÓRMULAS del juego: `core.js` (combate), `prog.js` (equipo, mascotas, misiones, farmeo), `tree.js` (las 3 redes de habilidades), `play.js` (jugador «normal»: 4 sesiones de 20 min al día, 60 % de críticos), `afkfn.js` (= `afkRate`).
- NO se copian números ni tablas: `core.js`, `prog.js` y `tree.js` los leen del `src/js/` real (vía `datos.js` + `juego.js`). Cambiar solo un número o una tabla del juego no obliga a tocar el simulador.
- Cambiar una FÓRMULA o regla: copiarla al simulador en el mismo momento y pasar `node tools/equilibrio/comprobar.js` (debe decir OK).
- El estudio completo (muchas partidas, informe, propuestas) se hace SOLO si lo pide el usuario o acepta la propuesta. Cambios sin números (dibujos, animaciones, textos, menús) no necesitan simulador.
- Sin Node (PC del usuario): se puede ejecutar en el navegador juntando `tools/equilibrio/*.js` en un Web Worker temporal dentro de `src/_sim/` (borrar al terminar).

## Herramientas
- `comprobar.js`: carga el `src/js/` REAL (`juego.js`, DOM falso) y compara más de 2.800 cosas (números, enemigos de las etapas 1-60, estadísticas con y sin árbol, tablas de botín/recetas/piezas/mascotas/Orin, precios, límites, ryo, redes, grupos, `grpOf`, `grpEq`, `grpR`, rasgos de cada enemigo de grupo, `JB`). Dice OK o lista cada diferencia.
- `estudio.js` (informe por tramos; p. ej. `estudio.js 40 30` = 40 jugadores hasta la 30), `real.js` + `cmpreal.js` (el `src/js/` real peleando con reloj virtual, sin críticos ni objetos), `manual.js` (cuánto pesa jugar a mano), `economia.js` (coste de subir equipo frente a lo que se gana al día).
- `escalera.js` + `objetivo_equipo.js` (equipo objetivo por etapa del Clan: medir, calibrar `CLK`, calcular poder; ver `escalera_equipo.md`), `escenario.js` (equipo completo de una rareza y nivel para los tres, niveles fijos, árbol gastado: mide etapas sueltas y tramos), `orin30.js` (jefe 30 con las piezas de Orin), `calib.js` (calibrado del poder recomendado), `recal.js` (recalibrar `PWREC`), `porjefe.js` (un jefe suelto), `magias.js` (ver `magias.md`), `b2.js`.
- Parámetros de prueba en `core.js`: `early`, `hHp` (vida del curandero; 1.1 = juego), `midA`/`midH`, `lateA`/`lateH` (1 = juego), `P.noGrp:true` (apaga los grupos), `P.UPG`/`P.UPGB` (precios de subir piezas), `opt.idle` (sin habilidades), `opt.vCross`, `opt.curaAt`, `opt.lyraAuto`.
- El combate del simulador es fiel: con los mismos personajes, el juego real y el simulador difieren 0-7 puntos en la etapa 41 (el real algo más duro). `cmpreal.js`: etapa 23 45 % real / 50 % sim; etapas 13 y 29 0 % en los dos.

## Qué modela
- Combate: barras de turno que siguen llenándose mientras otro actúa; habilidades equipadas (máx. 4) con lo que lanzaría el automático «Inteligente» (`autoSkill`: `auPick`/`kKey`/`vKey`/`lKey`); las habilidades RESTAN su coste de la barra, que llega hasta `ybMax`; el elixir la llena entera.
- Habilidades: Tajo sangrante, Estocada venenosa (jefe: veneno, Sombras, sangrado; normal: sangrado, Sombras, veneno), Espada sísmica (Valerius, `P.QKM`/`P.QKS`, a cada terrestre; el plan `PLAN` no la compra), Sombras (×`P.SHDM`=3, ×`P.SHFLY`=2 más a voladores, ignora la defensa), Ataque final, Golpe quebrantador (Valerius 1,5×, baja un 75 % la defensa `BRK` 3 turnos enemigos), Bendición, Provocar (media barra; −30 % de daño `PRRED`; 2 turnos enemigos; Lyra lo usa salvo `opt.lyraAuto="prov"`).
- Cura de Lyra fija: `P.LYK` (ataque × .55 × sanación), en `core.js`, `afkfn.js` y `prog.js`. Magia CURA (`curaK`=.45 = `MGCURA`): el jugador simulado la lanza al bajar alguien del 55 % de vida (`opt.curaAt`), antes que pociones (salen bajo el 30 %), salvo alguien bajo el 15 % con poción ultra; cura al más herido. El 55 % es decisión propia, ajustable.
- Redes de habilidades (`tree.js`): copia fiel de `TRCFG`, `trBuild`, costes y `TRSTAT`. El jugador simulado gasta 2 puntos por nivel: primero las habilidades por orden (`P.treePlan`; Kuro: Tajo sangrante, Estocada venenosa, Sombras; Valerius: Ataque final, Golpe quebrantador; Lyra: Bendición, Provocar), luego nodos pequeños de estadísticas con pesos. `st()` suma el árbol.
- Equipo: reparto entre Kuro, Valerius y Lyra, con bastones y la stat Sanación (`docs/equipo/por_personaje.md`). Gemas como el juego (fusión 15 % rara Prisa/Reflejos, si no común Escudo/Relámpago/Hielo/Foco), 2 huecos por personaje (`gemEquip`: las mejores primero, Kuro → Valerius → Lyra). Piedras y ryo de subir piezas; límites diarios de botín y de compra (`ITLIM`); precio por la etapa más lejana; fundir 50 Acero del Clan en 1 Sello (`fuseFor`); venta de materiales sobrantes a Daren con tope 20.000 ryo/día (`sellSurplus`, `MATP`).
- Mascotas: `prog.js` (`PETS` con `p` códigos y `w` pesos, `petRecalc`) y `core.js` (`st()` aplica defensa, velocidad y crítico de la pasiva; sangrado/veneno ×`petB.t`). Elige sola, prefiriendo las de ataque; no puede equiparse otra a propósito.
- Grupos y rasgos (`core.js`): `GRPS`/`grpOf`, `GRPH`/`GRPA`/`GRPR`/`GRPD`, `foeGroup(n)`; los 9 rasgos de `docs/combate/rasgos.md` (División del Limo, Compañerismo del Recluta y Camuflaje del Shinobi incluidos; Cazador, Coraza 30 %, Chupasangre 50 %, Veneno fuerte ×1,5, Telaraña 2 turnos a la mitad, Furia ×1,5 daño y ×1,25 velocidad bajo el 50 %); `C.fight` pelea con LISTA de enemigos (barras escalonadas −.3/−.6, objetivo automático murciélago > jabalí > menos vida, estados por enemigo). Premios: ryo y experiencia ×`GRPR`, materiales ×`GRPD` por enemigo, items/piezas ×`GRPR/n`, mascota una victoria por enemigo (`play.js doFight`). Venenosos en normales: solo serpiente (k7) y Fantasma (k4). Quita la Telaraña con Panacea.
- AFK: `afkfn.js` usa `fight` de `core.js` (como `afk_sim.js` del juego) y `offline` reparte premios ×`GRPR` y materiales de cada enemigo (`docs/progresion/afk.md`).
- Jefes: los de `CLJ` en el Clan (35, 40, 45, 50, 60) (`bossAt`/`cpAt` en `core.js` y `prog.js cp()`; `cpAt` incluye las etapas de Orin 8, 12, 16 y 25 leídas de `CPORIN`; etapas y jefes `CLN`/`CLJ` leídos del juego), `bossAtkN`, jefe 30 = Bestia invocada.
- Taller: `prog.js crafting` no hace nada hasta `G.npc` (el taller abre en el Clan Musashi).
- Farmeo: `JB` copiado y vigilado por `comprobar.js`. Botín del Jabalí alfa incluido.

## El jugador simulado
- Invoca nada más ganar un jefe. Usa habilidades a mano en etapas nuevas (como si jugara atento); el bloqueo del automático no le afecta.
- Equipo medio por etapa (40 jugadores): 11: 2 piezas (Orin, blancas) · 21: 6 · 30: 10 (4 blancas, 4 verdes, 2 azules, nv 18; +20 % atq/vida) · 41: 10 (nv 26; +16 % atq, +21 % vida) · 50: 10 (nv 28; 0,5 moradas y 0,6 legendarias; +42 % atq, +34 % vida). Mascota: pasiva +7 a +19 %.
- Farmeo: `farmPlan` elige la receta que antes se completa (kills esperadas; botín de jefe ÷40) y `farmStage` prefiere etapas normales. Combate activo suelta botín de jefe. Farmea a propósito (`play.js PL.farm`, `PL.powGate`=.8; `prog.js farmPlan`/`farmStage`; `wantRecipes` mira a los 3): desde la 30, si su poder de equipo no llega al 80 % del recomendado de la etapa siguiente, va a la etapa superada más alta que suelta el material que falta para la mejor receta y deja el AFK allí si aguanta. Fuera de eso solo mina entre sesiones y repite etapa tras caer 2 veces.
- Reparte mal las piezas de Orin (casi todas a Kuro): queda por debajo del escenario ideal de `orin30.js`.

## Jugador simulado: arreglos 2026-12-06
- Sube el nivel de las piezas recalculando su stat fija (antes la dejaba vieja: sus piezas valían menos de la mitad y se atascaba en la 42-45).
- Amplía el almacén del farmeo (`farmUp`) y elige talar o minar según el noble que le falta (Ébano/Cerezo/Platino); antes casi nunca talaba.
- En el farmeo retrocede de etapa solo tras 3 derrotas seguidas.

## NO modelado
- Combate manual (órdenes a mano) salvo `vCross`; tienda de Orin; incursiones; magias comunes en el jugador normal salvo lo de `magias.md`.
