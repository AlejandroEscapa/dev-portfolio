# Diseño del portfolio

Actualizado el 15 de noviembre de 2026. Guía del estado actual y decisiones vigentes; las propuestas pendientes viven únicamente en el [roadmap](docs/design/2026-11-11-roadmap-anti-slop.md).

## Dirección

Portfolio editorial luminoso y geométrico. Modo Experience: el trabajo, los medios y la trayectoria llevan el peso. Usar alineación, escala y espacio para ordenar; evitar decoración que compita con el contenido. Conservar retrato, aurora tenue, paleta Porcelana/Petróleo y navegación directa como base.

## Implementación y valores

Los tokens de src/styles/tokens/ y las reglas efectivas de src/index.css describen los valores implementados. No reconstruir la escala a partir de propuestas históricas. Regenerar mediante npm run tokens; no editar src/styles/generated a mano.

La dirección tipográfica usa Space Grotesk para encabezados y Geist para cuerpo/UI, con mono puntual. Comprobar tokens y carga en index.html antes de cambiar familias, pesos o tamaños. Usar ancho de lectura moderado y revisar ES/EN, zoom de texto y fallback.

Un acento petróleo; texto claro en CTA de fondo acento. Los ratios históricos de muestras de paleta no certifican los estados actuales: medir texto, hover, foco y controles con los colores realmente aplicados.

## Composición actual

- Portada: hero «Firma de fondo»: la firma AOE en trazo petróleo muy suave detrás del retrato recortado y del texto (se escribe al cargar), nombre, rol, lede y acciones a la izquierda; la cabecera mantiene su firma fija, sin relevo. En escritorio y tableta la firma es más grande que el hero y sangra por sus bordes, y se recorta con la silueta del retrato, así que nunca lo cruza: el avatar manda. El retrato sube hasta compartir centro con el texto y se funde antes de la base. Desde 1025 px la escala de la web es fluida (90 % en 1440 px, 100 % hacia 1900 px), el hero llena el primer pantallazo y la cabecera comparte la columna de 76rem. [Diseño](docs/superpowers/specs/2026-12-03-hero-firma-fondo-design.md) · [gran escala y firma](docs/superpowers/specs/hero-signature.md). Después: catálogo único filtrable por plataforma; herramientas; experiencia; formación/certificaciones; contacto.
- Proyectos: la portada filtra el catálogo por plataforma y lo presenta en capítulos (01 móvil, 02 personales, 03 IA): etiqueta lateral fija con número, título y recuento, y filas horizontales compactas que alternan el lado de la imagen. Bajo 1025 px la etiqueta pasa arriba; bajo 641 px cada fila apila imagen y texto. Un filtro oculta los capítulos vacíos. El archivo organiza los mismos grupos con filas detalladas. [Maquetas](docs/maquetas/2026-12-04-proyectos-portada-maquetas.html) (opción 3).
- Fichas en `codex/project-detail-showcase`: cabecera editorial, acciones reales, galería protagonista de ancho completo y relato siempre abierto: qué permite a la izquierda y, en un panel petróleo, cómo funciona con los datos del proyecto. Paleta y tipografía conservadas; [decisiones y verificación](docs/design/2026-11-24-project-showcase.md).
- Cómo uso IA: flujo de tres pasos sobre una línea, método en tres bandas de petróleo y enlaces a los casos donde se adapta. [Diseño y alternativas](docs/superpowers/specs/2026-12-02-ia-ficha-escala-design.md).
- Experiencia: dos bloques editoriales desplegables: ambos abiertos inicialmente y plegables de forma independiente, con Creators destacado y trayectoria anterior compacta. No hay selector de cronología alternativa.
- Certificaciones: bento 2×2 adaptable; una columna en tamaños estrechos.

## Medios y encuadres

Catálogo y orden: src/data/case-studies.ts. Render: ProjectMedia y ProjectGallery. Recursos activos en public/images/projects y public/videos; material de revisión separado en docs/media-review.

