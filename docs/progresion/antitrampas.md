# Progresión: antitrampas y vigilancia

Léelo al tocar las defensas contra trampas, permisos de Supabase o el informe.

- ANTITRAMPAS (HECHO y SQL ejecutado (comprobado en Supabase el), primera versión; SQL en `docs/supabase_antitrampas.sql`, ejecutarlo DESPUÉS de amigos, chat, palabras, social y mercado).
  El juego corre en el dispositivo, así que NO se puede impedir falsear la partida propia; se protege lo que afecta a otros (mercado).
  Reglas que aplica el SERVIDOR: (1) `profiles` gana `created_at`, `exento` (las cuentas que existían al ejecutar el SQL quedan exentas) y `banned`;
  el juego no puede cambiarlas (trigger `profiles_guard`); (2) bloqueo: `update public.profiles set banned = true where nick = '…'` quita mercado, chat y susurros;
  (3) `market_keys` = lista de lo que existe (piezas con rareza, nivel mín/máx y estadísticas extra máximas, materiales, objetos, gemas) SACADA DEL JUEGO:
  si se añaden piezas/materiales/objetos/magias nuevas hay que regenerarla (se hizo con un script de Node que carga `sprites.js` y `src/js/` en un `vm` con `document` falso y vuelca `EQ`, `RLV`, `NST`, `MAT`, `ITEMS`, `MG`; ahora SÍ está en el repo: `node tools/actualizar_servidor.js` (comando único; llama a `tools/claves_mercado.js`) genera `docs/supabase_actualizar.sql`; se ejecuta en Supabase cada vez que se añadan piezas, materiales, objetos o magias) y volver a ejecutar solo el `insert` de `market_keys`;
  `market_list` rechaza lo que no exista o tenga nivel/estadísticas imposibles;
  (4) topes: 10 anuncios activos a la vez, 10 anuncios al día y 1 pieza legendaria (rareza 4) al día por cuenta (decisión del usuario);
  (5) `market_puede`: mercado solo si `best` ≥ 30, no bloqueada y (cuenta no exenta) con 24 h de antigüedad;
  (6) retención del ryo de las ventas: 0 si el vendedor es exento, 24 h si su cuenta tiene menos de 7 días, 6 h el resto (`market_pending`, `market_flush`, `market_wallet_info`);
  el juego (`mkWSet`, `mkW`, `mkNx`) muestra «⏳ Retenido»; `mkG` ahora es lo ya cobrable;
  (7) botón 🚩 en cada anuncio ajeno (`mkReport`, `market_report`, tabla `market_reports`).
  Consultas de vigilancia al final del SQL.
  NO cubre: piezas inventadas con valores válidos de un tramposo con paciencia, ni dos cuentas que se pasan ryo (frenado por comisión, retención y topes).
  Ranking (ver `docs/progresion/ranking.md`) y Arena (`docs/progresion/arena.md`, `arena_puede`/`arena_valida`; sus intentos imposibles van a `market_intentos` como «arena: …»): reutilizan `exento`/`banned`.
- PERMISOS DE FUNCIONES EN SUPABASE (hecho desde el conector de Supabase, NO está en ningún `.sql` del repo; migración `cerrar_funciones_publicas`): el aviso del panel «Public Can Execute SECURITY DEFINER Function» se cerró así:
  `profiles_guard()` y `rls_auto_enable()` (son disparadores, nadie debe llamarlas a mano) sin permiso de `execute` para `public`, `anon` y `authenticated`;
  `texto_prohibido(text,boolean)` sin permiso para `public` y `anon`, y CON permiso para `authenticated` y `service_role`, porque los filtros `chat_filtro`,
  `apodo_filtro` y `whisper_filtro` (SECURITY INVOKER, disparadores de `chat`, `profiles` y `whispers`) la llaman con los permisos del jugador: quitárselo a `authenticated` rompería chat, apodos y susurros.
  Comprobado: el guardián anti-trampas sigue recortando (pedir +1000 de etapa a un perfil de 42 lo dejó en 56, dentro de una transacción deshecha) y el filtro de palabras responde.
  Si al recrear funciones o tablas desde los SQL del repo vuelven a salir abiertas, repetir los `revoke`/`grant`.
  Deshacer: `grant execute on function public.profiles_guard() to public;` (igual con las otras).
  Avisos que se dejaron como están a propósito: funciones del mercado/ranking ejecutables por jugadores con cuenta (el juego las llama así),
  «Leaked Password Protection» desactivado y `auth_rls_initplan` (17 avisos de rendimiento, sin efecto con pocos jugadores).
- VIGILANCIA (pedido del usuario: no tener que pegar consultas cada vez): `docs/supabase_vigilancia.sql` crea las vistas `v_reportes`, `v_actividad_hoy`, `v_retenido` y `v_cuentas` (con apodos; sin permiso para los jugadores) que se abren en Table Editor.
  Para bloquear: Table Editor > `profiles` > casilla `banned` (true = bloqueado).
  Ver ANTITRAMPAS.
- INTENTOS IMPOSIBLES Y BLOQUEO AUTOMÁTICO (pedido del usuario): `market_list` ahora devuelve `jsonb` (`{id}` o `{error}`) y cada pieza/gema imposible se apunta en `market_intentos` (vista `v_intentos`) con `market_intento()`.
  Con 5 intentos «graves» en 24 h la cuenta queda `banned = true` y `ban_motivo = 'auto: …'`; los desarrolladores (tabla `staff`) no se bloquean solos.
  «Objeto que no existe» NO es grave (puede ser la lista `market_keys` desfasada tras una actualización del juego).
  El juego (`mkSell`) lee `r.data.error`.
  Para desbloquear una cuenta: casilla `banned` en `profiles` (y borra el `ban_motivo`).
  Los topes y la retención siguen rechazando con excepción, sin bloqueo.
- INFORME PARA REVISAR TRAMPAS (pedido del usuario: que Claude revise y proponga a quién bloquear):
  `docs/supabase_informe.sql` crea la vista `v_informe` (una celda de texto con cuentas nuevas con etapa alta, actividad 24 h, parejas que comercian mucho, ventas más caras, regalos, reportes, intentos imposibles, ryo retenido y bloqueados).
  Claude NO tiene acceso a Supabase: el usuario abre la celda en Table Editor, la copia y la pega en el chat;
  Claude la analiza y PROPONE a quién bloquear (el usuario decide y marca `banned`).
  Al analizar: criterios = parejas con muchas ventas entre sí, precios muy fuera de lo normal, cuentas nuevas con etapa muy alta, intentos graves, varios reportes;
  no proponer bloquear sin explicar la prueba.
