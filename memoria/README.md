# Memoria — Sustancia P Merch

Registro de decisiones para que cualquier persona (o sesión de Claude) entienda qué se hizo y por qué.

## Historia
- **Antes:** dos landings separadas en GitHub Pages: organosdepeluche.sustanciap.com (con Wompi, contraentrega, n8n y Tag Manager) y pijamas.sustanciap.com (sin cobro real: su botón de pedido solo funcionaba en la herramienta donde se diseñó).
- **Dic 2026:** se decide unificar en una sola tienda, **Sustancia P Merch**, con base en la landing de órganos de peluche, en el dominio merch.sustanciap.com y publicada en Vercel.

## Decisiones
| Fecha | Decisión |
|---|---|
| 2026-12-02 | El envío es gratis desde 1 órgano de peluche (los textos lo dicen así). |
| 2026-12-02 | Cada color de iris es un renglón distinto del carrito. |
| 2026-12-03 | Pijamas dentro del mismo catálogo (pestañas Todo / Órganos de peluche / Pijamas), con talla en la ficha. Combo camiseta + pantalón $99.900 con envío; prendas sueltas pagan envío $10.000. |
| 2026-12-03 | Mientras no haya fotos de pijamas, se usan los dibujos de la landing vieja. |
| 2026-12-03 | Las direcciones viejas redirigirán a la tienda nueva (pijamas abre la pestaña Pijamas con `?cat=pijamas`). |

## Prueba del hero animado (`sitio/prueba-cinematica.html`)
- Computador: le encanta (chica en marco, peluches flotantes, frase «Rigor científico. Ternura máxima.»). Al deslizar dura una pantalla y sigue la tienda.
- Celular: elegida la **versión B · Portada** (chica a pantalla completa con el título encima). A y C quedan para comparar (`?movil=a|b|c`).
- Descartado: lluvia de peluches; secciones extra (colección horizontal, escena de cama, cierre).
- Peluches flotantes: generados con ChatGPT desde las fotos reales y revisados contra el producto (la tráquea de los pulmones salió algo más larga).
- Foto de la chica: **textura original**, solo color mejorado (se tomó el tono de cada tela de la versión de ChatGPT). En celular se usa una versión ampliada a los lados para que el corazón y el cerebro no se corten; el centro es la foto original.
- Rechazado por Paula: que ChatGPT redibuje la felpa; retocar color sin avisar.

## Inicio de la tienda única (`sitio/inicio-opciones.html`)
Tres propuestas para el inicio de Sustancia P Merch (el hero actual habla solo de órganos). Se comparan con `?op=a|b|c`; se rearma con `python3 inicio/build_inicio.py` desde `sitio/`.
- **A · Dos colecciones:** pantalla dividida, órganos (azul, «Para regalar») y pijamas (morado, «Para la guardia»), título «Para quienes viven la medicina».
- **B · Cinemático:** fondo azul noche, título «Vístete y abraza tu vocación», productos flotando alrededor; al deslizar salen volando y aparece «Para regalar. Para la guardia.»
- **C · Vitrina:** fondo claro, «Sustancia P Merch» gigante y una vitrina de productos que se mueve sola.
Pendiente: que Paula elija (o combine).

## Pendientes y dudas para Paula
- Fotos reales de los pijamas.
- La landing de pijamas decía «tallas XS–XXL» en un texto, pero solo vendía S, M, L y XL. Se dejó S–XL.
- En pijamas, el contador grande decía $125.000 y otro texto $99.900 para el combo; se usó $99.900 (lo que cobraba el carrito).
- El hero dice «12 modelos» y el catálogo tiene 10 órganos.
- El hero todavía habla solo de órganos de peluche; falta decidir el mensaje de la tienda única.

## Migración sin caídas
1. ✅ Guardar el trabajo en GitHub (ramas `fix/colores-iris-carrito` y `tienda-merch`), sin tocar `main`.
2. ✅ Armar la tienda única en `tienda-merch`.
3. Conectar Vercel a este repositorio (raíz: `sitio`, rama: `tienda-merch`) y probar en la dirección `.vercel.app`, incluido un pedido de prueba.
4. En Wix: registro CNAME `merch` → el que indique Vercel. Probar merch.sustanciap.com.
5. Cambio: agregar organosdepeluche.sustanciap.com y pijamas.sustanciap.com en Vercel como redirecciones a merch.sustanciap.com (pijamas → `?cat=pijamas`) y cambiar sus CNAME en Wix hacia Vercel. Actualizar anuncios y Tag Manager.
   Plan B: devolver los CNAME de Wix a `paulaparradiaz-lab.github.io` (la tienda vieja sigue en `main`).
6. Tras 1–2 semanas estables: apagar GitHub Pages, pasar `tienda-merch` a `main`, renombrar el repositorio y hacerlo privado, archivar el repositorio de pijamas.

## Material
`memoria/material-ia/`: fotos enviadas a ChatGPT, resultados y comparaciones antes/después.
