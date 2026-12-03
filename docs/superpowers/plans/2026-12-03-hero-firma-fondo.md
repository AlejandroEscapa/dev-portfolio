# Hero «Firma de fondo» Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sustituir el hero de la portada por la variante S: firma AOE gigante y tenue de fondo, retrato recortado con alfa abajo a la derecha y copy a la izquierda, sin relevo en la cabecera.

**Architecture:** Un componente presentacional nuevo (`HeroSignature`) dibuja la firma en 7 trazos; `Index.tsx` reordena el hero y cambia el retrato por el recorte; todo el movimiento es CSS en `src/index.css` (sin JS nuevo). La cabecera (`Nav.tsx`) no se toca.

**Tech Stack:** React 18, TypeScript, CSS (Tailwind 4 con tokens generados), Vitest + Testing Library, Playwright, sharp (ya en devDependencies).

**Spec:** `docs/superpowers/specs/2026-12-03-hero-firma-fondo-design.md` (referencia visual: `docs/superpowers/specs/2026-12-02-hero-maquetas.html#v=n4s`).

## Global Constraints

- Rama: `feat/hero-firma`, creada desde `feat/ia-ficha-escala`.
- Sin dependencias nuevas ni JS de ejecución nuevo; presupuesto: `npm run perf:budget` en verde.
- Sin copy nuevo; `home.role_secondary` se queda en `translations.ts` (lo usa `route-metadata.ts`).
- Tokens: duración y curva nuevas en `src/styles/tokens/semantic/motion.json`; `npm run tokens`; no editar `src/styles/generated/*` a mano.
- Desde 320 px sin desbordamiento horizontal; foco visible; `prefers-reduced-motion: reduce` sin animaciones.
- El retrato es el LCP: `fetchPriority` alta y `srcset`.
- No publicar más medios que el recorte aprobado (640/960/1280).

## Review Focus

- Carga directa en `/#contact` o recarga a mitad de página: el hero no debe dejar huecos ni mover el scroll restaurado (sin JS, solo se comprueba que el ancla sigue funcionando: test existente `Back preserves…`).
- Ancho 761–1024 px (tableta): el retrato no debe pisar los botones; se cubre con la aserción de separación también a 1024.
- Zoom de texto al 200 %: equivale al diseño de 320–720 px CSS, que ya cubre el test de reflujo existente (sin desbordamiento, `h1` visible).
- Inglés: «Alejandro Olivares Escapa» y el lede EN son más largos/cortos; el test de composición se ejecuta en ES y EN.
- Movimiento reducido: la firma debe verse completa (no quedarse en `dashoffset` 1,08); aserción en la tarea 3.

---

### Task 1: Retrato recortado con alfa

**Files:**
- Create: `public/images/alejandro-hero-cut-640.webp`, `public/images/alejandro-hero-cut-960.webp`, `public/images/alejandro-hero-cut-1280.webp`
- Modify: `docs/content/CONTENT.md` (procedencia del medio)

**Interfaces:**
- Produces: rutas `/images/alejandro-hero-cut-{640,960,1280}.webp`, cuadradas, con alfa; la de 1280 mide 1254×1254 (como `alejandro-hero-1280.webp`).

- [ ] **Step 1: Crear la rama**

Run: `git switch -c feat/hero-firma`
Expected: `Switched to a new branch 'feat/hero-firma'`

- [ ] **Step 2: Extraer el recorte de la maqueta y exportar los tres tamaños**

La maqueta lleva el recorte aprobado en `const CUT="data:image/webp;base64,…"`. Con sharp: leer ese base64 de `docs/superpowers/specs/2026-12-02-hero-maquetas.html`, escribir 1254 px (sin redimensionar), 960 y 640 px de ancho, `webp({ quality: 82, alphaQuality: 90 })`. Script de un solo uso en el scratchpad, no en el repo.

- [ ] **Step 3: Verificar los archivos**

Run: `node -e "const s=require('sharp');for(const w of [640,960,1280])s('public/images/alejandro-hero-cut-'+w+'.webp').metadata().then(m=>console.log(w,m.width,m.height,m.hasAlpha))"`
Expected: `640 640 640 true`, `960 960 960 true`, `1280 1254 1254 true`; cada archivo < 150 KB.

