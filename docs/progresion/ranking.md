# Progresión: ranking

Léelo al tocar el ranking y sus recortes en el informe.

- RANKING (HECHO y SQL ejecutado (comprobado el); SQL en `docs/supabase_ranking.sql`, ejecutarlo DESPUÉS de antitrampas porque redefine `profiles_guard`).
  Pestaña «Ranking» (🏆 provisional) en el grupo Social (`rk*` en src/js/, panel `#p-rank`): 🏔️ Etapa más alta (`profiles.best`) y 💪 Poder (`profiles.power` = `teamPow()`, que sube `frPush` junto a `best`),
  top 50 + tu puesto, filtro «Solo mis amigos», 🔄 Actualizar y interruptor «Ocultarme del ranking» (`profiles.oculto`).
  Servidor: `ranking_top(p_kind, p_amigos)` y `ranking_mi(p_kind)`; `ranking_visible()` excluye bloqueados, ocultos y cuentas no exentas de menos de 24 h.
  Tope de subida en `profiles_guard` (versión 2): cada hora se fija una referencia (`best_ref`/`power_ref` + `best_at`/`power_at`);
  en esa hora la etapa no pasa de referencia + 10 + 15 por hora y el poder de referencia × (1,3 + 0,2 por hora, máx. 3,3) + 20;
  se RECORTA, no se rechaza, y corregir a mano es editar `best`/`power` en Table Editor;
  la primera vez (valor 0) se acepta; bajar siempre vale.
  Decisiones del usuario: salen todos por defecto (con interruptor para ocultarse) y cualquiera puede ver el equipo y mascotas de quien sale en el ranking (`profile_public` ahora la lee también cualquiera que sea `ranking_visible`; quien se oculta solo se ve para amigos).
  Tocar un jugador: si es amigo, su tarjeta de amigo; si no, tarjeta con 👀 Personajes y equipo, 🐾 Mascotas y ➕ Añadir amigo (`rkCard`, `frView(id,kind,nick)`).
  Pendiente: ranking de Colección (no pedido todavía) y revisar los topes con el uso real.
- RECORTES DEL RANKING EN EL INFORME (pedido del usuario): cada vez que `profiles_guard` (ahora `security definer`) recorta una subida de etapa o poder, apunta una fila en `ranking_recortes`;
  `v_informe` tiene la sección `subidas_demasiado_rapidas_7d` (por jugador: nº de recortes de etapa y poder, mayor salto pedido, última vez) y hay una vista `v_recortes`.
  Orden de ejecución: antitrampas → ranking → vigilancia → informe.
  Al analizar el informe: muchos recortes seguidos o saltos enormes en una cuenta nueva = sospechoso;
  uno o dos recortes sueltos en alguien con muchas horas de juego suelen ser jugadores honestos con mucho AFK.
