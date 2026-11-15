# Mapa y estado del portfolio

Actualizado el 14 de noviembre de 2026. Describe implementación y localización; el único plan pendiente es el [roadmap de cierre](design/2026-11-11-roadmap-anti-slop.md).

## Estado y entrada al trabajo

Base comprobada main/origin/main en 5ef1685: integración del rediseño y medios pendientes. Esta reorganización documental permanece local hasta commit/push. Verificar git status al retomar.

Solo queda main como rama local/remota. archive/next-level-fase-2 es una etiqueta local de recuperación. La carpeta anterior de estructura tiene HEAD sin rama y modificaciones locales: no usarla como copia vigente.

La base 5ef1685 pasó build/typecheck y 144 pruebas en 38 archivos. No acredita suite e2e, accesibilidad integral, presupuesto ni commit servido por Vercel. La revisión posterior fue de fuente y contenido accesible de portada; no una matriz visual completa.

## Rutas y composición

index.html → src/main.tsx → LanguageProvider → App.tsx.

| Ruta | Página | Función |
| --- | --- | --- |
| / | pages/Index.tsx | Hero, proyectos móviles/personales/IA, herramientas, experiencia, formación y contacto. |
| /projects | pages/ProjectsArchive.tsx | Catálogo completo en filas, agrupado por móvil, personales e IA; los filtros por plataforma están en portada. |
| /projects/:id | pages/ProjectCase.tsx | Galería, resumen, tecnología, acción y relato inferior estático. |
| Resto / ID desconocido | pages/NotFound.tsx | Estado no encontrado. |

App monta AuroraBackground, RouteScroll y metadatos de ruta. Nav gestiona navegación e idioma. El retorno de detalle depende de origen home/home-ai/archive; entrada directa vuelve al archivo. Revisar restauración/foco al cambiar esos flujos.

## Responsabilidades

- data/case-studies.ts: siete casos, orden, categorías, estado, tecnologías, URLs y medios; ajuste selectivo de imagen card/detail.
- i18n/translations.ts y context/LanguageContext.tsx: ES/EN y persistencia.
- ProjectMedia.tsx: imagen/vídeo, preview, encuadre y fallback si falla el recurso.
- ProjectGallery.tsx: selección de diapositiva, flechas/puntos y teclado; sin controles con cero/un medio.
- ProjectStory.tsx: relato inferior; todavía fuerza tres funcionalidades y tiene bloque de documentación pendiente. Corregir según fase 1, no reintroducir contracción.
- Tools.tsx: grupos móvil/frontend/backend/IA; inicialmente cerrados.
- Experience.tsx: siete empleos en dos bloques desplegables; desarrollo abierto inicialmente y trayectoria anterior compacta.
- Education.tsx: dos titulaciones y cuatro credenciales en bento adaptable.
- index.css y styles/tokens/: presentación y valores fuente. scripts/build-tokens.mjs genera styles/generated; no editar artefactos a mano.
- lib/route-metadata.ts, App.tsx, index.html y vite.config.ts: metadatos y HTML por ruta generado en build.
- portfolio.config.json/lib/config.ts: identidad y destinos de contacto/redes. Contacto mailto, sin backend.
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

El fallo histórico e2e de contacto y el presupuesto JS deben repetirse antes de cerrarlos. El build de base informó 84,77 kB gzip de JS; comparar con método/límite del script. La consola local avisó de fetchPriority; config de Vite tiene advertencias. Ver fase 7 del roadmap para matriz completa.

## Documentación que debe consultar Codex

1. AGENTS.md: reglas operativas y límites.
2. Este mapa: arquitectura y estado.
3. Roadmap: fase pendiente, dependencias y decisiones.
4. PRODUCT.md: propósito/audiencia; DESIGN.md: lenguaje visual.
5. docs/content/CONTENT.md: procedencia y límites del contenido.
6. Auditoría y alternativas de experiencia: consultar solo si la fase lo requiere.

No cargar documentación histórica ni skills enteras por defecto. Las decisiones implementadas se reflejan aquí y en la guía correspondiente; las tareas pendientes solo en el roadmap.

Existe una [matriz de evidencia local](design/2026-11-13-matriz-evidencia-casos.md) del 13 de noviembre. Registra dudas sobre Copiloto + Cerebro y medios pendientes de aprobación; contrastarla con la revisión posterior antes de cerrar la fase 0.
