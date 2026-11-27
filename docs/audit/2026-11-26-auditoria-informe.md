> Informe de la fase de análisis (26-11-2026), rama `codex/project-detail-showcase`. Es referencia histórica: el trabajo pendiente vive en los briefs de [fases/](fases/) y en [ROADMAP.md](../ROADMAP.md). La intención original está en [2026-11-26-intencion-auditoria.md](2026-11-26-intencion-auditoria.md).

# Auditoría integral del portfolio (desarrollador, 2026)

El repo sigue intacto (`git status` limpio). Toda la medición se hizo sin instalar nada. Revisé:
- El build local de `codex/project-detail-showcase`, de 320 a 1440 px y en ES/EN.
- Producción (`aoe-dev.vercel.app`), que probablemente aún sirve `main`.
- Los textos, contrastados con ego-data.

Etiquetas que uso: **[Obj]** para problemas objetivos y **[Pref]** para criterio de diseño.

## A. Diagnóstico ejecutivo

| Área | Nota /10 | En una línea |
|---|---|---|
| Diseño visual | 7 | La paleta, la tipografía y la aurora están bien resueltas, pero la galería y "Cómo trabajo" bajan el nivel |
| Coherencia | 6,5 | Las páginas de detalle (showcase) están por encima de la home, y hay restos del portfolio antiguo |
| Responsive | 8 | De 320 a 1440 sin scroll horizontal y con todos los objetivos táctiles de 44 px o más |
| UX (reclutador o líder técnico) | 6 | El trabajo profesional aparece el último y el stack queda oculto tras clics |
| Copy | 5,5 | Correcto y honesto, pero no expresa tu posicionamiento ni coincide con el handoff del 19-11 |
| Rendimiento | 7 | Escritorio excelente; en móvil el LCP es de 3,3 s en laboratorio |
| Accesibilidad | 7,5 | Base sólida (skip link, foco, H1 único, alt) con fallos puntuales en el formulario |
| Calidad técnica | 6 | Tests y lint limpios, pero quedan 11 carpetas heredadas y dependencias muertas |
| Diferenciación | 4,5 | Hoy se lee como un portfolio junior correcto, no como un perfil de sistemas, integraciones e IA |

**Dónde está el mayor margen:** en el posicionamiento (hero y meta) y en la galería de proyectos. Son cambios de bajo esfuerzo y el impacto en un reclutador es inmediato.

**Puntuación técnica (Impeccable audit): 14/20, "Good".**

| # | Dimensión | Nota | Hallazgo clave |
|---|---|---|---|
| 1 | Accesibilidad | 3 | El orden del DOM en contacto no coincide con el visual, y el borde de los inputs queda por debajo de 3:1 |
| 2 | Rendimiento | 3 | LCP móvil de 3,3 s, imágenes de proyecto sin `srcset` y fuentes que bloquean el render |
| 3 | Theming | 3 | Usa bien los tokens, pero los 5 temas heredados siguen en el pipeline |
| 4 | Responsive | 3 | Todo correcto en viewport emulado; el gesto táctil del carrusel no está probado |
| 5 | Integridad | 2 | 11 carpetas heredadas, `Footer.tsx` sin usar, anclas vacías y nombres engañosos |

El detector de Impeccable solo dio un hallazgo, y está en código heredado (`sections/TechBento.tsx`). El código activo sale limpio.

La crítica de diseño la hice en un solo contexto, sin un evaluador independiente.

## B. Auditoría por sección

**Header y nav** ([Nav.tsx](../../src/components/Nav.tsx))
- **Funciona:** es sticky y sobrio, y la firma "AOE" tiene personalidad.
- **Problemas:**
  - [Obj] El enlace "About/Sobre mí" lleva a una sección que se titula "Cómo trabajo".
  - [Pref] El idioma se cambia con una bandera de España. Una bandera representa un país, no un idioma.
- **Cómo mejorarlo:** etiquetas que coincidan con los H2 y un conmutador de texto `ES · EN`.
- **Prioridad:** P2.

