# Mapa del portfolio

El trabajo pendiente está en el [roadmap](ROADMAP.md).

## Rutas y composición

index.html → src/main.tsx → LanguageProvider → App.tsx.

| Ruta | Página | Función |
| --- | --- | --- |
| / y /es | pages/Index.tsx | Diseño «Hoja 001» (ver `DESIGN.md`). Hero a pantalla completa, opción A (12/12/2026): sin eslogan; el `h1` es `CutoutName` (`components/CutoutName.tsx`, datos en `data/hero-name.ts`; cada recorte va en un `.cutout-piece` con su forma y su sombra dura en un `::before`, que lleva la entrada de la sesión (`sessionStorage` `hoja.cutout-intro`; `data-intro="wait"` oculta el nombre hasta que `document.fonts.load` trae las seis fuentes, tope 0,6 s, y `data-intro=""` la arranca con los parámetros que sortea `pasteOrder`), el levantamiento por cercanía del cursor, `--lift`/`--rx`/`--ry` en un rAF, y «papel al aire», `[data-air]`, que no toca los recortes que levanta el cursor y se pausa fuera de pantalla con IntersectionObserver), el nombre en dos líneas en letras recortadas de revista (texto real en seis fuentes de cartel de `@fontsource`, importadas en `main.tsx` solo en latino, sobre papeles con `clip-path`; nombre accesible = el nombre, letras `aria-hidden`) y, tras un filete, una línea con el puesto, «Desarrollo asistido con IA» y «León, España» (`home.place`; en inglés «León, Spain») a la izquierda, que se parte solo tras un «·», y cuatro logos de 32 a 46 px a la derecha (`heroTech`: PHP, Android, iOS con el logo de Swift y Claude; SVG de `public/icons` pintados con máscara CSS), y al pie banda en tercios Ahora / Recorrido / acciones; la firma «Alejandro» vive en la cabecera (los `alejandro-hero-cut-*.webp` siguen en `public/images` sin uso); hoja de contactos de proyectos (`ProjectWall` con `homeCaseStudies`: cinco piezas Nº 01–05, el Copiloto primero; BD Películas y Casa Húmedo llevan `archived` y solo salen en `/projects`; filtros solo de plataformas con piezas en portada en 3 columnas con resumen y tecnologías, filtros por plataforma en URL `?platform=`, celda de archivo flexible hacia `/projects` y ancla `#ai-ecosystem`); Trayectoria (`Experience`, mapa de periodos, con filete superior `.section-ruled`); `Cinta`; Mi stack (`Tools`, cinco filas, id `stack`); Cómo uso la IA (`AiWorkflow`, bloque `.rules`, id `ai-workflow`); Formación con el bloque Certificaciones (`Education`); Hablemos (formulario `mailto:`); `SiteFooter`. |
| /projects y /es/projects | pages/ProjectsArchive.tsx | Una `ProjectWall` por grupo (móvil, personales, IA) con el mismo orden del catálogo; filtros solo en portada. |
| /projects/:id y /es/projects/:id | pages/ProjectCase.tsx | Ficha: primera pantalla `.case-first` (cabecera de texto + escenario de galería + franja de datos `ProjectMetadata`, rejilla 5/12 + 7/12 dentro de `.wrap`) que llena el alto visible; debajo, las secciones de la Ficha 2.0 (`ProjectStory`), enlace «Siguiente proyecto» y `SiteFooter`. |
| Resto / ID desconocido | pages/NotFound.tsx | Estado no encontrado. |

App monta RouteScroll y metadatos de ruta; no hay fondo compartido. Nav (cabecera en tres columnas, sin cinta: navegación Proyectos · Trayectoria · Mi stack · IA, firma «Alejandro» centrada como enlace a inicio y, a la derecha, «Hablemos» y el alternador «es / en»; por debajo de 1024 px la navegación pasa a un menú `details` a la izquierda) gestiona navegación e idioma. El retorno de detalle depende de origen home/home-ai/archive; entrada directa vuelve al archivo. Revisar restauración/foco al cambiar esos flujos.

## Responsabilidades

