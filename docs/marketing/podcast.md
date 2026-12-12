# Podcast del juego: receta (Kai y Demon)

Léelo ANTES de escribir cualquier podcast. Primer podcast hecho y aprobado el 2026-12-12.
El guion NO se sube al repo (spoilers del libro): se guarda en la carpeta temporal como `.txt` y se manda al usuario como archivo. Él lo convierte en audio con Muse.

## Formato
- 5-10 min = 900-1.400 palabras de diálogo (contar con `wc -w`).
- `.txt` limpio para Muse: sin asteriscos ni almohadillas; cada línea empieza por «KAI:» o «DEMON:»; pocas acotaciones de sonido entre corchetes.
- Cabecera con dirección de voces: KAI voz JOVEN, enérgica, impulsiva; DEMON voz SUSURRANTE, grave, pausada (así la describe el libro), irónico.
- Al final, «DESCRIPCIÓN (no se lee en voz alta)»: enlace del juego y del Discord (`docs/discord.md`). Las URL no se leen en voz alta.

## Qué leer (solo lo necesario, con Grep y trozos)
1. Marketing: `estrategia.md` y `docs/redes_sociales.md`.
2. Lo que hay HOY, comprobado en código: héroes jugables `grep -n "^CH\[" src/js/datos.js`; primeras entradas de `VERNOTES` (`src/textos.js`).
3. Sistemas: `docs/interfaz/menu.md`, `combate/` (turnos, efectos, habilidades, redes, rasgos, jefes), `progresion/` (zonas_y_mapa, clan_31_60 mirando qué está «HECHO», afk, farmeo, mascotas, arena, ranking, social, nube), `equipo/` (incursiones, materiales_y_taller, sets_y_legendarias, magias_y_gemas, por_personaje), `docs/mercado.md`, `docs/orin.md`.
4. Lo que aún NO existe: `docs/facciones.md` y `docs/pendientes.md` (decirlo como «está en camino»).
5. Lore: `lore/indice.md`, `resumen_general.md`, `notas_juego.md`, fichas `kaikias.md` y `demon_drackan.md` enteras, `glosario.md`; capítulo de `lore/historia/` solo si hace falta.

## Reglas del contenido
- El juego es lo principal (lo que vendemos); el lore entra mezclado como gancho, no en bloque.
- Decir que es GRATIS, en navegador y móvil, sin instalar.
- PROHIBIDO decir que el equipo «pelea solo» / «el juego juega por ti».
- Kuro es el protagonista del juego (el jugador le pone nombre); Kai NO es Kuro.
- No afirmar ni insinuar que Lyra del juego sea la del libro ni que Valerius sea Van; no decir en qué momento del libro pasa el juego.
- No revelar secretos del juego (de dónde salen las esquirlas). Final del libro: insinuarlo, no contarlo.
- Solo resúmenes y citas cortas del libro.

## Tono y humor (lo que funcionó)
- Piques cariñosos: Kai joven e impaciente, Demon rey que lo ha visto todo.
- Detalles reales de las fichas: Demon MUY friolero (mantas, chimenea), bebe berbere, cuerno roto por León; Kai espía con tatuaje falso, cicatriz en X de Erik, lema «Vive como un shinobi», muletilla «espera y verás» (Demon se la roba).
- Ganchos de «ve a jugarlo»: buscar a Orin tras el muro de la Selva, la Arena con premios los lunes, el Discord.
- Estructura: gancho → qué es → el juego por dentro (lo más largo, con anécdotas) → lore entrelazado → lo que viene → llamada a jugar.

## Al entregar
Lista corta de datos que no se pudieron comprobar. Para el siguiente podcast, cambiar el enfoque (otro tema o novedades) sin repetir chistes.