**Hero** ([Index.tsx:48](../../src/pages/Index.tsx:48))
- **Funciona:** el retrato, la jerarquía nombre → rol → texto, el CTA principal claro y CLS 0.
- **Problemas:**
  - [Obj] El texto de entrada no es el aprobado en `HANDOFF-WEB-FULLSTACK.md` (19-11).
  - [Obj] Repite "desarrollador full-stack" en el rol y en la primera frase.
  - [Obj] No menciona ni las integraciones ni la IA aplicada.
  - [Obj] En móvil el retrato queda bajo los CTA y es el elemento LCP (3,3 s).
- **Cómo mejorarlo:** ver la propuesta en D1. En móvil, que el LCP sea el texto, o servir una imagen más pequeña.
- **Prioridad:** P0.

**Galería de proyectos** ([ProjectGallery.tsx](../../src/components/ProjectGallery.tsx), [case-studies.ts](../../src/data/case-studies.ts))
- **Funciona:** los filtros por plataforma, el orden de teclado y el `lazy` en las imágenes bajo el pliegue.
- **Problemas:**
  - [Obj] Son siete filas 50/50 que suman unos 2.300 px de scroll.
  - [Obj] Las tres primeras previews son logos sobre gris (GameVision, MatchVision, Sync). Las capturas reales no llegan hasta la 4.ª y la 5.ª.
  - [Obj] El único caso profesional (Copilot) va el penúltimo y su preview es una "I" o "C" de relleno.
  - [Obj] Ninguna tarjeta dice cuál fue tu papel.
  - [Pref] La flecha queda despegada a la derecha y la columna de texto sobra en escritorio.
- **Cómo mejorarlo:**
  - Orden: Copilot, BD Películas, Casa Húmedo, Sync, y los proyectos de máster al final.
  - Una rejilla bento solo arriba: un caso destacado grande más dos medianos, con el resto en lista compacta.
  - Capturas reales siempre que existan.
- **Por qué:** un reclutador decide en los dos primeros proyectos que ve.
- **Prioridad:** P0.

**Cómo trabajo** ([Tools.tsx](../../src/components/Tools.tsx))
- **Funciona:** el texto de entrada es concreto y creíble, y el ARIA del acordeón es correcto.
- **Problemas:**
  - [Obj] Todos los paneles empiezan cerrados, así que el stack queda oculto tras clics.
  - [Obj] Las etiquetas giradas sobre fotos desenfocadas tienen poco contraste.
  - [Pref] Las fotos (móvil, portátil, servidor) parecen de banco de imágenes.
- **Cómo mejorarlo:** cuatro columnas estáticas (Móvil, Frontend, Backend y datos, IA aplicada) que distingan "en producción" de "en formación", que es lo que ya separa `skills.md`. Quitar las fotos.
- **Prioridad:** P1.

**Experiencia** ([Experience.tsx](../../src/components/Experience.tsx))
- **Funciona:**
  - Las fechas cuadran con `persona.md`; MAS va de 03 a 06/2026 y es correcto.
  - Los acordeones se ajustan a AGENTS.md.
- **Problemas:**
  - [Obj] La primera frase que se lee es "Trabajé en cocina mientras estudiaba".
  - [Obj] El título de capítulo en inglés, "Based in software development", no es natural.
  - [Pref] Las etiquetas de soft skills en los puestos de hostelería ("Disciplina", "Trabajo bajo presión") no aportan.
  - [Pref] La columna mide unos 380 px en 1440.
- **Cómo mejorarlo:** ver D5. Hostelería en una línea por puesto, sin etiquetas.
- **Prioridad:** P1.

**Formación y certificaciones** ([Education.tsx](../../src/components/Education.tsx))
- **Funciona:** la rejilla 2×2 con enlace a cada credencial.
- **Problema:** [Pref] los logos desenfocados al fondo se renderizan dos veces y solo meten ruido.
- **Cómo mejorarlo:** dejar solo el logo pequeño.
- **Prioridad:** P2.

**Contacto** ([Index.tsx:89](../../src/pages/Index.tsx:89))
- **Funciona:** es honesto, porque deja claro que abre tu cliente de correo.
- **Problemas:**
  - [Obj] En el DOM el orden es email → mensaje → botón, pero visualmente el botón aparece junto al email, antes del mensaje (WCAG 1.3.2).
  - [Obj] El mensaje es un `textarea` de una sola fila.
  - [Obj] No hay un email visible en texto como alternativa.
  - [Obj] El título dice "Get in touch." en inglés y "Contáctame" en español.
