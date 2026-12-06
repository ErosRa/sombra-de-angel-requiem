# Dificultad de combate: números vigentes y su porqué

Los números están en `src/js/` (el simulador los lee de ahí). Aquí, el motivo de cada uno. Objetivos: `objetivos.md`.

## Enemigos normales y jefes
- Normales: `NHP`=1,35 de vida, `NATK`=1,6 de ataque.
- Jefes: `BHP`=2,2; nivel extra por zona `BLVZ`=[2,4] (Selva +2, Clan +4).
- Vida del jefe por etapa `BHPN`={10:.9, 20:2, 30:1.5, 35:1.1, 40:1.2, 50:1.3}.
- Daño extra del jefe `BATKN` (en `eAtkOf`; simulador `bossAtkN`): 20: 1,3 · 30: 1,1.
- `ULTM`=15 (ataque final de Valerius): a 22 casi mataba de un golpe a un enemigo de su nivel.
- `PWREC[30]`=430 (con las 13 piezas de Orin el poder medio ronda 440); `PWREC` +8 % desde la etapa 10 por las mascotas (a ojo, sin recalibrar).

## Rampa de los primeros niveles
- `EARLY`={2:1.25, 3:1.5, 4:1.6, 5:1.55, 6:1.25, 7:1.1, 8:1.1}: multiplicador del daño enemigo por nivel (en el simulador `early`). No afecta a las incursiones.
- Motivo: en niveles 2-8 el daño enemigo era muy bajo (causa de que las etapas 1-7 se ganasen al 98-100 %). 6 y 7 se suavizaron porque eran un muro con el equipo de 2.

## Etapas 11-50
- `MIDA`=1,5 / `MIDH`=1,3 (normales 11-30, ataque/vida); `LATEA`=1,5 / `LATEH`=1,25 (31+); `LATER`=3: el extra del Clan entra poco a poco entre la 31 y la 33.
- FUERZA DEL CLAN `clanK` (vida y daño ×`CLK`): 31 1,05 · 35 1,25 · 39 1,46 · 40 1,6 · 45 2,25 · 49 2,94 · 50+ 3,1. Jefes ×`CLKB`: 35 1,2 · 40 1,15 · 50 1,3. Los jefes se suavizaron porque el jugador intenta el jefe con el 80 % del poder recomendado.
- Curva de niveles `XLC`=11,6 (`kLv`; ver `docs/progresion/niveles.md`).
- Poder recomendado `recPow`/`PWREC` (ver `docs/equipo/poder.md`). Calibrado con `calib.js`: multiplicador con el que el equipo recomendado gana ~80 % (normales) o ~60 % (jefes): 31 1,05 · 35J 1,74 · 39 1,46 · 40J 2,09 · 45 2,25 · 49 2,94 · 50J 4,58; con una rareza menos se ganaba 0-15 %.

## Jefe 30 = equipo de Orin
- Medido con `orin30.js` (13 piezas de Orin repartidas entre los 3, Nv 26, árbol gastado, mascotas, críticos 85 %, 250 pruebas), jefe 30 a la 1.ª: 13 piezas a Nv 20 de media ≈ 67 % · 5 misiones ≈ 43 % · 3 misiones ≈ 19 % · sin Orin ≈ 14 %.
- El equipo da poco en estadísticas planas (arma azul Nv 30 = +45 ataque sobre ~1.000): la diferencia total es un 10-20 % de ataque, así que no se puede hacer un muro más estricto sin subir lo que da el equipo.

## Jefe y punto de control en la 35 (y en cada jefe del Clan: 35, 40, 45, 50, 60)
- Murciélago alfa: `bossAt`/`cpAt` en src/js/ y simulador; jefe `k`=6 (defensa 1, velocidad 1,15 como el Lobo alfa), nivel +4 (Clan), `BHPN[35]`=1,1 (con 1,0: 44 % a la 1.ª / 83 % preparado; con 1,25: 22 % / 79 %; elegido 1,1 ≈ 33 % / 81 %).
- Botín: alas de murciélago (60 %) y sello (ZD.b 15 %). Mascota «Murciélago alfa» (`murcielago_alfa`, pasiva velocidad+ataque `va`, `pw` [1,.5], `g` aaha, 10 % de base como los jefes).
- AFK en la 33-34: ~85-95 de acero cada 8 h con equipo verde/azul.

## Grupos y rasgos
- Números de grupo (`src/js/` línea de `GRPK`): `GRPH`=[1,.6,.45] (vida), `GRPA`=[1,.72,.55] (ataque), `GRPR`=[1,1.25,1.5] (premio), `GRPD`=[1,.6,.5] (materiales).
- `HUNT1`=.5: el Cazador SOLO va a por el aliado con menos vida el 50 % de las veces (en grupo, 100 %).
- `GRPK`={28:.95, 29:.8}: vida y daño de cada enemigo de las etapas 28-29 (eran muros). Valores interpolados, no medidos tal cual.
- AFK con grupos: extras `AFK_BAT`=1,15, `AFK_JAB`=1,1, `AFK_OSO`=1,15, `AFK_VEN`=1,1 (a ojo; ver `docs/progresion/afk.md`).
- Probado y NO aplicado (más suave): pareja .5/.6 y trío .37/.45 → tramos 84/77/67 %; pareja .55/.65 y trío .4/.5 → 82/74/61 %.

## Otros cambios de reglas vigentes
- Invocación sin repetidos mientras falte alguien (`pull`).
- AFK realista: `afkRate` = duración real estimada ÷ `AFK_SLOW`, y 0 victorias si el equipo no aguanta.
- Objetos gastan media barra (`IBAR`, `qReady`); botín de objetos (`DROPS`) −65 %; Prisa 30 s; Reflejos protege los 3 siguientes ataques (`RFLN`, `rflDown`).
- Estrellas de mascotas ×4 salvo la primera; `FLAT` del equipo más alto (set ≈ 12/20/30/45/65 % por rareza).
- Mapa: a la etapa nueva solo desde la anterior (`canGo`); tienda con precio por la etapa más lejana (`price`).
- Sombras hacía ×0,7 en vez de ×1,8 por una constante repetida con el escudo; ahora `SHDM`.
