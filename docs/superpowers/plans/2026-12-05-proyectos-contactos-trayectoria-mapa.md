# Proyectos «Hoja de contactos» y Trayectoria «Mapa de periodos»: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sustituir la hoja inclinada de proyectos por una rejilla de celdas iguales con placa cuadrada, convertir Trayectoria en un mapa de periodos a escala con altura mínima por bloque y quitar «Full-stack» de las cintas.

**Architecture:**
- La geometría del mapa (posición, altura mínima y desplazamiento dentro de cada carril) vive en una función pura, `src/lib/period-map.ts`, que se prueba aparte.
- `Experience.tsx` declara los datos (meses numéricos y carril) y pinta los bloques en una sola lista ordenada por fecha. El CSS coloca cada bloque en su carril.
- Proyectos y cintas son cambios de marcado y CSS sobre los componentes que ya existen.

**Tech Stack:** React 18, TypeScript 5.8, Tailwind 4 y CSS propio en `src/index.css`, Vitest con Testing Library, y Playwright (sirve `dist/` en el puerto 4173).

**Spec:** `docs/superpowers/specs/2026-12-05-proyectos-contactos-trayectoria-mapa-design.md`

## Global Constraints

- Hoja 001:
  - sin radios ni sombras difuminadas;
  - filetes de tinta de 1 px;
  - el rojo (`--primary`) solo para acciones, para «ahora» y para el contorno del bloque seleccionado.
