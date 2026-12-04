# Task 10 report: E2E, docs and verification (Steps 1, 2, 3, 5)

## Tests deleted (feature removed)
- portfolio.spec: "signature hero composition (es/en)" (signature SVG hero, `.hero-signature-layer`), "AI section links lead to a case" (AI links removed).
- tools-gallery.spec / aurora.spec were already gone.
- Experience accordion assertions (aria-expanded toggle of "Before software") removed from "experience remains readable on a narrow screen"; replaced by a check that there are 3 + 4 jobs and no buttons/aria-expanded in #experience.
- "reduced motion keeps the portrait static": portrait/signature-stroke assertions dropped (components removed).

## Tests updated (selectors/copy)
- portfolio.spec: home identity (h1 name, «View projects» -> /#projects, «Contact me», education h2s), project routes/language switch («Project archive» / «Archivo de proyectos»), 320px reflow («View projects»), archive navigation (nav link with real mouse click), project showcases (header beside gallery from 861px, story below, «Next project»), longer-copy header test, detail return (`.piece` links instead of chapters/rows), AI section tests (`.rules`, `.rules-flow`), experience narrow, reduced motion (see below).
- certifications-carousel.spec: `.stubs` (1 row on wide, 2x2 <=1024, stacked on mobile), new heading test.
- projects-mosaic.spec: `.piece` order across 3 sheets + 320px; new test for `?platform=` filter and signed cell.
- project-showcase.spec: gallery inside a two-column frame (>860px) or full width minus paper padding.
- responsive.spec: comment only.

## Tests added
- Reduced motion: every `.cinta .run` (>=3) has `animation-name: none` (inside the renamed "reduced motion stops the cintas..." test).
- "Hoja 001 grids stay even at 1440px" on /es: four `#stack article.cell` same height ±1px; two `#experience .rec > div` same bottom ±1px.
- Education/Certifications separate h2s; home sheet filter via URL.

## UI fixes made to satisfy still-valid rules (src/index.css unless noted)
- 200% text at 320/1024px caused horizontal overflow: `.site-header-inner` wraps (min-height instead of fixed height); `.hero h1`, `.cita h2`, contact email link, `.rules-quote`, `.education-card h3/.stub h3`, `.rec h3`, `.rec li p`, `.piece-signed-signature`, `.wall-title`, `.archive-page h1`, `.project-next b` and `.case-story` get `overflow-wrap: anywhere`; `.piece-caption` and `.footer-links` and `.cell h3` wrap; `.cell-tools` uses auto-fit columns; contact inputs `width:100%; min-width:0`, `.cita > *`, `.cita form > *` min-width 0; `.rec > div` min-width 0; `.archive-page` single column is `minmax(0,1fr)` (its implicit auto track was widened by the h1).
- src/components/RouteScroll.tsx: `remember()` ignores scroll events whose history entry key is no longer the effect's location (a shorter destination page clamped the scroll after the URL changed and overwrote the saved position of the home, breaking Back restoration to #projects). Extra assertion added to "Back preserves manual scrolling".

## Fold-ins from Task 9
1. project-showcase.css: `.diagram-box--copilot` and `.diagram-arrow` now `--foreground`.
2. index.css: `.project-illustration` rule (paper background, centred display initial, hides `i`/`b`).
3. project-showcase.css: comment on the literal `#fff` of the gallery frame.

## Docs
- AGENTS.md (English): replaced archive rows / Experience accordion / green-editorial release boundary / Aurora "Shared background" with Hoja 001 rules; desktop-shell rule kept.
- DESIGN.md (Spanish): direction, palette, fonts, composition, motion; removed the stale verification paragraph and Aurora/accordion/bento text.
- docs/CODEBASE-MAP.md (Spanish): route table and responsibilities (ProjectWall, Cinta, SiteFooter, AiWorkflow, Tools, Experience, Education).

## Final command output
- `npm test`: Test Files 29 passed (29); Tests 129 passed (129)
- `npm run lint`: 0 errors, 2 warnings (pre-existing react-refresh)
- `npm run build`: built OK
- `npm run perf:budget`: [perf:budget] OK — todo dentro de presupuesto
- `npm run test:e2e`: 86 passed (1.6m)

## Concerns
- `.stub .cred.pending` (BIG School unavailable state) is red (`--primary`); the spec reserves red for actions/«ahora». Left as is (not asked); owner may prefer ink.
- Firefox/WebKit responsive config (4174) was not run (browsers not requested).
- BIG School credential URL still missing.
