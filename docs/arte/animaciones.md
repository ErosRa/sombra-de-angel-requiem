# Arte: cómo le gustan las animaciones y receta

Léelo ANTES de proponer o hacer una animación o efecto nuevo.

## Cómo le gustan las animaciones (aprendido con Valerius)
Resultado probado y aprobado en móvil: el ataque final de Valerius (`ult()`).
Tomarlo como referencia de calidad para cualquier animación nueva.
- **Sensación de peso y de suelo.** Los personajes pisan el suelo: sombra bajo los pies, polvo al arrancar/frenar, tamaño según profundidad, nada de balanceo ni de flotar en reposo.
  Si un personaje flota de verdad (como en el ataque final), que se note por qué: círculo de luz en el suelo, onda, motas que suben.
- **Anticipación antes de actuar.** Primero se prepara y se ve un instante (agacharse, cargar, elevarse en vertical, quedarse flotando un momento muy breve) y SOLO después se lanza.
  Nada de moverse en dos direcciones a la vez.
- **Movimientos limpios.** El lanzamiento va RECTO (sin arcos).
  El rastro/estela solo al ir hacia delante, nunca al volver.
- **Cada impacto tiene que sentirse.** Un golpe = daño con número flotante + destello + temblor de pantalla (+ vibración en móvil) + anillo + chispas + el enemigo empujado hacia atrás.
  Si hay 2 golpes, el primero es un choque medio y el segundo es más fuerte (distinto, no igual).
  El primer golpe nunca mata; el cartel de victoria espera a que acabe el efecto.
- **Colores coherentes.** Los efectos de Valerius son violeta y blanco (algo de dorado en los arcos).
- **Hojas de efectos sobre NEGRO (ejemplo: hielo):** se guarda la hoja original en `Efectos/`, se recorta cada pieza y se pasa a PNG con transparencia (alfa = canal más claro, color dividido por él), borrando los trozos de piezas vecinas que se cuelen;
  luego se enlaza desde una tabla de `sprites.js` (`FXI`).
  Así no hace falta `mix-blend-mode`.
- **Imágenes de IA (Gemini).** Personajes sobre fondo BLANCO liso, separados entre sí, sin efectos de luz;
  efectos de luz sobre fondo NEGRO (se mezclan con `mix-blend-mode:screen`).
  Dar prompts cortos y copiables; pedir siempre mirar a la derecha y mismo tamaño/pies a la misma altura.
  Antes de implementar una hoja nueva, decirle con sinceridad si sirve y qué falla (dibujos repetidos, fondo, etc.).
- **Sus decisiones ya tomadas:** quitar lo viejo del todo cuando algo nuevo lo sustituye (código e imágenes);
  los enemigos pueden seguir balanceándose; ideas pendientes: tinte de color del suelo en los pies, que Lyra respire suave.

## RECETA PARA ANIMACIONES NUEVAS: efectos y feedback, no solo fotogramas (orden del usuario)
El usuario quiere que en cada enemigo/jefe nuevo se piense en EFECTOS y en el FEEDBACK del combate, «cosas chulas»;
no basta con poner los fotogramas del reposo y del ataque.
Referencias que le gustan (tomarlas como ejemplo de calidad): (1) la BESTIA INVOCADA (esta receta, «ha quedado bastante bien»), (2) las animaciones de las HABILIDADES de Kaikias,
el protagonista (`docs/combate/habilidades.md`, «ANIMACIÓN DE LAS HABILIDADES DEL PROTAGONISTA»: `leonRun` con `pre`=620 ms cargando con temblor, aura de color `skAura`, anillos `skRing`, motas/burbujas `skDrops`, estela `ghost`, impactos propios `skHit`: tajos cruzados + gotas / burbujas + nube),
y (3) el ataque final de Valerius (`ult()`; ver «Cómo le gustan las animaciones» más arriba).
«En general todas están bastante bien».
Lista de comprobación al hacer un enemigo (pensarla ANTES de pedir las imágenes y proponérsela al usuario).
OJO (aclaración del usuario): NO todos los enemigos tienen que llevar todo esto, ni en particular la carga con temblor;
cada enemigo debe tener SU propia personalidad y se eligen los efectos que le pegan (variar: unos cargan, otros saltan, embisten, escupen, pisan…).
Es un menú de ideas, no una obligación:
1. ANTICIPACIÓN (cada enemigo a su manera): que se vea que va a atacar.
  Ejemplos: pose de CARGA agachado ~0,7 s con TEMBLOR creciente (`EN.chg`, lo usa la Bestia, que es un jefe pesado);
  un salto atrás antes de lanzarse; el pecho que se hincha; el cuerpo que se encoge.
  Quieto mientras se prepara; avanza solo justo antes de pegar.
  Una preparación de 0,14 s no se ve.
2. GOLPE CON PESO: al impactar, algún feedback del color del enemigo (sacudida de la arena, anillo, destello, vibración del móvil: `EN.pow` lo da todo junto; se puede pedir más suave o distinto) y números de daño y aro de crítico en el CUERPO (`EN.cx`/`cy`).
  Un golpe = daño + destello + temblor + anillo (ver la receta de Valerius).
