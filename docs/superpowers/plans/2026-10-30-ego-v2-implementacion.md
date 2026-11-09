> Histórico: este documento conserva un plan o diseño anterior. El estado y la hoja de ruta vigentes están en [docs/CODEBASE-MAP.md](../../CODEBASE-MAP.md).

# EGO v2 — Plan de implementación

> **Para quien implemente:** el propietario autorizó ejecución autónoma en `redesign/ego-v2` el 4 nov 2026. Completar y verificar cada tarea antes de pasar a la siguiente; no hacer push sin autorización de preview.

**Objetivo:** transformar el portfolio en una experiencia editorial luminosa que demuestre ingeniería, IA aplicada e integraciones mediante trabajos reales.

**Arquitectura:** conservar React, Vite, TypeScript, Tailwind y el sistema JSON de tokens. Reorganizar la página existente en secciones editoriales; los proyectos tendrán selección y archivo accesibles sin carrusel obligatorio. La composición B1 será gráfica ligera, no una escena WebGL ni una arquitectura real.

**Rutas propuestas:** `/` conserva la portada, `/projects` presenta el archivo y `/projects/:id` abre cada caso publicable. Estas rutas son una decisión técnica de este plan para cumplir el archivo independiente del briefing; las etiquetas visibles se traducen, las rutas permanecen estables entre idiomas. Un ID inexistente muestra NotFound. Los enlaces del navegador son enlaces reales; atrás/adelante y recarga funcionan. Verificar el fallback de Vercel para rutas SPA antes de publicar.

**Compatibilidad de navegación:** conservar `#hero` → presentación, `#projects` → proyectos seleccionados, `#about` → stack, `#trayectoria` → experiencia genérica y `#contact` → contacto. `#ai-workbench` → IA aplicada dentro del stack; `#certifications` → credenciales y `#education` / `#formacion` → formación solo si esos contenidos se publican; en caso contrario, retirar y documentar esos fragmentos sin crear destinos engañosos. `#contributions`, `#sidequests` y `#stats` se conservan únicamente si existe contenido correspondiente publicable; de lo contrario se retiran y documentan. No duplicar IDs. Los enlaces internos de páginas de caso usan `/#fragmento`; probar carga directa y scroll tras el montaje. El selector conserva `portfolio-lang` y actualiza `document.documentElement.lang`.

**Tech Stack:** React 18, Vite 8, Tailwind 4, React Router 7, Vitest y Playwright. En la base `887d153`, `package.json` declara React 18.3.1, Vite 8.3.5, Tailwind 4.3.2 y React Router DOM 7.18.5. `AGENTS.md` está desactualizado y se sincronizará con `package.json` durante la auditoría.

**Especificación:** `docs/superpowers/specs/2026-10-30-ego-v2-design.md`; leer también `docs/design/*.md`, `docs/content/professional-profile.md` y `docs/superpowers/ego-v2-briefing.md`.

**Prioridad de las decisiones:** el briefing y la especificación EGO v2 y las decisiones posteriores del propietario gobiernan este trabajo; las preferencias genéricas de cualquier skill no las sustituyen. Al encargar una tarea, proporcionar al ejecutor la especificación, el briefing, las guías relevantes y las decisiones posteriores, además del alcance y restricciones de su tarea. Ante una contradicción o una decisión esencial sin resolver, consultar al propietario.

## Restricciones globales

