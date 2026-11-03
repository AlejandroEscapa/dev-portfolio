# EGO v2 — Plan de implementación

> **Para quien implemente:** usar `superpowers:executing-plans` o `superpowers:subagent-driven-development`, según se acuerde antes de ejecutar. Completar y verificar cada tarea antes de pasar a la siguiente.

**Objetivo:** transformar el portfolio en una experiencia editorial luminosa que demuestre ingeniería, IA aplicada e integraciones mediante trabajos reales.

**Arquitectura:** conservar React, Vite, TypeScript, Tailwind y el sistema JSON de tokens. Reorganizar la página existente en secciones editoriales; los proyectos tendrán selección y archivo accesibles sin carrusel obligatorio. La composición B1 será gráfica ligera, no una escena WebGL ni una arquitectura real.

**Rutas propuestas:** `/` conserva la portada, `/projects` presenta el archivo y `/projects/:id` abre cada caso publicable. Estas rutas son una decisión técnica de este plan para cumplir el archivo independiente del briefing; las etiquetas visibles se traducen, las rutas permanecen estables entre idiomas. Un ID inexistente muestra NotFound. Los enlaces del navegador son enlaces reales; atrás/adelante y recarga funcionan. Verificar el fallback de Vercel para rutas SPA antes de publicar.

**Compatibilidad de navegación:** conservar `#hero`, `#projects`, `#about` (stack), `#trayectoria` y `#contact` en la portada. Los demás fragmentos actuales se conservan en el bloque al que se integre su contenido: `#ai-workbench`, `#certifications`, `#education`, `#formacion`, `#contributions`, `#sidequests` y `#stats`; si un contenido no puede publicarse, su fragmento apunta al bloque semántico relacionado, sin duplicar IDs. Los enlaces de páginas internas usan `/#fragmento`; probar carga directa y scroll tras el montaje. El selector conserva `portfolio-lang` y actualiza `document.documentElement.lang`.

**Stack:** React 18, Vite 8, Tailwind 4, React Router 7, Vitest y Playwright; versiones exactas y scripts en `package.json` y `package-lock.json`.

**Especificación:** `docs/superpowers/specs/2026-10-30-ego-v2-design.md`; leer también `docs/design/*.md`, `docs/content/professional-profile.md` y `docs/superpowers/ego-v2-briefing.md`.

**Prioridad de las decisiones:** el briefing y la especificación EGO v2 y las decisiones posteriores del propietario gobiernan este trabajo; las preferencias genéricas de cualquier skill no las sustituyen. Al encargar una tarea, proporcionar al ejecutor la especificación, el briefing, las guías relevantes y las decisiones posteriores, además del alcance y restricciones de su tarea. Ante una contradicción o una decisión esencial sin resolver, consultar al propietario.

## Restricciones globales

- Trabajar en `redesign/ego-v2`; no fusionar, desplegar ni activar automerge. Antes de cualquier push comprobar exposición de previews en Vercel; si no puede comprobarse, mantener cambios locales.
- Este plan no autoriza implementación ni publicación. La selección, textos, enlaces y medios sujetos a permisos requieren revisión del propietario; ante dudas de privacidad, omitirlos hasta disponer de autorización.
- No exponer información interna de EGO ni del WMS. El WMS es un sistema de terceros mantenido y evolucionado, nunca creación propia. Sync está en desarrollo. No inventar cifras ni resultados.
- Paleta `#FAF9F6`, `#F0F2EF`, `#DCE3DD`, `#57625E`, `#162522`, `#0E766E`; Space Grotesk, Geist Sans y Geist Mono. Los valores viven en tokens fuente; no editar archivos generados a mano.
- ES/EN equivalentes, navegación con teclado, foco visible, contraste AA, `prefers-reduced-motion`, semántica y ausencia de desbordamiento. No retrasar contenido esencial ni introducir reproducción continua o scroll secuestrado.
- La dirección aprobada prevalece sobre las reglas genéricas de TasteSkill: no sortear una nueva identidad, ni exigir animaciones continuas o eliminar la tercera fuente acordada. Documentar excepciones del inspector.
- Reutilizar capacidades existentes; retirar dependencias solo tras comprobar todos sus consumidores. No cambiar primitivas shadcn directamente.

## Diagnóstico y mapa

Base local observada: `b115e56`, rama limpia antes de instalar TasteSkill. `App.tsx` monta boot, dock, terminal, Spotlight, CRT y cursor; `Index.tsx` reúne fondo fotográfico, ruido, hero 3D, secciones y Lenis. `Projects.tsx` usa carrusel y detalle en estado local; `Trayectoria.tsx` usa pin horizontal. La navegación aparece tras proyectos y depende de anclas; el formulario abre `mailto:`. El catálogo actual contiene GameVision, MatchVision, BD Películas, Casa Húmedo, WMS y Sync. La documentación general de `AGENTS.md` no refleja todas las versiones y cambios actuales: comprobar código y lockfile, no reproducir sus cifras antiguas.

