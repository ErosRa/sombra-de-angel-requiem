# Interfaz: tienda (Daren y Orin)

Archivo: `src/js/tienda.js` (CSS al final de `style.css`, bloque «TIENDA»). Misma pantalla para los dos comerciantes.

- Estado por comerciante en `SHST[id]` (`daren`, `orin`): pestaña (`b` comprar / `s` vender), búsqueda `q`, filtro `cat`, objeto elegido `sel`, cantidad `qty`, mensaje `msg`. `shReset(id)` lo reinicia al abrir la tienda.
- Daren: contenedor `#shopv` (dentro de NPCs → Tienda). Orin: `shShell("orin")` dentro de su ventana (`wandView`, modo `shop`). El botón ◀ y ✕ de Orin llevan `data-w` y los trata `wandTalk`.
- Comprar: Daren vende objetos (`SHOPO`, precios `price`, límite diario `itBuyLeft`, máx. 99); Orin vende materiales (`ORIN_SHOP`, `orinPrice`). Vender: `sellList`, `sellMax` y `sellMat` (dinero del comerciante `MER`, ver `equipo/materiales_y_taller.md`).
- Cuadrícula de casillas con icono, nombre, precio y cuántos tienes (borde = rareza; apagada si no se puede comprar o vender). Al tocar una se abre la ficha pegada abajo (cantidad −10/−1/+1/+10/Máx o escribirla, y un solo botón grande).
- Buscador sin tildes ni mayúsculas. Filtros (`SHG`): Recolección, Criaturas, Jefes, Clan; solo salen los que tienen algo. Daren en «Comprar» no lleva filtros (solo 6 objetos).
- Repintado: `shUpd` (lo llama `updShop` en cada `render`) solo repinta si cambió algo (`shSig`); al escribir se repinta solo el cuerpo para no perder el foco.
- Orin tiene además las pestañas «Recetas» y «Esquirlas» (`docs/interfaz/taller_orin.md`).
