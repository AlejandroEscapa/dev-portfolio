# IA por capas, ficha «Qué y cómo» y escala: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar la opción C en «Cómo uso IA», la opción E en la ficha y una base tipográfica del 90 % en escritorio.

**Architecture:** La escala es una regla global de `html` con mínimos puntuales. `AiWorkflow` se reescribe con el mismo copy y lee Copiloto y Agent Harness del catálogo. `ProjectStory` absorbe `ProjectMetadata` dentro de un panel junto a las funciones.

**Tech Stack:** React 18, TypeScript, CSS con tokens propios, Vitest, Playwright. Sin dependencias nuevas.

**Spec:** [docs/superpowers/specs/2026-12-02-ia-ficha-escala-design.md](../specs/2026-12-02-ia-ficha-escala-design.md) y su maqueta [docs/maquetas/2026-12-02-ia-ficha-escala-maquetas.html](../../maquetas/2026-12-02-ia-ficha-escala-maquetas.html) (opciones C y E). Donde difieran, manda el documento.

## Global Constraints

- Solo tokens, fuentes y colores existentes; tintes con `color-mix` sobre `--primary` y `--background`.
- Claves ES y EN sincronizadas. El copy actual de `ai_workflow.*`, `ai_method.*` y `ai_flow.*` no cambia.
- Desde 320 px sin desbordamiento horizontal; sin animaciones nuevas.
- Escritorio = `min-width: 1025px`. En 1024 px o menos, `html` conserva su tamaño.
- En escritorio: ningún texto visible por debajo de 12 px y `.button` de 44 px o más.
- Texto normal con contraste de 4,5:1 o más.
- JS inicial por debajo de 80 KB gzip y CSS por debajo de 30 KB.
- No commitear `.claude/launch.json`.

## Review Focus

- Texto ampliado al 200 % a 1440 px: la regla del 90 % no debe ganar y la ficha no debe desbordar (tarea 1 y 3).
- Anchos frontera 1024 y 1025 px, ES y EN: las bandas y el panel deben caber con el copy inglés (tareas 2 y 3).
- Visitante con letra base de 20 px en su navegador: la escala debe ser 18 px, no 14,4 (tarea 1).
- Entrada a una ficha desde «Cómo uso IA»: «volver» lleva al archivo, sin error (tarea 2).
- Caso sin funciones o sin detalles: una columna, con los datos visibles (tarea 3).

## Preparación

- [ ] Confirmar con `git status --short` que siguen los cambios sin commit del dueño; crear `feat/ia-ficha-escala` desde `main` con ellos en el árbol.
- [ ] Con autorización del dueño, commitear primero ese trabajo previo, aparte y sin `.claude/launch.json`. Sin autorización, omitir todos los pasos «Commit».
- [ ] Línea base: `npm test` (24 archivos, 91 pruebas en verde el 2 de diciembre), `npm run lint` (0 errores, 2 avisos), `npm run build`, `npm run test:e2e`, `npm run perf:budget`. Anotar fallos e2e previos para no atribuirlos a este cambio.

---

### Task 1: Escala de escritorio

**Files:**
- Modify: `src/index.css` (regla `html`, `.button`, `.tools-preview`, `.tools-context h4`, `.project-card-tech li`)
- Modify: `src/styles/project-showcase.css` (`.project-kicker`, `.gallery-position` y el `min-height` de `.project-actions .button`)
- Modify: `src/styles/tokens/semantic/layout.json` (`nav-height`)
- Create: `tests/desktop-scale.spec.ts`

**Interfaces:**
- Produces: base de 14,4 px desde 1025 px con letra de navegador por defecto; `--nav-height: 5rem`.

- [ ] **Step 1: Escribir las pruebas que fallan** en `tests/desktop-scale.spec.ts`:

```ts
import { expect, test, type Page } from "@playwright/test";

const rootSize = (page: Page) => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));

for (const [width, size] of [[1440, 14.4], [1025, 14.4], [1024, 16], [390, 16]] as const) {
  test(`root size at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(await rootSize(page)).toBeCloseTo(size, 1);
  });
}