Línea base parcial del 30-10-2026: `npm ci` completó, con scripts de instalación de SWC y esbuild bloqueados por la configuración local de npm; `npm test` terminó con 40 archivos y 165 pruebas aprobadas, pero emitió mensajes de APIs no implementadas por jsdom. `npm run lint` terminó con 0 errores y 10 advertencias. Estas comprobaciones no demuestran comportamiento en navegador ni despliegue.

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
5. Carga fallida de fuentes, vídeo o JavaScript: fallback legible; ninguna acción depende de un vídeo o una animación.

## Tarea 1 — Línea de base y contrato de contenido

**Archivos:** leer `src/data/{projects,trayectoria,certifications,contributions,sidequests}.ts`, `src/i18n/translations.ts`, `portfolio.config.json`, `index.html`, `src/lib/{spotlight-items,cli-commands,scroll}.ts`, `tests/` y configuración de Vercel disponible.

- [ ] Registrar commit, estado Git, versión Node/npm, instalación y scripts efectivos; ejecutar `npm run build`, `npm test`, `npm run lint`, `npm run perf:budget` y `npm run test:e2e` sobre el build. Registrar fallos preexistentes sin atribuirlos al rediseño.
- [ ] Capturar producción local en 1440×900, 768×1024 y 390×844, y revisar 320 px, teclado y movimiento reducido. Anotar desbordamientos, navegación, destinos, primer viewport y pesos reales; no reutilizar cifras históricas como mediciones actuales.
- [ ] Inventariar enlaces, anclas, medios y permisos por proyecto, credenciales y canales. Preparar matriz privada fuente → afirmación → permiso → destino; no copiar datos internos al repositorio. Contrastar el perfil con EGO sin modificarlo.
- [ ] Seleccionar para portada únicamente casos verificables y autorizados, con variedad real; mantener el resto en archivo si son publicables. Si no hay medios autorizados, usar arte neutral. Preguntar al propietario por permisos y datos que realmente bloqueen la publicación; no tratarlos como concedidos por el plan.
- [ ] Registrar Vercel preview y audiencia solo si hay acceso; sin verificación no hacer push. Resultado: inventario y capturas de referencia, con incertidumbres explícitas.

## Tarea 2 — Tokens, tipografía y estructura base

**Archivos:** `src/styles/tokens/semantic/{colors,layout,typography,motion}.json`, `src/styles/tokens/themes/*.json`, `src/styles/tokens/tokens.index.json`, `src/index.css`, `index.html`, pruebas de tokens.

- [ ] Definir roles de fondo, superficies, texto, acento, foco y estados en HSL conforme a la paleta; mantener texto normal ≥4,5:1 y controles/foco distinguibles. No usar petróleo sobre salvia para texto normal: 4,19:1.
- [ ] Incorporar las tres fuentes acordadas con origen/licencia, pesos necesarios, `font-display` y fallbacks; definir escala fluida cercana a 16/26/42/68 px, sin forzar saltos que dañen lectura. Retirar preload fotográfico cuando deje de utilizarse.
- [ ] Rehacer marco, anchura y ritmo con tokens; revisar consumidores de temas y persistencia antes de retirar sus variantes. No dejar controles de tema que ya no tengan efecto.
- [ ] Actualizar pruebas de contraste para combinaciones reales, hover y foco; ejecutar `npm run tokens:test`, `npm run build` y comprobar que regenerar tokens no produce diferencias inesperadas. Capturar ejemplos en ambas lenguas y tamaños.

## Tarea 3 — Navegación y hero B1

**Archivos:** `src/App.tsx`, `src/pages/Index.tsx`, `src/components/Nav.tsx`, `sections/{Hero,HeroShowcase}.tsx`, `src/i18n/translations.ts`, pruebas de hero/anclas y `tests/left-edge.spec.ts`.

- [ ] Crear navegación visible desde el inicio con enlaces a proyectos, stack, experiencia y contacto, selector ES/EN y menú móvil con nombre, estado expandido, cierre y foco operables por teclado. Mantener skip link y destino enfocable.
- [ ] Sustituir el hero actual por nombre/rol, propuesta concreta y CTA «Ver proyectos» y «Contactar»; la composición abstracta de nodos y conexiones es decorativa, accesible como tal, sin texto falso ni representación de arquitectura. El texto es prioritario en móvil; no debe ocultarse durante la carga.
- [ ] Retirar del montaje fondo, ruido, boot, CRT, dock, terminal y cursor si dejan de servir a la dirección; mantener cambio de idioma accesible. Auditar todas sus funciones y enlaces antes de borrar archivos. Decidir y documentar el destino de Spotlight y de cada ancla antigua; nunca dejar accesos muertos.
- [ ] Probar primer viewport en 390×844 y 320×568 en ES/EN; comprobar CTA, foco, fallback de fuentes y reducción de movimiento. Actualizar pruebas que exigían secuencia de boot o carga de `HeroScene` para comprobar ahora que no se solicita el chunk 3D.

