# AGENTS.md

Project guidance for changes to this portfolio. Package versions and available
commands are defined by `package.json`.

## Project

An English/Spanish portfolio for Alejandro Olivares Escapa, built as a small
editorial website. The public routes are `/`, `/projects`, and
`/projects/:id`; unknown paths and unknown project IDs render a not-found page.

- Entry: `index.html` → `src/main.tsx` → `src/App.tsx`
- Main page: `src/pages/Index.tsx`
- Project archive and case pages: `src/pages/ProjectsArchive.tsx` and
  `src/pages/ProjectCase.tsx`
- Project catalog: `src/data/case-studies.ts`
- Public copy: `src/i18n/translations.ts`
- Current state and code map: `docs/CODEBASE-MAP.md`.
- Active completion roadmap: `docs/design/2026-11-11-roadmap-anti-slop.md`,
  consolidated on 2026-11-15. Completed proposals were removed; remaining work lives there.
- Visual direction: `DESIGN.md`; content provenance: `docs/content/CONTENT.md`.
  Read the map and current roadmap phase first; load other references as needed.
- Contact is a form that prepares a `mailto:` draft via `src/lib/contact-mailto.ts`. There is no message backend or automatic sending.
- Vercel project: `spark-portfolio`; canonical domain: `https://aoe-dev.vercel.app`.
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
- The archive uses rectangular editorial rows. Preserve catalog and keyboard
  order, filters, incomplete groups, and the responsive layout.
- Experience uses two independent editorial accordion chapters, both initially open,
  with featured development and compact previous experience; there is no alternate timeline;
  certifications use a two-column grid that stacks on narrow screens.
- Project detail back navigation depends on its origin; preserve the direct-link
  fallback to the archive and the scroll restoration in `RouteScroll`.
- Do not reintroduce the former desktop-shell portfolio (dock, terminal,
  Spotlight, CRT overlay, 3D hero, or window chrome) unless the owner requests
  it.

## Release boundary

The redesign was integrated into main at 5ef1685 with the owner's authorization.
Check the active checkout before editing; the old structure folder is detached
and contains unrelated local changes. Future releases must follow the scope of
the owner's authorization; do not infer permission from a historical plan.

## Shared background

`src/components/background/AuroraBackground.tsx` is mounted by App across routes.
Its decorative layers use semantic primary colors, passive scroll coalesced via
requestAnimationFrame, and respect reduced motion. Styles live in `src/index.css`.
Current verification limits and media provenance are in `docs/CODEBASE-MAP.md`.