- Texto de 12 px o más y controles de 44 px o más; lo comprueba `tests/desktop-scale.spec.ts`. En escritorio, a 1025 px o más, `html` está al 90 %, así que `.875rem` equivale a 12,6 px.
- Responsive hasta 320 px sin scroll horizontal. Bajo `prefers-reduced-motion`, sin transiciones.
- El copy se mantiene sincronizado en EN y ES en `src/i18n/translations.ts`. Este plan no añade claves nuevas: no habrá pista «Pulsa un bloque…», porque los botones con `aria-pressed` ya se anuncian solos.
- No se inventan fechas: los meses numéricos salen de las claves `*.period` actuales.
- Los tokens no se tocan y `src/styles/generated/*` no se edita a mano.
- Commits en castellano y con el trailer `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Rama `elecciones-maqueta`. Sin push a main ni merge.

## Review Focus

1. **Navegar Trayectoria con teclado:** el tabulador recorre los 9 bloques del más reciente al más antiguo, mezclando carriles, y el foco se ve. Lo cubre la prueba del orden en Task 4.
2. **Trayectoria a 320 px:** tres carriles de unos 90 px. Los nombres largos («Udon Asian Food», «IES San Andrés») tienen que partirse sin salirse del bloque y sin scroll horizontal. Lo cubre el e2e de pantalla estrecha en Task 4.
3. **Elegir un bloque de formación:** la ficha muestra título, centro y periodo, y no deja huecos de puesto o tecnologías vacíos. Lo cubre la prueba unitaria en Task 4.
4. **Cambiar de idioma con un bloque seleccionado:** la selección se mantiene y la ficha se traduce. Lo cubre la prueba unitaria en Task 4.
5. **Proyectos con un filtro de 2 piezas en escritorio:** la fila queda incompleta, sin celdas de relleno, y todas las placas miden lo mismo. Lo cubre el e2e en Task 2.

---

### Task 1: Cintas sin «Full-stack»

**Files:**
- Modify: `src/components/Cinta.tsx`, `src/components/Nav.tsx:16`, `src/components/SiteFooter.tsx:9`
- Test: `src/components/Cinta.test.tsx`

**Interfaces:**
- Produce `Cinta({ words, variant })`, con la misma firma que ahora.

- [ ] **Step 1:** En `Cinta.test.tsx`, cambia el test «cycles words across 8 slots» por `it("fills a whole number of word cycles, at least 8 slots, rendered twice")`:
  - con `["a","b","c"]` espera 18 spans, es decir 9 huecos × 2;
  - la secuencia de texto es `a,b,c` repetida, sin cortes;
  - con 8 palabras espera 16 spans;
  - con 2 palabras espera 16.
- [ ] **Step 2:** Ejecuta `npx vitest run src/components/Cinta.test.tsx`. Debe FALLAR: hoy salen 16 spans con 3 palabras.
- [ ] **Step 3:** En `Cinta.tsx`, calcula `slots = Math.ceil(8 / words.length) * words.length` en lugar de usar la constante `SLOTS`.
- [ ] **Step 4:** Quita `"Full-stack"` del array `words` en `Nav.tsx` y en `SiteFooter.tsx`. Las dos cintas quedan con tres palabras: nombre, `t("cinta.software")` y `t("footer.location")`.
- [ ] **Step 5:** Ejecuta `npx vitest run src/components/Cinta.test.tsx src/components/SiteFooter.test.tsx`. Debe PASAR.
- [ ] **Step 6:** Haz commit con el mensaje «Quita «Full-stack» de las cintas y completa ciclos de palabras».

### Task 2: Proyectos como hoja de contactos

**Files:**
- Modify: `src/components/ProjectWall.tsx`, y en `src/index.css` el bloque `.wall`…`.piece-signed` (líneas 96–129)
- Test: `src/components/ProjectWall.test.tsx`, `tests/projects-mosaic.spec.ts`

**Interfaces:**
- Las props no cambian. Las clases que usan los e2e se mantienen: `.wall`, `.piece`, `.piece-signed` y `.back-link`.

- [ ] **Step 1:** Añade a `ProjectWall.test.tsx` el test `it("renders every piece upright with the same square plate")`:
  - ningún `a.piece` tiene atributo `style`;
  - cada uno contiene exactamente un `.piece-plate`;
  - cada uno contiene la plataforma traducida (`AI` → `en["case.platform.ai"]`) en `.piece-top`.
- [ ] **Step 2:** Ejecuta `npx vitest run src/components/ProjectWall.test.tsx`. El test nuevo debe FALLAR.
- [ ] **Step 3:** Reescribe el cuerpo de cada pieza en `ProjectWall.tsx`:
  - borra `ROTATIONS`, `ASPECTS`, `style`, `contain` y el import de `CSSProperties`;
  - marcado: `.piece-top` (`.piece-number` con «Nº 0X» y plataforma), luego `.piece-plate` (envuelve `<ProjectMedia project preview/>`), luego `h3`, luego `.piece-meta`;
  - `.piece-meta` lleva las dos tecnologías unidas por « · » y, si hay estado, « · en desarrollo»;
  - corrige el comentario de cabecera: quita «tilt».
- [ ] **Step 4:** Ajusta el CSS:
  - `.wall` sin `background`, `padding` ni `box-shadow`;
  - `.wall-head`: recuento y filtros en una línea (`flex-wrap`) con filete inferior;
  - `.pieces`: `grid-template-columns: repeat(4, minmax(0,1fr))`, sin `gap`, filetes de 1 px entre celdas (borde superior e izquierdo en `.pieces`, derecho e inferior en cada celda), `align-items: stretch`;
  - `.piece`: sin `transform` ni `margin-top`, con `padding` interior y foco visible con `outline` de 2 px en tinta;
  - `.piece-plate`: `aspect-ratio: 1/1`, fondo `hsl(var(--background))`, `img` en `object-fit: contain` con `padding: 11%`, `grayscale(1)` que pasa a `none` en hover o focus-visible;
  - borra `.piece-frame`, `.piece-image` y las reglas `nth-child`;
  - `.piece-signed` sin `margin-top`, como una celda más;
  - columnas: 2 por debajo de 900 px y 1 por debajo de 480 px; sustituye los cortes actuales de 1024 y 560;
  - con movimiento reducido, sin transición del filtro.
- [ ] **Step 5:** En `tests/projects-mosaic.spec.ts`, añade al primer test, a 1200 px, que en cada `.wall` todas las `.piece-plate` tienen el mismo ancho y alto (±1 px) y que son cuadradas (|ancho−alto| ≤ 1). Añade al segundo test que, con el filtro AI, hay 2 piezas en la misma fila (misma `y` ±1) y ninguna celda vacía extra (`.pieces > *` cuenta 2).
- [ ] **Step 6:** Ejecuta `npx vitest run src/components/ProjectWall.test.tsx`, que debe PASAR. Después ejecuta `npm run build` y `npx playwright test tests/projects-mosaic.spec.ts tests/project-showcase.spec.ts tests/desktop-scale.spec.ts`, que deben PASAR.
- [ ] **Step 7:** Haz commit con el mensaje «Convierte la hoja de proyectos en hoja de contactos de placas iguales».

### Task 3: Geometría del mapa de periodos

**Files:**
- Create: `src/lib/period-map.ts`, `src/lib/period-map.test.ts`

**Interfaces:**
- Produce:
  ```ts
  export const month = (year: number, m: number) => (year - 2018) * 12 + (m - 1);
  export type Span = { id: string; lane: string; from: number; to: number };
  export type Placed = Span & { top: number; height: number };
  export function placeSpans(spans: Span[], o: { end: number; start: number; pxPerMonth: number; minHeight: number; gap: number }): { blocks: Placed[]; height: number };
  ```
  - `top = (end − to) × pxPerMonth` y `height = max(minHeight, (to − from) × pxPerMonth)`.
  - Dentro de cada carril, recorriendo de arriba abajo: `top = max(top, bottomAnterior + gap)`.
  - El `height` total es `max((end − start) × pxPerMonth, mayor bottom)`.
  - `blocks` sale en el mismo orden de entrada.

- [ ] **Step 1:** Escribe `period-map.test.ts` con `o = { end: month(2026,12), start: month(2018,9), pxPerMonth: 9, minHeight: 64, gap: 6 }` y estos tests:
  - `"scales by duration above the floor"`: una pieza de `month(2024,1)` a `month(2026,3)` da `top 81` y `height 234`;
  - `"lifts short spans to the minimum height"`: Leasba (`month(2023,3)`–`month(2023,5)`) da `height 64` y `top 387`;
  - `"pushes an overlapped span down within its lane only"`: Creators (`month(2026,7)`–`end`, carril dev) y MAS (`month(2026,3)`–`month(2026,6)`, dev) dan MAS `top 70`; la misma MAS en otro carril da `top 54`;
  - `"keeps input order and reports the taller of axis and blocks"`: con Hilton (`month(2018,10)`–`month(2019,1)`) el `height` total es `919`, porque el bottom de Hilton (919) supera al eje (891); el orden de `blocks` es igual al de entrada.
- [ ] **Step 2:** Ejecuta `npx vitest run src/lib/period-map.test.ts`. Debe FALLAR porque el módulo no existe.
- [ ] **Step 3:** Implementa `period-map.ts` según el bloque Interfaces, con comentarios en español.
- [ ] **Step 4:** Ejecuta `npx vitest run src/lib/period-map.test.ts`. Debe PASAR.
- [ ] **Step 5:** Haz commit con el mensaje «Añade la geometría del mapa de periodos con altura mínima».

### Task 4: Trayectoria como mapa de periodos

**Files:**
- Modify: `src/components/Experience.tsx`, y en `src/index.css` el bloque `.rec` (líneas 179–191 y su `@media`)
- Test: `src/components/Experience.test.tsx` (se reescribe), y en `tests/portfolio.spec.ts` los tests «reduced motion…», «experience remains readable on a narrow screen» y «Hoja 001 grids stay even at 1440px…»

**Interfaces:**
- Consume `month`, `placeSpans` y `Span` de `@/lib/period-map` (Task 3), con `PX=9`, `MIN=64`, `GAP=6`, `start=month(2018,9)` y `end=month(2026,12)`.
- Datos: los 7 trabajos actuales más `{ id: "mobile" }` y `{ id: "dam" }` en el carril `education`. Cada uno lleva `from` y `to` según los periodos ES; Creators lleva `to = end`. Carriles: `software: true` → `dev`, `false` → `before`.

- [ ] **Step 1:** Reescribe `Experience.test.tsx` con `setup()` y `t()`. Mantén `"shows the heading without an intro"` y añade:
  - `"labels three lanes in order"`: los `h3` de cabecera de carril son `[t("experience.development"), t("experience.previous"), t("education.training")]`;
  - `"tabs through every block from the most recent start"`: los botones del mapa, en orden DOM, empiezan por `["Creators Co.","MAS Ingeniería","Udon Asian Food","Pez Tomillo SL",t("education.mobile.title"),"Leasba",t("education.dam.title"),"Alsea","Hilton Foods"]`;
  - `"selects Creators by default and marks it now"`: el botón Creators tiene `aria-pressed="true"` y es el único; la ficha (`#experience-detail`, con `aria-live="polite"`) contiene `t("experience.creators.role")` y `.now` con `t("experience.now")`; hay exactamente un `.now` en toda la sección;
  - `"shows the chosen job in the detail panel"`: al pulsar Alsea, ese botón pasa a `aria-pressed="true"` y la ficha muestra `t("experience.alsea.period")` y `t("experience.alsea.role")`;
  - `"shows title, institution and period for education without empty slots"`: al pulsar DAM, la ficha contiene `t("education.dam.institution")` y `t("education.dam.period")`, y no tiene `.role` ni `.t`;
  - `"lists development technologies lowercased and joined"`: la ficha de Creators muestra `php · laravel · android · sql server · mysql`;
  - `"keeps the selection across a language switch"`: renderiza `<Experience/>` junto a un botón de prueba que llama a `useLanguage().toggleLang` (el `LanguageProvider` sin router usa `StandaloneProvider`). Tras pulsar Alsea y luego ese botón, la ficha muestra el puesto de Alsea en el otro idioma (`translations.es` o `.en["experience.alsea.role"]`, según el idioma inicial);
  - `"every block controls the detail panel and meets the floor"`: cada botón tiene `aria-controls="experience-detail"` y `style.height` ≥ `64px`.
