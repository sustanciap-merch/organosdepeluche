# Premortem de la tienda (merch.sustanciap.com) · 2026-12-08

«Imaginemos que en un mes la tienda falló. ¿Por qué?» — ordenado de más a menos grave.

## Riesgos altos
1. **n8n deja de recibir pedidos** (flujo apagado, error, o se acaban las ejecuciones del plan de n8n Cloud; hoy van 640 ejecuciones de producción en el periodo). Todo pedido pasa por ahí. Desde hoy la clienta ve un aviso y no se pierde en silencio, pero igual se pierde la venta. → Revisar el límite del plan de n8n y que el aviso de error lleve un botón de WhatsApp.
2. **Alguien publica sin querer.** Subir a la rama `tienda-merch` = publicar en Vercel al instante (hoy otra conversación publicó cambios que no estaban aprobados). → Publicar solo con el sí de Paula; idealmente una rama de «borrador» con vista previa de Vercel.
3. **El pago con Wompi aún no se ha probado en la tienda nueva** (solo contraentrega). Si algo del regreso de Wompi o del cambio de «Pendiente» a «Pagado» falla, se nota con el primer pago real. → Vigilar el primer pago o hacer una compra pequeña real.
4. **[ARREGLADO 8-dic] Al volver de Wompi no hay página de «gracias».** Wompi muestra su comprobante, pero al volver a la tienda la clienta ve el inicio normal con el carrito vacío. → Mostrar «¡Gracias! Tu pago…» cuando la página vuelve con `?id=` de Wompi.

## Riesgos medios
5. **[ARREGLADO 8-dic] El carrito no se guarda**: si la clienta recarga, cierra la pestaña o vuelve atrás desde Wompi sin pagar, pierde lo que había elegido.
6. **No hay control de inventario**: se puede vender una talla o un órgano agotado.
7. **Dependencia de servicios externos** (cdnjs para GSAP y el mapa, Google Fonts, Cloudflare Worker de la firma, Google Sheets). Si cdnjs falla, el inicio queda quieto (hay respaldo), pero el mapa de Cobertura podría salir vacío.
8. **Se edita `index.html` y se olvida rearmar `tienda.html`** (lo que ven las clientas) → cambios que «no salen». Siempre `python3 prueba/build_merch.py`.
9. **[ARREGLADO 8-dic] Videos en modo ahorro de batería (iPhone)**: iOS no deja que los videos arranquen solos; hoy queda la portada quieta y **sin botón de play** (no se puede ver el video). → Mostrar ▶ / controles cuando el navegador no deja reproducir.
10. **Meta recibe un PageView extra** cada vez que se abre un producto, y el AddToCart de «2 peluches» manda $130.000 en vez de $125.000 → estadísticas algo infladas.

## Riesgos bajos
11. Pie de página con 6 enlaces que no llevan a nada; sin imagen/descripción al compartir el enlace por WhatsApp/Facebook.
12. Las redirecciones de organosdepeluche/pijamas son «temporales» (307); conservan fbclid/utm (verificado). Si algún día se apaga Vercel, plan B en Wix.
13. Páginas de prueba públicas (prueba-cinematica, inicio-merch, guardado-…): con «noindex», pero cualquiera con el enlace las ve.
14. Textos a confirmar: «en toda Colombia y Latinoamérica».

## Animaciones (revisado)
- **Inicio cinematográfico (GSAP)**: funciona en celular y computador. Si GSAP no carga → inicio quieto y legible. Si la persona tiene **«Reducir movimiento»** activado (iPhone: Accesibilidad › Movimiento; Android: «Quitar animaciones»; Windows/Mac igual) → inicio **quieto** (sin animación) a propósito.
- **Aparición al bajar (.reveal)**, ventanas del carrito/producto, barra de envío, cobertura: CSS; funcionan en todo, también con reducir movimiento (salvo la pista de Cobertura y la barrita, que quedan quietas).
- **Videos de la galería**: arrancan solos en silencio; con «Reducir movimiento» no arrancan solos y muestran controles; con **modo ahorro del iPhone** no arrancan y hoy no tienen botón (riesgo 9).
- **Modo ahorro de batería** (iPhone/Android) no apaga las animaciones de la página (solo puede bajar la fluidez y bloquear videos automáticos). Lo que las apaga es «Reducir movimiento».
