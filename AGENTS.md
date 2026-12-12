# AGENTS.md

Project guidance for changes to this portfolio. Package versions and available
commands are defined by `package.json`.

## Project

An English/Spanish portfolio for Alejandro Olivares Escapa, built as a small
editorial website. The public routes are `/`, `/projects`, and
`/projects/:id`, plus the same three under `/es`; unknown paths and unknown
project IDs render a not-found page.

- Entry: `index.html` → `src/main.tsx` → `src/App.tsx`
- Main page: `src/pages/Index.tsx`
- Project archive and case pages: `src/pages/ProjectsArchive.tsx` and
  `src/pages/ProjectCase.tsx`
- Project catalog: `src/data/case-studies.ts`
- Public copy: `src/i18n/translations.ts`
- Current state, code map, verification limits and media provenance: `docs/CODEBASE-MAP.md`.
- Active completion roadmap: `docs/ROADMAP.md`,
  It lists only remaining work.
- Visual direction: `DESIGN.md`; content provenance: `docs/content/CONTENT.md`.
  Read the map and current roadmap phase first; load other references as needed.
- Contact is a form that prepares a `mailto:` draft via `src/lib/contact-mailto.ts`. There is no message backend or automatic sending.
- Vercel project: `dev-portfolio`; canonical domain: `https://aoe-dev.vercel.app`.
  Update canonical, Open Graph, and JSON-LD values in `index.html` if the
  production domain changes.

## Stack and scripts

The project uses React 18, TypeScript 5.8, Vite 8, Tailwind CSS 4, React Router
7, and Vitest 5. Exact installed ranges are in `package.json` and
`package-lock.json`.

```sh
npm run dev          # generate design tokens and start Vite
npm run build        # generate tokens, typecheck, and build dist/
npm run preview      # serve the production build locally
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run tokens       # generate CSS/TS from src/styles/tokens/
npm run tokens:test
npm run perf:budget
```

`npm run onboard` rewrites `portfolio.config.json`; use it only when the
portfolio owner asks to change that configuration.

## Content, privacy, and assets

- Publish only facts and project descriptions verified in the approved source
  materials. Do not infer client names, job titles, grades, impact metrics, or
  project status.
- Keep the public catalog to the approved cases in `src/data/case-studies.ts`.
  Include a repository link only when it is public and verified.
- Do not publish a CV, private screenshots, demos, client materials, or media
  without review and explicit approval. Current implementation includes CSS
  illustration and existing project media; their presence is not approval for
  additional media.
- The hospitality background is described as three years while funding
  education. Do not invent employer names or dates.
- Keep English and Spanish translation keys in sync. Add public copy to both
  locales in `src/i18n/translations.ts`.
- Contact links open the visitor's email client; never imply they send a message
  automatically.
- Existing project links and experience entries are current implementation, not
  blanket approval for new links or claims. Check source materials and obtain
  explicit approval before adding new demos, client material, or media.

## Design and accessibility

- `src/styles/tokens/*.json` is the source of truth for shared colors,
  typography, and layout values. Regenerate `src/styles/generated/*` with
  `npm run tokens`; do not hand-edit generated files.
- Desktop scale (owner decision, restated on 11/12/2026): from 1025 px the site must look like Chrome at 90 % zoom, not
  100 %. `src/index.css` sets `--zoom: .9` and `html { zoom: var(--zoom) }` inside `@media (min-width: 1025px)`, on top
  of the fluid root size (`clamp(90%, …, 100%)`). Never remove or bypass it, and never write raw `vw`/`vh`/`svh`
  in hand-written CSS: use `calc(N * var(--vw))`, `var(--vh)` and `var(--svh)`, which undo the zoom exactly as the
  browser's own zoom would. Guarded by `src/styles/desktop-zoom.test.ts` and `tests/desktop-scale.spec.ts`. Judge
  desktop screenshots and mockups with the zoom applied: a desktop mockup either loads the real site or sets the same
  `zoom: .9`; tell the owner when one cannot.
- Preserve keyboard access, visible focus, semantic links/buttons, responsive
  layouts down to 320px, and `prefers-reduced-motion` behavior.
- Keep route and locale state usable on direct navigation, reload, and browser
  history.
- Visual direction is «Hoja 001» (spec: `docs/superpowers/specs/2026-12-04-hoja-001-design.md`): flat paper, 1 px ink
  lines, no radii and no blurred shadows. Red (`--primary`) is reserved for actions, the «ahora» badge, the
  current-job rule and selected-block outline of the Trayectoria map, and the cinta diamonds.
