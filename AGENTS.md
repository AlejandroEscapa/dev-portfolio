# AGENTS.md

Guidance for changes to this portfolio. Versions and commands: `package.json`.

## Project

Bilingual (EN/ES) portfolio for Alejandro Olivares Escapa, built as a small editorial site called «Hoja 001».
Routes: `/`, `/projects`, `/projects/:id` and the same three under `/es`; unknown paths and IDs render a not-found page.

- Entry: `index.html` → `src/main.tsx` → `src/App.tsx`; pages in `src/pages/`.
- Catalog: `src/data/case-studies.ts`. Public copy: `src/i18n/translations.ts`.
- Contact is a form that prepares a `mailto:` draft (`src/lib/contact-mailto.ts`). There is no backend.
- Production: Vercel project `dev-portfolio` from `main`, canonical `https://aoe-dev.vercel.app`. If the domain changes,
  update canonical, Open Graph and JSON-LD in `index.html`.

## Where to read

Read `docs/CODEBASE-MAP.md` (code map, media inventory, checks) and the current phase of `docs/ROADMAP.md` first.
Then, as needed: `DESIGN.md` (visual direction and every current layout decision), `docs/content/CONTENT.md`
(content provenance), `HANDOFF.md` (agreed scope and pending polish). Layout details live in `DESIGN.md`, not here.

## Commands

```sh
npm run dev           # tokens + Vite on port 8080 (check the branch first)
npm run build         # tokens, typecheck, build dist/
npm run lint
npm test              # Vitest
npm run test:e2e      # Playwright; needed when touching UI
npm run tokens        # generate src/styles/generated from src/styles/tokens
npm run tokens:test
npm run perf:budget
```

CI runs lint, tokens, test, build, perf:budget and test:e2e. `npm run onboard` rewrites `portfolio.config.json`:
only when the owner asks.

## Content and privacy

- Publish only facts verified in the approved sources. Do not infer client names, job titles, grades, metrics or
  project status. Do not invent employer names or dates; hospitality is described without a total
  duration («Trabajé en cocina mientras estudiaba» / "I worked in kitchens while studying").
- New content, links, media, demos, CV or screenshots need the owner's explicit approval. What already exists is not
  approval for more. Add a repository link only if it is public and verified.
- Creators Co. copy follows the owner's approval of 20/12/2026: a single figure (7 production systems). Its work mode
  is unconfirmed and stays out of public copy. Never publish client names, internal URLs, company screenshots, prompts
  or code, or what data an AI agent sees. Cursor is the work tool; Claude Code is listed only under projects.
  BIG School has no verified credential URL: its card shows no credential button.
- Keep EN and ES keys in sync in `src/i18n/translations.ts`.
- Contact links open the visitor's email client; never imply automatic sending.

## Design and accessibility

- Tokens in `src/styles/tokens/*.json` are the source of truth; never hand-edit `src/styles/generated/*`.
- Flat paper, 1 px ink lines, no radii, no blurred shadows. Red (`--primary`) is only for the uses listed in `DESIGN.md`.
- Desktop (≥ 1025 px) is rendered at Chrome 90 % zoom: `html { zoom: var(--zoom) }` in `src/index.css`. Never remove
  it. In hand-written CSS do not use raw `vw`/`vh`/`svh`; use `calc(N * var(--vw))`, `var(--vh)`, `var(--svh)`.
  Guarded by `src/styles/desktop-zoom.test.ts` and `tests/desktop-scale.spec.ts`. Judge desktop mockups with the
  same zoom.
- Preserve keyboard access, visible focus, semantic links/buttons, layouts down to 320 px and `prefers-reduced-motion`.
- Keep route and locale state working on direct navigation, reload and history. Project-detail back navigation
  depends on origin; keep the direct-link fallback to the archive and the scroll restoration in `RouteScroll`.
- Motion (approved 14–15/12/2026, «taller de imprenta»): the hero name (`CutoutName`: settle-in once per session, cursor
  lift, «papel al aire») and plate ⇄ stage between home and case (`src/lib/case-transition.ts`). Animate only
  `transform`, `opacity` and `clip-path`; hard shadows; long ease-out, no bounce. View Transitions are started by hand:
  React Router's `viewTransition` prop does nothing with `BrowserRouter`. Test anything that follows the cursor or
  measures positions with the 90 % zoom. Covered by `tests/case-transition.spec.ts`. New motion needs owner approval.
- Do not bring back the desktop-shell portfolio (dock, terminal, Spotlight, CRT, 3D hero, window chrome), Aurora or the
  signature hero unless the owner asks. Unused assets in `public/` stay.

## Workflow

Branch from `origin/main` after `git fetch`; never push to `main`. Before finishing: `npm run build`, `npm run lint`,
`npm test` (and `npm run test:e2e` for UI). Open PRs and releases only within what the owner authorized.

<!-- ACP:INICIO -->
## Estado del proyecto (.control/)
- Al terminar una tarea de `.control/roadmap.md`, márcala `[x]` en el mismo commit que el trabajo y actualiza `Ahora`, `Siguiente` y `Actualizado`.
- Si el plan cambia (fase nueva, dividida o descartada), edita el roadmap y di el motivo en el mensaje del commit.
- Un plan de fase empieza por `Fase: <id>`; añade `Plan: plans/<fichero>` bajo la fase y haz commit del plan.
- No marques nada como hecho sin commit. Formato: primera línea de `.control/roadmap.md`.
<!-- ACP:FIN -->
