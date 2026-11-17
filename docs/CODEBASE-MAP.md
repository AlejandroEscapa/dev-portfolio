# Mapa y estado del portfolio

Actualizado el 17 de noviembre de 2026. Describe implementación y localización; el único plan pendiente es el [roadmap de cierre](design/2026-11-11-roadmap-anti-slop.md).

## Estado y entrada al trabajo

Checkout actual: `codex/copy-review-2026-11-17`, base `b9d5858` traída de origin/main. Copy revisado con el propietario y aplicado localmente; sin commit, push ni despliegue. Los cambios aprobados y fuentes están en [el registro editorial](content/2026-11-17-investigacion-copy.md). Hay artefactos sin seguimiento anteriores en `.taste-skill/` y `graphify-out/`; conservarlos.

Cierre local del 17-11: build/typecheck correctos, 159 pruebas unitarias en 41 archivos y 39 E2E Chromium correctas. Lint sin errores: 20 avisos (10 en la copia auxiliar `.taste-skill/ci-review/`). El presupuesto `perf:budget` pasa: JavaScript inicial 77,5 KB gzip / 80 KB y CSS 26,4 / 30 KB. Los relatos largos se separan del catálogo inicial y se cargan con archivo/detalle. El cálculo es el del script del presupuesto, distinto del gzip mostrado por Vite.

Revisión sobre build a 320/390/768/1440 en ES/EN: portada, archivo y siete fichas (72 combinaciones); sin overflow horizontal de página ni recorte medido en texto/listas de las cuatro tarjetas abiertas. Capturas revisadas por hojas de contacto, incluidos nuevos bloques y formación. No acredita accesibilidad completa, lector de pantalla, ejecución de aplicaciones externas ni despliegue. No confundir pruebas de geometría con evaluación completa de toda la página.

## Rutas y composición

index.html → src/main.tsx → LanguageProvider → App.tsx.

| Ruta | Página | Función |
| --- | --- | --- |
| / | pages/Index.tsx | Hero, catálogo único con filtros por plataforma en URL, herramientas, experiencia, formación y contacto. |
| /projects | pages/ProjectsArchive.tsx | Filas comparativas por móvil, personales e IA, con resumen ampliado, dos aspectos y hasta tres tecnologías; filtros solo en portada. |
| /projects/:id | pages/ProjectCase.tsx | Galería, resumen, tecnología, acción y relato inferior estático. |
| Resto / ID desconocido | pages/NotFound.tsx | Estado no encontrado. |

App monta AuroraBackground, RouteScroll y metadatos de ruta. Nav gestiona navegación e idioma. El retorno de detalle depende de origen home/home-ai/archive; entrada directa vuelve al archivo. Revisar restauración/foco al cambiar esos flujos.

## Responsabilidades

- data/case-studies.ts: siete casos, orden, categorías, estado, tecnologías, URLs y medios; ajuste selectivo de imagen card/detail.
- i18n/translations.ts y context/LanguageContext.tsx: ES/EN y persistencia; i18n/case-story-translations.ts contiene los relatos extensos que comparten el archivo lazy y las fichas lazy.
- ProjectMedia.tsx: imagen/vídeo, preview, encuadre y fallback si falla el recurso.
- ProjectGallery.tsx: selección de diapositiva, flechas/puntos y teclado; sin controles con cero/un medio.
- ProjectStory.tsx: relato inferior estático; las listas story.features y story.details de cada caso determinan sus entradas. Los grupos vacíos y el enlace al relato ausente se omiten. Añadir las claves de título y cuerpo en ambos idiomas; no reintroducir contracción.
- Tools.tsx: grupos móvil/frontend/backend/IA; inicialmente cerrados, con dos tecnologías anticipadas por grupo.
- Experience.tsx: siete empleos en dos bloques desplegables independientes, ambos abiertos inicialmente; desarrollo destacado y trayectoria anterior compacta. Sin cronología alternativa.
- Education.tsx: dos titulaciones y cuatro credenciales en bento adaptable.
- index.css y styles/tokens/: presentación y valores fuente. scripts/build-tokens.mjs genera styles/generated; no editar artefactos a mano.
- lib/route-metadata.ts, App.tsx, index.html y vite.config.ts: metadatos y HTML por ruta generado en build.
- portfolio.config.json/lib/config.ts: identidad y destinos de contacto/redes. Formulario en Index prepara un borrador mailto mediante lib/contact-mailto.ts, sin backend; no envía mensajes automáticamente.
- Componentes heredados pueden seguir en src sin montarse en App/Index. Comprobar consumidores antes de reutilizar o retirar.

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

La verificación actual sustituye las cifras antiguas de `5ef1685`. No convertir
avisos de tooling ni bloqueos por navegador ausente en defectos confirmados de UI.
El presupuesto gzip usa el método de scripts/check-bundle-budget.mjs.

## Documentación que debe consultar Codex

1. AGENTS.md: reglas operativas y límites.
2. Este mapa: arquitectura y estado.
3. Roadmap: fase pendiente, dependencias y decisiones.
4. PRODUCT.md: propósito/audiencia; DESIGN.md: lenguaje visual.
5. docs/content/CONTENT.md: procedencia y límites del contenido.
6. Matriz de evidencia: consulta histórica de fuentes del 13 de noviembre, con límites vigentes.

No cargar documentación histórica ni skills enteras por defecto. Las decisiones implementadas se reflejan aquí y en la guía correspondiente; las tareas pendientes solo en el roadmap.

Existe una [matriz de evidencia local](design/2026-11-13-matriz-evidencia-casos.md) del 13 de noviembre. Registra dudas sobre Copiloto + Cerebro y medios pendientes de aprobación; contrastarla con la revisión posterior antes de cerrar la fase 0.

## Mapa Graphify y alcance de la revisión

El mapa generado vive en `graphify-out/graph.html`, `graph.json` y
`GRAPH_REPORT.md`. Es un índice derivado; código y documentación fuente conservan
la autoridad. La extracción omitió tokens.index.json por el filtro sensible;
los cuatro vídeos están inventariados pero no transcritos por falta de faster-whisper.
El diagnóstico detectó 34 conexiones con extremos ausentes y 47 agrupadas; los
nombres de comunidades son provisionales. Excluye skills de terceros y herramientas locales, dependencias,
builds y capturas de verificación. Los medios del producto se mantienen en el
inventario; el informe explicita la cobertura y limitaciones de extracción.

Se revisaron los Markdown propios del portfolio. Las instrucciones y referencias
vendorizadas de `.agents/skills/` se conservan sin reescribirlas como documentación
del producto. Se retiraron cinco referencias redundantes; sus decisiones y
pendientes están consolidados en este mapa, DESIGN.md y el único roadmap.

Para editar: catálogo/medios en case-studies.ts, copy en translations.ts en ambos
idiomas, credenciales en Education.tsx y tokens en styles/tokens/. Regenerar tokens
y ejecutar comprobaciones pertinentes. No usar onboard para mantenimiento normal.