Respetar proporción y legibilidad. El marco común no exige rellenar toda la caja ni igualar espacio libre entre imágenes de proporciones distintas. Usar el ajuste selectivo card/detail del modelo cuando sea necesario; evitar zoom global.

Logos originales centrados y contenidos en superficie secundaria. En el detalle se presentan con sus colores íntegros, sin contraste añadido, mezcla de color ni recortes; la portada y el archivo conservan su integración anterior. MatchVision tiene un PNG generado alternativo no conectado: no sustituir el logo original automáticamente. Evitar recortar marca, títulos o controles para aumentar tamaño.

Casa usa vídeos sin pista de audio, controles, poster y preload=none. Las galerías tienen flechas y puntos; con cero/un medio no muestran controles. Revisar teclado y comportamiento de vídeo al cambiar composición.

No simular capturas de productos inexistentes. Sync muestra demo con datos ficticios; AE Agent Harness usa ilustraciones conceptuales. La etiqueta AI Insights de una captura no acredita coaching operativo.

## Movimiento y accesibilidad

Aurora compartida entre rutas desde App, con listener pasivo y rAF; movimiento reducido desactiva sus transformaciones. El estado estático debe conservar lectura y acciones. No secuestrar scroll ni exigir hover para información esencial.

Preservar teclado, foco visible, controles semánticos, textos alternativos y tamaños desde 320 px. Comprobar alturas bajas y contenido largo: el objetivo de primer viewport nunca justifica recortar información.

## Cambios de diseño pendientes

Consultar fases 1–6 del roadmap. La dirección de experiencia ya está implementada; las verificaciones y revisiones restantes están en el roadmap.

## Escala de escritorio — 2 de diciembre de 2026

Desde 1025 px la base es el 90 % de la letra del navegador, en porcentaje para respetar la de cada visitante. Ningún texto visible baja de 12 px ni ningún botón de 44 px. Los tamaños en px de la escala siguiente son los de la base al 100 %.

## Escala tipográfica compartida — 15 de noviembre de 2026

Roles en src/styles/tokens/semantic/typography.json: page-title (36–80 px), section-title (32–48 px), chapter-title (24–32 px), item-title (21–28 px), detail-title (19–22 px) e intro (17–18 px). Space Grotesk conserva títulos; Geist, lectura e interfaz. No añadir clamps locales para estos mismos roles.

Proyectos, stack y experiencia comparten introducción de 65ch como límite, interlineado 1.65 y margen superior de 1.25rem. El ancho efectivo se limita al contenedor en móvil. Contacto aprovecha su columna; el hero y el resumen de ficha mantienen sus funciones particulares. No añadir introducciones de relleno a formación.

Títulos balanceados y párrafos con ajuste pretty. Tracking de display -0.03em y títulos pequeños -0.025em. El puesto actual destaca por peso dentro de la escala de puestos. Formación comparte escala con los títulos de proyecto y certificaciones usa detail-title.

Verificación de esta pasada: build y 145 pruebas unitarias correctas; 14 comprobaciones de tokens correctas; detector de tipografía sin hallazgos. Portada EN medida a 1440, 902, 768, 390 y 320 px; revisión ES móvil en experiencia y ficha, archivo sin desbordamiento. Esta pasada no acredita una auditoría completa de zoom ni todos los proyectos en ambos idiomas.

## Flujo de proyectos consolidado

Portada para descubrir y filtrar, archivo para comparar por contexto y ficha
para profundizar. Acceso directo a cada ficha desde ambas listas. Filtro en URL;
retorno contextual y restauración mediante RouteScroll, con fallback al archivo.
Archivo: resumen ampliado, dos aspectos, hasta tres tecnologías y una única fila
enlazada sin controles anidados. Conservar geometría compartida, orden y lectura
completa; no usar recorte de texto para forzar igualdad de alturas. El contenido
específico de las fichas sigue pendiente según el roadmap.
