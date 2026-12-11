# Progresión: amigos, chat, mercado y palabras prohibidas

Léelo al tocar amigos, chat, perfil de amigos, susurros, mercado o el filtro de palabras.

- AMIGOS (pedido del usuario; 1.ª fase de lo online: después irán chat y buzón de regalos entre amigos, y el ranking; ver «ANTITRAMPAS» más abajo):
  pestaña «Amigos» en el grupo «Social» (`p-fri`, panel `#frb`; funciones `fr*` en `src/js/`, justo antes de `CCtitulo`).
  Necesita cuenta.
  SQL para crear las tablas en `docs/supabase_amigos.sql` (se pega UNA vez en Supabase > SQL Editor; sin eso la pestaña da error al guardar el apodo).
  Tablas: `profiles` (user_id, `nick` único sin distinguir mayúsculas, 3–16 letras/números/espacios/_, `stage`) y `friends` (a pide, b acepta, `status` pending/ok), las dos con RLS: los perfiles los lee cualquier jugador con cuenta y solo el dueño los cambia;
  las amistades solo las ven sus dos jugadores.
  Flujo: primera vez pide apodo; se añade un amigo escribiendo su apodo exacto (si ya te había pedido a ti, se acepta sola);
  solicitudes con ✓/✕, enviadas con «Cancelar»; tocar un amigo abre una tarjeta (se cierra pulsando fuera) con «Quitar de amigos» (con confirmación).
  La pestaña y su grupo BRILLAN solo si hay solicitudes por aceptar (`frN`).
  La etapa se sube sola a `profiles` (`frPush`, tras cada subida de la partida).
  «Conectado» 🟢 sale del canal de presencia «online» (el contador de jugadores), que ahora publica también el id de la cuenta (`u`);
  se actualiza al cambiar de sesión y la lista se recarga cada 45 s.
  Privacidad actualizada en `privacidad.html`.
  APODO AUTOMÁTICO (pedido del usuario): al entrar con cuenta sin apodo, se usa el nombre del protagonista (`S.hero`) como apodo, sin preguntar (también en partidas ya empezadas);
  si ya lo usa otra persona o no cumple las reglas (3–16), la pestaña pide uno con ese nombre ya escrito.
  Solo se intenta una vez por sesión (`frTried`).
  En la pantalla inicial de nombre del protagonista se avisa de que «será también tu apodo en línea».
  El apodo NO sigue al nombre si luego se cambia el del protagonista.
  Pendiente: filtro de apodos ofensivos y poder bloquear/borrar a alguien desde el panel de Supabase.
- CHAT GENERAL (pedido del usuario; 2.ª fase de lo online): pestaña «Chat» en el grupo «Social» (`p-chat`; funciones `ch*` en `src/js/`, tras las de amigos).
  SQL en `docs/supabase_chat.sql` (se pega UNA vez en Supabase; crea la tabla `chat`, las reglas, el antispam de 1 mensaje cada 2 s y activa el tiempo real).
  Hace falta cuenta y apodo (si no, avisa y lleva a Amigos).
  Últimos 50 mensajes, llegan en directo y se recargan cada 10 s con la pestaña abierta; máximo 200 letras (el texto se muestra siempre escapado, no hay HTML).
  Tocar un mensaje abre una tarjeta (se cierra pulsando fuera): de otro jugador → «Añadir amigo» (si aún no lo es), «Silenciar»/«Quitar silencio» (solo local, `S.mute`, y «Quitar silencios» bajo el título);
  de uno mismo → «Borrar mi mensaje».
  Moderación: quien administra puede borrar mensajes o bloquear cuentas desde el panel de Supabase (Table Editor > `chat`; `delete from public.chat where created_at < now() - interval '7 days'` limpia los viejos).
  Pendiente: filtro de palabras ofensivas, botón de denunciar, limpieza automática de mensajes viejos.
  Privacidad actualizada.
  CHAT FLOTANTE EN BATALLA (pedido del usuario): además de la pestaña, `#chw` (index.html, `chw*` en src/js/) muestra el chat pequeño en la pantalla principal (solo en la pestaña Batalla y con cuenta): cerrado = botón 💬 con globito rojo de mensajes nuevos;
  abierto = panelito con ✕ y ⤢ (abre la pestaña Chat grande).
  En pantalla ancha (≥1100 px) empieza abierto y en móvil cerrado; se recuerda lo que elija el jugador (`cc-chw`).
  En móvil, pulsar fuera lo cierra; en ancha no, para que siga visible.
  Comparte mensajes con la pestaña (`chUI` dibuja las dos).
