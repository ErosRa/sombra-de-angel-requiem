# Equipo: plan de recetas con personalidad (APROBADO, sin hacer)

Léelo al rehacer las recetas del Taller, los metales/maderas nuevos o el botín para legendarias.
Diseñado con Opus y APROBADO entero por el usuario (nombres incluidos; Erik sin botín nuevo hasta el tier 2). Se ejecuta con Sonnet.

## Problema de ahora
- Las recetas se van SUMANDO: la legendaria lleva lo de la morada, que lleva lo de la azul… y más cantidad. No tienen identidad.
- Cinta de recluta, Tela de camuflaje y Eslabón de cadena (enemigos nuevos del Clan) casi no sirven para nada.
- El Mineral y la Madera son una sola cosa: subir el oficio solo da «más de lo mismo».

## 1. Metales y maderas nobles (vetas del farmeo)
Al recoger el cajón salen ADEMÁS, como ya pasa con la Esquirla arcana (`F.frag` en `farmCollect`), materiales nobles.
| Oficio | Noble (rareza) | Desde nivel de oficio | Por cada 100 recogidos |
|---|---|---|---|
| Minar | Plata (azul) | 1 | 8 |
| Minar | Oro (morado) | 5 | 3 |
| Minar | Platino (legendario) | 10 | 1,5 |
| Talar | Roble (azul) | 1 | 8 |
| Talar | Ébano (morado) | 5 | 3 |
| Talar | Cerezo sagrado (legendario) | 10 | 1,5 |
- Se tira al azar por unidad recogida (o reparto esperado + resto al azar); el pergamino x2 lo dobla porque dobla lo recogido.
- REFINAR (red de seguridad, nada queda imposible): 40 Mineral → 1 Plata, 8 Plata → 1 Oro, 8 Oro → 1 Platino; igual con Madera → Roble → Ébano → Cerezo.
  Peor que la veta natural a propósito: sirve para no atascarse, no para saltarse el farmeo.
- Números a ojo: calcular que el set legendario entero (≈90 Platino) cueste unos 4-5 días de farmeo; si no, tocar los «por cada 100».

## 2. Cada rareza tiene SU familia (nunca suma la anterior)
Regla: como mucho 5-6 ingredientes; cada pieza lleva un material «temático» que explica de qué está hecha.
- VERDE «de la Selva» (Nv 30): Mineral + Madera + bestias de la Selva. Se queda como está.
- AZUL «del Clan» (Nv 32): Acero del Clan + Plata + Roble + botín de los HUMANOS del Clan. Sin Mineral ni Madera comunes.
- MORADA «de los alfa» (Nv 36): Oro + Ébano + trofeo de SU alfa + botín de SU bestia + 1 Sello. Sin Acero (el Sello ya es Acero fundido).
- LEGENDARIA «del viento blanco / del juramento» (Nv 40): Platino + Cerezo sagrado + Joya del Carnicero o material de jefe + 1 material temático en cantidad + Sellos.
- Joyas: nunca llevan madera.

### Azules
| Pieza | Receta |
|---|---|
| Katana de colmillo | Acero 10, Plata 4, Roble 8, Colmillo de lobo 8 |
| Bastón de colmillo | Acero 8, Plata 3, Roble 12, Colmillo de jabalí 6 |
| Casco del Clan | Acero 10, Plata 4, Roble 6, Cinta de recluta 6 |
| Peto del Clan | Acero 12, Plata 5, Roble 8, Eslabón de cadena 8 |
| Grebas del Clan | Acero 10, Plata 4, Roble 6, Tela de camuflaje 6 |
| Botas del Clan | Acero 10, Plata 3, Roble 6, Tela de camuflaje 6 |
| Guantes del Clan | Acero 10, Plata 3, Roble 6, Eslabón de cadena 6 |
| Anillo de plata | Acero 6, Plata 8, Escama de serpiente 4 |
| Colgante de ámbar | Acero 6, Plata 6, Gel de limo 6 |
| Pendientes de jade | Acero 6, Plata 6, Ala de murciélago 5 |

### Moradas
| Pieza | Receta |
|---|---|
| Katana del alfa | Colmillo del Lobo alfa 2, Colmillo de lobo 10, Oro 5, Ébano 10, Sello 1 |
| Bastón del alfa | Ala de murciélago alfa 1, Colmillo del Lobo alfa 1, Ala de murciélago 10, Oro 4, Ébano 15, Sello 1 |
| Yelmo del Jabalí alfa | Colmillo del Jabalí alfa 1, Cuero de jabalí 8, Oro 4, Ébano 6, Sello 1 |
| Peto del Jabalí alfa | Colmillo del Jabalí alfa 2, Cuero de jabalí 12, Oro 6, Ébano 8, Sello 1 |
| Grebas del Jabalí alfa | Colmillo del Jabalí alfa 1, Cuero de jabalí 8, Oro 4, Ébano 6, Sello 1 |
| Botas del Lobo alfa | Colmillo del Lobo alfa 1, Piel de lobo 8, Oro 4, Ébano 6, Sello 1 |
| Guantes del Lobo alfa | Colmillo del Lobo alfa 1, Piel de lobo 6, Oro 4, Ébano 6, Sello 1 |
| Anillo de ónix | Colmillo del Lobo alfa 1, Escama de serpiente 6, Oro 6, Sello 1 |
| Colgante de cristal | Núcleo de la Bestia 1, Seda de araña 6, Oro 5, Sello 1 |
| Pendientes de ópalo | Ala de murciélago alfa 1, Ala de murciélago 6, Oro 5, Sello 1 |

