# Progresión: guardado, personajes y pruebas

Léelo al tocar el estado `S`, los personajes, el nombre del héroe o el menú de pruebas.

- Estado `S` guardado en `localStorage["crystal-chronicles"]` cada 15 s y al cerrar.
  Al añadir campos, darles valor por defecto en `fresh()` y fusionarlos en `load()` para no romper partidas viejas.
- Personajes en `CH[id] = [nombre, paleta, rareza 0-4, rol]`: 24 Valerius, 25 Lyra la celestial (curandera, "H"), 26 el protagonista (se regala al empezar en `giftStart`).
  Roles: B, T, D, H (`RF`).
- Nombre del protagonista: `S.hero` (vacío = aún sin elegir).
  `setHero()` lo copia a `CH[26][0]`, así que todos los textos usan `CH[26][0]`.
  `askName(first)` es la ventana propia (por defecto "Kuro"; máx. 14 caracteres, `cleanName` recorta y quita `<>&"`);
  se abre al empezar, tras "Borrar partida" y en partidas sin nombre, y se puede cambiar en la pestaña Partida (botón `hren`).
  Los identificadores internos (`LN`, `leonRun`, `leon_*.png`) siguen con "leon".
- NO existe sistema de mejoras globales por gil (Armería/Armaduras/Saqueo): se eliminó del todo.
  No volver a añadirlo.
- MENÚ DE PRUEBAS: campo «Ryo exacto» + botón «Fijar ryo a esa cantidad» (`#gon`, `#gset`; pedido del usuario): pone el ryo exactamente a lo escrito, subiendo o bajando.
