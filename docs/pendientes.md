# Lista de pendientes

Solo lo que FALTA. Números SEGUIDOS, sin saltos: al borrar uno (hecho o desechado) renumerar; los nuevos van al final. Cada punto: 1-3 líneas; el detalle largo va a la nota del tema.

1. Más imágenes animadas de monstruos: la Selva y el Clan están completos; faltan las zonas que vengan después de la 60 (`docs/arte/jefes.md`).
2. Banda sonora (OST) distinta por lugar.
3. Más magias: de momento NO hacen falta (hay 6, decisión del usuario). Las RECETAS de gema ya caen en los cofres de cambio de zona (`docs/equipo/magias_y_gemas.md`); falta decidir otras fuentes. Ver `docs/equipo/magias_y_gemas.md`.
4. Más eventos al viajar entre zonas (p. ej. te sale un monstruo y lo persigues) y más recompensas en el cofre (hoy solo pergaminos). Ver `docs/progresion/farmeo.md`.
5. (APARCADO, no empezar hasta que el usuario lo diga) Mazmorras con armas y armaduras legendarias, épicas… y quizá recetas de gema.
6. Aturdido: otras formas de curarlo además de la Panacea y que otros enemigos lo usen (`docs/combate/turnos.md`).
7. Mejora de piezas: faltan las mejoras +I…+V en romanos solo para legendarias al nivel 50 (endgame) y otra piedra por tramos (preguntar cuáles). Ver `docs/equipo/niveles_y_piedras.md`.
8. Kaikías (protagonista del libro) como personaje jugable aparte de Kuro. Proponer antes de hacerlo.
9. Árbol de habilidades: diseñar las habilidades en gris (4 de Kuro, 5 de Valerius, 5 de Lyra) y probar si los costes (1/2/6/10 puntos) convencen (`docs/combate/redes.md`).
10. Iconos propios: pedir a Gemini los pendientes al llegar a 32 (hoy 22/32; lista en `docs/arte/iconos.md`, «ICONOS NUEVOS PENDIENTES»).
11. Endgame: legendarias de tier 2 (se consiguen gastando la de tier 1 y conservan sus stats al azar). Proponer números y nombres antes (`docs/equipo/sets_y_legendarias.md`).
12. Crítico de cura (solo posibilidad): proponer antes de dónde sale la probabilidad, cuánto cura de más y cómo se ve; luego simulador.
13. Facciones: los 3 reinos. Decidido: campaña «La Senda de los Tres Reinos» tras el jefe 30, con mapa de Yuga (hecho); aparcada por el usuario. Detalle en `docs/facciones.md`.
14. Precisión y fallos: estadística de PRECISIÓN (los golpes pueden fallar) y habilidades que suban el fallo del enemigo. Por decidir fórmula, origen y cómo se ve; proponer antes, con QoL; luego simulador y comprobador.
15. Daño extra según tipo de enemigo (voladores y terrestres): marcar el tipo en `EN` y habilidades que lo usen. Pensarlo y proponer antes, con QoL.
16. Invocaciones en combate: investigar cómo funcionan hoy («Bestia invocada», pestaña Invocar) y qué se reutiliza; aclarar si es una habilidad/magia o ampliar Invocar. Proponer antes de programar.
17. Compartir un objeto en el chat tocándolo (aparcado; la tarjeta del chat ya existe). Ver `docs/progresion/social.md`.
18. Ver habilidades y magias del amigo en su perfil (aparcado; añadirlas a `frSnap`). Ver `docs/progresion/social.md`.
19. Equilibrio: arreglar el farmeo del jugador simulado en el Clan (Acero→Sello→moradas) y repasar días hasta la 50; ver `docs/equilibrio/pendiente_equilibrio.md` y `escalera_equipo.md`.
20. Retomar la «noche roja» del Clan (apartada): Oscuro del Lobo, Lobo de la noche roja y Nika como jefe 60. Ver «Apartado» en `docs/progresion/clan_31_60.md`.
21. Sistema de cocina (AYUDA, no obligatorio): cocinar platos con los drops de los monstruos (carne de oso, de jabalí, etc.), con distintos estilos de cocina. Los platos dan mejoras temporales. Nunca necesario para cumplir ninguna etapa ni pasarse el juego. Fuera del simulador, del poder recomendado y del cálculo de dificultad. Diseño a cargo de Opus (estilos, drops por monstruo, duración de la mejora, cómo se cocina), con QoL. La programación la hará Sonnet después.
22. Sistema de pesca (AYUDA, no obligatorio): pescar para conseguir objetos. Igual que la cocina: no es necesario para ninguna etapa y queda fuera del simulador y de la dificultad. Diseño a cargo de Opus (cómo funciona y qué da), con QoL. La programación la hará Sonnet después.
23. Donaciones de verdad: el botón «♥ Apoyar el juego» (Opciones de la pantalla de inicio y Más → Novedades) hoy solo avisa de que no está disponible. Elegir servicio (Ko-fi, PayPal, etc.) y enlazarlo.
24. Revisar TODAS las interfaces del juego con las pautas de `docs/interfaz/mejoras_ui.md` (menos texto, iconos, desplegables, ✕ para cerrar), pantalla por pantalla. Ya hechas: Estadísticas y ficha de mascota.
25. DESLIZAR DENTRO DE UNA INCURSIÓN EN MARCHA: el usuario notó que se «clava» (aún sin confirmar; lo probará con más incursiones). Pistas: `.pc{touch-action:none}` bloquea deslizar la página con el dedo sobre las tarjetas (arreglo: `pan-y` + conservar pulsación larga de `partyDown`), o la niebla roja de `.hz` (3 capas animadas con `background-position`; pasar a `transform`). Preguntarle dónde tiene el dedo cuando pasa.
26. ARENA CON GEMAS PLUS: que en la Arena (PvP) cuenten los niveles de las magias (Plus y Plus Plus). Hoy usa las magias sin nivel (`mgLv` da 0 en repeticiones). Implica el servidor (`arena-combat`, `arena_sim.js`, `docs/progresion/arena.md`) y el simulador. Ver `docs/equipo/fusion_gemas.md`.
27. MERCADO CON GEMAS PLUS: que se puedan vender las gemas Plus y Plus Plus, con el precio que ponga cada jugador (lo que le costó conseguirla). Hoy no se pueden vender porque el anuncio solo guarda la magia, no el nivel (`g.l`). Hay que guardar el nivel en el anuncio (servidor `docs/supabase_mercado.sql`, `mercado.js`) y que al comprar llegue con su nivel. Ver `docs/progresion/social.md`.
28. ORIN JUGABLE: proponer que, tras la misión del ala de murciélago y otras misiones, se quite la máscara/capucha y se pueda jugar con él (pendiente de proponérselo al usuario).
29. REROLL DE SUBESTATS DEL EQUIPO: diseñar cómo se vuelven a tirar las subestadísticas de una pieza (pendiente de proponérselo al usuario).
30. SIGUIENTE JUEGO (idea del usuario, 2026-12-11; aún sin fecha): que lo aprendido aquí sirva para el próximo. Cuando llegue el momento, preparar un «kit» aparte del juego: reglas de trabajo, recetas de arte (recortar, animaciones, prompts de Gemini), pautas de interfaz y de ahorro de fichas, y el simulador de equilibrio como plantilla; quizá como skills. Proponer antes.
31. PODCAST SEMANAL (idea del usuario, 2026-12-12): uno corto cada semana (3-4 min, ~500-650 palabras), cada uno sobre un tema o una novedad y con locutores que vayan cambiando. Receta en `docs/marketing/podcast.md`. Mañana: decidir si se retoca el podcast 01 y hacer sus recortes de 30 s.
Ideas más pequeñas en cada `docs/*.md` (buscar «PENDIENTE»). Reglas de mantenimiento: `CLAUDE.md`.
