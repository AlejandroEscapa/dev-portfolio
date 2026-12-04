### Task 3: Hero

**Files:**
- Modify: `src/pages/Index.tsx` (hero section and footer), `src/index.css`, `src/i18n/translations.ts`, `src/pages/Index.anchors.test.tsx`
- Delete: `src/components/HeroSignature.tsx`, `src/components/HeroSignature.test.tsx`

- [ ] **Step 1: Extend `Index.anchors.test`.**
  - The hero (`#home`) contains `t("home.kicker")`.
  - The `h1` has accessible name `Alejandro Olivares Escapa`.
  - The «Ver proyectos» link points to `/#projects`.
  - The hero contains no text `Hoja 001`.
  - The portrait `img` keeps `fetchpriority="high"` and the cut srcset.
- [ ] **Step 2: Run it.** `npx vitest run src/pages/Index.anchors.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement the hero.**
  - Two columns, `minmax(0,1.1fr) minmax(0,.9fr)`, with `min-height: calc(100svh - <cinta+header>)`.
  - Left column, top to bottom:
    1. `.label` kicker.
    2. `h1` with `<span class="hero-first" aria-hidden>Alejandro</span>` (signature font, rotated −4deg) and `<span>Olivares Escapa</span>`. The `h1` carries an `sr-only` full name so its accessible name is exact.
    3. `p` with `home.role_line`.
    4. Red `.button` «Ver proyectos».
  - Right column: paper background, `display:flex; align-items:flex-end; justify-content:center; padding-top: clamp(32px,6vw,96px)`. The portrait is `width:min(82%,560px)`, grayscale, contrast 1.35, multiply, with a bottom mask from 82%.
  - The flash overlay plays once (1.1s) and has `animation:none` under reduced motion.
  - Delete HeroSignature and its test. Replace the old footer with `<SiteFooter />`.
- [ ] **Step 4: Add the keys** in both locales:
  - `home.kicker` = «León · desarrollo de software» / «León · software development».
  - `home.role_line`:
    - ES: «Desarrollador full-stack: sistemas, integraciones e IA aplicada. Hoy mantengo un sistema de almacén en producción.»
    - EN: «Full-stack developer: systems, integrations and applied AI. Today I maintain a warehouse system in production.»
  - Set `home.projects` EN to «View projects». ES stays «Ver proyectos».
- [ ] **Step 5: Run the checks.** `npx vitest run src/pages src/i18n`. Expected: PASS.
- [ ] **Step 6: Commit** with the message «Rehace el hero como Hoja 001».