- Trabajar en `redesign/ego-v2`; no fusionar, desplegar ni activar automerge. Antes de cualquier push comprobar exposición de previews en Vercel; si no puede comprobarse, mantener cambios locales.
- El propietario autorizó expresamente la implementación autónoma en `redesign/ego-v2` el 4 nov 2026. Esa autorización cubre cambios y commits locales recuperables; no cubre push, PR, merge, preview ni despliegue. La selección de casos está aprobada; copy, enlaces y medios se verifican y se omite cualquier evidencia no disponible o no autorizada.
- No exponer información interna de EGO ni del WMS. El WMS es un sistema de terceros mantenido y evolucionado, nunca creación propia. Sync está en desarrollo. No inventar cifras ni resultados.
- Paleta `#FAF9F6`, `#F0F2EF`, `#DCE3DD`, `#57625E`, `#162522`, `#0E766E`; Space Grotesk, Geist Sans y Geist Mono. Los valores viven en tokens fuente; no editar archivos generados a mano.
- ES/EN equivalentes, navegación con teclado, foco visible, contraste AA, `prefers-reduced-motion`, semántica y ausencia de desbordamiento. No retrasar contenido esencial ni introducir reproducción continua o scroll secuestrado.
- La dirección aprobada prevalece sobre las skills. Impeccable guía la evaluación de diseño; TasteSkill complementa sin sortear otra identidad, exigir animaciones continuas ni eliminar la tercera fuente. Si Impeccable no está disponible, registrar la limitación sin instalarlo ni sustituirlo por reglas genéricas.
- Retirar boot, dock, terminal, Spotlight, CRT, cursor y hero 3D; conservar cambio de idioma ES/EN y navegación útil. Auditar consumidores antes de quitar dependencias.
- Casos públicos aprobados: GameVision y MatchVision (TFM), BD Películas y Casa Húmedo (personales), Sync App (personal, en desarrollo). Excluir WMS, Leasba y NixNexo; no publicar métricas ni detalles de EGO.
- Copy público: nombre Alejandro Olivares Escapa; incluir mención sobria a tres años en hostelería financiando su educación y una mención general al desarrollo y mantenimiento de software, sin atribuciones no verificadas.
- Mostrar León, correo, GitHub y LinkedIn solo tras comprobar sus destinos; ofrecer CV únicamente si se confirma contenido, vigencia y privacidad.
- No reutilizar medios hasta comprobar fuente, destino, derechos y correspondencia con el proyecto. Omitir notas de TFM y afirmaciones del texto no verificadas.
- No publicar WMS, NixNexo, Leasba, información interna de EGO, sistemas de terceros, clientes, capturas, tickets ni identificadores.
- Mantener una mención genérica de experiencia profesional sin empresa, WMS, cifras ni detalles internos.
- Usar `/projects` para el archivo y `/projects/:id` para cada caso; rutas estables entre idiomas.
- Reutilizar capacidades existentes; retirar dependencias solo tras comprobar todos sus consumidores. No cambiar primitivas shadcn directamente.

## Diagnóstico y mapa

Base local observada: `b115e56`, rama limpia antes de instalar TasteSkill. `App.tsx` monta boot, dock, terminal, Spotlight, CRT y cursor; `Index.tsx` reúne fondo fotográfico, ruido, hero 3D, secciones y Lenis. `Projects.tsx` usa carrusel y detalle en estado local; `Trayectoria.tsx` usa pin horizontal. La navegación aparece tras proyectos y depende de anclas; el formulario abre `mailto:`. El catálogo actual contiene GameVision, MatchVision, BD Películas, Casa Húmedo, WMS y Sync. La documentación general de `AGENTS.md` no refleja todas las versiones y cambios actuales: comprobar código y lockfile, no reproducir sus cifras antiguas.

Línea base local del 4-11-2026 sobre `f2d406a`: Node 24.19.0, npm 12.0.2; `npm run build` pasa con advertencias de Vite/configuración y chunks; `npm run perf:budget` pasa (JS principal 232.95 KiB gzip, HeroScene 290.03 KiB, CSS 25.64 KiB); `npm run lint` termina sin errores y con 10 advertencias; `npm test` 164/165 pasa (falla el test existente de Contact porque el formulario diferido no monta; jsdom informa APIs de Canvas/scroll/media ausentes); `npm run test:e2e` no ejecuta pruebas porque falta Chromium `chromium_headless_shell-1248`. No inferir resultados visuales de esta línea de base.

La compilación de producción también terminó correctamente; `npm run perf:budget` pasó con JS principal 225,4 KiB gzip, `HeroScene` 281,1 KiB y CSS 24,9 KiB. El primer `npm run test:e2e` no llegó a probar la página: faltaba el ejecutable Chromium de Playwright. Estas cifras son de la base anterior al rediseño.

