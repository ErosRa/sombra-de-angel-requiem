# Progresión: niveles y equilibrio

Léelo al tocar niveles, vida de enemigos, experiencia o la curación entre combates.

- Niveles y equilibrio (ajustado con simulaciones; constantes sueltas junto a `lvM` en src/js/):
  - Nivel máximo de personajes: `LVMAX=40`, igual para todos.
    Las estrellas (copias de invocación) NO dan nivel ni stats; de momento solo se cuentan (futuro: pasivas).
  - Stats por nivel: `lvM(L)=1.1^(L-1)` (misma curva para personajes y enemigos).
    (El Radiante ×2 se eliminó el .)
  - Nivel de enemigo: `foeOf(n).lv` = `lvOfStage(n)` (jefes `BLVZ`=[2,4]: +2 en la Selva y +4 en el Clan; Valerius +3): Selva etapa n → Nv n;
    Clan 31-50 → Nv 31-40 (1 nivel cada 2 etapas); después +1 por etapa hasta el tope de enemigos `FLVMAX=50` (etapa 60; jefes también topados a 50).
    Tope de nivel del jugador: `lvMax()` = `min(LVMAX, lvOfStage(S.best))` (nivel de la última etapa superada; en el tope la exp sigue llenando la barra pero se queda justo por debajo del siguiente nivel (al subir el tope, sube de nivel con la siguiente victoria; sin reinicio)).
    El tope se ve siempre: «Nv 12/20» en las tarjetas de combate y en Estadísticas, donde tocar «/20 ⓘ» abre `lvCapShow` (tope actual y etapa del siguiente).
    Pasado el 40 el jugador se compensa con equipo/stats, no con nivel (decisión del usuario).
  - Vida del enemigo `eMax()` = `eMaxOf(f)` = `HIT_REF(142, golpe del protagonista Nv1) * ehpHits(lv) * lvM(lv) * multiplicador`, con `ehpHits(L)=5+min(L,30)/4` y multiplicador: normal `NHP`=1,35;
    jefe `BHP`=2,2 × `BHPN[etapa]` (10: 0,75 · 20: 1,4 · 30: 0,65 · 40: 1,2 · 50: 1,3; el resto 1);
    desde la etapa 11 los normales llevan además `lateK`: vida +15 % (11-30) y +25 % (31+), daño +20 % y +50 %, entrando entre la 11 y la 13 (MID) y de MID a LATE entre la 31 y la 33 (`LATER`=3);
    además desde la 31 la FUERZA DEL CLAN `clanK(f)` (vida y daño ×`CLK` por etapa y ×`CLKB` en jefes, ver `docs/equilibrio/dificultad.md` «EL JUEGO EMPIEZA EN EL 30»);
    Valerius ×2.
    Daño `eAtk()*3` = `EHIT(40)*lvM(lv)*rampa` (rampa `min(1,(lv+4)/19)`, suave hasta Nv15; desde el 2026-11-30 además `EARLY`: +25/50/60/55/25/10/10 % en niveles 2-8 (6 y 7 bajados de +40/+25 el porque eran un muro con el equipo de 2 (protagonista y el aliado invocado al empezar): 62 % y 37 % a la primera), salvo en incursiones, porque el principio se ganaba sin jugar; ×`NATK`=1,6 normales, ×1,1 jefe, ×0,95 Valerius) × una subida extra del 0 al +50 % entre Nv10 y Nv30 (retoque: al usuario le parecía demasiado fácil a Nv34 vs Nv38 sin equipo; el inicio del juego no cambia).
    `ULTM=15` = multiplicador del ataque final de Valerius.
    `LYH` baja a 6 %.
    Cuánto quita un golpe de un enemigo NORMAL a un personaje del MISMO nivel, sin equipo ni mascota (cuenta hecha el con las fórmulas del código: `eAtkOf`*3 menos la defensa del personaje, entre sus PV):
    protagonista/Valerius (PV bajos) Nv1 9 %, Nv5 17 %, Nv10 27 %, Nv15 42 %, Nv20 46 %, Nv30 y Nv40 56 %;
    Lyra (más PV) 6 %, 12 %, 18 %, 28 %, 32 %, 38 %.
    Aun así, ningún golpe normal mata de una vez a un personaje con la vida llena: da tiempo a usar pociones.
  - Experiencia: `xpWin(Le)=10*Le`, `xpNeed(l)=kLv(l)*10*l` con `kLv(l)=4,8+0,4·l` hasta el Nv 29 y desde el 30 además `+XLC·(l−29)²` (`XLC`=11,6; decisión del usuario: del 30 al 40 ~4 días de un jugador normal; afecta también a las mascotas, que usan `xpNeed`);
    `xpFor()` la ajusta según la diferencia de nivel (+10%/nivel por debajo, hasta ×1.5; −15%/nivel por encima, mínimo 5%) y los jefes/Valerius dan ×3.
    El AFK también da experiencia (`giveXp(k,quiet)`).
  - Lyra cura un número fijo a cada aliado por turno: su ataque × `LYK`(.55) × (1+sanación/100).
    Ver `docs/equipo/por_personaje.md` («CURA DE LYRA Y SANACIÓN»).
    LYRA SOLA (`lyraSolo`): si es la única viva su ataque básico no cura («Sin fuerzas») y el automático no lanza la Bendición;
    puede usar objetos (Pluma de fénix para revivir) y magias.
  - Personajes nuevos llegan con nivel = nivel del protagonista − 2.
    Partida nueva empieza con 3 cristales (una primera invocación).
  - Objetivo de dificultad SIN equipo y solo con mascota (simulación, 3 personajes): mismo nivel ≈ −23 % PV;
    +4 niveles con habilidades ≈ −57 % PV y gana ~80 % (sin habilidades solo ~40 %);
    jefe +2 niveles ≈ 60-70 % de victorias con habilidades (hacen falta objetos/equipo).
    El equipo futuro del protagonista debe compensar esto.
    Mascotas: SOLO la equipada gana experiencia (`petXp`); sus subestadísticas planas siguen sumando todas las desbloqueadas.
  - Prueba de equilibrio (anterior): simulación Monte Carlo en el scratchpad de la sesión (equipo de 3 vs enemigo del mismo nivel: pierde ~15% de PV; jefe ~60%; +3 niveles ~35%).
- CURACIÓN ENTRE COMBATES (`nextStage`, orden del usuario): si la etapa es LIBRE (`canLoop()`: etapa ≤ último punto de control `cp()`, valga para «Repetir etapa» y para avanzar por etapas ya superadas) tras cada victoria TODOS los aliados quedan con la vida al máximo y los caídos reviven con la vida llena (y sin veneno).
  En el tramo nuevo (etapa > `cp()`) sigue el desgaste: +25 % de la vida máxima a los vivos y los caídos reviven con el 30 %.
  Al ganar el combate del propio punto de control (etapa 5, 10, 20…) la etapa que acaba de superarse ya cuenta como libre, así que entras al tramo siguiente con la vida llena (igual que al reaparecer tras una derrota).
  El modo AFK (`afkRate`) ya suponía vida llena en cada combate; el simulador no modela esta recuperación, así que no cambió.
