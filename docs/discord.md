# Discord del juego

Servidor «Sombradeangel.requiem» (id `1579936137869529181`). Bot «Sombra de Ángel Réquiem» (app APP, con permiso Administrator).
El token está guardado como secreto de red del entorno en la nube para `discord.com` (cabecera `Authorization: Bot …`); no está en el repo.
Se llama a la API con `curl https://discord.com/api/v10/...` sin poner la cabecera: el proxy la añade solo. El bot no está conectado: solo actúa cuando se le llama.

Invitación permanente (sin caducidad ni límite): `https://discord.gg/vtFGKxQX3m`, puesta en el botón de la pantalla de inicio del juego.

## Estructura
Todos los canales llevan icono delante y separador «┃» (ej. `👋┃bienvenida`); las categorías van como `━━ 📌 BIENVENIDA ━━`. Canal nuevo = mismo estilo y con descripción corta con emoji. Cada canal vacío lleva un mensaje de bienvenida con color (embed) porque en móvil la descripción del canal no se ve. Los mensajes fijados de bienvenida y reglas llevan emojis y títulos en mayúsculas.
- ━━ 📌 BIENVENIDA ━━ (solo lee el público): 👋 bienvenida (enlace del juego, fijado), 📜 reglas (fijado), 📢 anuncios, 🆕 novedades-versión.
- ━━ 🎮 JUEGO ━━: 💬 general, 🎬 clips-y-destacados, 📖 ayuda-y-guías, 🛡️ builds-y-equipo, 📸 capturas, 🐛 bugs, 💡 sugerencias.
- ━━ ⚔️ COMUNIDAD ━━: 🏰 clan, 🏆 arena-y-ranking, 🎨 fan-art.
- ━━ 🔊 VOZ ━━: 🔊 Sala, 🎲 Juegos.
- Roles: 🛡️ Moderador (rojo) y ⚔️ Jugador (amarillo); adorno, no hace falta: el público ya escribe en JUEGO y COMUNIDAD.

## Banner
El banner del servidor exige nivel 2 de mejoras (boosts); el servidor está en nivel 0 y Discord lo ignora. La imagen del menú de inicio (`logo_sombra_requiem.webp`, redimensionada a 960x540) va dentro del mensaje fijado de 👋┃bienvenida. Si el servidor sube de nivel: `PATCH /guilds/ID` con `banner` en base64.

## Pendiente
- Elegir moderadores.
- Al subir versión: publicar sus notas en novedades-versión y avisar en anuncios (ya están 0.5.5 y 0.5.1).
- REGLA (usuario, 2026-12-08): cada vez que se creen o cambien las notas de versión (`VERNOTES` en `src/textos.js`), poner lo mismo en `novedades-versión` (id `1579942824508399706`).
  Versión nueva = mensaje nuevo (`POST .../channels/ID/messages`); versión ya publicada = editar su mensaje (`PATCH .../messages/ID`; el de 0.5.5 es `1579943561497940191`, el de 0.5.1 `1579943571866390715`).
  Formato: `# 🆕 Versión · fecha`, títulos en negrita con emoji, viñetas «•»; máximo 2000 caracteres por mensaje (si pasa, partir en dos).
