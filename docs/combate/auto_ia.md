# Combate: IA del automático «Inteligente»

Código: `src/js/auto_ia.js`. Habilidades por personaje (`S.au[id].m`), objetos y magias con un selector común `S.aiw={i,m}` («🧠 Inteligente» por defecto / «✋ Mis ajustes» = los ajustes manuales de `auto_objetos.js` y `auto_magias.js`).
Solo funciona en etapas ya superadas (`autoOk`). Orden en cada turno (`combate.js`): objetos → magias → habilidades → ataque básico.

Ideas comunes (`iaFoe`, `iaHit`, `iaDanger`):
- Golpe esperado = `eAtk()` × (1 − defensa del aliado) × escudo × Provocar. Aliado «en peligro» = le queda ≤1,8 golpes o menos del 30 % de vida.
- Enemigo «casi vencido» (no jefe, <12-20 % de vida): no se gasta barra ni objetos; basta el ataque normal.

HABILIDADES (`iaSkill`)
- Revivir (Lyra) antes que nada si hay un caído y hay 3 segmentos.
- Lyra: Luz sanadora si 2+ aliados <60 % o uno <50 %; Provocar si un compañero está en peligro (o jefe con alguien <60 %) y ella tiene >50 %; Bendición si no está casi vencido.
- Valerius: Espada sísmica (espera a 3 segmentos con 2+ terrestres); Golpe quebrantador contra jefes o defensa >10 % con `BRK<=0`; si no, Ataque final.
- Kuro: Sombras contra voladores; jefe: veneno → sangrado → Sombras; normal con mucha vida: sangrado → veneno → Sombras; con poca vida: Sombras. Salta veneno con `FP>1` o poca vida, sangrado con 3+ o poca vida. Con barra llena y nada útil, lanza la de siempre (`kKey`).

OBJETOS (`iaItem`)
- Fénix si hay caído y Lyra no puede revivir. Panacea con 2+ estados malos. Antídoto a un envenenado <65 %.
- Curar: apuros (peligro o <30 %): Ultra poción → Elixir (<25 %) → Poción; si alguien puede lanzar Cura y la vida es ≥30 %, deja la Cura a la magia.
  Moderado (<50 %): Poción solo si nadie puede lanzar Cura, el actor no tiene la barra llena (salvo Lyra) y quedan más de 2 (sin límite en jefe o 2+ heridos).

MAGIAS (`iaMagic`)
- Cura si peligro o <50 %. Escudo y Hielo si es jefe o algún golpe quita ≥12 % de vida, y el enemigo tiene >35 %, sin estar puestos. Prisa en jefe o enemigo >60 %. Relámpago si el enemigo tiene >25 % y no quita la barra a la habilidad que tocaba.
- Reflejos y Foco, siempre a mano.

PENDIENTE: el simulador (`tools/equilibrio`) no usa esta IA; números (1,8 golpes, 12 %, umbrales) a ojo, sin simular.