- [ ] **Step 2:** Ejecuta `npx vitest run src/components/Experience.test.tsx`. Debe FALLAR.
- [ ] **Step 3:** Reescribe `Experience.tsx`:
  - `section#experience` con `h2.section-title` (`story.heading`), una fila de tres `h3` de carril y `.rec-map`;
  - `.rec-map` contiene las etiquetas de año (`aria-hidden`), los botones ordenados por `from` descendente y la ficha `aside#experience-detail`;
  - cada botón lleva `data-lane`, `style={{ top, height }}` en px, `aria-pressed` y `aria-controls`;
  - el contenido del botón es el nombre y un `time.rec-when` con el periodo;
  - la selección es `useState("creators")`;
  - la ficha muestra periodo, `h3` con el nombre (más `.now` si es el actual), `.role`, detalle y `.t` solo si hay tecnologías. En formación muestra título, centro y periodo.
- [ ] **Step 4:** Escribe el CSS de `.rec`, sustituyendo las líneas 179–191:
  - escritorio: rejilla de `[eje 3.5rem] [3 carriles] [ficha ~22rem, sticky]`;
  - los botones van en `position:absolute` dentro de su carril. Usa `grid-column` del carril en un contenedor `position:relative` por carril, o `left` calculado: elige el que mantenga el orden DOM;
  - estilos por carril: `dev` en tinta, `before` en papel con filete y `education` con borde discontinuo;
  - el trabajo actual lleva un filete rojo a la izquierda y el bloque seleccionado `outline: 2px solid hsl(var(--primary))`;
  - el foco se ve;
  - textos a `.875rem` como mínimo y nombres con `overflow-wrap:anywhere`;
  - etiquetas de año en `--font-gothic` y una línea discontinua por año;
  - por debajo de 860 px la ficha pasa encima del mapa (`order:-1`, sin sticky);
  - por debajo de 480 px se oculta `.rec-when`.
