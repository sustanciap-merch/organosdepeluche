# Sustancia P Merch — tienda única

Tienda en línea de Sustancia P: órganos de peluche y pijamas en un solo catálogo, un solo carrito y un solo pago.
Dueña: Paula. Escribe en español sencillo y sin tecnicismos; explica qué cambia para la clienta, no cómo funciona por dentro.

## Carpetas
- `sitio/` → lo que se publica. `index.html` es toda la tienda (HTML, CSS y JS en un archivo). Fotos en `sitio/fotos/`.
- `sitio/prueba/` y `sitio/prueba-cinematica.html` → prueba del hero animado (GSAP). Se rearma con `python3 prueba/build.py` desde `sitio/`. Sin Tag Manager, sin cobros, sin indexar.
- `memoria/` → decisiones, historia y material (fotos de ChatGPT, comparaciones). No se publica. Lee `memoria/README.md` antes de cambiar diseño, imágenes o precios.

## Publicación (importante)
- Hoy la tienda en vivo sale de la rama `main` por GitHub Pages en organosdepeluche.sustanciap.com. **Subir a `main` = publicar al instante.** Nunca subir a `main` sin un sí explícito de Paula.
- La tienda unificada vive en la rama `tienda-merch` y se publicará en Vercel (carpeta raíz del proyecto: `sitio`) en merch.sustanciap.com.
- El dominio sustanciap.com se administra en **Wix** (registros DNS). Los cambios en Wix los hace Paula; tú le dices exactamente qué poner.
- Plan de migración sin caídas: ver `memoria/README.md` → «Migración».

## Cobros y pedidos (no romper)
- Wompi: llave pública de producción en `index.html`; la firma de integridad la hace un Worker de Cloudflare (`wompi-firma…workers.dev`, acepta cualquier dominio). El monto sale de `sum(false)`.
- Pedidos (Wompi y contraentrega): webhook de n8n `…/webhook/wompifirmaparaorganosdepeluchepedidos`, campo `productos` con nombre, talla/color y cantidad.
- Contraentrega: +$5.000 (`CONTRA_FEE`). Solo se menciona en la pantalla de pago contraentrega (no en productos, carrito ni Cobertura).
- Tag Manager GTM-WN76HX43 en `index.html` y `tienda.html` (no en vistas previas). Eventos `view_item`, `add_to_cart`, `initiate_checkout` con `meta` (producto, precio COP, categoría) vía `metaEvento()`. La compra (Purchase) la manda n8n, no el navegador. Los pedidos llevan fbp/fbc/navegador/pagina (`metaIds()`).
- Para probar compras usa `prueba-cinematica.html` (cobros desactivados). No hagas pedidos reales ni envíes datos al webhook sin permiso.

## Precios (fuente de verdad: el código, sección «Precios» de `index.html` y `tienda.html`)
- **Ojo:** `tienda.html` (la que se publica) tiene cambios que `index.html` no tiene (inventario de pijamas, 2026-12-12). NO rearmar con `build_merch.py` sin pasar antes esos cambios a `index.html`: se borrarían. Cambios de precio: editar `index.html` y aplicar el mismo cambio directo en `tienda.html` y las vistas previas. Los precios también están en `sitio/catalogo-meta.csv` (catálogo de Meta).
- Órganos de peluche: todos a $60.000 (Paula, 2026-12-08); sin promo de 2. 1 solo = $60.000 + $14.900 de envío = $74.900; 2 = $120.000 con envío gratis.
- Pijamas (modelos Cardio, Neuro y General): suéter $45.000, pantalón $75.000; suéter + pantalón = $87.000 (Paula, 2026-12-12: volvieron a $45.000 y $87.000 tras unas horas con suéter $55.000 y completa $99.000). La pijama completa muestra «antes $120.000 · ahorras $33.000 · -28 %» (se calcula solo).
- Envío: gratis si la compra (ya con promos) llega a $120.000; si no, $14.900 (Paula, 2026-12-12: antes desde $100.000; así 2 peluches siguen con envío gratis). Una pijama completa sola ($87.000) paga envío ($101.900 en total).
- Variantes (color de iris, talla) = renglones distintos en el carrito.
- **Inventario de pijamas** (Paula, 2026-12-12): hoja «Pedidos Github», pestaña «Inventario». Paula solo cambia «Inicial» (pijamas completas = 1 suéter + 1 pantalón); «Vendidos» se calcula solo con pedidos «Pagado»/«Confirmado» desde la referencia de la celda K2. Tallas con «/» comparten unidades. Solo esa pestaña está «Publicada en la Web» como CSV (`INV_URL` en `tienda.html`); los pedidos NO. La tienda tacha lo que está en 0, muestra «Quedan X pijamas completas» y no deja agregar de más; si la hoja falla usa `INV_RESPALDO`. Los cambios tardan ~5 min en llegar a la tienda. Ya no se usa `AGOTADAS` a mano.
- La «Pijama completa» (Cardio/Neuro/General) no es un producto aparte en el carrito: agrega el suéter y el pantalón con sus tallas y el carrito cobra $87.000.
- Más vendidos, ventas y calificación: constantes `VENTAS`, `MAS_VENDIDOS`, `ORDEN_ORGANOS` y `RESENAS` (nota y reseñas por producto; sin nota = sin estrellas) en `index.html` (números de Paula, no inventar). `CALIFICACION` (4,7) es solo el promedio de la tienda.

## Reglas de trabajo
- Las imágenes deben verse como el producto real. ChatGPT puede limpiar fondos o ampliar bordes, pero no redibujar la felpa ni cambiar formas. Siempre mostrar antes/después.
- Cambios de CSS: Paula puede pedir su «revisor anti IA» (tokens `var(--…)`, nada fuera de alcance, sin tocar contenido no pedido).
- Probar en computador y celular (390×844 y 375×667) antes de entregar.