| Área | Archivos principales | Resultado |
|---|---|---|
| Sistema | `src/styles/tokens/**`, `src/index.css`, `index.html`, `scripts/tokens-*` | Roles claros, fuentes y estados coherentes |
| Estructura | `src/App.tsx`, `src/pages/Index.tsx`, `src/components/Nav.tsx`, `Footer.tsx` | Página y navegación accesibles |
| Hero | `sections/Hero.tsx`, `HeroShowcase.tsx`, `three/**` | B1 ligero, texto y acciones visibles |
| Casos | `src/data/projects.ts`, `sections/Projects.tsx`, `sections/projects/**` | Selección, archivo y detalles |
| Perfil | `TechBento.tsx`, `Trayectoria.tsx`, `AIWorkbench.tsx`, `Education.tsx`, `Certifications.tsx`, `Contact.tsx` | Información clara, evidencia y contacto |
| Compatibilidad | `src/i18n/translations.ts`, `src/lib/spotlight-items.ts`, `cli-commands.ts`, `portfolio.config.json`, `index.html` | Idiomas, enlaces y metadatos coherentes |
| Verificación | `src/**/*.test.*`, `tests/*.spec.ts`, `scripts/bundle-budget.mjs` | Pruebas relevantes, comparativa visual y presupuesto |

## Condiciones de revisión

1. Fragmentos antiguos y enlaces externos: todo destino conservado funciona o tiene sustitución explícita y probada.
2. Idiomas y copy largos: no aparecen claves literales, solapamientos ni recortes a 320 px y con zoom de texto.
3. Medios sin permiso o enlace roto: se omiten o usan composición neutral, sin fingir captura ni prueba.
4. Interacción sin ratón o con movimiento reducido: navegación, archivo, detalle y formulario funcionan y el contenido permanece visible.
5. Fuentes o vídeo fallidos: fallback legible y ninguna acción dependiente de vídeo o animación. Sin JavaScript, la SPA no promete contenido completo: presentar un mensaje útil mediante `<noscript>` con una vía de contacto público verificada.

## Review Focus

1. Una ruta de caso cargada directamente, recargada o con ID inexistente debe mostrar el caso o NotFound; cubrir en Playwright.
2. Un medio o enlace ausente no debe producir una captura falsa, un enlace roto ni un error de render; cubrir en pruebas de datos/componentes.
3. Las anclas antiguas y enlaces ES/EN deben seguir llevando a contenido visible; cubrir en Playwright y pruebas de idioma.
4. Retirar el shell no debe dejar consumidores, accesos muertos ni dependencias de ejecución sin uso; comprobar imports y navegación con teclado.
5. En 320 px, zoom de texto y `prefers-reduced-motion`, el contenido y las acciones deben seguir disponibles; comprobar con capturas y recorrido manual.

### Seguimiento de cierre — 4 nov 2026

- [x] Matriz de fuentes, copy, enlaces y medios para los cinco casos:
  `docs/content/ego-v2-case-audit.md`.
- [x] Verificación local registrada: build, pruebas, lint, presupuesto,
  tokens, E2E y revisión visual; consultar
  `docs/superpowers/ego-v2-home-handoff.md` y el registro de continuidad.
- [x] Reflow comprobado a 640 px CSS (ancho equivalente al 200% sobre una
  ventana de 1280 px) en portada, archivo y ficha GameVision.
- [ ] Comprobar zoom de texto al 200%.
- [ ] Revisión final de privacidad por el propietario antes de publicar.
- [x] Push autorizado y realizado a `redesign/ego-v2`; remoto confirmado en
  `832a9f6`, sin merge ni producción. La preview de `24e0817` quedó `BLOCKED`;
  el seguimiento `832a9f6` llegó a `READY` bajo SSO. Causa probable y límites
  documentados en `ego-v2-home-handoff.md`.

## Tarea 1 — Línea de base y contrato de contenido

**Archivos:** leer `src/data/{projects,trayectoria,certifications,contributions,sidequests}.ts`, `src/i18n/translations.ts`, `portfolio.config.json`, `index.html`, `src/lib/{spotlight-items,cli-commands,scroll}.ts`, `tests/` y configuración de Vercel disponible.