- [ ] **Step 5:** Ejecuta `npx vitest run src/components/Experience.test.tsx src/pages`. Debe PASAR.
- [ ] **Step 6:** Actualiza `tests/portfolio.spec.ts`:
  - en «reduced motion…», sustituye el recuento de la lista por `#experience .rec-map button` = 9;
  - en «narrow screen», a 320 px: 9 botones; ningún texto dentro de un botón se sale de él (reutiliza el patrón del TreeWalker del test de IA); `scrollWidth ≤ innerWidth`; al pulsar «Hilton Foods» la ficha muestra su puesto;
  - en «Hoja 001 grids…», sustituye la comprobación de columnas iguales: todos los botones tienen alto ≥ 64 px y, dentro de cada `data-lane`, no hay dos que se solapen; renómbralo para que diga «trayectoria blocks keep the floor without overlapping».
- [ ] **Step 7:** Ejecuta `npm run build` y `npx playwright test tests/portfolio.spec.ts tests/desktop-scale.spec.ts tests/responsive.spec.ts`. Deben PASAR.
- [ ] **Step 8:** Haz commit con el mensaje «Convierte Trayectoria en mapa de periodos con altura mínima por bloque».

### Task 5: Reglas, documentación y verificación completa

**Files:**
- Modify: `AGENTS.md` (las viñetas «Projects are a sheet…» y «Experience («Trayectoria») is two open columns…»), `DESIGN.md` y `docs/CODEBASE-MAP.md` (las entradas de ProjectWall, Experience y Cinta)
- Modify: `docs/maquetas/2026-12-04-trayectoria-proyectos-maquetas.md` (la sección «Decisión»)

