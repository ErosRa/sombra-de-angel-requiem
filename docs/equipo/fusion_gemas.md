# Equipo: fusión de gemas (Plus y Plus Plus) y Gema del olvido

Archivos: `src/js/fusion_gemas.js` (tablas y lógica), textos en `FUS_Q` (`src/textos.js`). Léelo al tocar la fusión, las gemas con nivel, la misión de Daren o la Esencia.
- Cada gema de `S.gems` puede llevar `l` (0 base, 1 Plus, 2 Plus Plus; sin `l` = 0). `gName(g)` da el nombre con «+» o «++».
- Efectos por nivel (arrays `FG_*`, `mgLv(id,magia)` = nivel de la mejor gema equipada del personaje; `castMagicFx` los usa; el Escudo guarda su multiplicador en `SHMV`):
  Cura 45/60/80 % · Escudo −30/−40/−50 % daño y 20/25/30 s · Relámpago ×6/8/11 · Hielo 12/16/20 s · Foco 3/4/5 turnos · Prisa 30/40/50 s · Reflejos 3/4/6 esquivas.
- Fusión (Personajes → Magias → «🔗 Fusión», `fgBlock`, tarjeta `fzOpen`/`fzGo`): dos gemas IGUALES, del MISMO nivel y SIN equipar. Éxito `FG_P`=50 %. Si falla: base → se rompe 1; Plus → se rompen las 2. Aviso en la tarjeta.
- Esencia de fusión (material `esencia_fusion`): +10 % de éxito cada una, hasta `FG_ESSN`=2 por intento (máx. 70 %). Se consume siempre. Se fabrica en el Taller de Orin (1 Colmillo del Jabalí alfa + 30 Escama + 30 Seda + 30 Garra de oso) y Daren da 1 al terminar su misión.
- Las gemas con nivel NO se pueden vender en el Mercado (el servidor no guarda el nivel).
- La Arena (PvP) y el simulador usan las magias SIN nivel (`mgLv` da 0 durante una repetición `ARR`).

## Misión de Daren y tutorial
- `S.fus`: 0 nada · 1 ofrecida · 2 aceptada · 3 entregada. Pasa a 1 sola (`fusTick`, desde `unlCheck`) la primera vez que hay dos gemas iguales (cualquier nivel); con Daren conocido (`S.npc`) se ilumina NPCs (`guide("fus")`, `fusShow`) y `tapHint` señala Hablar → 📜 Misión.
- Pide 1 **Gema del olvido** (material `gema_olvido`, sin magia, solo para la misión). Se hace con su RECETA (`S.rec.olvido`) y 25 esquirlas (`recUse`). La receta se consigue UNA sola vez (`S.olGot`): con probabilidad `OLV_P`=25 % entre las recetas que salen de los cofres de evento (`recPick`) o comprándola en el Taller de Orin (1 Colmillo del Lobo alfa + 60 Gel + 40 Piel de lobo + 20 Escama).
- Al entregarla (`fusQ`): ventana de Daren que avisa del riesgo, +1 Esencia y tutorial (`S.tutFus` 0/1/2; guía `fusg`: se ilumina Personajes → Magias y `tapHint` señala «Fusionar» y luego el botón de la tarjeta). Esa primera fusión sale SIEMPRE bien (100 %) y la tarjeta lo dice. `fusUnequip` deja libres las dos gemas del tutorial.
- La frase que dice Daren arriba al abrir la pestaña Misión cambia con `S.fus` (`fusLine`, textos `FUS_Q.l1`-`l4`): la 2 explica dónde conseguir la Gema del olvido. «Ya sabes forjar» solo sale si no hay misión de fusión.
- Pruebas: botón «🔗 Fusión: +3 Cura, esencias y Gema del olvido».
- Pendiente (`docs/pendientes.md` 29 y 30): niveles de magia en la Arena y venta de gemas Plus en el Mercado.
