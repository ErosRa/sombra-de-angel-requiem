# Progresión: guardado en la nube y sesión

Léelo al tocar la nube, el inicio de sesión, la privacidad o el contador de jugadores.

- GUARDADO EN LA NUBE (pedido del usuario; el código de copiar y pegar se mantiene como alternativa): proyecto Supabase `pmobltfpdbayvwvrmuhg` (plan gratuito, región Europa).
  Librería `supabase-js@2.45.4` por CDN en `index.html`.
  Código en `src/js/` (bloque «GUARDADO EN LA NUBE», funciones `cl*`, antes de `CCtitulo`); interfaz en `#cloud` de la pestaña Partida.
  Entrada con Discord y con Google (botones `data-cl="in:discord"` / `"in:google"` en `clUI0`; Google añadido, app de Google Cloud «sombra-de-angel» publicada en producción con `erosra.github.io` como dominio autorizado y las páginas de privacidad/condiciones; si se añade otro proveedor: activarlo en Supabase y añadir su botón).
  Tabla `saves` (`user_id` pk, `data` jsonb, `stage`, `updated_at`) con RLS: cada jugador solo lee/escribe su fila.
  Claves en el código = públicas (publishable); la `secret`/`service_role` NUNCA en el repositorio.
  Sincronización: sube sola cada 60 s si hay cambios y al ocultar la pestaña;
  `cc-sync` (localStorage) guarda el `updated_at` de la última versión vista;
  al subir se exige que coincida (bloqueo optimista); si no coincide o es un dispositivo nuevo con partida distinta, `clAsk` pregunta qué conservar (nunca se pisa en silencio).
  Dispositivo con partida vacía: baja la de la nube sin preguntar.
  Pendiente de ajustar en Supabase: Redirect URLs con `https://erosra.github.io/sombra-de-angel-requiem/**` y `http://localhost:8080/**`.
  Antitrampas: de momento ninguno (solo amigos); ver conversación del 2026-12-04: guardar versión/fecha y no fiarse del cliente en ranking/mercado.
- AFK Y NUBE (fallo corregido a petición del usuario): al elegir «Usar la de la nube» (`clTake`) la partida se escribe en localStorage TAL CUAL,
  con su `S.t` (hora de la última vez que se jugó en el otro dispositivo), y `clNoSave` impide que `save()`/`fightSave()` escriban encima hasta recargar;
  así, al recargar, `init` calcula el AFK desde esa hora y sale el resumen de lo ganado.
  Limitación conocida: el resumen de AFK de la copia LOCAL sale antes de decidir (el aviso «¿qué partida conservas?» llega tras el arranque) y se descarta si se elige la nube;
  el combate en curso no viaja a la nube.
  HECHO (antes pendiente): si este dispositivo no ha cambiado desde la última sincronización y la nube es más nueva, `clStart` baja la nube SOLA, sin preguntar.
  Se compara la huella de la partida local al arrancar (`clH`, calculada justo tras `load()`, antes del AFK) con la huella guardada en la última subida (`clSync.h`, en `localStorage["cc-sync"]`).
  Si no coinciden (o `h` es null, p. ej. justo tras bajar de la nube, hasta la primera subida), se sigue preguntando con `clAsk`: es la opción segura.
  Al bajar sola sale «Partida actualizada desde la nube» en la sección de la nube (`ccNube` en sessionStorage).
  Para que la huella coincida, `clUp` hace `save()` antes de subir.
  SEGUNDA CORRECCIÓN: la huella sola casi nunca coincidía (el juego sigue cambiando hasta cerrar y tras bajar de la nube `h` era null), así que seguía preguntando siempre.
  Ahora también se baja sola si la última vez que se guardó aquí (`clT`, `S.t` al arrancar) fue menos de 1 minuto después de la última subida/bajada (la subida automática es cada 20 s) (`clSync.lt`);
  tras bajar de la nube `lt` = la hora de esa partida.
  Además se sube también en `pagehide` y AL INSTANTE (en ≤1,5 s) cuando cambia algo importante (etapa, mascota, bucle, ruta, equipo de combate, farmeo elegido, equipo puesto; firma en `clSig`),
  para poder dejar farmeando y cerrar sin esperar los 20 s (pedido del usuario).
  Se pregunta solo si aquí se jugó más de 1 minuto sin subir.