- [ ] **Step 1:** Reescribe las dos viñetas de AGENTS.md:
  - Proyectos: «contact sheet of equal cells split by 1 px rules, each a square paper plate with the cover contained at 11 % padding, grayscale until hover/focus, no tilt; 4/2/1 columns; signed cell, filters in the URL, one sheet per group on `/projects`; preserve catalogue and keyboard order».
  - Trayectoria: «period map: vertical time scale (9 px/month, 2018 → now) with three lanes (development, before software, education); each block is a button with a 64 px floor that pushes the next block in its lane down; tab order follows start date, most recent first; a live detail panel starts on Creators Co. with the «ahora» badge».

  Haz el mismo cambio en DESIGN.md y en CODEBASE-MAP.md, en el estilo de cada archivo. En la nota de la maqueta, la «Decisión» pasa a «Proyectos 1 y Trayectoria 3 con altura mínima (05/12/2026)».
- [ ] **Step 2:** Ejecuta la verificación completa: `npm run lint`, `npm run tokens:test`, `npm test`, `npm run build`, `npm run perf:budget` y `npm run test:e2e`. El resultado esperado es 0 errores de lint y todo en verde. Apunta los recuentos.
- [ ] **Step 3:** Haz una revisión visual con capturas de `/`, `/es` y `/projects` a 1440, 390 y 320 px, y de `/#experience` con `reducedMotion: "reduce"`. Comprueba:
  - las fechas de MAS se leen enteras;
  - no hay scroll horizontal;
  - el foco se ve al tabular por el mapa.
- [ ] **Step 4:** Haz commit con el mensaje «Actualiza reglas y mapa del código para la hoja de contactos y el mapa de periodos». Después ejecuta `git push -u origin elecciones-maqueta`.