- [ ] Registrar commit, estado Git, versiones Node/npm, instalación y scripts efectivos. Confirmar versiones desde `package.json`/lockfile y sincronizar las referencias obsoletas de `AGENTS.md`; no inferir el stack desde documentación antigua.
- [ ] Ejecutar `npm run build`, `npm test`, `npm run lint`, `npm run perf:budget` y `npm run test:e2e` sobre la base; registrar resultados/fallos preexistentes. Un E2E sin navegador instalado queda como no ejecutado, no como fallo funcional.
- [ ] Capturar producción local en 1440×900, 768×1024 y 390×844, y revisar 320 px, teclado y movimiento reducido. Anotar desbordamientos, navegación, destinos, primer viewport y pesos reales; no reutilizar cifras históricas como mediciones actuales.
- [ ] Elaborar una matriz para cada caso con copy ES/EN, atribución y contribución, estado, fuentes, URLs, disponibilidad y permisos de cada medio; registrar qué se ha verificado y omitir lo no verificable. Auditar los cinco casos aprobados: GameVision, MatchVision, BD Películas, Casa Húmedo y Sync App. Verificar copy, estado, enlaces y medios; Sync se identifica como «en desarrollo». Si un activo no está autorizado o disponible, usar composición editorial neutral o excluir ese activo.
- [ ] Mantener fuera del contenido público WMS, Leasba, NixNexo, métricas y datos internos de EGO. Validar canales de contacto y cualquier credencial por enlace antes de mostrarla; no asumir permiso a partir de que exista en el repositorio.
- [ ] Registrar Vercel preview y audiencia solo si hay acceso; sin verificación no hacer push. Resultado: inventario y capturas de referencia, con incertidumbres explícitas.

## Tarea 2 — Tokens, tipografía y estructura base

**Archivos:** `src/styles/tokens/semantic/{colors,layout,typography,motion}.json`, `src/styles/tokens/themes/*.json`, `src/styles/tokens/tokens.index.json`, `src/index.css`, `index.html`, pruebas de tokens.

- [ ] Definir roles de fondo, superficies, texto, acento, foco y estados en HSL conforme a la paleta; probar los pares efectivos de texto/superficie, CTA, hover, borde de control y foco contra sus fondos adyacentes. Texto normal ≥4,5:1; controles e indicadores necesarios ≥3:1 cuando corresponda, con foco visible y geometría suficiente. Acento #0E766E sobre #DCE3DD da 4,19:1: no usarlo para texto normal. #07635C es solo una alternativa a evaluar, no un cambio de paleta aprobado.
- [ ] Incorporar las tres fuentes acordadas con origen/licencia, pesos necesarios, `font-display` y fallbacks; definir escala fluida cercana a 16/26/42/68 px, sin forzar saltos que dañen lectura. Retirar preload fotográfico cuando deje de utilizarse.
- [ ] Rehacer marco, anchura y ritmo con tokens; revisar consumidores de temas y persistencia antes de retirar sus variantes. No dejar controles de tema que ya no tengan efecto.
- [ ] Actualizar pruebas de contraste para combinaciones reales, hover y foco; ejecutar `npm run tokens:test`, `npm run build` y comprobar que regenerar tokens no produce diferencias inesperadas. Capturar ejemplos en ambas lenguas y tamaños.

## Tarea 3 — Navegación y hero B1

**Archivos:** `src/App.tsx`, `src/pages/Index.tsx`, `src/components/Nav.tsx`, `sections/{Hero,HeroShowcase}.tsx`, `src/i18n/translations.ts`, pruebas de hero/anclas y `tests/left-edge.spec.ts`.

