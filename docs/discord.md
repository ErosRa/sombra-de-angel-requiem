# Discord del juego

Servidor «Sombradeangel.requiem» (id `1579936137869529181`). Bot «Sombra de Ángel Réquiem» (app APP, con permiso Administrator).
El token está guardado como secreto de red del entorno en la nube para `discord.com` (cabecera `Authorization: Bot …`); no está en el repo.
Se llama a la API con `curl https://discord.com/api/v10/...` sin poner la cabecera: el proxy la añade solo. El bot no está conectado: solo actúa cuando se le llama.

## Estructura
- 📌 BIENVENIDA (solo lee el público): bienvenida (enlace del juego, fijado), reglas (fijado), anuncios, novedades-versión.
- 🎮 JUEGO: general, clips-y-destacados, ayuda-y-guías, builds-y-equipo, capturas, bugs, sugerencias.
- ⚔️ COMUNIDAD: clan, arena-y-ranking, fan-art.
- Roles: Moderador, Jugador (se da a mano). Quedan sin tocar la categoría «Canales de texto» (vacía) y «Canales de voz» (Sala, Juegos).

## Pendiente
- Poner el rol Jugador a quien toque; elegir moderadores.
- Publicar en novedades-versión al subir versión nueva.