- PALABRAS PROHIBIDAS (pedido del usuario): el filtro vive en el SERVIDOR (no se salta desde el juego).
  SQL en `docs/supabase_palabras.sql` (se pega UNA vez; crea la tabla `banned_words`, las funciones `texto_limpio`/`texto_prohibido` y dos disparadores: uno en `chat` (mensaje) y otro en `profiles` (apodo)).
  Compara ignorando mayúsculas y tildes, con los cambios típicos de letras por números (0=o, 1=i, 3=e, 4=a, 5=s, 7=t, 8=b, @=a, $=s) y letras repetidas («puuuta»).
  Cada palabra tiene `exacta` (true = solo si sale entera, para las que están dentro de palabras normales: «puta» está en «computadora»; false = también dentro de otra palabra o separada con espacios/signos) y `ambito` («todo» = chat y apodos; «apodo» = solo apodos, usado para nombres reservados: admin, moderador, desarrollador…).
  Para añadir o quitar: Supabase > Table Editor > `banned_words` > Insert row (palabra en minúsculas, sin tildes, sin espacios ni números).
  El juego solo traduce el error («Mensaje no permitido» / «Apodo no permitido») a un aviso en español.
  Límites: no atrapa todo (faltas de ortografía raras, letras con símbolos inventados); es un filtro básico y se ajusta con el uso.
  NO revisa los apodos que ya existían.
  ETIQUETA DE DESARROLLADOR: tabla `staff` (`docs/supabase_staff.sql`; los jugadores solo la leen, solo se edita desde el panel):
  quien esté ahí sale con «🛠️ Desarrollador» en el chat y en la lista de amigos (`chSt`, `chTag`), igual en móvil y PC porque va ligada a la cuenta.
- MERCADO (pedido del usuario; ver `docs/mercado.md`): grupo propio «Mercado» (🏪 provisional), pestaña `mkt`, panel `#mkb`, funciones `mk*` en `src/js/`.
  Tres vistas: «Comprar» (anuncios activos, filtros por tipo y buscador por nombre; tocar un anuncio abre tarjeta con «Comprar por N»),
  «Vender» (es la Mochila dentro del mercado: Equipo/Materiales/Objetos/Gemas; las piezas y gemas EQUIPADAS no salen; tocar → tarjeta con cantidad, precio TOTAL libre, quién puede comprarlo (todos o solo un amigo; precio 0 solo a un amigo = regalo) y vista previa de lo que cobrarás) y «Mis anuncios» (retirar a un toque).
  SQL en `docs/supabase_mercado.sql` (tablas `market_listings`, `market_wallet`, `market_log` y funciones `market_list/buy/cancel/collect`; los jugadores no escriben en las tablas, solo leen).
  Reglas: comisión 10 % (`floor(precio·90/100)` al vendedor, el resto sale del juego), MERCADO BLOQUEADO hasta superar al jefe de la etapa 30 (`S.best>=30`; hasta ahí el juego es «el tutorial» y no hay mercado; la pestaña sale en gris con 🔒 y `lockMsg`, clave `S.unl.mkt` en `unlCheck`/`LKT`; el servidor lo comprueba con `profiles.best`, que el juego sube solo en `frPush`, y exige ese mínimo tanto para comprar como para vender),
  máximo 10 anuncios activos por jugador, precio libre sin topes (decisión del usuario).
  Orden de seguridad: al VENDER el juego quita el objeto de la partida, guarda y luego llama al servidor (si falla, se lo devuelve);
  al COMPRAR llama al servidor (que lo da una sola vez) y después mete el objeto y descuenta el ryo.
  El ryo vendido queda «por cobrar» en el servidor: la pestaña BRILLA solo cuando hay ryo por cobrar (accionable) y hay un botón «Cobrar».
  Lo que llega del servidor se valida antes de entrar (`mkOk`/`mkPc`: pieza con nivel dentro del rango de su rareza, stats permitidos y recortados a su máximo; objeto/material/magia conocidos);
  si es de una versión más nueva se pide recargar.
  Riesgos conocidos: el ryo del comprador solo lo comprueba el juego (un tramposo puede comprar sin pagar o inventarse objetos antes de venderlos), y con precio libre se puede pasar ryo entre cuentas propias: lo frena la comisión y queda todo en `market_log`;
  si hay abusos se bloquea desde el panel de Supabase.
  Una caída justo entre la llamada y el guardado local puede perder un objeto (ventana de milisegundos; está en `market_log` para devolverlo a mano).
  Pendiente: mascotas, compartir objeto en el chat.