- [ ] **Step 4: Registrar la procedencia**

Añadir en `docs/content/CONTENT.md`, junto al retrato del hero: recorte con alfa del retrato aprobado, mismo encuadre, aprobado por el dueño el 3 de diciembre de 2026.

- [ ] **Step 5: Commit**

```bash
git add public/images/alejandro-hero-cut-*.webp docs/content/CONTENT.md
git commit -m "Retrato del hero recortado con alfa (640/960/1280)"
```

---

### Task 2: Firma decorativa y marcado del hero

**Files:**
- Create: `src/components/HeroSignature.tsx`
- Create: `src/components/HeroSignature.test.tsx`
- Modify: `src/pages/Index.tsx:50-66` (sección `.hero`)
- Test: `src/pages/Index.anchors.test.tsx` (añadir un caso)

**Interfaces:**
- Consumes: imágenes de la tarea 1.
- Produces: `export function HeroSignature(): JSX.Element` → `<svg className="hero-signature" viewBox="0 0 112 52" aria-hidden="true" focusable="false">` con 7 `<path pathLength="1">`, cada uno con `style={{"--d": "<s>s", "--s": "<s>s"}}`. Clases que usa la tarea 3: `.hero`, `.hero-signature`, `.hero-cutout` (marco del retrato), `.hero-portrait` (el `<img>`, se conserva el nombre por los tests E2E), `.hero-copy`, `.hero-role`, `.hero-lede`, `.hero-actions`, `.hero-socials`.

- [ ] **Step 1: Test de la firma**

```tsx
// HeroSignature.test.tsx
it("draws the AOE signature as seven decorative strokes", () => {
  const { container } = render(<HeroSignature />);
  const svg = container.querySelector("svg.hero-signature")!;
  expect(svg).toHaveAttribute("aria-hidden", "true");
  expect(svg).toHaveAttribute("viewBox", "0 0 112 52");
  const paths = svg.querySelectorAll("path");
  expect(paths).toHaveLength(7);
  paths.forEach(path => expect(path).toHaveAttribute("pathLength", "1"));
  expect(paths[0].style.getPropertyValue("--d")).toBe(".6s");
  expect(paths[6].style.getPropertyValue("--s")).toBe("1.75s");
});
```

- [ ] **Step 2: Test del hero en `Index.anchors.test.tsx`**

```tsx
it("renders the signature hero without the secondary role", () => {
  const { container } = render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
  const hero = container.querySelector("section.hero")!;
  expect(hero.querySelector("svg.hero-signature")).toBeInTheDocument();
  expect(hero.querySelector(".hero-role-secondary")).toBeNull();
  expect(hero).not.toHaveTextContent("Systems, integrations & applied AI");
  const portrait = hero.querySelector("img.hero-portrait")!;
  expect(portrait.getAttribute("srcset")).toContain("/images/alejandro-hero-cut-1280.webp 1254w");
  expect(portrait.closest(".hero-cutout")).not.toBeNull();
  expect(screen.getByRole("heading", { level: 1, name: "Alejandro Olivares Escapa" })).toBeInTheDocument();
});
```

- [ ] **Step 3: Ejecutar y ver que fallan**

Run: `npx vitest run src/components/HeroSignature.test.tsx src/pages/Index.anchors.test.tsx`
Expected: FAIL (módulo `HeroSignature` inexistente; `.hero-signature` no encontrado).

- [ ] **Step 4: Implementar `HeroSignature`**

Trazos y tiempos exactos (d, s en segundos; el último con `strokeWidth={0.7}` relativo, se sobreescribe en CSS):

