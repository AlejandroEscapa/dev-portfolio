# Fix wave V1 — section headings and leftovers (branch feat/hoja-001)

Worktree: C:/Users/alejandrolivares/Desktop/mis-herramientas/gh/dev-portfolio-hoja-001. Work ONLY here. Never touch ../dev-portfolio (other branch). Do not push. Do not merge.

## Defect found in the browser (1440px, /es)

Section titles render at 16px / weight 400. No task ported the mockup's section-heading rule. The source of truth is the mockup (direction C, `.d-c` rules):

```
.d-c .sh{margin-bottom:clamp(32px,5vw,64px)}
.d-c .sh h2{font-weight:300;font-size:clamp(3rem,7vw,6.4rem);letter-spacing:-.05em}
.d-c .sh.sm h2{font-size:clamp(2.4rem,5vw,4.4rem)}
.d-c .rules .sh h2{color:var(--fog)}   /* already: .rules h2 { color: hsl(var(--background)) } */
```

The mockup archive page uses the same large style for «Archivo de proyectos» (`<div class="sh"><h2>`).

## Required

1. One shared section-heading style in `src/index.css` (you choose the class name, e.g. `.section-title` and `.section-title--sm`), with exactly the values above, and the 32–64px bottom margin. Apply it to:
   - Large: home `#projects` h2 (src/pages/Index.tsx), `#stack` h2 (Index.tsx), AiWorkflow h2 (src/components/AiWorkflow.tsx, keeps its light colour on the dark block), Experience h2 (src/components/Experience.tsx), the archive h1 (src/pages/ProjectsArchive.tsx), and the 404 h1 (src/pages/NotFound.tsx).
   - Small: the Education «Formación» h2 and the «Certificaciones» h2 (src/components/Education.tsx). Keep their existing ids, aria wiring and spacing between the two blocks. Reconcile with the existing `.education-section h2 { margin-bottom }` and `.certs-heading` rules so they do not fight. Remove what is redundant.
   - Do not change the contact «Hablemos» h2 (`.cita h2`), which is already right. Do not change the case-page h1/h2 (ProjectCase / ProjectStory), which have their own styles.
   - Use no hard-coded colours. Fonts come from tokens (`--font-display` already applies to h1–h4).
2. `src/index.css` `.stub .cred.pending` (around line 209) is red (`--primary`). The spec reserves red for actions and «ahora». Make it ink (foreground), still visibly a non-link state (e.g. no underline, muted or ink text, as you see fit within the palette).
3. In `AGENTS.md`, the line "Current verification limits and media provenance are in `docs/CODEBASE-MAP.md`." is now an orphan under «Release boundary». Move it to a sensible place or fold it into an existing sentence.
4. Regression test (e2e, `tests/portfolio.spec.ts` or the most fitting existing spec): at 1440×900 on `/es`, the computed font-size of the h2 in `#projects`, `#stack`, `#ai-workflow`, `#experience` is ≥ 48px and font-weight is 300. The Formación and Certificaciones h2s are ≥ 38px. The `/es/projects` h1 is ≥ 48px. Write it first, see it fail, then fix.

## Constraints

- At ≥1025px the html font-size is 90%. Rem values above already account for that; do not convert to px.
- Headings must not overflow at 320px or at 200% text zoom. Existing e2e covers both; keep them green. If a long word like «Certificaciones» overflows at 320px, add `overflow-wrap: anywhere` scoped to the class.
- Keep ES/EN in sync (no copy changes expected).
- Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run test:e2e`. Before e2e, check that port 4173 is free (`netstat -ano | grep 4173`). If it is in use, report it and do not run e2e.
- Commit in Spanish, imperative and short (e.g. «Da a los títulos de sección el tamaño de la maqueta»), ending with the line:
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
- Never dispatch subagents.

## Report

Write the full report to `.superpowers/sdd/2026-12-04-hoja-001/fix-visual-report.md`: what changed (files), test results with counts, the measured computed font-sizes at 1440 and 320, concerns. Return only: status (DONE / DONE_WITH_CONCERNS / BLOCKED), commit hashes, a one-line test summary and concerns.
