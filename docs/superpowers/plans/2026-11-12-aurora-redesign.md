# Aurora editorial: implementación local

Rama: `redesign/ego-v2`. La referencia es la versión editorial clara, no el antiguo portfolio de escritorio. Se conserva el porcelana y la textura de papel; las veladuras emplean exclusivamente el token verde petróleo `primary` con alpha .10, .06 y .075 en las tres veladuras CSS actuales.

Dos capas de degradados fijos modifican su superposición mediante desplazamiento, rotación y escala ligados al scroll. Los recorridos oscilatorios están acotados para seguir variando en páginas largas. Un único listener pasivo agrupa eventos en requestAnimationFrame; no hay trabajo de animación en reposo, lecturas de geometría, nuevos paquetes, filtros blur o canvas. Movimiento reducido detiene el efecto incluso al cambiar durante la sesión. El fondo está compartido por las rutas desde App.

## Evidencias de esta sesión

- Build y typecheck correctos. Lint: 0 errores, 10 avisos en archivos ajenos al cambio. Detector Impeccable del componente: sin hallazgos.
- Prueba Playwright del fondo observada fallar antes de implementarlo y pasar después: decorativo, sin capturar puntero, responde a scroll, movimiento reducido en caliente y sin desbordamiento horizontal.
- Suite unitaria: 137/139. Fallan `opens a project by stable ID` y `does not offer empty gallery slides` en ProjectsArchive.test.tsx, que monta páginas directamente sin App ni aurora. Son expectativas sobre contenido y cantidad de diapositivas de GameVision.
- E2E: 31/33. Fallan las expectativas sobre el texto `opens your email app` y ausencia de diapositivas de GameVision. No se modificaron contenidos ni galerías.
- Control de tamaño: rama sin la integración JS de aurora 82142 bytes gzip; con ella 82509 bytes (+367). Presupuesto existente 81920: ya se excedía por 222 bytes; ahora por 589. No se amplió el límite para ocultarlo.
- Sonda de scroll de 4 segundos en Chromium headless: a 1440px, p95 16.7ms oculto/visible; a 390px, 16.7/16.8ms. Cero intervalos >50ms en ambos casos. La sonda compara la composición gráfica oculta/visible con el listener presente; no es una medición completa antes/después ni una garantía en hardware móvil.

Pendiente: revisión del usuario en movimiento y prueba en un teléfono físico. Las capturas solo comprueban composición y no acreditan fluidez. El propietario autorizó el 12 de noviembre el commit y push junto al resto de cambios; esta autorización no incluye merge ni despliegue manual a producción.