- **Prioridad:** P1.

**Footer** ([Index.tsx:102](../../src/pages/Index.tsx:102))
- **Funciona:** la accesibilidad es correcta (`role="img"` con `aria-label`). Esto desmiente una sospecha mía anterior.
- **Problemas:**
  - [Pref] "Hecho con café y corazón" es un cliché.
  - El cierre de la página no trae enlaces útiles.
- **Prioridad:** P2.

**Archivo `/projects`** ([ProjectsArchive.tsx](../../src/pages/ProjectsArchive.tsx))
- **Funciona:** las filas editoriales y los grupos por contexto.
- **Problemas:**
  - [Obj] Tiene el mismo problema de orden y de logos que la galería.
  - [Obj] "Ecosistema IA" sale el último.
  - [Obj] Tres nombres compiten por lo mismo: "Galería de proyectos", "Explorar proyectos en detalle" y "Mis proyectos en detalle".
- **Prioridad:** P1.

**Detalle `/projects/:id`** ([ProjectCase.tsx](../../src/pages/ProjectCase.tsx), [ProjectMedia.tsx](../../src/components/ProjectMedia.tsx))
- **Funciona:**
  - Es lo mejor del sitio: tipografía editorial, metadatos y "Qué hace / Cómo funciona".
  - BD Películas se siente como producto.
- **Problemas:**
  - [Obj] El Copilot muestra una caja gris enorme con "No public preview is available".
  - [Obj] Esta versión solo está en la rama, no en producción.
- **Cómo mejorarlo:** en los casos sin capturas, un diagrama SVG del flujo (fuentes → copiloto → revisión humana) en lugar de la caja vacía.
- **Prioridad:** P1.

**404** ([NotFound.tsx](../../src/pages/NotFound.tsx))
- **Problemas:**
  - [Obj] No tiene header ni nav, así que el visitante se queda sin salida.
  - [Obj] "404" aparece dos veces (eyebrow y H1).
  - [Obj] Vercel devuelve un 200 en lugar de 404 (soft 404).
- **Prioridad:** P1.

## C. Hallazgos transversales

1. **El idioma por defecto es EN y no está en la URL** ([LanguageContext.tsx:15](../../src/context/LanguageContext.tsx:15)).
   - Un reclutador de León entra en inglés.
   - La versión ES no es indexable y no puede llevar `hreflang`.
   - El acceso a `localStorage` no está protegido con try/catch.
   - [Obj] P0.
2. **Hay dos niveles de calidad.** Las páginas de detalle son "producto" y la home es "plantilla cuidada". Hace falta subir la home al nivel del detalle.
3. **Los nombres no coinciden** entre nav, H2, enlaces y botones: About/Cómo trabajo, Galería/Explorar/Mis proyectos, Contáctame/Get in touch.
4. **Las imágenes decorativas restan.** Los logos desenfocados de formación, las fotos de Tools y los logos sobre gris de la galería ocupan sitio sin aportar información.
5. **Restos del portfolio antiguo:**
   - Las anclas vacías `#ai-ecosystem` y `#trayectoria`.
   - `Footer.tsx` sin usar, que todavía importa `fx/`.
   - El icono llamado `ArrowUpRight` que en realidad pinta `ArrowRight`.

## D. Revisión del copy

Todo lo que propongo sale de ego-data (`perfil-profesional.md`, `skills.md`, el handoff del 19-11 y `voz.md`). No hay cifras inventadas.

**D1. Hero, texto de entrada**
- **Texto actual:** «Trabajo como desarrollador full-stack en un sistema de gestión de almacenes en producción. Con PHP, Laravel, SQL y Android, desarrollo funcionalidades, resuelvo incidencias y mejoro los procesos del almacén.»
- **Problema:** repite el rol, no menciona ni las integraciones ni la IA, y no es el texto aprobado.
- **Propuesta ES:** «Desarrollo y mantengo un sistema de gestión de almacén en producción: lógica de negocio con Laravel y SQL Server, integraciones con Magento y Odoo y apps Android para terminales industriales. Uso agentes de IA para investigar incidencias, siempre con revisión humana antes de actuar.»
- **Propuesta EN:** "I build and maintain a warehouse management system in production: business logic in Laravel and SQL Server, integrations with Magento and Odoo, and Android apps for industrial handhelds. I use AI agents to investigate incidents, always with a human review before acting."
- **Por qué funciona mejor:** cubre los tres ejes de tu posicionamiento con hechos que puedes defender cinco minutos y sin adjetivos.

