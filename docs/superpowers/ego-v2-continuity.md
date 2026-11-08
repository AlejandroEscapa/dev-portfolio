# EGO v2 continuity log

> Historical log. For the latest handoff and code map, see
> `2026-11-08-ego-v2-handoff.md` and `../CODEBASE-MAP.md`.

## 2026-11-04 — implementation started

- Branch: `redesign/ego-v2`; base: `f2d406a92c80625cc3452d1d06d5727721164e0d`; `origin/redesign/ego-v2` matched after fetch. `main` untouched.
- Connected GitHub login: `AlejandroEscapa`; repository is private `AlejandroEscapa/dev-portfolio`.
- Existing local tool files were preserved and excluded from staging: `.claude/settings.local.json`, `.agents/skills/impeccable/`, `.claude/agents/`, `.claude/skills/`, `.codex/`, `.github/agents/`, `.github/hooks/`, `.github/skills/`, and `.impeccable/`. `PRODUCT.md` was updated to the approved EGO v2 product description.
- Runtime versions from `package.json`: React 18.3.1, React Router DOM 7.18.5, Vite 8.3.5, Tailwind 4.3.2, TypeScript 5.8.3, Vitest 5.0.5, Playwright 1.64.1, Zod 4.6.7. `package-lock.json` and `bun.lockb` exist; npm scripts are authoritative for this run.
- Baseline: `npm run build` passed with Vite config/chunk warnings; `npm run perf:budget` passed (232.95 KiB gzip main JS, 290.03 KiB HeroScene, 25.64 KiB CSS); `npm run lint` 0 errors / 10 existing warnings; `npm test` 164/165 due a stale Contact test; E2E initially could not launch because Chromium was absent, then Chromium was installed for local verification.
- Vercel project `spark-portfolio` resolved. `ssoProtection.enabled=true`, `deploymentType=all_except_custom_domains`; password and trusted IP protection are off. Preview URL audience is team SSO protected except custom domains. Recheck immediately before any push; no push is authorized yet.
- Work has not used or modified the backup ZIP. No changes to `main`, production, Vercel or GitHub remote.
- Decisions: implement only the approved light editorial Porcelana/Petróleo world, Space Grotesk/Geist Sans/Geist Mono, B1 abstract hero, the five approved cases, stable `/projects` routes and brief verified content. Never publish WMS, NixNexo, Leasba, EGO metrics, or unsupported facts/media.

## Implementation complete locally

- Rebuilt the experience as a bilingual editorial site with `/`, `/projects`, and `/projects/:id`, direct browser-history behavior, accessible navigation, localized 404s, metadata, and CSS project illustrations.
- Kept the five approved cases. Only public verified GitHub repositories link out. Unverified screenshots, demos, videos, private work material, CV and unsupported claims were removed from `public/` and the public translation payload. Casa Húmedo stays a minimal description without an unverified link; Sync is labeled in development.
- Included the approved generic software-experience statement and the three-year hospitality background while funding education. Contact is accurately described as a `mailto:` launcher.
- Updated tokens, README, AGENTS, and Impeccable `PRODUCT.md`. Corrected the font family to Google Fonts' served `Geist` name. Reduced excess vertical space after reviewing production screenshots.
- Removed obsolete tests tied to retired shell components and private translations; replaced translation assertions with bilingual symmetry and truthful public-copy checks.
- `npm test`: 121 tests / 33 files pass. A WebGL error-boundary test intentionally logs jsdom's simulated `WebGL unavailable`, and one hook test logs an existing React `act()` warning.
- `npm run test:e2e`: 6/6 pass, including route/reload/history, 320px layout, reduced motion, language persistence and keyboard skip link.
- `npm run build`, `npm run typecheck`, `npm run tokens:test`, and `npm run perf:budget` pass. Bundle: 64.39 KiB gzip JS and 21.75 KiB gzip CSS. `npm run lint` passes with 10 existing React Fast Refresh warnings.
- TasteSkill production inspection at 1440/768/390 reports 11 FAIL and 8 WARN. Empty desktop screens and font fallback were fixed. Remaining flags are deliberate parts of the approved editorial direction (kickers/folios, geometric B1 art, shadows/rules, restrained motion, and no unapproved photos) plus small typography. Visual screenshots for all three viewports were opened and reviewed. The page is clear and responsive; the aesthetic score remains capped by the inspector findings.
- Local preview was visually reviewed at desktop, tablet and mobile. E2E confirmed no horizontal overflow at 320px. No preview push was made.

## 2026-11-04 — final audit and critique follow-up

- Follow-up refinements are local and uncommitted: exact Porcelana/Petróleo
  token values, valid Google Fonts family name, dynamic canonical/OG/Twitter
  metadata, bilingual `noscript` email path, 44px language/menu targets,
  single-line buttons, balanced 3+2 project grid, and sourced bilingual detail
  paragraphs for GameVision, MatchVision and BD Películas. Casa Húmedo and Sync
  stay sparse without source-backed detail. No project media or CV was added.
- Checks after those changes: `npm run build` (including typecheck),
  `npm test` (123/123), `npm run test:e2e` (7/7), `npm run tokens:test`
  (14/14), `npm run lint` (0 errors, 10 Fast Refresh warnings), and
  `npm run perf:budget` pass. Bundle budget: 62.6 KB gzip JS and 21.3 KB gzip
  CSS. Sensitive/retired WMS, client, employer and private-metric strings were
  absent from the generated JavaScript bundle.
