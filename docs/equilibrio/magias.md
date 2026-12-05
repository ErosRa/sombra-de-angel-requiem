# Magias en el simulador

El simulador modela las magias comunes (`P.shT`, `SHM`, `RLM`, `iceT`, `ICEM`, `focN`/`focP`/`focCD`); las comunes gastan media barra y las raras la entera. Cura: ver `simulador.md`.

## `node magias.js [partidas]`
- Compara cada magia equipada SOLO en el protagonista contra no usar magia. Las comunes se vuelven a lanzar al acabar su efecto, Relámpago en cuanto hay media barra; la habilidad se usa con la barra llena.
- Resultado (2500 partidas; jefe 20 con equipo Nv19 / jefe 30 con Nv29): sin magia 32 % / 72 %; Escudo 54 / 83; Relámpago 41 / 77; Hielo 52 / 75; Foco 31 / 67 (con +100 de daño crítico: 34 / 70); Prisa 54 / 78; Reflejos 71 / 83.
- `RLM`=6 (a 9 ganaba +36 puntos: demasiado).
- Foco es el más flojo: con 3 turnos, 80 % de crítico y +100 de daño crítico queda a la par que no usarla (el aro cuesta 0,43 s por golpe y solo se acierta el 60 %). Si se quiere que compense, subir `FOC_CD` (a +150 sube ~3 puntos).
