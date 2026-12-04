# Adjustment wave A1: owner's visual adjustments (branch feat/hoja-001, base ad7e082)

Worktree: C:/Users/alejandrolivares/Desktop/mis-herramientas/gh/dev-portfolio-hoja-001. Work only here. Never touch ../dev-portfolio. Do not push or merge. Never dispatch subagents.

The owner reviewed the site and asked for six adjustments. They must all be subtle and premium, and coherent with the «Hoja 001» style:
- palette from tokens: fog background, paper surfaces, ink 1px lines, red only for actions and «ahora»;
- no radius, no soft shadows;
- mono labels in JetBrains Mono.

## 1. Header wordmark
In `src/components/Nav.tsx:19`, the wordmark text changes from «escapa» to «aoe», lowercase. Keep the faded ending and the aria-label. Update any test or doc that asserts «escapa» as the wordmark (AGENTS.md, DESIGN.md and docs/CODEBASE-MAP.md mention it).

## 2. Formación cards boxed like the certifications
In `src/components/Education.tsx`, the two degree articles (`.education-card` inside `.edu2`) get the same box treatment as the certification stubs below (`.stub`):
- the same border, surface, padding and inner rhythm;
- a two-column grid that stacks on narrow screens.
Reuse the `.stub` box rules through a shared selector or class rather than duplicating values. Keep the content: label, logo, title and description.

## 3. Contact block balance (`#contact`, `.cita`)
- Shorten the message textarea subtly so the form column is closer in height to the left column. Use 2 rows, or an equivalent min-height. It must stay usable and resizable vertically.
- Under the email link in the left column, add a row of three square icon links: GitHub, LinkedIn and Email.
  - URLs: `portfolioConfig.github`, `portfolioConfig.linkedin`, and the same mailto the email link already uses. Add no new URLs.
  - Icons: lucide-react `Github`, `Linkedin`, `Mail` (installed v0.462), about 18px, stroke 1.5.
  - Each link is a 44×44px square with a 1px ink border, ink icon and transparent background, with about 8px gaps between them.
  - Hover and focus-visible invert: ink background, fog icon, fast and with no motion under reduced motion. Keep the global visible focus ring.
  - Each link needs an accessible name from translations (EN and ES, in sync). External links open in a new tab with `rel="noreferrer"`, like the footer.
- The goal: the left column (title, copy, email, icons) and the right form box feel balanced.

## 4. Footer: signature spacing
In `src/components/SiteFooter.tsx`, move the «Alejandro» signature a little further from the name/role block. Add about +10–12px to the current gap. Everything stays on one line at the same height.

## 5. Heading-to-content spacing: audit and unify
The owner likes the AI section («Cómo uso la IA»): its heading sits close to its content. The other sections feel too loose, «Trayectoria» especially.
- Measure, at 1440×900 on `/es`, the distance from each section-title bottom (`.section-title` from commit ad7e082) to the top of the first content element:
  - Proyectos, to the wall/sheet;
  - Cómo trabajo;
  - Cómo uso la IA;
  - Trayectoria;
  - Formación;
  - Certificaciones;
  - the `/es/projects` archive h1 to its first sheet.
- Make all of them one shared value, taken from the AI section's current distance. If that is ≤ 40px, use it as is; otherwise use roughly clamp(24px, 3vw, 40px). Put it in one place: a CSS custom property or the `.section-title` margin. Remove the per-section extra margins and paddings that stack on top of it, such as `.rec` top padding/margin and wall top margins.
- The small titles (Formación, Certificaciones) may use the same value, or a proportionally smaller one if it reads better. Stay consistent.
- The space between Formación's content and the Certificaciones title stays a clear section break (larger than heading-to-content).
- Report the before and after measurements in your report.

## 6. Hero: the signature collides with the surname
In the hero, the «Alejandro» signature (Mrs Saint Delafield) overlaps «Olivares»: the descender of «j» touches the «O» and the cap line. Separate them subtly:
- reduce the negative overlap or add a small margin, so the signature sits just above, with a hair of air;
- keep the composition tight, not a big gap;
- check 1440, 1024, 768, 390 and 320px.
Add an e2e assertion, at 1440 and 390, that the signature's bounding box bottom is ≤ the surname line's glyph top plus a small tolerance. Choose a robust way, for example comparing the signature span's bottom with the `Olivares` span's top plus its half-leading.

## Constraints
- At ≥1025px the html font-size is 90%; labels must compute to ≥12px and touch targets to ≥44px.
- No overflow at 320px or at 200% text. Respect `prefers-reduced-motion`.
- Keep EN/ES in sync. Do not hand-edit `src/styles/generated/*`. Use no hard-coded colours, only tokens or semantic vars.
- Checks:
  - Run `npm run lint`, `npm run typecheck` and `npm test`.
  - Then `npm run build`. Playwright serves dist/ through preview, so the build must come first.
  - Then the full `npm run test:e2e`. Check first that port 4173 is free.
- Make one or more commits in Spanish, short and imperative. Each ends with:
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

## Report
Write the full report to `.superpowers/sdd/2026-12-04-hoja-001/adjust-a1-report.md`:
- files changed;
- the spacing measurements, before and after;
- test counts;
- concerns.

Return only: status, commits, a one-line test summary and concerns.
