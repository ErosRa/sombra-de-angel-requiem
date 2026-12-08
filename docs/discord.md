# Discord del juego

Servidor «Sombradeangel.requiem» (id `1579936137869529181`). Bot «Sombra de Ángel Réquiem» (app APP, con permiso Administrator).
El token está guardado como secreto de red del entorno en la nube para `discord.com` (cabecera `Authorization: Bot …`); no está en el repo.
Se llama a la API con `curl https://discord.com/api/v10/...` sin poner la cabecera: el proxy la añade solo. El bot no está conectado: solo actúa cuando se le llama.

Invitación permanente (sin caducidad ni límite): `https://discord.gg/vtFGKxQX3m`, puesta en el botón de la pantalla de inicio del juego.

## Estructura
- 📌 BIENVENIDA (solo lee el público): bienvenida (enlace del juego, fijado), reglas (fijado), anuncios, novedades-versión.
- 🎮 JUEGO: general, clips-y-destacados, ayuda-y-guías, builds-y-equipo, capturas, bugs, sugerencias.
- ⚔️ COMUNIDAD: clan, arena-y-ranking, fan-art.
- Roles: Moderador y Jugador (adorno, no hace falta: el público ya escribe en JUEGO y COMUNIDAD). Canales de voz: Sala y Juegos.

## Pendiente
- Elegir moderadores.
- Al subir versión: publicar sus notas en novedades-versión y avisar en anuncios (ya están 0.5.5 y 0.5.1).
