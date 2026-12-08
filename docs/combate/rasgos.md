# Combate: rasgos de los enemigos

Léelo al tocar los rasgos (Cazador, Coraza, Chupasangre…), sus iconos, la tarjeta o marcar presa.

## RASGOS DE LOS ENEMIGOS Y GRUPOS DE LA SELVA
- RASGOS (`TRAIT[k]` → `TRI[rasgo]` = [emoji PROVISIONAL, nombre, qué hace, cómo pararlo]; `trOf(f)` devuelve "" para jefes, Valerius e incursiones).
  Solo enemigos NORMALES, en cualquier zona:
  1. Lobo (k5 y k2 del Clan) «Cazador» 🎣: muerde al aliado con menos vida en proporción (`enemyTurn`);
    si el lobo va SOLO (sin grupo) solo el 50 % de las veces (`HUNT1`), en grupo siempre;
    Provocar de Lyra (`PVA`) manda.
  2. Jabalí «Coraza de la manada» 🪨: mientras vive, los DEMÁS enemigos reciben un 30 % menos de daño (`CORAZA`=.7, `cz(e)` se aplica en `hitFoe`, `dealFoe`, `foeDots`, la crítica tardía y el ataque final de Valerius).
    Los protegidos llevan otro 🪨 azul.
    Sin grupo no hace nada.
  3. Murciélago «Chupasangre» 🧛: al morder cura al enemigo VIVO con menos proporción de vida (puede ser él) `CHUPA`=6 % de SU vida máxima (`trHit`; solo si el mordisco hace daño); si ese enemigo sangra (`FB`) cura un 30 % menos (heridas graves, `GRAVE`=.7), sin pasar de su vida máxima;
    número verde sobre ese enemigo.
  4. Serpiente «Veneno fuerte» ☣️: envenena SIEMPRE y `PSN[id]`=`VENF`=1,5: el tic de veneno del aliado (7 % de su vida) se multiplica por ese valor (`allyTurn`);
    Antídoto/Panacea lo borran igual (`PSN` se sigue usando como «verdadero/falso»).
    En la SELVA solo envenena la serpiente: `poisoners()` ya no incluye k1 (murciélago) ni k8 (araña);
    el jefe k4 (Bestia) sigue igual (40 %).
  5. Araña «Telaraña» 🕸️: el aliado mordido queda ENREDADO: `WEB[id]`=`WEBN`=2;
    su barra de turno (`TGA`) carga a la mitad (`step`) y baja 1 en cada turno SUYO (`allyTurn`);
    no se acumula (vuelve a 2); se reinicia donde `PSN`/`STN`; la Panacea lo cura (`pickTarget`/`applyItem`);
    icono en `stOf`.
  6. Oso «Furia» 😡: al bajar de `FURH`=50 % de vida se enfurece UNA vez (`furyChk` en cada paso, marca `e.fury`): +50 % de daño (`FURA`, en `eAtk`) y +25 % de velocidad (`FURV`, en `eTimeE`) hasta que muere;
    cartel «💢 ¡Furia!», sacudida de la arena y tinte rojo que pulsa (`.foe.fury img`, `furyp` en `style.css`).
  7. Limo (k0 del Clan) «División» ✂️ (`splitFoe`): la 1.ª vez que cae (`e.split`) se cambia por 2 Limitos (`f.lm`, tamaño `DIVSZ`=.6 con `f.sz`, vida `DIVH`=.35 del Limo, mismo daño, no se vuelven a partir);
    caben 3 vivos como mucho. Cuenta como UNA victoria: el Limo al partirse no da premio y cada Limito da la mitad (`e.rw`=.5; `SH()`/`SD()` usan `GN`, el nº de enemigos con que empezó el combate, y `TE().rw`; la mascota recibe .5 por Limito).
  8. Recluta (k10) «Compañerismo» 📣 (`cmp`, `cmpFall`): cada recluta caído sube `CMPN` (a 0 en cada `spawn`) y los que quedan hacen +`CMPA`=20 % de daño cada vez (`eAtk`); sale «¡Por el compañero!» sobre ellos.
  9. Shinobi musaäshi (k3) «Camuflaje» 🌫️ (`camMiss`): empieza con `e.cam` y `e.sur` (puestos en `spawn`). Los `CAMN`=2 primeros golpes que recibe (`hitFoe`/`dealFoe`: básicos, habilidades y magias; los golpes suelen tener 2 impactos) FALLAN («¡Falla!»; `e.cam` los cuenta); sangrado y veneno no cuentan;
    el ataque final de Valerius (efectos.js) quita `cam` sin fallar. Su 1.er ataque hace ×`CAMA`=1,5 (`eAtk`, se quita en `enemyTurn`). Se ve con un velo: `.foe.cam img` (`camp` en `style.css`, opacidad y brillo que pulsan; sin `opacity` en `.fx`).
    Los 3 tienen tarjeta (`TRI`), cartel de la primera vez (`trSeen`: `div`, `compa`, `cam`, ya puestos en `tools/probar_combate.js`), AFK (`AFK_DIV`=1,5 vida por limo; `AFK_CMP`=1,1 daño) y copia en `tools/equilibrio/core.js`.
  10. Guerrero de la kusarigama (k4) «Cadena» ⛓️ (`trHit`, `TRAIT[4]`): tras morder, `CADP`=35 % de dejar al aliado Aturdido (`STN`=`CADT`=1: pierde su siguiente turno; no se acumula si ya lo está). Animación (`clan_anim.js`): se queda quieto; gira, lanza y corta con los dibujos y el juego solo añade el arco del corte (sin cadena dibujada por código: quedaba falsa). Tarjeta `TRI.cadena` (icono `t_chain`, provisional ⛓️), cartel de la 1.ª vez (`trSeen.cadena`), copia en `core.js` (sin AFK propio: el aturdimiento no se modela en `grpEq`).
- ICONOS Y TARJETA: `updBadges()` (en `render`; `trUpd()` solo pone las clases `fury`/`prey`) pinta en la FILA ÚNICA de cada enemigo vivo (`.sbs`, justo sobre su mini barra `.ehm`; `foeRow(e)`):
  primero el cuadradito del rasgo `.etr` (borde naranja), luego «protegido por la Coraza» (`.cz`, azul), 📌 de la presa (`.pr`, rojo) y sus estados (`foeSt(e)`, de CADA enemigo).
  Si no caben en el ancho del enemigo se encogen (`--isz`, mín. 16 px).
  El cartel de nombre sube sobre la fila si chocan.
  Tocarlo (cualquier `.sb[data-tr]`) abre `trCard` (tarjeta `#trc`: nombre, qué hace y cómo pararlo; se cierra pulsando fuera o con ✕; el combate NO se para).
  CARTEL DE LA PRIMERA VEZ: `trIntro()` (a 1,1 s de cada `spawn`), ventana con botón «¡Entendido!» que sí para el combate (`tutPause`);
  lo visto va en `S.trSeen` (`{caza:1,…,prey:1}`); no sale hasta que `S.tutHeal`===2 ni mientras haya otra ventana.
- MARCAR PRESA (QoL): con grupo, tocar un enemigo en la arena (si NO se está eligiendo objetivo de una habilidad) lo marca (`PREY`, borde rojo discontinuo y 📌);
  volver a tocarlo la quita; se borra en `spawn` y al caer.
  Los básicos y magias (`autoT`) van a la presa mientras viva.
  Pista de 1.ª vez en el cartel (`prey`).
  Los elementos `.foe` son táctiles solo con grupo (`.arena.grp`).