- [ ] Crear navegación visible desde el inicio con enlaces a proyectos, stack, experiencia y contacto, selector ES/EN y menú móvil con nombre, estado expandido, cierre y foco operables por teclado. Mantener skip link y destino enfocable.
- [ ] Sustituir el hero actual por nombre/rol, propuesta concreta y CTA «Ver proyectos» y «Contactar»; la composición abstracta de nodos y conexiones es decorativa, accesible como tal, sin texto falso ni representación de arquitectura. El texto es prioritario en móvil; no debe ocultarse durante la carga.
- [ ] Retirar del montaje boot, CRT, dock, terminal, Spotlight, cursor y HeroScene/3D. Conservar el cambio de idioma y navegación útil; eliminar componentes/dependencias solo tras revisar todos sus consumidores. Mantener anclas antiguas con destino visible o redirección explícita.
- [ ] Revisar el primer viewport en 390×844 y 320×568 en ES/EN; las líneas del H1 y el encaje inicial son objetivos flexibles subordinados a legibilidad, traducción, reflow y zoom. Comprobar CTA, foco, fallback de fuentes y reducción de movimiento. Actualizar pruebas que exigían secuencia de boot o carga de `HeroScene` para comprobar ahora que no se solicita el chunk 3D.

## Tarea 4 — Proyectos, archivo y casos

**Archivos:** `src/data/projects.ts`, `src/App.tsx`, `src/pages/ProjectsArchive.tsx` y `src/pages/ProjectCase.tsx` (crear), `src/components/sections/Projects.tsx`, `src/components/sections/projects/**`, `src/i18n/translations.ts`, `src/data/projects.test.ts`, pruebas de componentes y Playwright.

**Contrato:** el catálogo es la única fuente de casos; el archivo solo incluye GameVision, MatchVision, BD Películas, Casa Húmedo y Sync App. Cada entrada identifica nombre, categoría/estado, resumen y detalle traducibles, medio autorizado o composición neutral y enlaces opcionales comprobados. Nunca renderizar campos o enlaces inexistentes como pruebas.

- [ ] Preparar datos por caso: contexto, aportación individual, decisión técnica, resultado respaldado, tecnologías y estado. No crear ficha WMS ni incorporar métricas de EGO. Sync se etiqueta «en desarrollo»; los medios conceptuales se identifican como tales o se sustituyen por arte neutral.
- [ ] Mantener una lista explícita de IDs destacados separada del catálogo; derivar ambas vistas del mismo registro. Añadir al modelo campos traducibles opcionales para contexto, aportación, decisiones, resultados y evidencia; cada sección opcional se omite si carece de fuente aprobada. Una prueba comprueba IDs únicos, que los destacados existen, y que todas las claves visibles resuelven en ES y EN.
- [ ] Sustituir el carrusel por mosaico editorial asimétrico de destacados y enlace real a `/projects`; el archivo distingue personal, académico y en desarrollo mediante texto, sin filtros innecesarios. Solo aparecen los cinco casos aprobados; no hay categoría ni ficha profesional.
- [ ] Implementar `/projects/:id` como página con H1, contexto, contribución, evidencia disponible y enlace de vuelta al archivo. Los enlaces a cada caso usan su ID estable; si no existe o no es publicable, renderizar NotFound. Preferir imagen estática o vídeo bajo demanda, sin autoplay ni bucles.
- [ ] Probar catálogo vacío, medio y enlace ausentes, acceso con teclado, ruta directa, recarga, ID desconocido y navegación atrás/adelante; verificar traducciones y ausencia de estado falso. Actualizar pruebas del carrusel y assets según el comportamiento nuevo.

## Tarea 5 — Stack, experiencia, perfil y contacto

**Archivos:** `sections/{About,TechBento,Trayectoria,AIWorkbench,Education,Certifications,Contributions,SideQuests,Stats,Contact}.tsx`, `sections/contact/ContactForm.tsx`, `Footer.tsx`, datos e i18n correspondientes.

- [ ] Presentar stack en seis disciplinas: backend, frontend, mobile, datos, IA agéntica y automatización, y herramientas e infraestructura; incluir solo tecnologías defendibles, sin puntuaciones subjetivas. Integrar IA aplicada con evidencia verificable, no como promesa ni catálogo de etiquetas. Separar experiencia de proyectos y sustituir el pin horizontal por recorrido vertical normal.
- [ ] Mantener una mención genérica de experiencia profesional sin empresa, sistema, cifras ni detalles internos. Integrar formación y credenciales solo si el enlace está verificado; no publicar Elev8 hasta resolver discrepancia ni BIG School con enlace roto. No trasladar métricas internas de EGO.
- [ ] Eliminar o integrar contribuciones, side quests y stats según evidencia, sin métricas inventadas ni secciones vacías. Preservar o redirigir anclas públicas útiles.
- [ ] Crear sobre mí y cierre a partir del perfil revisado; revisar contenido, actualidad, privacidad y disponibilidad de `/cv.pdf`; mostrar el enlace solo si supera esa revisión. Conservar contacto funcional y enlaces reales; el formulario sigue siendo `mailto:`, con etiquetas visibles, errores accesibles y explicación clara de que abre el cliente de correo. No indicar que el mensaje ha sido enviado.
- [ ] Probar navegación por teclado, validación, contenido traducido y construcción del `mailto:`; comprobar foco, accesibilidad y ausencia de overflow a 320 px y zoom 200%.