**D2. Rol y línea secundaria**
- **Texto actual:** «Desarrollador full-stack» sin línea secundaria. El handoff pedía «Web y móvil».
- **Problema:** hay una tensión en ego-data. D-001 propone «Software Engineer · IA agéntica aplicada · Sistemas e integraciones»; D-019 y el mapa anti-inflación de `voz.md` recomiendan «Desarrollador full stack».
- **Propuesta:** mantener «Desarrollador full-stack» como título y usar «Sistemas, integraciones e IA aplicada» / "Systems, integrations & applied AI" como línea secundaria.
- **Por qué funciona mejor:** el título se puede defender y la línea secundaria lleva el diferencial. **Esta decisión es tuya:** poner «Software Engineer» como título choca con `voz.md`.

**D3. Encabezados de la galería**
- **Texto actual:** «Galería de proyectos» + «Explorar proyectos en detalle».
- **Problema:** son dos nombres para lo mismo y "galería" suena a fotos.
- **Propuesta:** «Proyectos» + «Ver todos los casos →» / "Projects" + "All case studies →".
- **Por qué funciona mejor:** un solo nombre que coincide con la nav y con la ruta.

**D4. Metadatos de las tarjetas**
- **Texto actual:** «Android · Proyecto académico».
- **Problema:** no dice qué hiciste tú.
- **Propuesta:** añadir el papel, por ejemplo «Proyecto de máster · Diseño y desarrollo».
- **Falta un dato:** no puedo confirmar en ego-data si los proyectos de máster fueron individuales. Confírmalo antes de publicarlo.

**D5. Entrada de la sección Experiencia**
- **Texto actual:** «Mi trayectoria, paso a paso.» + «Trabajé en cocina mientras estudiaba.»
- **Problema:** lo primero que lee alguien que contrata es hostelería.
- **Propuesta ES:** «Trayectoria» + «Tres etapas en desarrollo: ERP con Business Central, frontend con Angular y un sistema de almacén en producción. Antes, tres años en hostelería mientras financiaba mi formación.»
- **Propuesta EN:** "Experience" + "Three stages in software: ERP with Business Central, Angular frontend and a warehouse system in production. Before that, three years in hospitality while funding my education."
- **Por qué funciona mejor:** primero el software. La hostelería se cuenta como la cuenta AGENTS.md, sin pedir perdón.

**D6. Título de capítulo**
- **Texto actual:** «Based in software development» / «Trayectoria en desarrollo de software».
- **Problema:** no suena natural.
- **Propuesta:** «Desarrollo de software» / "Software development".

**D7. Contacto**
- **Texto actual:** «Contáctame» + «Si estás creando o mejorando un producto web o móvil, cuéntame en qué trabajas y dónde podría ayudarte.»
- **Problema:** el tono es de freelance que busca clientes, pero tu público objetivo (D-018) es contratación, y no coincide con el título en inglés.
- **Propuesta:** «Hablemos» / "Let's talk" + «Si tu equipo trabaja en producto web, integraciones o apps Android, escríbeme y cuéntame el contexto.»
- **Decisión tuya:** si quieres decir explícitamente que buscas empleo.

**D8. Footer**
- **Texto actual:** «Hecho con ☕ y ❤».
- **Problema:** es un cliché y choca con la "brillantez silenciosa" de `voz.md`.
- **Propuesta:** «© 2026 Alejandro Olivares Escapa · León», más GitHub, LinkedIn y el email.

**D9. Nombre del proyecto**
- **Texto actual:** «Casa Húmedo (Concept)» en la versión ES.
- **Problema:** está en inglés dentro de la versión española.
- **Propuesta:** «Casa Húmedo (concepto)».

**D10. Copilot, detalle sin capturas**
- **Texto actual:** «No public preview is available for this project.»
- **Problema:** es un hueco vacío en el único caso profesional.
- **Propuesta:** «Herramienta interna: no hay capturas públicas. Así funciona:» seguido de un diagrama.

