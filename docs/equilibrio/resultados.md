# Resultados de los estudios (referencia)

Cifras medidas con el simulador. Ruido entre pruebas: ±8-10 puntos por etapa. Objetivos: `objetivos.md`.

## Estudio completo (30 jugadores normales, tras los cambios de rampa, piedras y recetas)
- % de ganar a la 1.ª en normales | jefe 1.ª→preparado | días reales: 1-10 90 % | 38→94 % | 0,8 · 11-20 88 % | 97→98 % | 1,0 · 21-30 81 % | 86→97 % | 1,6 · 31-40 74 % | 83→99 % | 3,0 · 41-50 92 % | 77→96 % | 4,0 (5,2 h activas, 0 atascados).
- Etapas sueltas: 6 76 %, 7 55 %, 31 70 %, 32-33 ~56 %.
- Jugador «menos experto» (críticos 30 %, sin magias): 90 · 87 · 82 · 72 · 89 %; llega a la 50 en 6,6 días (8,5 h activas).
- Hallazgos: en el Clan ganar depende casi solo de JUGAR A MANO (sin habilidades 0-1 %; jefe 50: 97 % con pociones, 5 % sin); los personajes van siempre al tope de nivel de la etapa (subir de nivel no cuesta nada); los compañeros van casi sin equipo.
- Economía del jugador normal: ≈1.160 victorias/día (ratos + AFK) ⇒ ≈139 piedras/día; ryo/día: 19k etapa 10, 41k etapa 20, 87k etapa 30, 187k etapa 40, 404k etapa 50.

## Con «el juego empieza en el 30» (10 jugadores, antes de las últimas rebajas)
- 1-10 92 % · 11-20 88 % · 21-30 89 % · 31-40 57 % (jefes 23 % → 81 % preparado) · 41-50 48 % (jefe 50 28 % → 42 %). Días: etapa 30 día 1,6 · 40 día 8,6 · 50 día ~25 (≈34 h activas). 0 atascados. Sin farmear a propósito llega a la 40 el día 11,6.
- En la 40 el protagonista lleva ~2,6 moradas; en la 50 ~3,5-5 legendarias y ~3-4 moradas, y los compañeros ~3 legendarias cada uno.

## Dificultad hasta la 30 (24 jugadores, valores definitivos y taller cerrado hasta el Clan)
- Normales 1-10 90 % · 11-20 87 % · 21-30 77 %; jefe 20 a la 1.ª 86 %; jefe 30 a la 1.ª 8 % y 85 % «preparado» (~0,4 días de intento y subir de nivel).

## Grupos y rasgos (40 jugadores hasta la 30, `estudio.js 40 30`)
| tramo | normales a la 1.ª sin grupos → con grupos | objetivo | solo etapas CON GRUPO |
|---|---|---|---|
| 1-10 | 90 % → 84 % | ≈ 90 % | 87 % → 72 % (8, 9) |
| 11-20 | 87 % → 73 % | ≈ 87 % | 83 % → 67 % (12-15, 17-19) |
| 21-30 | 85 % → 55 % | ≈ 77 % | 82 % → 44 % (22-25, 27-29) |
- Jefes a la 1.ª: 10 28 → 87 %, 20 63 → 99 %, 30 8 → 78 % (el jugador llega más tarde y más preparado: días 2,0 → 3,4 hasta la 30).
- Los rasgos suman más dureza que el ×1,3/×1,5 de la fórmula (Cazador mata al aliado flojo, veneno ×1,5, Chupasangre cura al grupo, Furia del Oso).
- Tras suavizar Cazador solo y las etapas 28-29: etapa 5 (lobo solo) 60 → 84-89 %; 28 25 → ~45 %; 29 9 → ~45 %; tramos 1-10 ≈ 88 %, 11-20 ≈ 72 %, 21-30 ≈ 62 %.

## Valerius y el equipo de 2
- Con `opt.idle` (sin habilidades, como en el juego) se cae en la etapa 3 con Lyra y en la 4 con Valerius. Pasar la 5 a la primera: Lyra 56 %, Valerius 93 %; en pareja etapa 15 (Nv15) 47 % / 91 %.
- Quitarle vida a Valerius (`valH`) descuadra los jefes de trío.