## Tarea 6 — Limpieza, SEO y regresiones

**Archivos:** `index.html`, `src/pages/NotFound.tsx`, `src/lib/**`, `src/hooks/**`, `src/components/**`, `package.json`, `package-lock.json`, `scripts/bundle-budget.mjs`, `README.md`, `AGENTS.md` y pruebas afectadas.

- [ ] Revisar rutas `/` y `*`, títulos, descripción, canonical, OG, JSON-LD, idioma del documento y enlaces sociales; conservar datos válidos y actualizar solo afirmaciones verificadas. Comprobar qué ocurre al cargar URLs con fragmentos antiguos.
- [ ] Localizar el texto de la página 404 en ES/EN y ofrecer enlace a `/`; verificar también ID de proyecto desconocido. Las rutas nuevas no deben reutilizar un canonical de portada como si describiera cada caso: definir y comprobar metadatos por ruta o documentar la limitación real de la SPA antes de publicar.
- [ ] Buscar referencias a 3D, GSAP, Lenis, CRT, terminal, temas y recursos antes de retirar componentes o paquetes. Eliminar únicamente lo que no tenga consumidores; actualizar lockfile, atribuciones, documentación y presupuesto de bundle sin elevar límites para ocultar regresiones.
- [ ] Actualizar pruebas que codifican el diseño anterior por pruebas de comportamiento nuevo; conservar cobertura de accesibilidad, contenido y configuración útil. Ejecutar `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run perf:budget`, `npm run test:e2e` y `npm run tokens:test`; registrar resultados reales.

## Tarea 7 — Revisión visual y entrega

**Archivos:** pruebas Playwright y registro de revisión en `docs/superpowers/` sin datos privados.

- [ ] Inspeccionar el build de producción local en 1440, 768 y 390 px y a 320 px; comparar con la línea de base. Revisar todas las secciones, ambos idiomas, estados de foco, menú, archivo, detalle, formulario y fallback de fuentes; corregir las tres debilidades visuales principales y volver a capturar. En proyectos, revisar hover y foco equivalentes y transiciones breves sin reproducción ni movimiento permanente; reduced motion elimina desplazamientos.
- [ ] Evaluar el diseño con Impeccable dentro de la dirección aprobada, y usar TasteSkill como complemento cuando esté disponible. Registrar las limitaciones de herramientas y las excepciones justificadas; no instalar Impeccable como parte de esta revisión ni declarar una inspección aprobada si no se ha ejecutado.
- [ ] Revisar contraste, movimiento reducido, enlaces y privacidad con el propietario; informar de fuentes y licencias de medios. Entregar lista de cambios, pruebas, límites, riesgos y capturas. La revisión humana y la comprobación de privacidad son necesarias antes de publicar.
- [ ] Guardar checkpoints locales por tarea cuando proceda. No hacer push hasta conocer el comportamiento de las previews; no abrir PR, fusionar ni desplegar sin autorización.

### Contrato de rutas y comprobación en hosting

`/`, `/projects` y `/projects/:id` usan enlaces reales y rutas estables entre idiomas. Un ID desconocido muestra NotFound sin contenido de otro caso. Comprobar navegación directa, recarga, atrás/adelante y enlaces desde cada ficha; validar el fallback SPA en la configuración y entorno efectivos de Vercel antes de publicar, sin presuponer que ya existe. Revisar visualmente portada, archivo y fichas en móvil y escritorio, en ES/EN, con teclado y movimiento reducido.
