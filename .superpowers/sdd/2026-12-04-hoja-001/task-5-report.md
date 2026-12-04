# Task 5 report: Cómo trabajo, four symmetric cells

Commit ce69daa "Iguala las cuatro áreas de Cómo trabajo".

## Implemented
- Tools.tsx rewritten: four static `article.cell` (h3 + numeral I-IV in gothic, desc, two labelled `ul`: work / projects). No buttons, icons, scrollbar or ResizeObserver.
- CSS under `/* ── Cómo trabajo ── */` in src/index.css, ported from the mockup without `.d-c` (2-col grid, `grid-auto-rows:1fr`, 1 col at <=860px, tools block `margin-top:auto`, `ul` min-height 3*1.7em, 1px ink lines, labels use `.label` 0.875rem). The mockup has no <=560 rule for cells, so none added.
- Index.tsx: `Cinta` (slow) before `#stack`; section uses `.wrap como-section`, h2 + `<Tools />`; `<AiWorkflow />` kept right after the section. `stack.intro` key kept, not rendered.
- Copy: six tools.* keys shortened in en/es per brief.
- Task 4 follow-ups in ProjectWall: count_one/count_other; signed cell only when `filter === "all"`; `projects.sheet_mark` key (es «Hoja 001», en «Sheet 001»).
- Deleted tests/tools-gallery.spec.ts.

## TDD
RED: `npx vitest run src/components/Tools.test.tsx src/components/ProjectWall.test.tsx`
```
 × renders four static cells in order with numerals I-IV
 × lists work and project tools, at most three each
 × has no buttons and no expandable state
 × uses the singular count label when there is one project
 × shows the signed cell only without a platform filter, with a translated mark
 Tests  5 failed | 6 passed (11)
```
GREEN: `npm test` -> `Test Files 29 passed (29)`, `Tests 116 passed (116)`. `npm run typecheck` clean; `npm run lint` 0 errors (2 pre-existing warnings); `npm run build` OK.

## Files
src/components/Tools.tsx, Tools.test.tsx, ProjectWall.tsx, ProjectWall.test.tsx, src/pages/Index.tsx, src/index.css, src/i18n/translations.ts; deleted tests/tools-gallery.spec.ts.

## Self-review / concerns
- Existing ProjectWall test for the signed cell needed `filter="all"` (behaviour change by design).
- Tools test asserts list names from translations ("at work"/"in projects").
- Not visually checked in a browser; e2e specs still reference old structure (later task).
- `tools.scroll_label` and old `tools.context` strings unused/changed; key left in place.
- "SwiftUI" replaces former "Swift / Swift UI" per brief.