| # | d | s | path |
| --- | --- | --- | --- |
| 1 | .6 | .15 | `M3 43C12 39 20 20 28 10c3-4 5-4 5 0 0 7-5 22-4 29 1 5 5 2 10-3` |
| 2 | .2 | .7 | `M14 31c5-2 12-4 19-3` |
| 3 | .5 | .8 | `M56 13c-7-5-16 3-19 12-4 9-1 16 5 16 7 0 13-7 16-14 3-8 1-13-3-14-3-1-3 3 0 5 3 2 7 2 12 0` |
| 4 | .4 | 1.2 | `M91 10c-5-3-15-1-21 5-7 7-11 17-9 22 3 7 16 3 27-4` |
| 5 | .18 | 1.55 | `M69 27c4-3 10-5 15-5` |
| 6 | .2 | 1.65 | `M70 15c7-4 16-6 22-4` |
| 7 | .7 | 1.75 | `M11 47c17-4 47-7 78-5 6 0 12-1 17-3` (clase `hero-signature-flourish`) |

- [ ] **Step 5: Reordenar el hero en `Index.tsx`**

Estructura: `<section className="hero section-wrap" id="home">` → `<HeroSignature />`, `<div className="hero-cutout"><img className="hero-portrait" …/></div>`, `<div className="hero-copy" id="hero">` con `h1`, `<p className="hero-role">{t("home.role")}</p>` (sin el `split` ni `.hero-role-accent`), `hero-lede`, `hero-actions` (sin cambios), y `<span className="hero-baseline" aria-hidden="true" />` al final. Imagen: `src="/images/alejandro-hero-cut-960.webp"`, `srcSet` 640w/960w/1254w de los recortes, `sizes="(max-width: 760px) 100vw, 46vw"`, `width="1254" height="1254"`, mismo `alt` y el mismo `fetchPriority="high"` de hoy (el aviso de React 18 por esa prop queda fuera de alcance).

- [ ] **Step 6: Ejecutar y ver que pasan**

