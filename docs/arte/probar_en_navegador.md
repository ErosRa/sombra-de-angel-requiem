# Arte: probar un enemigo en el navegador

Léelo antes de probar un enemigo con Playwright (pantallas que bloquean).

## PROBAR UN ENEMIGO EN EL NAVEGADOR SIN QUE TE BLOQUEEN PANTALLAS (orden del usuario: «siempre pones que te bloquea alguna pantalla, déjalo escrito»)
Al probar con Playwright se atraviesan, por este orden: (1) «Toca para empezar» (clic en el centro), (2) menú Comenzar/Continuar (con partida guardada sale «Continuar» y debajo «Nueva partida» y «Cargar partida»),
(3) la ventana «¿Cómo se llama tu protagonista?» si falta `hero`, y (4) los tutoriales forzados (carta del protagonista, esquiva perfecta con tiempo ralentizado, etc.), que tapan la arena.
NO ir descubriéndolos uno a uno: usar `tools/probar_combate.js <etapa> [carpeta]`, que ya mete una partida con `hero:"Kuro"` y TODAS las banderas `S.tutXxx` a 2 (las saca de `src/js/`, así que sigue valiendo si se crean tutoriales nuevos),
pulsa los dos clics y apunta cada pose y posición del enemigo mientras ataca (más capturas `h0..h13.png` de la arena a 420 px).
Servidor: `python3 -m http.server 8080 -d src &`; ejecutar con `NODE_PATH=$(npm root -g) node tools/probar_combate.js 31 /ruta/scratchpad`.
El protagonista pierde casi siempre (nivel bajo): da igual, el enemigo sigue atacando y se ve la animación.
Si algún día cambian los clics de entrada (otra pantalla de inicio), corregir el script y esta nota.
- OTRO BLOQUEO (pedido del usuario: «apunta que sale el tutorial para que no te salga y gastes menos»): en etapas con rasgos o grupos sale un CARTEL que para el combate («Chupasangre», «Marcar presa»…; `trIntro`, guardado en `S.trSeen`).
  Se salta metiendo en la partida de prueba `trSeen:{prey:1,caza:1,coraza:1,chupa:1,veneno:1,tela:1,furia:1}` (ya lo hace `tools/probar_combate.js`).
  Si pruebas con un script propio, ponlo.
  Además, con el protagonista a nivel 1 muere en etapas altas (p. ej. la 15) y vuelve al punto de control: probar las muertes en etapas 2–3, o en grupos desde la 8 con paciencia.
