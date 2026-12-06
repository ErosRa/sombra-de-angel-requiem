# Arte: recortar personajes con fondo blanco

Léelo antes de recortar imágenes o hojas de IA.

## Recortar personajes (imágenes con fondo blanco)
Método ya probado con Valerius; usarlo SIEMPRE para sprites nuevos de IA con fondo blanco.
Código en `tools/` (python3 + Pillow + numpy):
- Una imagen: `python3 tools/recortar.py una entrada.jpg salida.png`.
  Hoja de animación (varios dibujos en fila/filas): `python3 tools/recortar.py hoja hoja.jpg carpeta/prefijo --ref src/assets/img/<imagen_de_referencia>.png` → `prefijo_00.png`… en un lienzo igual (378×380, pies abajo, mismo alto) para que no salten al animar.
  Cada fila se escala por separado (a veces la IA dibuja una fila más pequeña).
- Qué hace (en `tools/cutlib.py`):
  1. Fondo = solo el blanco (≥225) CONECTADO con el borde exterior (relleno desde fuera).
    Nunca quitar todo el blanco de la imagen: se comería el pelo plateado y los brillos de la armadura.
  2. Quita 1 px de borde muy claro (mezcla con el blanco) y se queda con las piezas grandes (el personaje con espada y capa).
  3. Puntos blancos del pelo/cabeza (zona alta, sin la hombrera): los rellena con el color del pelo vecino, no los deja transparentes.
  4. Aro blanco del borde: los píxeles del borde que son más claros que el interior cercano se repintan con el color de la zona (capa, bota, pelo…);
    el contorno oscuro se respeta.
  5. Motas blancas en huecos de la mitad baja (entre capa y espada): se borran.
- Trabajar a la resolución original y reducir/escalar al final (LANCZOS).
  Guardar en webp sin pérdida si son muchos fotogramas.
- Revisar siempre el resultado ampliado sobre fondo AZUL y sobre fondo OSCURO (el aro blanco solo se ve bien sobre oscuro).
  Queda algún defecto pequeño en el pelo; es normal.
- Recordar: imagen cambiada = NOMBRE NUEVO (ver más arriba, caché).

## Al escribir prompts para la IA
- NO pedir estelas blancas, remolinos ni líneas de movimiento en las hojas de personajes: sobre fondo blanco se borran o parten el dibujo (Carnicero, Kusarigama). Pedir poses limpias; los efectos los pone el juego.
- PLANTILLA de prompt (cortos y copiables). Empezar SIEMPRE con «PIXEL ART detallado». Hoja de 4 dibujos del MISMO personaje, mirando a la DERECHA, SEPARADOS por un hueco ancho de fondo blanco (nada toca al vecino), mismo tamaño y pies a la misma altura, FONDO BLANCO liso, sin estelas ni efectos.
  Reposo = ciclo de respiración (4 dibujos); ataque = 4 poses. Lanzas, coletas y capas largas se juntan con el dibujo vecino: pedirlas pegadas al cuerpo. Si aun así se juntan, pedir 2 filas de 2 dibujos.