Run: `npx vitest run src/components/HeroSignature.test.tsx src/pages/Index.anchors.test.tsx`
Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/HeroSignature.tsx src/components/HeroSignature.test.tsx src/pages/Index.tsx src/pages/Index.anchors.test.tsx
git commit -m "Hero: firma decorativa y retrato recortado; fuera el rol secundario"
```

---

### Task 3: Composición, movimiento y verificación E2E

**Files:**
- Modify: `src/index.css:51-62` (reglas `.hero*`), `:354-362` (animaciones del hero), `:370-372` y `:389` (móvil), `:20-23` (aurora)
- Modify: `src/styles/tokens/semantic/motion.json` (+ `npm run tokens`)
- Modify: `tests/portfolio.spec.ts:44-51` y `:271-276`
- Modify: `DESIGN.md` (línea «Portada» de Composición actual), `docs/CODEBASE-MAP.md` (hero)

**Interfaces:**
- Consumes: clases de la tarea 2.
- Produces: tokens `--ease-in-out-strong: cubic-bezier(0.77, 0, 0.175, 1)` y `--duration-hero-portrait: 800ms`.

- [ ] **Step 1: Tests E2E**

Sustituir el test de composición y ampliar el de movimiento reducido:

```ts
for (const lang of ["es", "en"]) test(`signature hero composition (${lang})`, async ({ page }) => {
  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(lang === "es" ? "/es" : "/");
    const actions = (await page.locator(".hero-actions").boundingBox())!;
    const art = (await page.locator(".hero-cutout").boundingBox())!;
    expect(actions.x + actions.width + 64, `${width}`).toBeLessThan(art.x);
    const hero = (await page.locator("section.hero").boundingBox())!;
    expect(Math.abs(art.y + art.height - (hero.y + hero.height))).toBeLessThan(2);
    await expect(page.locator(".site-header .wordmark")).toBeVisible();
    await page.keyboard.press("Tab"); await page.keyboard.press("Tab");
    await expect(page.locator(".site-header .wordmark")).toBeFocused();
  }
});
// en "reduced motion keeps the portrait static…": además
expect(await page.locator(".hero-signature path").first().evaluate(e => getComputedStyle(e).animationName)).toBe("none");
expect(await page.locator(".hero-signature path").first().evaluate(e => getComputedStyle(e).strokeDashoffset)).toMatch(/^0(px)?$/);
```

(El primer Tab enfoca el enlace de salto; ajustar si el orden real difiere, pero la aserción es que el wordmark es enfocable con scroll 0.)

- [ ] **Step 2: Ejecutar y ver que fallan**

Run: `npm run build && npx playwright test tests/portfolio.spec.ts -g "signature hero|reduced motion"`
Expected: FAIL (`.hero-cutout` sin posicionar; animación de la firma inexistente).

- [ ] **Step 3: Tokens de movimiento**

Añadir a `motion.json` `ease-in-out-strong` y `duration-hero-portrait` con los valores de Interfaces; `npm run tokens` y `npm run tokens:test` en verde.

- [ ] **Step 4: CSS del hero**

Valores exactos en la tabla «Hero» del spec. Decisiones que el spec no fija:
- `.hero` pasa de grid de dos columnas a `position: relative; overflow: hidden; display: grid; align-content: center; min-height: min(calc(100svh - var(--nav-height)), 50rem)` (40rem entre 761 y 1024 px); `.hero-copy` relativo con `z-index: 2`; `.hero-cutout` `z-index: 1`; `.hero-signature` `z-index: 0`.
- La firma: `fill: none; stroke-linecap/linejoin: round; stroke: hsl(var(--primary) / .115); stroke-width: .85; translate: -50% -50%`.
- `.hero-cutout` usa `overflow: hidden; aspect-ratio: 1010/810` y la imagen `position: absolute; width: 124.16%; max-width: none; left: -9.9%; top: -18.5%`; fundido con `mask-image: linear-gradient(to top, transparent, #000 13%)`.
- Se borran `.hero-role-secondary`, `.hero-role-accent*` y la deriva `drift` por `view()`.
- `.hero-baseline`: `position: absolute; inset: auto 0 0 0; height: 1px; background: hsl(var(--primary)); transform-origin: 0 0` (oculta en móvil, donde el borde va en `.hero-cutout`).
- Móvil (≤ 760 px): `.hero` en columna, `.hero-cutout` en flujo con `order: -1`, `margin: 1.5rem 0 1.25rem -.9rem; width: calc(100% + 1rem); aspect-ratio: 1010/750; border-bottom: 1px solid hsl(var(--primary))`, imagen `top: -20%`, fundido 9 %.
- Movimiento dentro de `@media (prefers-reduced-motion: no-preference)`: trazos con `stroke-dasharray: 1 1.2; animation: hero-sign-write calc(var(--d) * 1.35) var(--ease-in-out-strong) calc(var(--s) * 1.35 + .1s) backwards` (`from { stroke-dashoffset: 1.08 }`); retrato `hero-rise var(--duration-hero-portrait) var(--ease-out-expo) .05s backwards` (`from { transform: translateY(7%) }`); base `scaleX(0)` en .6s con 1,3s de retardo. Fuera de esa media query no hay `dasharray`, así que la firma se ve completa.
- Aurora: `.aurora-background { opacity: .72; }`.

- [ ] **Step 5: Ejecutar y ver que pasan**

Run: `npm run build && npx playwright test tests/portfolio.spec.ts tests/aurora.spec.ts tests/responsive.spec.ts tests/desktop-scale.spec.ts`
Expected: PASS (incluido el reflujo a 320/390/768/1440 en ES y EN).

- [ ] **Step 6: Comparar con la maqueta**

Capturas a 390, 1024, 1440 y 1881 en `/es` frente a `2026-12-02-hero-maquetas.html#v=n4s`: firma detrás del texto y del retrato, sin cortes del nombre, retrato apoyado en la línea de base.

- [ ] **Step 7: Documentación**

`DESIGN.md`, «Composición actual» → Portada: firma AOE de fondo, retrato recortado y copy a la izquierda; cabecera sin relevo; enlace al spec. `docs/CODEBASE-MAP.md`: `HeroSignature` y recortes del retrato.

- [ ] **Step 8: Verificación completa**

Run: `npm run lint && npm run typecheck && npm test && npm run build && npm run perf:budget && npm run test:e2e`
Expected: todo en verde; `perf:budget` ≤ 80 KB gzip.

- [ ] **Step 9: Commit**

```bash
git add src/index.css src/styles/tokens src/styles/generated tests/portfolio.spec.ts DESIGN.md docs/CODEBASE-MAP.md
git commit -m "Hero «Firma de fondo»: composición, movimiento y aurora al 72 %"
```
