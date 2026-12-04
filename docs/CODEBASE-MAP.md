# Mapa del portfolio

El trabajo pendiente está en el [roadmap](ROADMAP.md).

## Rutas y composición

index.html → src/main.tsx → LanguageProvider → App.tsx.

| Ruta | Página | Función |
| --- | --- | --- |
| / y /es | pages/Index.tsx | Hero «Firma de fondo» (`components/HeroSignature.tsx`, que en ≥ 761 px sangra por los bordes y se recorta con la silueta del retrato (`alejandro-hero-mask.webp`), y el retrato recortado `public/images/alejandro-hero-cut-*.webp`; decisiones en `docs/superpowers/specs/hero-signature.md`), catálogo en capítulos (`ProjectChapters`: 01 móvil, 02 personales, 03 IA, con etiqueta lateral fija y filas horizontales) con BD Películas después de Casa Húmedo y filtros por plataforma en URL, herramientas, experiencia, formación y contacto. |
| /projects y /es/projects | pages/ProjectsArchive.tsx | Filas comparativas por móvil, personales e IA, con resumen ampliado, dos aspectos y hasta tres tecnologías; filtros solo en portada. |
| /projects/:id y /es/projects/:id | pages/ProjectCase.tsx | Showcase vertical: cabecera editorial, acciones, galería y relato con panel «Cómo funciona». |
| Resto / ID desconocido | pages/NotFound.tsx | Estado no encontrado. |

App monta AuroraBackground, RouteScroll y metadatos de ruta. Nav gestiona navegación e idioma. El retorno de detalle depende de origen home/home-ai/archive; entrada directa vuelve al archivo. Revisar restauración/foco al cambiar esos flujos.

## Responsabilidades

- data/case-studies.ts: siete casos, orden, categorías, estado, tecnologías, URLs y medios; ajuste selectivo de imagen card/detail.
- i18n/translations.ts y context/LanguageContext.tsx: ES/EN y persistencia; i18n/case-story-translations.ts contiene los relatos extensos que comparten el archivo lazy y las fichas lazy.
- ProjectMedia.tsx: imagen/vídeo, preview, encuadre y fallback si falla el recurso. Las tarjetas usan `srcset` con la variante `-720.webp` (la comprueba `ProjectMedia.variants.test.ts`).
- ProjectCase.tsx: composición vertical (showcase), sin marco lateral fijo. Conserva retorno contextual y rutas. La cabecera usa resumen e introducción complementaria; las notas vienen de `mediaNoteKey`. Ver [el showcase](design/2026-11-24-project-showcase.md).
- ProjectActions.tsx: enlaces reales a demo/repositorio público; contacto existente cuando no hay esos destinos; navegación interna al relato. Sin botones ficticios o deshabilitados.
- ProjectMetadata.tsx: lista de plataforma, contexto, arquitectura opcional (`technical`) y tecnologías, sin repetir lo que ya figura en la arquitectura. La renderiza ProjectStory.
- ProjectGallery.tsx: galería de ancho completo con marco estable, controles integrados, teclado, gesto táctil y preload adyacente; sin controles con cero/un medio. Los logos llevan `role: logo`; la ausencia de medios usa un mensaje honesto.
- ProjectMedia.tsx: el modo showcase respeta el archivo completo, colores y tamaño nativo; vídeo con controles y sin autoplay. La representación de tarjetas/archivo conserva su comportamiento previo.
- ProjectStory.tsx: relato estático con descripción, funciones y un panel con la implementación y los datos; dos columnas desde 1025 px, una si falta un grupo. `story.features`, `story.details` y `story.noteKey` determinan las entradas; se omiten grupos vacíos. Añadir títulos y cuerpos en ambos idiomas; no reintroducir contracción.
- AiWorkflow.tsx: «Cómo uso IA» con flujo, método en tres bandas y enlaces a Copiloto Incidencias y Agent Harness (este con su estado).
- Tools.tsx: cuatro grupos (móvil/frontend/backend/IA) en rejilla estática con trabajo profesional y proyectos/formación; sin carrusel ni acordeón.
- Experience.tsx: siete empleos en dos bloques desplegables independientes, ambos abiertos inicialmente, con descripciones bilingües en ambos; desarrollo destacado y trayectoria anterior compacta. Cada empleo lleva un nodo en una línea vertical: verde oscuro los completados y, el actual (`experience-entry--featured`), en `--primary` con halo pulsante solo con movimiento permitido.
- Education.tsx: dos titulaciones y cuatro credenciales en bento adaptable.
- index.css y styles/tokens/: presentación y valores fuente. Desde 1025 px, `html` usa una base del 90 %; textos de 12 px o más y botones de 44 px o más (`tests/desktop-scale.spec.ts`). scripts/build-tokens.mjs genera styles/generated; no editar artefactos a mano.
- styles/project-showcase.css: estilos cargados con la ruta de detalle y limitados a `.project-showcase`; reduce Aurora solo en esa vista y elimina filtros/recortes heredados sobre sus imágenes.
- lib/route-metadata.ts, App.tsx, index.html y vite.config.ts: metadatos y HTML por ruta generado en build. `og:image`/`twitter:image` = `public/og-image.jpg`. Las tarjetas de portada navegan con `viewTransition`; el CSS la anula con reduced-motion.
- Favicon: `public/favicon.png`, exportado de la firma vectorial `public/favicon.svg`, solo trazos sobre fondo transparente. Los títulos de pestaña y metadatos usan un guion corto como separador.
- La credencial de Elev8 utiliza `aula.elev8.school/cert/1940306502CF`.
- portfolio.config.json/lib/config.ts: identidad y destinos de contacto/redes. Formulario en Index prepara un borrador mailto mediante lib/contact-mailto.ts, sin backend; no envía mensajes automáticamente.