- data/case-studies.ts: siete casos, orden, categorías, estado, tecnologías, URLs y medios; ajuste selectivo de imagen card/detail.
- i18n/translations.ts y context/LanguageContext.tsx: ES/EN y persistencia; i18n/case-story-translations.ts contiene los relatos extensos que comparten el archivo lazy y las fichas lazy.
- ProjectMedia.tsx: imagen/vídeo, preview, encuadre y fallback si falla el recurso. Las tarjetas usan `srcset` con la variante `-720.webp` (la comprueba `ProjectMedia.variants.test.ts`).
- ProjectCase.tsx: composición vertical (showcase), sin marco lateral fijo. Conserva retorno contextual y rutas. La cabecera usa resumen e introducción complementaria; las notas vienen de `mediaNoteKey`. Ver [el showcase](design/2026-11-24-project-showcase.md).
- ProjectActions.tsx: enlaces reales a demo/repositorio público; contacto existente cuando no hay esos destinos; navegación interna al relato. Sin botones ficticios o deshabilitados.
- ProjectMetadata.tsx: franja «Plataforma · Año · Estado · Origen · Mi papel · Stack» (`platform`, `year` opcional, `state`, `contextKey` sin año, `roleKey`, `technologies`); sin `year` pinta cinco casillas (`data-count`). El stack muestra `STACK_PREVIEW` (4, en `data/case-studies.ts`) y «y N más»; `ProjectStory` añade entonces la sección «Stack completo».
- ProjectGallery.tsx: galería de ancho completo con marco estable, controles integrados, teclado, gesto táctil y preload adyacente; sin controles con cero/un medio. Los logos llevan `role: logo`; la ausencia de medios usa un mensaje honesto.
- ProjectMedia.tsx: el modo showcase respeta el archivo completo, colores y tamaño nativo; vídeo con controles y sin autoplay. La representación de tarjetas/archivo conserva su comportamiento previo.
- ProjectStory.tsx: parte inferior de la Ficha 2.0 (El reto, Qué construí, Decisiones, Cómo lo trabajé, Estado), en orden fijo y omitiendo las secciones vacías. Las claves salen del id con `storyKey`; `storyTextKeys` lista cada texto con su presupuesto (vigilado por `case-story-translations.test.ts`). Una capacidad enlazada a un medio (`gallery[i].capability`) ofrece «Verlo en la galería», que mueve la galería controlada desde `ProjectCase`.
- ProjectWall.tsx: hoja de contactos usada por portada y archivo: celdas iguales con filete propio de 1 px (número gótico y plataforma, placa cuadrada de papel con la portada contenida, nombre y línea de metadatos); en gris hasta hover o foco, 3/2/1 columnas (cortes en 900 y 480 px). El número sigue la posición en el catálogo. Los filtros de portada llegan como `children` en su cabecera.
- Cinta.tsx: banda decorativa de papel (`aria-hidden`) con palabras en Grenze Gotisch o, con `className="ticker"`, piezas `[nombre, qué es]` en mono; `CintaCruzada` cruza las dos y es la única cinta de la web (antes de Mi stack, montada en Index con el stack y el teletipo de empresas y proyectos del catálogo). Se detiene con movimiento reducido. Rellena `ceil(8 / palabras) × palabras` huecos para que el empalme del bucle no se salte ninguna.
- SiteFooter.tsx: pie que abre con una `Cinta` de papel (`slow-reverse`) y una línea sin firma: «nombre · rol · León» a la izquierda y enlaces GitHub, LinkedIn y Email a la derecha.
- AiWorkflow.tsx: «Cómo uso la IA»: bloque oscuro con flujo de tres pasos, tres piezas de método y frase firmada. No enlaza casos.
- Tools.tsx: «Mi stack»: cinco filas (backend, bases de datos, frontend, móvil nativo, herramientas) de hasta cinco casillas horizontales con logo (`public/icons/*.svg` como máscara; `database.svg` para SQL Server y `github.svg`), lo usado en producción en tinta primero y lo de proyectos en gris. Estática.
- Experience.tsx: mapa de periodos con siete empleos y dos titulaciones en tres carriles (desarrollo, antes del desarrollo, formación). Los nueve bloques son botones con `aria-pressed`, `aria-controls="experience-detail"` y `aria-describedby` al `h3` de su carril (`rec-lane-*`), en el DOM por fecha de inicio descendente; los meses numéricos viven en el componente y el texto en translations.ts. La ficha `aside#experience-detail` (`aria-live="polite"`) empieza en Creators Co. con «ahora» y muestra periodo y duración, puesto, lugar y modalidad (o centro y horas), resumen, logros (`point_N`), cifras de Creators Co. y tecnologías; hasta 860 px los logros se pliegan tras «Ver detalle» (`aria-expanded`, se cierra al cambiar de bloque) y, abierta, la ficha deja de ir fija; fija a la derecha y, hasta 860 px, encima del mapa y pegada bajo la barra (su alto, medido con ResizeObserver en `--rec-detail-h`, da el `scroll-margin-top` de los bloques), con compensación de scroll para que el bloque pulsado no se mueva. Hasta 540 px los bloques ocultan el periodo.
- lib/period-map.ts: lógica pura de colocación del mapa (`month`, `placeSpans`). Los valores los pasa Experience.tsx: 16 px por mes, 2 px de separación entre bloques (cada bloque mide exactamente sus meses, sin mínimo ni empuje) y los límites del eje (`START` 09/2018, `END` 12/2026); `END` y los años del eje (`years`) están fijos en el componente.
- Education.tsx: Formación, una sección con `h2`: dos titulaciones y el bloque Certificaciones (`h3`, cuatro credenciales); cada una enlaza a «Ver credencial» salvo BIG School, sin URL verificada, que no lleva botón.
- index.css y styles/tokens/: presentación y valores fuente. Desde 1025 px la web se ve como con el zoom de Chrome al 90 %: `html { zoom: var(--zoom) }` con `--zoom: .9` sobre una letra base fluida (`clamp(90%, …, 100%)`); toda unidad de pantalla del CSS a mano va por `--vw`/`--vh`/`--svh`, que deshacen el zoom. Textos de 12 px o más y botones de 44 px o más en px de CSS. Lo vigilan `src/styles/desktop-zoom.test.ts` y `tests/desktop-scale.spec.ts`; detalle en DESIGN.md, «Escala de escritorio». Los tokens con `vw` de `typography.json` y `layout.json` no se usan hoy: si se usan, reescribirlos con `--vw`. scripts/build-tokens.mjs genera styles/generated; no editar artefactos a mano.
- styles/project-showcase.css: estilos cargados con la ruta de detalle y limitados a `.project-showcase`; eliminan filtros/recortes heredados sobre sus imágenes, fijan el escenario de galería (mismo tamaño en todos los proyectos, derivado del alto de pantalla) y la franja de datos. `tests/desktop-scale.spec.ts` comprueba que la franja cierra en el borde inferior y que el escenario mide lo mismo en los siete.
- lib/route-metadata.ts, App.tsx, index.html y vite.config.ts: metadatos y HTML por ruta generado en build. `og:image`/`twitter:image` = `public/og-image.jpg`. Placa ⇄ escenario en `lib/case-transition.ts` (la prop `viewTransition` de React Router no hace nada con `BrowserRouter`): `openCase` (desde `ProjectWall`) abre la ficha con una View Transition lanzada a mano, con nombres `case-stage` y `case-title` en la placa y el `h3` pulsados y en `.case-gallery` y el `h1` de la ficha (`project-showcase.css`), precarga el chunk de `ProjectCase` y espera a su escenario (14/12/2026). La vuelta (15/12/2026) la instala `installCaseReturn` en `main.tsx`, antes del router: un oyente de `popstate` en captura que, al pasar de una ficha (`main[data-case-id]`) a la portada, detiene el evento, abre la transición con `html[data-vt="back"]` y lo reemite dentro, deja la portada en su scroll guardado (`lib/scroll-memory.ts`, compartido con `RouteScroll`) y nombra solo la placa de destino (en la vuelta el título no vuela: `html[data-vt=back]` le quita el nombre). «Volver» con origen `home` usa el historial (`projectFrom` en el estado detecta un cambio de idioma). Sin soporte, con teclas modificadoras, con movimiento reducido o con `hasUAVisualTransition` se navega sin transición. Lo prueba `tests/case-transition.spec.ts`.
- Favicon (14/12/2026): `public/favicon.svg`, hoja de papel con filete de tinta (4/64: 1 px a 16 px), la «A» de Grenze Gotisch en tinta (la letra de la numeración, convertida a trazos) y el rombo rojo de la cinta; `favicon.png` (32 px) y `apple-touch-icon.png` (180 px) se exportan de él. Títulos de pestaña: «Alejandro Olivares - puesto» en portada y «página - Alejandro Olivares» en el resto (proyecto, archivo, no encontrada), con guion corto como separador.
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
