# Diseño del portfolio

Actualizado el 14 de noviembre de 2026. Guía del estado actual y decisiones vigentes; las propuestas pendientes viven únicamente en el [roadmap](docs/design/2026-11-11-roadmap-anti-slop.md).

## Dirección

Portfolio editorial luminoso y geométrico. Modo Experience: el trabajo, los medios y la trayectoria llevan el peso. Usar alineación, escala y espacio para ordenar; evitar decoración que compita con el contenido. Conservar retrato, aurora tenue, paleta Porcelana/Petróleo y navegación directa como base.

## Implementación y valores

Los tokens de src/styles/tokens/ y las reglas efectivas de src/index.css describen los valores implementados. No reconstruir la escala a partir de propuestas históricas. Regenerar mediante npm run tokens; no editar src/styles/generated a mano.

La dirección tipográfica usa Space Grotesk para encabezados y Geist para cuerpo/UI, con mono puntual. Comprobar tokens y carga en index.html antes de cambiar familias, pesos o tamaños. Usar ancho de lectura moderado y revisar ES/EN, zoom de texto y fallback.

Un acento petróleo; texto claro en CTA de fondo acento. Los ratios históricos de muestras de paleta no certifican los estados actuales: medir texto, hover, foco y controles con los colores realmente aplicados.

## Composición actual

- Portada: identidad y acciones con retrato; proyectos móviles, personales y Ecosistema IA; herramientas; experiencia; formación/certificaciones; contacto.
- Archivo: filas rectangulares con medio y texto; filtros por área. El mosaico antiguo de cinco elementos no es una restricción vigente.
- Fichas: introducción, galería e información; indicador de scroll hacia el relato inferior, siempre abierto y sin controles de contracción.
- Experiencia: acordeón de categoría única con Desarrollo abierto y vista completa alternativa. Su sustitución está pendiente de decisión, no debe considerarse diseño final aprobado.
- Certificaciones: bento 2×2 adaptable; una columna en tamaños estrechos.

## Medios y encuadres

Catálogo y orden: src/data/case-studies.ts. Render: ProjectMedia y ProjectGallery. Recursos activos en public/images/projects y public/videos; material de revisión separado en docs/media-review.

Respetar proporción y legibilidad. El marco común no exige rellenar toda la caja ni igualar espacio libre entre imágenes de proporciones distintas. Usar el ajuste selectivo card/detail del modelo cuando sea necesario; evitar zoom global.

Logos originales de GameVision/MatchVision centrados en superficie secundaria; conservar su integración visual actual hasta revisar el resultado. MatchVision tiene un PNG generado alternativo no conectado: no sustituir el logo original automáticamente. Evitar recortar marca, títulos o controles para aumentar tamaño.

Casa usa vídeos sin pista de audio, controles, poster y preload=none. Las galerías tienen flechas y puntos; con cero/un medio no muestran controles. Revisar teclado y comportamiento de vídeo al cambiar composición.

No simular capturas de productos inexistentes. Sync muestra demo con datos ficticios; AE Agent Harness usa ilustraciones conceptuales. La etiqueta AI Insights de una captura no acredita coaching operativo.

## Movimiento y accesibilidad

Aurora compartida entre rutas desde App, con listener pasivo y rAF; movimiento reducido desactiva sus transformaciones. El estado estático debe conservar lectura y acciones. No secuestrar scroll ni exigir hover para información esencial.

Preservar teclado, foco visible, controles semánticos, textos alternativos y tamaños desde 320 px. Comprobar alturas bajas y contenido largo: el objetivo de primer viewport nunca justifica recortar información.

## Cambios de diseño pendientes

Consultar fases 1–6 del roadmap. Las alternativas de experiencia permanecen en su documento hasta elegir una. Consolidar aquí la decisión implementada, sin copiar el backlog ni marcar propuestas como realizadas.