- PERFIL DE AMIGOS Y SUSURROS (pedido del usuario: «chafardear a tu amigo al 100 %»; SQL en `docs/supabase_social.sql`):
  tocar un amigo (lista de Amigos, o «👤 Ver amigo» en la tarjeta de un mensaje del chat) abre `frCard` con 💬 Susurrar, 👀 Personajes y equipo, 🐾 Mascotas, Quitar de amigos.
  SUSURROS: tabla `whispers` (solo entre amigos, con tu apodo, 200 letras, antispam de 1 cada 2 s y la misma lista de palabras prohibidas que el chat);
  llegan en directo (`frWSub`, canal con filtro `to_id`), globito rojo con los no leídos en la fila del amigo y en su tarjeta, y la pestaña/grupo Social BRILLA solo si hay susurros sin leer o solicitudes por aceptar;
  al abrir la conversación se marcan leídos con `whisper_read`.
  PERFIL: tabla `profile_public` (la leen solo sus amigos): el juego sube una FOTO (`frSnap`, en `frPush`, solo si cambia) con, por personaje (Kuro, Valerius, Lyra),
  nivel, ataque, vida, defensa, velocidad, crítico, daño crítico, sanación, bonificación del equipo y las 10 piezas con nombre, nivel y estadísticas ya como TEXTO;
  y las mascotas desbloqueadas con estrellas, nivel, pasiva, subestadísticas y cuál va equipada.
  Al ser texto ya calculado, se ve igual con versiones distintas del juego.
  Ver el perfil abre `frView` (chips por personaje; pestañas Personajes/Mascotas).
  Todas las tarjetas se cierran pulsando fuera.
  Pendiente: ver las habilidades del árbol y las magias del amigo, borrar conversaciones.
- PERFIL DE AMIGOS: MUÑECO (corrección pedida por el usuario): la vista «Personajes y equipo» sacaba el icono de cada pieza como TEXTO (en la foto se guardaba `EQ[t][2]`, que es HTML `<img>`, y salía el código).
  Ahora la foto guarda la clave de la plantilla (`k`) y el juego dibuja el icono desde SU tabla `EQ` (nunca HTML de otro jugador);
  las fotos viejas, sin `k`, se resuelven por el nombre (`frKey`).
  Se ve como la Mochila: muñeco del personaje (`.doll`, `.slot`, `.sl-<hueco>`, nivel en la esquina) con las piezas alrededor (`frDoll`), y tocar una pieza muestra su nombre, nivel y estadísticas debajo (`frDet`, sin recargar la ventana).
- Muñeco del perfil: el protagonista (id 26) no se animaba (corregido): `heroAnim` solo animaba el `#dfig` de la Mochila;
  Valerius y Lyra se animan por clase (`.vai`, `img.ly`) y por eso sí se movían.
  Ahora `frDoll` pone la clase `fh` al protagonista y `heroAnim` anima `img.fh` con `HE.idle`.

## DISCORD DEL JUEGO (HECHO: servidor, bot y botón en el juego; ver `docs/discord.md`)
El usuario creará el servidor vacío y avisará; hasta entonces NO hacer nada. Orden de lanzamiento: primero conocidos, luego más gente. Antes de abrir del todo hay que terminar el Clan y equilibrar sus jefes.
- (a) Montarlo con un BOT de Discord propio (no hay conector; Zapier solo sirve para avisos): el usuario crea la aplicación y el bot en discord.com/developers, lo invita con permiso de administrar canales y roles, y el token se da por `request_credential` (nunca por el chat). Claude crea categorías y salas (#anuncios solo lectura, #fallos, #sugerencias, #general), roles («Probador alfa»/«Fundador»), bienvenida y normas.
- (b) En el juego: botón «Comunidad» en el grupo Más con el enlace (invitación SIN caducidad), aviso de una sola vez (p. ej. al superar la etapa 10, se cierra tocando fuera), línea final con el enlace en las Novedades y enlace pequeño en la pantalla de inicio. Si hay recompensa por unirse, pensar antes cómo reclamarla sin trampas.
- (c) Textos de presentación (Reddit r/incremental_games y r/WebGames, itch.io, redes) con el Discord y capturas o un vídeo corto de combate.
- Vigilar: informe `v_informe` (Claude propone a quién bloquear, el usuario decide) y el contador 👥 (tope ~200 conexiones del plan gratuito de Supabase; si se supera, plan de pago). Google está en producción y `market_keys` al día (hasta que haya objetos, piezas o magias nuevas).
- Aparcado por el usuario: compartir un objeto en el chat tocándolo (la tarjeta del chat ya existe); ver habilidades y magias del amigo (añadirlas a `frSnap`, «Perfil de amigos»).

CONTADOR EN LÍNEA (`src/js/enlinea.js`): 🟢 + icono + número + «en línea». El número = relleno (`enB`, entre `EN_MIN`=8 y `EN_MAX`=12, sube o baja 1 cada 20–60 s) + juegos abiertos de verdad (presencia de `nube.js`). Al tocarlo sale «Jugadores en línea»; si la cuenta está en `staff`, añade «Reales» y «Relleno». Para quitar el relleno: `EN_MIN` y `EN_MAX` a 0.