- Browser/E2E review covered desktop, tablet, 390px and 320px; language change,
  keyboard skip/focus, reduced motion, JavaScript-off contact, canonical route
  metadata and project navigation/history. CTA text remains one line at 320px;
  project cards form a balanced three-plus-two desktop layout. The GameVision
  case page visibly renders README-attributed detail copy.
- Impeccable dual-agent review: Assessment A (`/root/ego_visual_review`) scored
  25/32 Good (heuristics 7 and 10 n/a), moderate product specificity, low
  cognitive load and zero checklist failures. It found the hero clear and
  cohesive; the grid and CTA concerns are resolved. Remaining P1 concern:
  project pages do not establish Alejandro's individual contribution or a
  verified outcome. Remaining P2 concern: repeated abstract ordinal art does
  not distinguish projects. The three README-backed cases now have useful
  specifics; Casa Húmedo and Sync are appropriately sparse. Assessment B
  (`/root/ego_detector_review`) was isolated; it could not inspect the page in
  its sub-agent browser. Root follow-up ran the deterministic Impeccable
  detector on the homepage/archive/case/nav source and got `[]`, then reviewed
  the production preview screenshot and case page in the in-app browser.
- Impeccable browser overlay injection was unavailable: the browser's page
  evaluation was read-only and rejected mutation of `document.title`. Its
  temporary live server was stopped. TasteSkill final report: 11 FAIL / 8 WARN;
  most flags (editorial eyebrows, numbering/mono labels, geometric art, no
  unapproved photos, static page and hairlines) conflict with the locked B1
  brief. Its measured body contrast is 6.3:1, above WCAG AA. Desktop, tablet,
  mobile, 320px and case-page screenshots were opened and reviewed.
- Current Vercel read-only project lookup (`spark-portfolio`) confirms
  `ssoProtection.enabled=true`, `deploymentType=all_except_custom_domains`;
  password and trusted-IP protection are off. A push may create a team-SSO
  protected preview. No push or deployment occurred. Ask for explicit push
  authorization; keep `main`, PRs, merge and production untouched.

## Critique — final visual round

ROUND 1

Seen in one second: a clean software portfolio with a clear projects action.

Idea (one sentence): a restrained geometric orbit expresses software systems without pretending to show a shipped product.

Live thing: navigation across the portfolio, project cases, language toggle, and email launcher; no live demo or animation.

Layout words by section: hero=split / selected work=asymmetric grid / stack=split list / context=two-column statement / contact=split.

Scores: design 6.5 · usability 7 · creativity 6 · content 7 → overall 6.6, capped at 6.0.

Caps applied: TasteSkill reports remaining FAILs; no approved project photographs; static page; editorial kickers, numbering, mono labels, gradient, resting shadow and hairlines.

Top three problems (most visible first), each with the screenshot it shows in and the fix:
1. Project illustrations do not prove how the products look or work (`desktop-page-01.jpg`, `mobile-page-01.jpg`). No replacement media is approved or verified; keep them abstract until authentic assets are reviewed.
2. The hero motif is static and the site has no distinct live feature (`desktop-fold.jpg`, `mobile-fold.jpg`). The brief keeps the B1 treatment static/minimal and does not authorize a product demo; leave motion out.
3. Small uppercase folios and thin section rules are deliberate but contribute to the inspector's false-positive-prone editorial flags (`tablet-page-01.jpg`, `mobile-page-01.jpg`). Keep the locked visual direction; revisit only if the owner wants a different direction.

## Release status before owner approval

This was the pre-push gate: preview protection was team SSO, and the owner had
not yet authorized a push. The later addendum below records the owner's
approval, the push, and the current deployment state. No merge, PR, or
production deploy is authorized.

## 2026-11-04 — owner-authorized push and preview follow-up

- The owner explicitly authorized the push after being told that Vercel may
  create a team-SSO-protected preview. `redesign/ego-v2` is pushed and the
  remote SHA is `24e08171c90844231e7e2f271b44b61812c46ff4`; `main` is unchanged.
- Vercel project protection was rechecked immediately before the push:
  SSO is enabled for all non-custom-domain deployments; password and trusted-IP
  protection are disabled.
- Vercel created preview `dpl_2XhhNeSv8Ppw1TAUoZHzqYxmpcbL` for that SHA, but
  its state is `BLOCKED` and its error link points to account configuration.
  Reading build events returned 403 because this connector lacks the team's
  access grant; no access boundary was bypassed.
- The five original pushed commits use the local author identity, unlike the
  preceding READY deployment's owner-linked GitHub identity. Vercel's current
  collaboration docs require private-repo commit authors to be linked to
  GitHub and members of the Vercel team. A documentation follow-up at
  `832a9f672f0a55e0016850d4c8cd7f537cfe7375` used the previously accepted
  author identity and its preview reached `READY`; this supports but does not
  prove the attribution hypothesis. No prior commit was rewritten.
- The branch preview at `832a9f6` is team-SSO protected and ready. No Vercel
  access settings or production aliases were changed.
- The retired `src/data/projects.ts` catalog is referenced only by the old,
  unmounted projects subsystem; active routes use `src/data/case-studies.ts`.
  Its stale records are absent from the current production bundle. The module
  was retained with its mutually dependent legacy components rather than
  deleting a larger dormant tree.
- The local `/demo` and root preview inspection found personal catalog data on
  the separate BD Películas deployment. Neither URL nor its repository is
  linked from the portfolio. This separate project and repository were not
  modified; no Vercel access or deployment settings were changed.