## Tarea 4 — Proyectos, archivo y casos

**Archivos:** `src/data/projects.ts`, `src/App.tsx`, `src/pages/ProjectsArchive.tsx` y `src/pages/ProjectCase.tsx` (crear), `src/components/sections/Projects.tsx`, `src/components/sections/projects/**`, `src/i18n/translations.ts`, `src/data/projects.test.ts`, pruebas de componentes y Playwright.

**Contrato:** el catálogo es la única fuente de casos; cada entrada publicable identifica nombre, categoría/estado, resumen y detalle traducibles, medio autorizado o composición neutral y enlaces opcionales comprobados. Nunca renderizar campos o enlaces inexistentes como si fueran pruebas.

- [ ] Preparar datos por caso: contexto, aportación individual, decisión técnica, resultado respaldado, tecnologías y estado. WMS aparece como experiencia, no como producto propio; preservar acceso al caso anonimizado solo si su texto está autorizado. Sync se etiqueta «en desarrollo».
- [ ] Mantener una lista explícita de IDs destacados separada del catálogo; derivar ambas vistas del mismo registro. Añadir al modelo campos traducibles opcionales para contexto, aportación, decisiones, resultados y evidencia; cada sección opcional se omite si carece de fuente aprobada. Una prueba comprueba IDs únicos, que los destacados existen, y que todas las claves visibles resuelven en ES y EN.
- [ ] Sustituir el carrusel por mosaico editorial asimétrico de casos seleccionados y enlace real a `/projects`; el archivo distingue personal, profesional, académico y en desarrollo mediante texto, sin filtros innecesarios. Los seis casos actuales se evalúan individualmente; retirar uno de portada no implica ocultarlo del archivo si es publicable.
- [ ] Implementar `/projects/:id` como página con H1, contexto, contribución, evidencia disponible y enlace de vuelta al archivo. Los enlaces a cada caso usan su ID estable; si no existe o no es publicable, renderizar NotFound. Preferir imagen estática o vídeo bajo demanda, sin autoplay ni bucles.
- [ ] Probar catálogo vacío, medio y enlace ausentes, acceso con teclado, ruta directa, recarga, ID desconocido y navegación atrás/adelante; verificar traducciones y ausencia de estado falso. Actualizar pruebas del carrusel y assets según el comportamiento nuevo.

## Tarea 5 — Stack, experiencia, perfil y contacto

**Archivos:** `sections/{About,TechBento,Trayectoria,AIWorkbench,Education,Certifications,Contributions,SideQuests,Stats,Contact}.tsx`, `sections/contact/ContactForm.tsx`, `Footer.tsx`, datos e i18n correspondientes.

- [ ] Presentar stack en seis disciplinas: backend, frontend, mobile, datos, IA agéntica y automatización, y herramientas e infraestructura; incluir solo tecnologías defendibles, sin puntuaciones subjetivas. Integrar IA aplicada con evidencia verificable, no como promesa ni catálogo de etiquetas. Separar experiencia de proyectos y sustituir el pin horizontal por recorrido vertical normal.
- [ ] Integrar formación y credenciales verificadas donde apoyen el relato; no publicar Elev8 hasta resolver discrepancia ni BIG School con enlace roto. Eliminar o integrar contribuciones, side quests y stats según evidencia, sin métricas inventadas ni secciones vacías. Preservar o redirigir anclas públicas útiles.
- [ ] Crear sobre mí y cierre a partir del perfil revisado; conservar un enlace visible a `/cv.pdf`, previa comprobación de su contenido y disponibilidad. Conservar contacto funcional y enlaces reales; el formulario sigue siendo `mailto:`, con etiquetas visibles, errores accesibles y explicación clara de que abre el cliente de correo. No indicar que el mensaje ha sido enviado.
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
- [ ] Usar TasteSkill para inspección y crítica cuando sus requisitos de ejecución estén disponibles. Registrar advertencias justificadas por decisiones EGO; sus prohibiciones genéricas de mono y su mínimo de animaciones no sustituyen la especificación. No declarar una inspección aprobada si no se ha ejecutado.
- [ ] Revisar contraste, movimiento reducido, enlaces y privacidad con el propietario; informar de fuentes y licencias de medios. Entregar lista de cambios, pruebas, límites, riesgos y capturas. La revisión humana y la comprobación de privacidad son necesarias antes de publicar.
- [ ] Guardar checkpoints locales por tarea cuando proceda. No hacer push hasta conocer el comportamiento de las previews; no abrir PR, fusionar ni desplegar sin autorización.
