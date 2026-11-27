# Mapa del portfolio

El trabajo pendiente está en el [roadmap](ROADMAP.md).

## Rutas y composición

index.html → src/main.tsx → LanguageProvider → App.tsx.

| Ruta | Página | Función |
| --- | --- | --- |
| / | pages/Index.tsx | Hero, catálogo con BD Películas después de Casa Húmedo y filtros por plataforma en URL, herramientas, experiencia, formación y contacto. |
| /projects | pages/ProjectsArchive.tsx | Filas comparativas por móvil, personales e IA, con resumen ampliado, dos aspectos y hasta tres tecnologías; filtros solo en portada. |
| /projects/:id | pages/ProjectCase.tsx | Showcase vertical: cabecera editorial, acciones, galería, metadatos técnicos y relato estático. |
| Resto / ID desconocido | pages/NotFound.tsx | Estado no encontrado. |

App monta AuroraBackground, RouteScroll y metadatos de ruta. Nav gestiona navegación e idioma. El retorno de detalle depende de origen home/home-ai/archive; entrada directa vuelve al archivo. Revisar restauración/foco al cambiar esos flujos.

## Responsabilidades

- data/case-studies.ts: siete casos, orden, categorías, estado, tecnologías, URLs y medios; ajuste selectivo de imagen card/detail.
- i18n/translations.ts y context/LanguageContext.tsx: ES/EN y persistencia; i18n/case-story-translations.ts contiene los relatos extensos que comparten el archivo lazy y las fichas lazy.
- ProjectMedia.tsx: imagen/vídeo, preview, encuadre y fallback si falla el recurso.
- ProjectCase.tsx: composición vertical en `codex/project-detail-showcase`, sin marco lateral fijo. Conserva retorno contextual y rutas. La cabecera usa resumen e introducción complementaria; las notas vienen de `mediaNoteKey`. Ver [el showcase](design/2026-11-24-project-showcase.md).
- ProjectActions.tsx: enlaces reales a demo/repositorio público; contacto existente cuando no hay esos destinos; navegación interna al relato. Sin botones ficticios o deshabilitados.
- ProjectMetadata.tsx: definición horizontal adaptable de plataforma/contexto y arquitectura/integraciones opcionales verificadas en `technical`.
- ProjectGallery.tsx: galería de ancho completo con marco estable, controles integrados, teclado, gesto táctil y preload adyacente; sin controles con cero/un medio. Los logos llevan `role: logo`; la ausencia de medios usa un mensaje honesto.
- ProjectMedia.tsx: el modo showcase respeta el archivo completo, colores y tamaño nativo; vídeo con controles y sin autoplay. La representación de tarjetas/archivo conserva su comportamiento previo.
- ProjectStory.tsx: relato inferior estático con descripción completa, funciones, implementación y stack. `story.features`, `story.details` y `story.noteKey` determinan las entradas; se omiten grupos vacíos. Añadir títulos y cuerpos en ambos idiomas; no reintroducir contracción.
- Tools.tsx: grupos móvil/frontend/backend/IA; inicialmente cerrados, con dos tecnologías anticipadas por grupo. Paneles separados por trabajo profesional y proyectos/formación; IA comparte un único bloque de trabajo y proyectos.
- Experience.tsx: siete empleos en dos bloques desplegables independientes, ambos abiertos inicialmente, con descripciones bilingües en ambos; desarrollo destacado y trayectoria anterior compacta. Sin cronología alternativa.
- Education.tsx: dos titulaciones y cuatro credenciales en bento adaptable.
- index.css y styles/tokens/: presentación y valores fuente. scripts/build-tokens.mjs genera styles/generated; no editar artefactos a mano.
- styles/project-showcase.css: estilos cargados con la ruta de detalle y limitados a `.project-showcase`; reduce Aurora solo en esa vista y elimina filtros/recortes heredados sobre sus imágenes.
- lib/route-metadata.ts, App.tsx, index.html y vite.config.ts: metadatos y HTML por ruta generado en build.
- Favicon: `public/favicon.png`, exportado de la firma vectorial `public/favicon.svg`, solo trazos sobre fondo transparente. Los títulos de pestaña y metadatos usan un guion corto como separador.
- Tools incluye una barra sincronizada con el carrusel táctil, oculta cuando no hay desbordamiento. La credencial de Elev8 utiliza `aula.elev8.school/cert/1940306502CF`.
- portfolio.config.json/lib/config.ts: identidad y destinos de contacto/redes. Formulario en Index prepara un borrador mailto mediante lib/contact-mailto.ts, sin backend; no envía mensajes automáticamente.
- Base limpia (F1): `src` solo contiene código montado. Ya no existen los componentes del escritorio antiguo, la carpeta `components/ui/` (shadcn), los hooks/libs/datos asociados ni los temas alternativos (solo `indigo`); tampoco `bun.lockb` (el gestor es npm).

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
