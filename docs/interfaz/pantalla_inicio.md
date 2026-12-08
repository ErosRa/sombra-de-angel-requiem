# Pantalla de inicio, música e icono

Otras notas: `menu.md`, `pestanas.md` (Novedades y versión), `docs/arte/logo.md`.

## Pantalla de inicio (`#splash`)
- HTML + script pequeño dentro de `src/index.html`, estilos al final de `style.css`; NO está en `src/js/` (usa `setTimeout`/`setInterval` normales, sin velocidad x2). Logo `assets/img/logo_sombra_requiem.webp` (1200 px de ancho, 190 KB) sobre negro y «Toca para empezar». El juego carga por debajo.
- Primer toque (`click`, NO `pointerdown`: en móvil `pointerdown` no cuenta como toque del usuario y `audio.play()` falla con NotAllowedError; probado con Playwright en modo móvil `hasTouch`): empieza `assets/audio/titulo_requiem.mp3` (bucle) y sale el menú `#splm`.
- Menú:
  - «Continuar» (botón `.spgo`: carita redonda de Kuro `mg_kuro_0.png`, texto y pastilla dorada con el número de etapa leído de `localStorage["crystal-chronicles"]`; sin texto suelto debajo). Sin partida con protagonista: «Comenzar» normal.
  - «Nueva partida» (solo si hay partida): aviso rojo de que se borra la anterior sin deshacer, con «Copiar mi partida», «Sí, empezar de nuevo» y «Cancelar»; llama a `resetAll()` y abre el nombre del protagonista.
  - Con la sesión iniciada, «Continuar» (o «Comenzar») lleva una medalla verde con una nube (`.spn`, aviso «Conectado como …» al mantener pulsado) y el botón «Iniciar sesión (nube)» no sale.
  - «Cargar partida»: pega el código (el de Más → Partida); si ya hay partida, pide confirmación con el aviso y «Copiar la actual»; al cargar recarga la página y `sessionStorage["ccSkip"]` evita que vuelva a salir el logo.
  - «Descargar la app» (debajo de «Opciones»; no sale si el juego ya está instalado/abierto como app): en Android/PC usa el aviso nativo de instalar (`beforeinstallprompt`) y, si el navegador aún no lo ha dado, muestra la vista `acc` con los pasos a mano (iPhone: Compartir → «Añadir a pantalla de inicio»). Necesita `src/manifest.webmanifest` e iconos `icono_192.png` / `icono_512.png` (ampliados del de 180).
  - «Opciones»: volumen de la música (deslizador «Música») y «Silenciar la música», guardado en `localStorage["cc-opts"]` = `{vol:0-100,mute:0|1,v:2}`, NO en `S`. En iPhone solo el silencio funciona (Apple no deja cambiar el volumen por código). Volumen por defecto 30 (`O={vol:30,...}`); las opciones guardadas sin la marca `v:2` se ignoran para el volumen. Sin «Créditos» (decisión del usuario). Botón «♥ Apoyar el juego» (vista `don`): de momento solo dice que las donaciones aún no están disponibles; falta enlazar el servicio real. El mismo botón está también en Más → Novedades (`#donb`, `aboutInit` en `orin.js`, sale con `popup`).
- Al entrar: fundido del logo (0,6 s), la música baja en ~1,6 s y se quita `#splash`. Dentro del juego NO suena nada (la banda sonora por zonas está pendiente).
- Puente con el juego: `window.CCtitulo` en `src/js/` (antes de `init`): `codigo()` (= `svCode()`), `leer(c)`, `cargar(c)`, `nueva` (= `resetAll`). El menú sale aunque `src/js/` aún no haya cargado, pero esos botones piden esperar.
- Redes (abajo, encima de la versión, `#spls`): dos botones en píldora con icono grande, Instagram (`a.ig`, rosa; @sombradeangel.requiem) y Discord (`a.dc`, azul; invitación permanente `discord.gg/vtFGKxQX3m`). Los dos abren pestaña nueva.
- Versión de prueba (`#splv`): abajo del todo, siempre visible, texto «Alfa 0.2 · Versión de prueba» (número de `VER`). Al tocarlo sale `#spla`: el juego está en pruebas, se mejora casi a diario, puede cambiar o fallar y la partida se guarda solo en el dispositivo (copiar el código de vez en cuando). `VER` está en el script de `index.html`: subirlo cuando el usuario lo pida.

## Canción y logo
- «Requiem for the Fallen King», 1:00, 1,3 MB, hecha por el usuario con Suno en CUENTA GRATUITA (etiquetas y carátula quitadas). El plan gratuito NO da derechos comerciales: sirve para probar con amigos, pero hay que regenerarla con plan de pago antes de monetizar. `build.ps1` NO incrusta audio (solo imágenes).
- `index.html` lleva etiquetas `og:` para que al compartir el enlace salga el logo (imagen por la dirección completa de Pages). Logo hecho por el usuario con ChatGPT.

## Icono del juego
- Recorte del logo (cristal + protagonista, sin letras): `assets/img/icono_64.png` (pestaña, `rel="icon"`) y `icono_180.png` (`apple-touch-icon`, «Añadir a pantalla de inicio»). Para cambiarlo, guardarlo con NOMBRE NUEVO (caché).