**D11. Página 404**
- **Texto actual:** «This page could not be found.» + «Home».
- **Propuesta:** «Esta página no existe.» + «Volver al inicio» + «Ver proyectos».

**KPIs pendientes de tu aprobación.** `kpis.md` permite publicar, con la redacción exacta:
- «210 issues atendidos (creados o asignados)».
- «44 incidencias con método documentado».

AGENTS.md prohíbe métricas sin aprobación explícita, así que no los he propuesto en el copy.

## E. Rendimiento y calidad técnica (medidas reales)

**Core Web Vitals.** Medidos con el Playwright del proyecto, una sola pasada de laboratorio. El perfil móvil simula CPU 4× más lenta, 1,6 Mbps y 150 ms de latencia. INP no está medido porque necesita interacción o datos de campo.

| URL | Modo | FCP | LCP | CLS | Peticiones / transferido |
|---|---|---|---|---|---|
| Producción, home | Escritorio | 1,10 s | **1,13 s** | 0,005 | 43 / 1,17 MB |
| Producción, home | Móvil | 1,02 s | **3,29 s** ⚠ | 0 | 18 / 326 KB |
| Local, `/projects/casahumedo` | Móvil | 0,96 s | 2,48 s | 0 | 11 / 199 KB |

**Por qué el LCP móvil supera 2,5 s:** el elemento LCP es el retrato, y en un viewport de 390 px con DPR 3 se sirve `alejandro-hero-1280.webp`.

**Peso del bundle**
- JS principal: 257 kB, 81,6 kB gzip. Está al **99 % del presupuesto** (79/80 KB).
- CSS: 156,5 kB, 27 kB gzip. Medí que los 5 temas heredados solo ocupan 2,8 kB, así que el peso no viene de ahí. Mi hipótesis es que Tailwind 4 escanea las carpetas heredadas y genera sus utilidades.

**Imágenes y fuentes**
- Las imágenes de proyecto no tienen `srcset`. Por ejemplo, `bd-peliculas-catalogo.webp` pesa 656 KB y se usa en una tarjeta de 546 px, y en escritorio se descarga desde la home porque entra en el umbral del `lazy`.
- Archivos sin referenciar en `public/`: `matchvision-mark-transparent.png` (789 KB) y `aoe-signature.png` (396 KB). Solo engordan el deploy.
- Las fuentes vienen de Google Fonts y bloquean el render: 3 familias y 11 pesos.

**Deuda técnica**
- Dependencias: de 57, 5 no se importan en ningún sitio (`@react-three/postprocessing`, `@tanstack/react-query`, `@testing-library/dom`, `date-fns`, `lenis`). Otras 12 solo las usa código heredado (three, gsap, zod…).
  - Esto corrige mi estimación inicial de unas 40.
  - No afecta al bundle gracias al tree-shaking; es coste de mantenimiento e instalación.
- Hay 11 carpetas heredadas sin montar (`dock`, `three`, `cli`, `crt`, `spotlight`…) y 50 componentes shadcn, de los que se usan unos 10.
- Hay dos lockfiles (`bun.lockb` y `package-lock.json`).
- Vite avisa de que `__dirname` en [vite.config.ts:55](../../vite.config.ts:55) no lo admite el cargador de configuración nativo.

**Calidad**
- Lint: 0 errores, 10 avisos.
- Tests: 44 archivos y 168 tests, todos en verde.

**SEO**
- No hay `og:image`, y `twitter:card` es `summary`.
- No hay sitemap, y `robots.txt` no apunta a ninguno.
- Las URLs desconocidas devuelven un soft 404.
- Los metadatos estáticos solo están en inglés.
- El JSON-LD Person existe, pero no lleva `knowsAbout`.

**Accesibilidad que funciona bien:** el skip link, el anillo de foco de 3 px, el H1 único, todos los `alt`, los acordeones con `aria-expanded` y `prefers-reduced-motion` respetado en la aurora, Tools y Experiencia.

**Fallos de accesibilidad**
- El borde de los inputs queda por debajo de 3:1 frente al fondo (WCAG 1.4.11, valor estimado).
- El placeholder usa el color de texto al 50 % de opacidad.
- El `translateY` del hover en las tarjetas no se desactiva con `reduced-motion`.

