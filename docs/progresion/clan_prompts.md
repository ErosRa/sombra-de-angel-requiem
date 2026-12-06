# Clan 31-60: lo que falta y prompts listos para Sonnet

Léelo cuando el usuario pregunte «¿qué más?» o «¿qué queda del Clan?». Diseño completo en `docs/progresion/clan_31_60.md`.
Regla: al terminar una fase, BORRAR su bloque de aquí (y marcarla HECHO en `clan_31_60.md`). Si soy Haiku, dar el prompt y no hacer la fase.
Cada fase en una sesión NUEVA de Sonnet; en cada enemigo, proponer antes 2-3 animaciones y esperar a que el usuario elija.

## Orden
1. F4 Erik (jefe 50).
2. F6 La noche roja (56-60): Oscuro, Lobo de la noche roja y Nika.
3. F7 Equilibrio hasta la 60 (Sonnet; si los números no cuadran al primer intento, Opus).
Además, cuando el usuario traiga las hojas de Gemini: repetir la hoja de ataque del Carnicero sin estela (hoy 3 poses) y las del Shinobi.

## F4 Erik
```
Lee CLAUDE.md y docs/progresion/clan_31_60.md (jefe 50 Erik, «Estado del código»). Haz la FASE F4 (jefe 50, Erik, hijo de Ivar):
1. Mecánicas: «Máscara de Hikiïo» 🎭 (−40 % de daño recibido hasta que se rompe: al recibir 3 críticos o al bajar del 50 %;
   cartel «¡Se rompe la máscara!»; sin máscara +30 % de velocidad), «Lanza de dos puntas» (cada golpe da al objetivo y al aliado
   de al lado, 70 % cada uno) y «Tajo en X» (cada 4 turnos, golpe fuerte al aliado con más vida que lo deja envenenado).
   Que la máscara se vea en su fila de iconos y en su tarjeta.
2. Arte: ANTES, proponme 2-3 animaciones de ataque y espera a que elija. Dame el prompt para Gemini (fondo blanco, sin estelas
   blancas; armadura pesada, máscara ceremonial, coleta larguísima, lanza de dos puntas) y recórtalo con tools/hoja_enemigo.py.
   Si hace falta, un segundo reposo SIN máscara (con la cicatriz) para cuando se rompa.
3. Frase de entrada corta en src/textos.js, en globo (globo.js). No es mascota. Botín de jefe (Sello del Clan).
4. Copia en tools/equilibrio, comprobar.js OK, prueba en móvil (420 px) con 2 aliados, notas al día, marca F4 como HECHO
   y borra su bloque de docs/progresion/clan_prompts.md.
```

## F6 La noche roja
```
Lee CLAUDE.md y docs/progresion/clan_31_60.md (capítulo 6, enemigo «Oscuro del Lobo», «Lobo de la noche roja», jefe 60 Nika,
«Estado del código»). Haz la FASE F6 (etapas 56-60):
1. Oscuro del Lobo: rasgo «Desvanecerse» 🌑 (esquiva el 50 % de los golpes normales; los críticos siempre le dan), mascota
   y botín según la nota. Arte: proponme antes 2-3 animaciones; dame el prompt para Gemini (fondo blanco, sin estelas blancas).
2. Lobo de la noche roja: el Lobo recoloreado (negro, ojos rojos, sin imagen nueva) con rasgo «Manada» 🐺 (+15 % de daño por
   cada otro lobo vivo) en lugar del Cazador.
3. Jefe 60 Nika (loba enorme, ojos gris y azul): «Ojos distintos» (cada 2 turnos: gris = −40 % daño recibido; azul = +40 % daño
   y muerde al aliado con menos vida; visible en sus iconos y tarjeta) y «Aullido» 🌕 (al empezar y al 50 %: arena en rojo y
   el equipo −20 % de daño 2 turnos). Al ganar se desvanece en llamas oscuras (no muere). Frase en globo. Mascota alfa «Nika».
   Proponme antes sus animaciones. El Lobo (Van) NO sale.
4. Copia en tools/equilibrio, comprobar.js OK, prueba en móvil (420 px) con 2 aliados, notas al día, marca F6 como HECHO
   y borra su bloque de docs/progresion/clan_prompts.md.
```

## F7 Equilibrio hasta la 60
```
Lee CLAUDE.md, docs/equilibrio/dificultad.md y docs/equilibrio/simulador.md. Haz la FASE F7 del Clan:
completa CLK/CLKB/BHPN hasta la 60 (faltan 45, 51-60) y calibra con calib.js (~80 % normales y ~60 % jefes con el poder
recomendado). Enséñame los números antes de aplicarlos. comprobar.js OK, notas al día, marca F7 como HECHO, borra este bloque
y el pendiente 25 de docs/pendientes.md (renumera).
```
