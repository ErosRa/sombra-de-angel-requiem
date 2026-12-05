# Equipo: estadísticas y piezas

Léelo al tocar las estadísticas de las piezas, stats al azar o su reparación.

- ESTADÍSTICAS Y PIEZAS DE EQUIPO .
  Stats además de ataque/vida: DEFENSA (`def`, puntos; reducción = def/(def+100+8·nivel del atacante), tope 75 %, no frena sangrado/veneno/ataque final enemigo),
  VELOCIDAD (`vel`; barra azul tarda 300/vel s; 100 = 3 s; tope VMIN..VMAX) y DAÑO CRÍTICO (`cd`, 150 % = ×2,5) y PROB.
  DE CRÍTICO (`cr`, base 20 %, tope 100): solo protagonista y Valerius, que son quienes hacen crítico.
  El crítico es un quick time event (aro dorado): en cada ataque normal sale con probabilidad `st(id).cr` (`critRoll`; sin enfriamiento; TUTORIAL desde el: el combate se PARA (`TCW`, `tutCritStart`) con el aro cerrado hasta que el jugador toca, y ese ataque es crítico seguro. El tutorial lo fuerza para el protagonista hasta aprenderlo);
  tocar fuera de tiempo bloquea 1,4 s (`CR.lock`; ventana −230/+140 ms).
  El arma puede dar velocidad y prob. de crítico.
  Las stats AL AZAR SE PUEDEN REPETIR (decisión del usuario: que salgan armas malas con 2 defensas…; ya se inventará un sistema para cambiarlas) y la stat fija del tipo también puede salir al azar (suma; son las «malas»).
  Sorteo (`pickStats`, un sorteo independiente por hueco, MISMA tabla en todas las rarezas; el panel ℹ️ solo enseña la probabilidad por hueco, nunca totales por pieza: decisión del usuario):
  las stats «especiales» (`RP`: % vida 15 %, daño crít. 12 %, velocidad / prob. crít. / % ataque 6 %) (la rareza solo sube el valor y el nº de huecos);
  las planas (a, h, d) rellenan los huecos.
  El panel ℹ️ del Taller (`slotQ`) muestra las probabilidades exactas, siempre en el mismo orden (`ORD`) y con todas las filas.
  `st(id)` las devuelve; casi no suben con el nivel (dependen del equipo).
  Enemigos: defensa/velocidad por tipo (`FDEF_N/B`, `FVEL_N/B`, `foeDef()`, `foeVel()`);
  sus stats solo se enseñan en la ficha de su mascota (`petStatTxt`), no en Estadísticas.
  Subestadísticas de mascotas: números NOMINALES (nunca porcentajes; decisión del usuario): normales +3 ataque / +10 vida, de jefe +6 / +20 (`PETS[k].u/uh`).
  - PIEZAS ÚNICAS: pieza = `{u,t:plantilla,l:nivel de armamento,s:[[stat,valor],...]}`.
    Stat FIJA por tipo (`SLF`; sin azar, no se guarda): `fixedVal(p)` = `FLAT[stat][rareza]·1,1^(l−30)` (desde nivel 30 sube 1,1^nivel como los personajes; POR DEBAJO de 30 sube en LÍNEA, `lvF(l)=l/30`: la pieza de nivel 10 da 1/3 de la de nivel 30; cambio del porque las piezas bajas parecían no dar nada).
    Stats AL AZAR (`p.s`, de `SLP`; SE PUEDEN REPETIR, `pickStats` sortea cada hueco por separado: un comentario viejo del código dice «sin repetir» y es falso; las planas escalan con el nivel y valen la mitad, `RNDF`).
    Nº de stats por rareza `NST=[1,1,2,3,4]` (verde = 1 stat pero mejor).
    Stats: a/h/d planas, pa/ph %, c daño crítico, pc prob. crítico (arma, guantes, anillos, colgante, pendientes), v velocidad (solo arma y botas); % ataque solo en arma.
    `rollPiece(t)`, `eqMigrate()` (convierte partidas viejas), `pstats`, `eqBonus`.
    REGLA DE NIVELES (usuario): las MISIONES dan equipo hasta nivel de armamento 30 (`QLVMAX`); a partir de ahí solo crafteo (y más adelante mazmorras).
    Las primeras piezas de crafteo (blancas/verdes) pueden ser de menos de nivel 30 para que el jugador pruebe;
    las azules, moradas y legendarias de crafteo deben pasar de 30.
    HECHO: las piezas azules+ de crafteo (katana de colmillo, anillo de plata, pendientes de jade = nivel 32; colgante de cristal y katana del alfa = 36; Rompecráneos = 40) SE VEN en el Taller desde el principio,
    pero piden «Acero del Clan» (enemigos normales de la zona 2, 25 %) y «Sello del Clan» (jefes de la zona 2, 15 %), que solo caen con `zoneIx(S.stage)>=1` (`ZD`, aplicado en `matDrops`).
    Las blancas/verdes siguen de nivel 5/10 con materiales de la Selva.
    Las piezas ya fabricadas conservan su nivel antiguo.
    EL NIVEL DE ARMAMENTO ES FIJO por pieza (una armadura de nivel 15 es de nivel 15 siempre; NO sube con experiencia ni luchando).
    PENDIENTE (ideas del usuario): mejoras +1…+5 de cada pieza (con objetos, dinero y piedras de mejora que saldrán de destruir equipo sobrante);
    set de crafteo ÚNICO y mejorable de rareza (blanca→verde→azul→morada, cada salto pide materiales y la pieza anterior);
    sistema para volver a tirar las stats al azar, más misiones para conseguir equipo sin craftear, más stats (robo de vida, etc.).
- REPARACIÓN DE STATS AL AZAR (el usuario vio piezas AZULES equipadas sin subestadística): `eqMigrate().fix` (se ejecuta al cargar la partida) ahora comprueba `NST[rareza]-1-p.s.length` y,
  si faltan stats al azar, las sortea (`pickStats`+`rollStat`, con la rareza y el nivel de la pieza).
  Causa: piezas guardadas cuando su plantilla era VERDE (1 stat, solo la fija) y que después pasaron a AZUL (los escalones de Orin de Nv 25 y 30 cambiaron de verde a azul el) conservaban `s:[]`.
  Las piezas nuevas siempre salían bien (`rollPiece`).
  Las stats añadidas son al azar, como las de cualquier pieza de esa rareza.
- STATS AL AZAR YA NO SUBEN CON EL NIVEL (pedido del usuario: solo sube con el nivel la stat FIJA).
  Ahora `statRange` usa `FLAT[stat][rareza]·0,5` (el valor de nivel 30, igual en toda la rareza) y `upPiece` deja las stats al azar tal cual.
  En `eqMigrate` las planas guardadas se RECORTAN al máximo de su rareza (las piezas viejas de nivel alto con valores inflados bajan; las de nivel bajo, con valores menores, se quedan como están).
  Las stats % no cambian (nunca escalaban).
  Esto baja el equipo de nivel alto (sobre todo legendario): puede hacer falta revisar el equilibrio.
  Copiado a `tools/equilibrio/prog.js` (simulador sin ejecutar).