## F. Oportunidades 2026 (sobrias)

1. **Un diagrama de sistemas en SVG:** WMS ↔ Magento/Odoo ↔ terminales Android ↔ SQL Server. Es el diferencial más honesto para "sistemas e integraciones", y no necesita capturas privadas.
2. **Un caso profesional a fondo**, con contexto, decisión, trade-off y resultado. `kpis.md` sugiere candidatos: audit trail, enrutado de lecturas a una réplica y el copiloto. Requiere tu aprobación.
3. **Una sección "Cómo uso IA"** con el flujo real (agente → evidencia → verificación humana). Sin chatbot.
4. **View Transitions** entre la tarjeta y el detalle, sutiles y desactivadas con `reduced-motion`.
5. **Datos legibles por máquinas:** JSON-LD con `knowsAbout` y `sameAs`, sitemap y `/es` como URL real.

Un CV descargable o demos nuevas necesitan tu aprobación explícita.

## G. Plan priorizado

| Prioridad | Cambio | Impacto | Esfuerzo | Componente |
|---|---|---|---|---|
| P0 | Hero, meta, OG y JSON-LD alineados (D1, D2) | Alto | Bajo | `Index.tsx`, `translations.ts`, `index.html` |
| P0 | Reordenar la galería: profesional primero, capturas reales, papel en cada tarjeta | Alto | Medio | `ProjectGallery.tsx`, `case-studies.ts` |
| P0 | Idioma: detectar `navigator.language` y `/es` en la URL | Alto | Medio | `LanguageContext.tsx`, router |
| P1 | Entrada de Experiencia y hostelería compacta (D5, D6) | Medio | Bajo | `Experience.tsx` |
| P1 | Stack visible sin clics y sin fotos | Medio | Medio | `Tools.tsx` |
| P1 | Contacto: orden del DOM, textarea, email visible, títulos (D7) | Medio | Bajo | `Index.tsx` |
| P1 | 404 con nav, estado 404 real, sitemap y `og:image` (la imagen requiere aprobación) | Medio | Bajo | `NotFound.tsx`, `vercel.json`, `public/` |
| P1 | LCP móvil: `sizes` del retrato, `srcset` en proyectos, fuentes self-hosted con preload | Medio | Medio | Hero, `ProjectMedia.tsx`, `index.html` |
| P1 | Diagrama en lugar de la caja vacía del Copilot | Medio | Medio | `ProjectMedia.tsx` |
| P2 | Purgar carpetas heredadas, dependencias, un lockfile, claves sin usar, anclas vacías y `Footer.tsx` | Bajo visible, alto en mantenimiento | Medio | `src/components/*`, `package.json` |
| P2 | Conmutador `ES · EN`, footer (D8), logos de formación y nombre de Casa (D9) | Bajo | Bajo | Varios |

## H. Veredicto final

**Los tres primeros cambios:**
1. El posicionamiento del hero y la meta.
2. Galería con el trabajo profesional primero y capturas reales.
3. Español por defecto o en la URL.

**Lo que no tocaría:**
- La paleta Porcelana/Petróleo, Space Grotesk/Geist, el retrato y la aurora.
- La estructura editorial, los acordeones de Experiencia y la rejilla de certificaciones.
- El foco y el skip link, CLS 0 y la honestidad del `mailto:`.

**Lo que ya está suficientemente bien:** la base de accesibilidad, el responsive, los tests y las páginas de detalle (cuando lleguen a `main`).

**Lo que falta para estar a la altura de lo mejor de 2026:**
- Un caso profesional profundo con razonamiento técnico.
- Un diagrama de sistemas.
- Que la home tenga el mismo nivel de producto que el detalle.
- Lo básico de SEO: `og:image`, sitemap y un 404 real.

Comandos de Impeccable por orden:
1. `/impeccable clarify` para el copy.
2. `/impeccable layout` para la galería y Tools.
3. `/impeccable harden` para el idioma, el 404 y el contacto.
4. `/impeccable optimize` para el LCP y las imágenes.
5. `/impeccable distill` para el código heredado.
6. `/impeccable polish` como paso final.