## Inventario de medios activos

Orden definido en catálogo; recursos en public/images/projects y public/videos.

| Caso | Orden |
| --- | --- |
| GameVision | Logo, búsqueda, detalle, noticias, compartir. Cinco medios. |
| MatchVision | Logo, ligas/inicio, noticia, perfil, ajustes. Cinco medios. |
| BD Películas | Catálogo, recomendaciones, gustos, valoraciones, lista. Cinco medios. |
| Casa Húmedo | Portada, filosofía, vídeo filosofía, vídeo carta, ubicación, resumen, reserva. Siete medios. |
| Sync App | Logo, panel 1/2, métricas 1/2, análisis PNG, patrones. Siete medios; se retiró análisis JPG duplicado. |
| AE Agent Harness | Tres ilustraciones conceptuales, no capturas de producto. |
| Copiloto + Cerebro | Sin galería de captura real; fallback ilustrativo. |

Los TFM usan capturas actualizadas proporcionadas con nombre terminado en 2, optimizadas como WebP. MatchVision conserva PNG alternativo generado no conectado a la UI. Los vídeos de Casa son copias sin audio; carta aproximadamente 6,5 MB y filosofía 0,6 MB, con poster y preload=none.

docs/media-review es material auxiliar separado de las referencias activas. La presencia de una versión optimizada no demuestra que todos los originales estén respaldados; no borrar originales sin inventario específico.

## Comandos y comprobaciones

package.json y lockfile son autoridad de versiones/comandos. npm run dev genera tokens y arranca Vite; comprobar puerto impreso. npm run build incluye tokens y typecheck. npm test, lint, test:e2e, tokens:test y perf:budget cubren áreas diferentes. No ejecutar onboard salvo petición: reescribe configuración.

No convertir
avisos de tooling ni bloqueos por navegador ausente en defectos confirmados de UI.
El presupuesto gzip usa el método de scripts/check-bundle-budget.mjs.

La [auditoría responsive del 24 de noviembre](design/2026-11-24-responsive-audit.md)
registra la matriz de rutas, idiomas, tamaños, texto ampliado y entrada táctil.
`tests/responsive.spec.ts` amplía la suite de Chromium;
`playwright.responsive.config.ts` añade Firefox/WebKit con servidor propio en 4174.
Se conservan los límites de dispositivos físicos y lector de pantalla del informe.

## Referencias

- [AGENTS.md](../AGENTS.md) para reglas de edición y publicación.
- [PRODUCT.md](../PRODUCT.md) y [DESIGN.md](../DESIGN.md) para propósito y diseño.
- [CONTENT.md](content/CONTENT.md) para fuentes, permisos y comprobaciones de demos.

Graphify es un índice auxiliar generado localmente en `graphify-out/`. El
código y la documentación vigente son la referencia para verificar hallazgos.