- Projects are a «sheet» (`ProjectWall`): a contact sheet of equal cells (Nº 01–07) split by 1 px rules, each with a
  4:3 paper plate with the cover contained at 11 % padding, grayscale until hover or focus, no tilt; then the title,
  the case summary (three lines reserved, never clamped) and one line of technologies joined by « · » (three, two when the «in development» status is shown; cut with «…» before the status). Cells share
  rows through subgrid; 3 columns, 2 up to 900 px and 1 up to 480 px. The home closes the sheet with an archive cell
  (link to `/projects`, «Ver los {count} por grupo», CTA and the «Alejandro» signature) that is one row high and spans
  the columns left in the last row (a full row when the sheet is complete); it turns ink on hover and focus. It is only
  shown without a platform filter, which stays in the URL (`?platform=`); `/projects` shows one sheet per group
  (mobile, personal, AI). Preserve catalog and keyboard order, filters, and the layout down to 320px.
- Three decorative cintas (`Cinta`, `aria-hidden`) run under the top bar, before «Mi stack» and in the footer; they
  stop under `prefers-reduced-motion`.
- «Mi stack» (`Tools`, anchor `#stack`) is a static, unnumbered sheet of five rows (backend, databases, frontend, native
  mobile, tools), each an `h3` and a list of up to five equal cells with an ink-masked logo centred over the name and
  where it was used. Work tools (production and internships) come first in ink, project tools after in grey; the rest of
  a short row is one blank, without inner rules. Three columns below 760 px. Approved by the owner on 11/12/2026. «Cómo uso la IA» is a dark block with three
  steps (numbered 01–03 in mono) and three method pieces; it does not link to project cases.
- Experience («Trayectoria») is a period map: a vertical time scale (16 px/month, 2018 → now) with three lanes
  (development, before software, education). The pure placement logic (`month`, `placeSpans`) lives in
  `src/lib/period-map.ts`; `src/components/Experience.tsx` passes it 16 px/month, a 2 px gap and the axis
  limits (`START` 09/2018, `END` 12/2026); `END` and the `years` labels are fixed in the component. Each block is a
  button sized exactly to its months (last month included), never stretched or pushed off the axis; tab order follows start date, most recent first. A live
  detail panel starts on Creators Co. with the «ahora» badge; it is sticky on the right and sits above the map up to
  860 px, where it stays stuck under the top bar while the map scrolls (blocks get a `scroll-margin-top` equal to its
  height so keyboard focus is never hidden) and selecting a block keeps it in place on screen. Block periods are hidden up to 540 px.
  The panel shows period and duration (the current job counts up to today), role, place and mode (or institution and
  hours), a summary, the verified achievements (`point_N` keys), the Creators Co. figures (44 and 12, approved by the
  owner on 11/12/2026) and technologies. Up to 860 px the achievements fold behind a «Ver detalle» toggle that resets on
  each selection; open, the panel stops being sticky. Creators Co. shows no mode: it is unconfirmed and the internship
  modality stays out of public copy.
- Education and Certifications are two sections, each with its own `h2`. Every certification links to «Ver credencial»
  except BIG School, which has no verified URL: it shows the unavailable state until the owner provides one.
- Hero (option A of `docs/maquetas/2026-12-12-hero-revista-alternativas.html`, approved by the owner on 12/12/2026): no
  slogan. The `h1` is the name in two lines («Alejandro» / «Olivares Escapa») made of magazine cut-out letters
  (`CutoutName`, data in `src/data/hero-name.ts`): each letter is real text in one of six self-hosted poster fonts (Alfa
  Slab One, Anton, Archivo Black, Bebas Neue, Rubik Mono One, Ultra; latin subset) on a clip-path paper in the
  «Revista» palette (yellow, blue, pink, orange, green, white, black), with ink letters, a dot screen and a small tilt
  that settles on hover. These colours belong to the name only: they are not tokens and are not reused elsewhere. The
  accessible name is the plain name; the letters are `aria-hidden`. Size: `min((100vw - 32px) / 9.8, clamp(1.5rem,
  5.2vw + 14px, 6.75rem))`, always two lines, about two thirds of the width on desktop. After a 1 px rule, `home.role` ·
  «Desarrollo asistido con IA» · «León, España» (`clamp(1.375rem, 3 * var(--vw), 2.65rem)`; it breaks only after a «·»)
  on the left and four ink-masked SVGs (PHP, Android, iOS with the Swift logo, Claude; 32–46 px, PHP 1.4× wide) on the
  right. Then the band in thirds (Ahora / Recorrido / actions). The hero is as tall as its content, not full screen.
- The language is switched with the text «es / en», without flags. Section titles are only the `h2`, with no copy beside them.
- Project detail back navigation depends on its origin; preserve the direct-link
  fallback to the archive and the scroll restoration in `RouteScroll`.
- Do not reintroduce the former desktop-shell portfolio (dock, terminal,
  Spotlight, CRT overlay, 3D hero, or window chrome) unless the owner requests
  it. Aurora and the signature hero were retired with Hoja 001; unused assets in
  `public/` stay.

## Release boundary

The valid design is Hoja 001, which is now `origin/main` (merged in PR #12). Start new work from `origin/main` after
`git fetch`; `npm run dev` serves on port 8080. Check the active branch before editing or launching dev. Releases must
follow the scope of the owner's authorization; do not infer permission from a historical plan.