- INICIO DE SESIÓN DESDE LA PANTALLA DE INICIO (pedido del usuario): el menú del título (script de `index.html`) tiene el botón «Iniciar sesión (nube)» → vista `login` con «Entrar con Discord» / «Entrar con Google» y enlaces de privacidad/condiciones;
  si ya hay sesión, en su lugar sale «☁ Conectado como …».
  Usa `CCtitulo.entrar(proveedor)` y `CCtitulo.sesion()` (en `src/js/`).
  Al volver del inicio de sesión se salta la pantalla de inicio (el script detecta `access_token`/`code` en la URL) y `clStart` decide si baja la nube o pregunta qué partida conservar.
- PRIVACIDAD Y CONDICIONES (pedido del usuario porque ya se guardan nombres/correos de quien entra con Discord): páginas `src/privacidad.html` y `src/condiciones.html` (estáticas, sin script).
  Contacto público: «kenshiin» en Discord (decisión del usuario, no hay correo publicado).
  Enlazadas desde la sección «Guardado en la nube» (`clUI0`).
  La política promete borrar la partida de la nube: botón «Borrar mi partida de la nube» (`data-cl="del"`; borra solo la fila de `saves`, la cuenta la borra el dueño a petición).
  Se usarán también como enlaces para Google (publicar la app en producción con `erosra.github.io` como dominio; Google puede rechazar el dominio compartido: si pasa, en Google se queda en modo Prueba con usuarios de prueba) y para el portal de Discord.
  Si cambia qué datos se guardan, actualizar la política y su fecha.
- CONTADOR DE JUGADORES (pedido del usuario): «👥 N» en la barra superior (`#onl`/`#onln`, oculto si no hay conexión).
  Canal `online` de Supabase Realtime con presencia (en `clInit`): cada pestaña abierta cuenta como 1, con clave al azar y sin ningún dato personal;
  cuenta también a quien no ha entrado con cuenta.
  Plan gratuito: unas 200 conexiones a la vez.
  El dueño lo ve también en Supabase → Reports → Realtime.
  Icono provisional 👥 apuntado en `docs/arte/iconos.md` (n.º 22).
- BORRADO DE LA NUBE AL EMPEZAR PARTIDA NUEVA (arreglado, avisado por el usuario): salió de la cuenta, empezó una partida nueva y, al volver a entrar, la nube quedó con la partida de etapa 1.
  Causa: en `clStart`, si la marca de la nube coincidía con `cc-sync` se daba por «sincronizado» sin mirar si ESTE dispositivo había cambiado;
  la subida automática (`clUp` «upd») pisaba entonces la nube con la partida nueva.
  Ahora «sincronizado» exige además que la huella local (`clH`) o la hora (`clT-clSync.lt<60000`) coincidan con la última subida;
  si no, sale `clAsk` (¿qué partida conservas?).
  La partida perdida no se pudo recuperar desde aquí (la tabla `saves` no guarda versiones).
- CONTADOR DE VISITAS (anónimo): `src/js/visitas.js` (`visitaRegistrar`, llamada desde `clInit` al crear el cliente de Supabase).
  Guarda en localStorage `cc-visita` un código al azar y lo manda a la función `registrar_visita` (tabla `visitas`: `id`, `primera`, `ultima`, `veces`).
  Sin lectura para jugadores: se ve en Supabase > Table Editor > vista `v_visitas` (fila TOTAL y 30 días: `nuevos` y `activos`), siempre al día, sin SQL (`docs/supabase_visitas.sql`). Sin datos personales ni aviso en pantalla.
  Si se borra el navegador o se cambia de dispositivo, cuenta como visitante nuevo.