3. AURA / PRESENCIA para jefes: resplandor de color (violeta/rojo en la Bestia y el lobo alfa, filtro en `setFoe`), tamaño imponente (`EN.m`), cartel del nombre bien colocado (`lx`/`h`).
4. REPOSO LENTO Y ESTABLE: el cuerpo NO se balancea de lado a lado (alinear los dibujos por el centro del cuerpo con `--cuerpo-reposo 1`) y las poses van despacio (`EN.ts`);
  solo se mueven alas, cola, patas.
  Sin brinco en bucle.
5. PIEZAS ESPECIALES DEL ENEMIGO: si tiene un arma/cola/aliento/telaraña, que se vea la estela y las rayitas de velocidad (se pidieron en el dibujo de la lanza) y que el ataque alcance al aliado.
6. Elementos del juego sincronizados: el aro de la esquiva perfecta se cierra en el golpe de ESE enemigo (`EN.hit`), la distancia a la que frenan los aliados (`EN.r`).
7. EFECTOS DE MOVIMIENTO (idea del usuario,: «feedback de que ha saltado/arrancado hacia delante»; elegir los que le pegan al enemigo):
  se llaman ESTELA o RASTRO (en el código `ghost`/`trail`: copias semitransparentes de la imagen, teñidas de un color, que se quedan atrás en el camino y se desvanecen; no es lo mismo que fundir fotogramas en el mismo sitio, que MAREABA),
  NUBE DE POLVO al arrancar y al frenar (`dust(el,n)`, clase `.dst`), LÍNEAS DE VELOCIDAD (rayitas como las de la lanza de la Bestia),
  ARO O ONDA DE LUZ que acompaña el dash (el anillo/luz que sigue a Valerius: `skRing`, `lyRing`; con `hglow` el resplandor), DESTELLO de salida y de llegada, chispas (`sparks`) y sombra en el suelo.
  Referencia: el dash de Valerius y la carrera de Kaikias (`leonRun`: polvo + estela de color `ghost(el,col)` + `trail(el,t0,t1,col)` = una copia cada ~38 ms; rastro SOLO al ir hacia delante, nunca al volver).
  PENDIENTE TÉCNICO: `ghost(el,col)` está escrito para los ALIADOS (busca `img.vp,img.vx` y usa la capa `#ghl`, detrás de los aliados);
  para un enemigo hay que adaptarlo (copiar la imagen `foe` en su posición con su `data-sp`, ver `ghostSp(sp)`), y poner la capa por detrás del enemigo.
8. QUE NO SE PASE DEL ALIADO (arreglo del, hay que aplicarlo SIEMPRE en enemigos con salto, embestida o picado): en el móvil la arena es más estrecha (~366 px frente a 560) y los enemigos grandes empiezan más a la izquierda;
  con un avance `dx` fijo el lobo alfa se pasaba de largo y se salía por el borde izquierdo, quedando «cortado» por la pared.
  Solución: poner `fit`:20 en el `EN` del enemigo (`fitDx()` en game.js): el avance se limita a llegar como mucho al centro del aliado menos `fit` px (mínimo 30), calculado en el momento del ataque.
  Lo llevan lobo, lobo alfa, jabalí, jabalí alfa, araña y murciélago; el oso, la serpiente y la Bestia no (avanzan poco).
  Probar SIEMPRE en pantalla de móvil (420 px de ancho) con 2 aliados, además de en ancha.
9. LO QUE NO GUSTÓ (no repetir): fundir/mezclar fotogramas (marea), balanceo lateral en reposo, preparación que dura un parpadeo (no se ve), cartel del nombre fuera de la arena, aro de crítico fuera del cuerpo.
10. NO tocar el daño ni el equilibrio con estos efectos (son solo sensación); si se quiere más daño, simular (`docs/equilibrio/simulador.md`).
Ideas por enemigo (SOLO IDEAS, para proponérselas al usuario cuando toque, no están hechas; cada uno distinto, sin repetir la carga con temblor de la Bestia):
Araña: salta y escupe telaraña (hilos blancos que cruzan la arena y se pegan al aliado), se descuelga o da un brinco hacia atrás antes de lanzarse.
Oso: pisotón que levanta una onda de polvo/tierra por el suelo y hace temblar la arena, rugido de carga con el pecho hinchado.
Murciélago: pasada en picado con estela morada y ondas sonoras.
Serpiente: carga enroscándose y escupiendo gotas verdes, el mordisco deja burbujas de veneno (ya aplica veneno).
Recetario técnico de la Bestia (campos opcionales de `EN`, todos explicados en su sección más arriba): `t`/`hit`/`dur`/`dx` (tiempos), `chg` (carga con temblor),
`pow` (golpe potente), `ts` (velocidad del reposo), `m`/`ox`/`r` (tamaño y colocación), `cx`/`cy` (centro del cuerpo), `lx`/`h` (cartel).
Herramientas: `hoja_enemigo.py` (`--unir`, `--huecos`, `--cuerpo-reposo`, `--ancla ojo`, `--ojos`) y `componer_hoja.py`.
