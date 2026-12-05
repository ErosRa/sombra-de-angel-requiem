# Menú Pruebas (depuración)

Atajos de depuración; no forman parte de la progresión. Se ve solo en localhost o con cuenta `staff` (`devOk()`). Otras notas: `menu.md`.

- Atajos: Valerius, personajes, menús (desbloquear/bloquear todos), «Tutoriales guiados» (probar cada guía), etapas, recursos, materiales/gemas/objetos y combate.
- Barra fija arriba (`#tst`, se actualiza cada 0,4 s): etapa actual y mejor, oro, cristales, piezas y niveles. Etapa −10/+10, ir a un número (`#sn`+`#sgo`) o a la mejor etapa. «Subir a todos al nivel máximo» y «Bajar a todos al nivel 1». Bajo «+1 / −1 nivel», una línea (`#tlv`) con el nivel actual de cada personaje; el registro también lo dice tras cada pulsación.
- Sección «Oficios (farmeo)»: elegir Talar o Minar y un nivel de oficio (1 a `FLMAX`=15) y ponérselo al protagonista, que es el único que farmea (`#tfj`, `#tfl`, `#tfg`).
- Sección «Habilidades»: «Rellenar el árbol de todos según su nivel» (`tAuto`): reinicia la red de cada personaje, desbloquea primero las habilidades reales (la más barata de alcanzar primero, se equipan hasta 4) y gasta los puntos sobrantes en nodos pequeños con prioridad por personaje (`TPRI`: Kuro ataque, daño crítico, prob. crítico, velocidad, vida, defensa; Valerius ataque, vida, defensa…; Lyra ataque, vida, defensa…), buscando el camino más corto hasta el nodo.
- Sección «Equipo»: botones de SET COMPLETO por rareza (verde, azul, morado, legendario) al nivel mínimo o máximo de la rareza (`RLV`): 1 pieza de cada hueco (2 anillos, katana y bastón), tomando en cada hueco la plantilla de esa rareza con más nivel. Desplegable para UNA pieza concreta (+ nivel mín/máx) y «Vaciar Mochila y equipo». `rollPiece(t,lv)` admite nivel.
- Sección Combate: botón «🃏 Ver el tutorial de la carta» (`#tcard`), para verlo sin empezar partida nueva.
