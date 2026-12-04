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
- Current state and code map: `docs/CODEBASE-MAP.md`.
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
- Preserve keyboard access, visible focus, semantic links/buttons, responsive
  layouts down to 320px, and `prefers-reduced-motion` behavior.
- Keep route and locale state usable on direct navigation, reload, and browser
  history.
- Visual direction is «Hoja 001» (spec: `docs/superpowers/specs/2026-12-04-hoja-001-design.md`): flat paper, 1 px ink
  lines, no radii and no blurred shadows. Red (`--primary`) is reserved for actions and the «ahora» badge.
- Projects are a «sheet» (`ProjectWall`): numbered pieces (Nº 01–07) in black and white, slightly tilted, that regain
  color and straighten on hover or focus. The home closes the sheet with a signed cell and keeps the platform filters in
  the URL (`?platform=`); `/projects` shows one sheet per group (mobile, personal, AI). Preserve catalog and keyboard
  order, filters, and the layout down to 320px.
- Three decorative cintas (`Cinta`, `aria-hidden`) run under the top bar, before «Cómo trabajo» and in the footer; they
  stop under `prefers-reduced-motion`.
- «Cómo trabajo» is a static 2×2 grid of four equal cells, not interactive. «Cómo uso la IA» is a dark block with three
  steps and three method pieces; it does not link to project cases.
- Experience («Trayectoria») is two open columns of equal height, software development and before software, with no
  accordions; each job has a node on a vertical line and the «ahora» badge sits on the same line as Creators Co.
- Education and Certifications are two sections, each with its own `h2`. Every certification links to «Ver credencial»
  except BIG School, which has no verified URL: it shows the unavailable state until the owner provides one.
- The language is switched with the text «es / en», without flags. Section titles are only the `h2`, with no copy beside them.
- Project detail back navigation depends on its origin; preserve the direct-link
  fallback to the archive and the scroll restoration in `RouteScroll`.
- Do not reintroduce the former desktop-shell portfolio (dock, terminal,
  Spotlight, CRT overlay, 3D hero, or window chrome) unless the owner requests
  it. Aurora and the signature hero were retired with Hoja 001; unused assets in
  `public/` stay.

## Release boundary

The valid design is Hoja 001, developed on `feat/hoja-001` (dev server on port 8081; `main` keeps 8080) until the owner
decides how to integrate it. Check the active branch before editing or launching dev. Releases must follow the scope of
the owner's authorization; do not infer permission from a historical plan.

Current verification limits and media provenance are in `docs/CODEBASE-MAP.md`.
