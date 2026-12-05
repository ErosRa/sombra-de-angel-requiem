# Economía: oro, piedras, farmeo y precios (números vigentes)

Notas del tema: `simulador.md`, `objetivos.md`. Detalle de sistemas: `docs/equipo/niveles_y_piedras.md`, `docs/progresion/farmeo.md`, `docs/mercado.md`.

## Oro por victoria
- `rew` = `10·1,08^(etapa−1)` (etapa 31: 101; 40: 202; 50: 435).
- Los jefes dan ×8 SOLO la primera vez que se vencen (`S.stage>S.best`); repetidos, lo normal. La AFK nunca cobra ×8.
- AFK 8 h en la etapa 31 ≈ 340-460 victorias → 34.000-47.000 oro.
- Precios de objetos de Daren y de Orin: `·1,08^(etapa)`. El cupo diario completo de Daren ≈ 3,2 h de farmeo en cualquier etapa.

## Subir de nivel las piezas
- Piedras `stoneL(l)=round(1+0,1·l+8·(l/50)^6)` (2 en el 10, 4 en el 30, 7 en el 40). Oro `upCost`=`50·1,127^l`. (Simulador: `P.UPG`/`P.UPGB` para probar precios.)
- Piedras: normales 12 % de drop, jefes 20 %.
- Con estos valores (10 jugadores): etapa 40 día 7,6; etapa 50 día 19,4; en la 50 quedan ~5k de oro y ~300 piedras (se usan las dos). Hasta la 50 lo que frena es la RAREZA (fabricar).

## Farmeo
- `JOBS.base`: madera 1/31, mineral 1/32 por segundo (+12 % por nivel de oficio, `FLMAX`=15, almacén `FCAP`=100 ampliable).
- Producción sin pergamino: madera 1,9/min (nivel 1) → 5,2/min (15); mineral 1,9 → 5,0/min. 2500 unidades: ~8,0 h (madera) y ~8,3 h (mineral) al nivel 15.
- El nivel de oficio sube con las unidades recogidas (`fNeed`, ~1740 hasta el 15): llegar al 15 ≈ 9,5 h de trabajo. Esquirlas (10 % por mineral desde el nivel 8): ~20 por hora.
- Simulador: `prog.js` `JB` copiado y vigilado por `comprobar.js`.

## Precios de venta de materiales
- Madera 20, mineral 24; materiales de enemigos: colmillo de lobo 24, piel de lobo 20, colmillo de jabalí 28, cuero de jabalí 24, ala de murciélago 24, gel de limo 20, escama de serpiente 32, seda de araña 32, ceniza ardiente 32, garra de oso 40, ectoplasma 40.
- Jefes: colmillos de los alfa 500, núcleo de la Bestia 1200, escama de dragón / núcleo de gólem / tentáculo 600. Clan: acero 60, sello 2400 (algo menos que 50 aceros = 3000, para que fundir no dé ganancia vendiendo).
- Farmear madera o mineral vende ≈6.000 oro/h al nivel 1 y ≈16.000 al 15, frente a ≈24.000/h de combate en la 31; el acero suelto del Clan añade ≈4.500 oro/h.
- Tope: Daren paga 20.000 y Orin 10.000 al día, así que vender no sustituye al combate. La tienda de Orin usa `ORP` (precios antiguos, no se encarece).

## Recetas
- Guantes de la Selva: seda de araña · Anillo de la Selva: garra de oso · Colgante de la Selva: escama de serpiente · guantes del Clan: gel de limo · colgante de ámbar: gel de limo · guantes del lobo alfa: ala de murciélago · anillo de ónice: gel de limo (ectoplasma y ceniza ardiente solo en la tienda de Orin, para las etapas 46-55).