### Legendarias
| Pieza | Receta |
|---|---|
| Rompecráneos | Platino 12, Cerezo 15, Núcleo de la Bestia 2, Garra de oso 20, Sello 3 |
| Cetro de Demon | Platino 8, Cerezo 25, Núcleo de la Bestia 2, Ala de murciélago alfa 2, Ala de murciélago 25, Sello 3 |
| Casco del viento blanco | Platino 10, Cerezo 10, Joya del Carnicero 2, Cinta de recluta 25, Sello 2 |
| Coraza del viento blanco | Platino 14, Cerezo 12, Joya 3, Colmillo del Jabalí alfa 2, Eslabón de cadena 30, Sello 3 |
| Grebas del viento blanco | Platino 10, Cerezo 10, Joya 2, Tela de camuflaje 25, Sello 2 |
| Botas del viento blanco | Platino 8, Cerezo 10, Joya 2, Ala de murciélago alfa 1, Tela de camuflaje 20, Sello 2 |
| Puños del viento blanco | Platino 10, Cerezo 8, Joya 2, Colmillo del Lobo alfa 1, Eslabón de cadena 20, Sello 2 |
| Anillo del juramento | Platino 8, Joya 1, Escama de la Serpiente alfa 1, Escama de serpiente 25, Sello 2 |
| Colgante del juramento | Platino 6, Oro 10, Joya 1, Núcleo de la Bestia 1, Gel de limo 25, Sello 2 |
| Pendiente de juramento | Platino 6, Plata 15, Joya 1, Escama de la Serpiente alfa 1, Seda de araña 25, Sello 2 |

## 3. Botín nuevo de jefes
- Serpiente alfa (jefe 45, `MD.b[1]`): «Escama de la Serpiente alfa» 5 % (rareza 3, valor 500). Solo anillo y pendiente legendarios.
- Erik (jefe 50 y 60, `MD.b[2]`): NO se añade nada ahora. Su material irá a las legendarias de TIER 2 (`sets_y_legendarias.md`).
- REGLA SIN TRAMPA: lo que hace falta para el set legendario de la etapa 50 sale SIEMPRE de etapas ANTERIORES a la 50 (alfas, Bestia, Carnicero 40, Serpiente 45).
  Nunca pedir botín de Erik para algo necesario para vencer a Erik.
- Ceniza ardiente y Ectoplasma NO se usan: el Oscuro está apartado y no sale en el juego.

## 4. Suerte garantizada en jefes (contra la mala racha)
- Cada material de jefe con probabilidad < 10 % (alfas, Núcleo, Joya, Escama de la Serpiente alfa, Sello): cada victoria SIN él suma +1 % a su probabilidad; al caer vuelve a la base.
- Estado nuevo `S.pity={material:fallos}` (en `fresh()` y `load()`); se aplica en `matDrops` y en el AFK (`matBulk`).
- Así el peor caso de un 5 % es unas 30-40 victorias, no 200.

## 5. QoL
- Farmeo: la carta del oficio muestra las vetas que tiene y desde qué nivel salen las siguientes («Oro desde Nv 5»).
  Al recoger, «+N» extra con el icono del noble.
- Taller: en una receta abierta, si falta un noble, botón «⚗️ Refinar» (como «Fundir 50 acero → 1 sello») y «⛏ Ir a minar» / «🪓 Ir a talar».
- Mochila: ficha de cada metal/madera con «Refinar 1» y «Refinar todo».
- Botín secreto se respeta: «dónde cae» solo en la ficha de la mascota (`PETDROP`).

## 6. Al hacerlo
- Materiales nuevos en `MAT` con icono emoji provisional apuntado en `docs/arte/iconos.md`.
- `node tools/claves_mercado.js` y pedir pegar `docs/supabase_claves_mercado.sql` en Supabase.
- `WOODC`: dejar solo las verdes (las demás llevan su madera noble en la receta).
- Copiar recetas, vetas y suerte garantizada a `tools/equilibrio/prog.js` y pasar `node tools/equilibrio/comprobar.js` (sin estudio completo).
- Las piezas ya fabricadas no cambian. Los materiales viejos que sobren se pueden vender.
- Corregir `materiales_y_taller.md` y `sets_y_legendarias.md` (cómo queda AHORA) y borrar este plan o dejarlo como «HECHO».