test("desktop text and buttons keep their minimum sizes", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of ["/", "/es", "/projects", "/es/projects", "/projects/agent-harness", "/es/projects/casahumedo"]) {
    await page.goto(route);
    await page.locator("main h1").waitFor();
    const small = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("body *")]
      .filter(e => e.getClientRects().length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent!.trim()) && !e.closest("svg"))
      .filter(e => parseFloat(getComputedStyle(e).fontSize) < 12).map(e => `${e.tagName}.${e.className}`));
    expect(small, route).toEqual([]);
    const buttons = await page.locator("a.button:visible, button.button:visible").evaluateAll(b => b.map(x => x.getBoundingClientRect().height));
    for (const height of buttons) expect(Math.round(height * 100) / 100, route).toBeGreaterThanOrEqual(44);
  }
});

test("visitor text size still applies", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of ["/", "/projects", "/projects/agent-harness"]) {
    await page.goto(route);
    await page.locator("main h1").waitFor();
    await page.addStyleTag({ content: "html { font-size: 200%; }" });
    expect(await rootSize(page)).toBe(32);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(1440);
  }
});

test("the scale is relative to the browser font size", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const declared = await page.evaluate(() => [...document.styleSheets].flatMap(s => [...s.cssRules])
    .filter((r): r is CSSMediaRule => r instanceof CSSMediaRule && r.conditionText === "(min-width: 1025px)")
    .flatMap(r => [...r.cssRules] as CSSStyleRule[]).find(r => r.selectorText === "html")?.style.fontSize);
  expect(declared).toBe("90%");
});
```

- [ ] **Step 2:** `npm run build && npx playwright test tests/desktop-scale.spec.ts`. Esperado: FAIL en 1440 y 1025 (16 en vez de 14,4) y en la escala declarada.
- [ ] **Step 3:** en `src/index.css`, fuera de `@layer base`, `@media (min-width: 1025px) { html { font-size: 90%; } }`.
- [ ] **Step 4:** `.button` y `.project-actions .button`: `min-height: max(44px, 3rem)`. `max(12px, …)` conservando el valor actual en `.tools-preview` (`.8rem`), `.tools-context h4` (`.75rem`), `.project-card-tech li` (`.8125rem`), `.project-kicker` (`.75rem`, solo la regla de escritorio) y `.gallery-position` (`.75rem`).
- [ ] **Step 5:** `nav-height` a `5rem` y `npm run tokens`.
- [ ] **Step 6:** repetir el Step 2. Las etiquetas `.ai-*` y los `dt` y títulos de la ficha aún fallan: aplicarles el mismo `max(12px, …)`; las tareas 2 y 3 los sustituyen. Esperado: PASS. Después, `npm run tokens:test` y la suite e2e completa sin fallos nuevos.
- [ ] **Step 7:** Commit `feat: escala del 90 % en escritorio`.

### Task 2: «Cómo uso IA» por capas (opción C)

**Files:**
- Modify: `src/components/AiWorkflow.tsx`, `src/index.css` (sustituir las reglas `.ai-*`, incluido su bloque de 760 px), `src/i18n/translations.ts`
- Create: `src/components/AiWorkflow.test.tsx`
- Modify: `tests/portfolio.spec.ts` (una prueba nueva)

**Interfaces:**
- Consumes: `caseStudies` (`id`, `nameKey`, `summaryKey`, `status`), `Link` de `@/components/LocaleLink`.
- Produces: `AiWorkflow(): JSX.Element`, sin props, como hoy.

- [ ] **Step 1: Prueba unitaria** (`LanguageProvider` + `MemoryRouter`, inglés):

```tsx
it("shows the workflow in order before the method layers", () => {
  const { container } = renderWorkflow();
  expect(within(screen.getByRole("list", { name: "My workflow" })).getAllByRole("heading").map(h => h.textContent))
    .toEqual(["Think and specify", "Implement in phases", "Manual review"]);
  expect(within(screen.getByRole("list", { name: "My method" })).getAllByRole("heading").map(h => h.textContent))
    .toEqual(["Own skills", "MCP and RAG", "Frameworks"]);
  expect([...container.querySelectorAll(".ai-layer-name")].map(n => n.textContent)).toEqual(["Knowledge", "Connection", "Method"]);
  expect(container.querySelector(".ai-flow")!.compareDocumentPosition(container.querySelector(".ai-layers")!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
});

it("links the adaptation to the published cases and marks the unfinished one", () => {
  renderWorkflow();
  const list = screen.getByRole("list", { name: "I adapt it to the context" });
  expect(within(list).getAllByRole("link").map(a => a.getAttribute("href"))).toEqual(["/projects/copiloto-cerebro", "/projects/agent-harness"]);
  const [copilot, harness] = within(list).getAllByRole("listitem");
  expect(within(copilot).queryByText("In development")).toBeNull();
  expect(within(harness).getByText("In development")).toBeInTheDocument();
});
```

- [ ] **Step 2:** `npx vitest run src/components/AiWorkflow.test.tsx`. Esperado: FAIL.
- [ ] **Step 3:** claves nuevas `ai_adapt.title`: EN «I adapt it to the context», ES «La adapto al entorno».
- [ ] **Step 4:** marcado de `AiWorkflow`: `h3#ai-workflow-title`; `p.ai-lead` con la introducción; sección con `h4#ai-flow-title` y `ol.ai-flow`; sección con `h4#ai-method-title` y `ul.ai-layers` (`h5`, `p`, `span.ai-layer-name`); sección `.ai-adapt` con `h4#ai-adapt-title` y `ul`. Las tres listas con `aria-labelledby` de su `h4`. Cada elemento de adaptación: `h5` con `Link` al caso, estado `case.status.development` si `status === "in-development"`, y el resumen. Sin estado de origen en el enlace.
- [ ] **Step 5:** estilos según la spec, opción C. Bandas 1 y 2: `color-mix(in srgb, hsl(var(--primary)) 8%, hsl(var(--background)))` y `22%`, texto `--foreground`; banda 3: `--primary` con `--primary-foreground`, con `::selection` legible. Columnas `minmax(10rem, 3fr) 6fr 2fr`. Hasta 760 px: bandas apiladas y flujo vertical con línea de 1 px mediante pseudoelemento. Medir 4,5:1 en las tres bandas y no dejar reglas `.ai-*` huérfanas.
- [ ] **Step 6:** en `tests/portfolio.spec.ts`, prueba «AI section links lead to a case with a working return»: desde `/`, pulsar «Incident Copilot» dentro de `.ai-adapt`, comprobar `/projects/copiloto-cerebro`, pulsar `.back-link` y comprobar que la URL termina en `/projects`. Y reflujo a 1025, 1024 y 320 px en ES y EN: `scrollWidth <= ancho`.
- [ ] **Step 7:** unitarias, `npm run typecheck`, `npm run lint`, `npm run build` y e2e en verde. Retirar los `max(12px, …)` de las reglas `.ai-*` eliminadas.
- [ ] **Step 8:** revisión visual con la maqueta C a 1440, 1025, 768, 390 y 320 px, ES y EN. Commit `feat: Cómo uso IA por capas`.

### Task 3: Ficha «Qué y cómo» (opción E)

**Files:**
- Modify: `src/components/ProjectStory.tsx`, `src/components/ProjectMetadata.tsx`, `src/pages/ProjectCase.tsx`
- Modify: `src/styles/project-showcase.css`; `src/index.css` (borrar las reglas `.case-story-group`, `.case-story-heading`, `.case-story-features`, `.case-story-feature`, `.case-story-disclosures` que queden sin uso)
- Modify: `src/data/case-studies.ts` (retirar `technical.integrations` del tipo y de los datos: sin otro consumidor)
- Modify: `src/i18n/translations.ts` (retirar `case.metadata.integrations` en ES y EN), `src/i18n/case-story-translations.ts`
- Test: `ProjectStory.test.tsx`, `ProjectMetadata.test.tsx`, `tests/portfolio.spec.ts`

**Interfaces:**
- Produces: `ProjectMetadata({ project }: { project: CaseStudy })` sin cambio de firma; `ProjectStory({ project }: { project: CaseStudy })` incluye los datos, y `ProjectCase` deja de renderizar `ProjectMetadata`.

- [ ] **Step 1: Pruebas unitarias.** En `ProjectMetadata.test.tsx`, sustituir la prueba actual por:

```tsx
it("lists technologies once, without repeating the architecture", () => {
  render(<LanguageProvider><ProjectMetadata project={caseStudies.find(p => p.id === "gamevision")!} /></LanguageProvider>);
  expect(screen.getAllByRole("definition").map(d => d.textContent)).toEqual(["Android app", "Academic project", "MVVM · Clean Architecture", "Kotlin, Jetpack Compose, RAWG API"]);
});

it("omits the architecture when it is absent", () => {
  render(<LanguageProvider><ProjectMetadata project={caseStudies.find(p => p.id === "casahumedo")!} /></LanguageProvider>);
  expect(screen.queryByText("Architecture")).not.toBeInTheDocument();
  expect(screen.getAllByRole("definition")).toHaveLength(3);
});
```

En `ProjectStory.test.tsx`, añadir:

```tsx
it("keeps the facts visible when a group or the whole story is missing", () => {
  const base = caseStudies[0];
  for (const story of [{ features: [], details: ["detail1"] }, { features: ["feature1"], details: [] }, { features: [], details: [] }]) {
    const { container, unmount } = render(<LanguageProvider><ProjectStory project={{ ...base, story }} /></LanguageProvider>);
    expect(container.querySelectorAll(".project-metadata")).toHaveLength(1);
    expect(container.querySelector(".case-story-columns")).toBeNull();
    unmount();
  }
});

it("does not repeat the technologies heading in Casa Húmedo", () => {
  render(<LanguageProvider><ProjectStory project={caseStudies.find(p => p.id === "casahumedo")!} /></LanguageProvider>);
  expect(screen.getAllByRole("heading", { name: "How it works" })).toHaveLength(1);
  expect(screen.queryByRole("heading", { name: "Technologies" })).toBeNull();
});
```

- [ ] **Step 2:** `npx vitest run src/components/ProjectMetadata.test.tsx src/components/ProjectStory.test.tsx`. Esperado: FAIL en las cuatro pruebas nuevas.
- [ ] **Step 3:** `ProjectMetadata`: plataforma, contexto, arquitectura si existe y tecnologías (`case.technologies`) unidas por «, », sin los elementos de `architecture.split(" · ")`.
- [ ] **Step 4:** `case.study.casahumedo.detail1.title`: EN «How it works», ES «Cómo funciona», para que se aplique la omisión existente.
- [ ] **Step 5:** `ProjectStory`: `h2#case-story-title`, introducción y nota. Con funciones y detalles, `div.case-story-columns` con la sección de funciones y `section.case-story-panel` (título, detalles y `ProjectMetadata`). Si falta un grupo, las mismas secciones sin ese contenedor; sin relato, solo `ProjectMetadata`. Conservar `case-story-step-number` y su condición, los `id` y el orden de encabezados `h2` > `h3` > `h4`.
- [ ] **Step 6:** estilos de la spec, opción E: rejilla `7fr 5fr` desde 1025 px y una columna por debajo, funciones primero; panel `--primary`, radio `--radius-lg`, sin `sticky`; `::selection` legible; títulos sin mayúsculas. Retirar los estilos y los `max(12px, …)` que dejen de aplicarse.
- [ ] **Step 7:** en `tests/portfolio.spec.ts`, «project showcases align…»: bloques `.project-header`, `.project-visual`, `.case-story`. Añadir a ese bucle que, a 1440 px, `.case-story-panel` empieza a la derecha del final de `.case-story-features` y, a 1024 px, debajo. Añadir que `.project-metadata` aparece una vez y que `.case-story .technology-list` no existe.
- [ ] **Step 8:** `npm test`, `npm run typecheck`, `npm run lint`, `npm run build` y `npm run test:e2e` en verde, incluido `desktop-scale` y, a 1025 px en ES y EN, los siete casos sin desbordamiento.
- [ ] **Step 9:** revisión visual con la maqueta E de los siete casos a 1440 y 390 px, y de Agent Harness y BD Películas a 1025, 768 y 320 px, ES y EN. Commit `feat: ficha de proyecto en qué permite y cómo funciona`.

### Task 4: Documentación y cierre

**Files:**
- Modify: `docs/CODEBASE-MAP.md`, `DESIGN.md`, `HANDOFF.md`, `docs/ROADMAP.md`, la spec (estado)

- [ ] **Step 1:** `CODEBASE-MAP.md`: `ProjectMetadata`, `ProjectStory`, `ProjectCase`, `AiWorkflow` y la regla de escala. `DESIGN.md`: sección vigente de IA, ficha y escala. `HANDOFF.md`: retirar los pendientes 1, 2 y 3 si han quedado resueltos. `ROADMAP.md`: la sección de IA ya no espera feedback.
- [ ] **Step 2:** detector de Impeccable sobre `src/components/AiWorkflow.tsx`, `src/components/ProjectStory.tsx`, `src/index.css` y `src/styles/project-showcase.css`; corregir o justificar cada hallazgo.
- [ ] **Step 3:** teclado en ambas superficies (foco visible en los enlaces de adaptación) y `prefers-reduced-motion` sin cambios.
- [ ] **Step 4:** `npm test`, `npm run typecheck`, `npm run lint`, `npm run tokens:test`, `npm run build`, `npm run perf:budget`, `npm run test:e2e`. Comparar con la línea base.
- [ ] **Step 5:** estado «implementado» en la spec. Commit `docs: IA, ficha y escala`.
