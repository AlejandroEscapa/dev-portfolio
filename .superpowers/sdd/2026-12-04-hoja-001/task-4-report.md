# Task 4 report: ProjectWall

Status: DONE. Commit: see `git log -1` (Muestra los proyectos como hoja de piezas).

## Implemented
- `src/components/ProjectWall.tsx`: sheet header (title, `<n> projects.count_other`, children), pieces with ProjectMedia preview, Nº from index in `featuredCaseStudies`, `--rot`/`--ar` by catalogue index, meta line, optional signed cell. Links keep `state={{projectOrigin, projectFilter}}`; `viewTransition` only for origin home (as before). Title is an h2 on the archive, a p on home (home h2 is outside).
- Home: ProjectChapters removed; `h2`, `#ai-ecosystem`, signed wall with filter buttons as children; old "view projects" link removed.
- Archive: h1 + one wall per group, SiteFooter; back link unchanged.
- Keys `projects.sheet`, `projects.sheet_note`, `archive.detail_title` updated in en/es.
- CSS under `/* ── Project wall ── */` in `src/index.css` (4/2/1 cols, overflow-x clip, no radius, reduced motion: no transitions, static rotation). Also minimal filter button, `.projects-section`, `.archive-page`, `.back-link` styles since the stripped index.css had none.

## TDD
RED: `npx vitest run src/components/ProjectWall.test.tsx` -> "Test Files 1 failed (1) / Tests no tests" (import of ./ProjectWall failed to resolve).
GREEN: `npx vitest run src/components src/pages src/i18n` -> Test Files 17 passed, Tests 66 passed. Full `npm test`: 29 files, 114 tests passed. typecheck clean; lint 0 errors (2 pre-existing warnings).

## Files
src/components/ProjectWall.tsx, ProjectWall.test.tsx, src/pages/Index.tsx, ProjectsArchive.tsx, ProjectsArchive.test.tsx, src/index.css, src/i18n/translations.ts.

## Concerns
- `section-wrap` has no CSS in the current index.css; I used `wrap` for the projects section and archive main (other sections still use section-wrap, to be handled by their tasks).
- Archive test: removed the feature-highlight test (rows gone); `archive.open_case` key is now unused (left in place).
- e2e specs (.project-chapters, .archive-list, .archive-row) are stale, as expected.
- "Hoja 001" in the signed cell is hardcoded (same in both languages, as in the mockup). Not visually checked in a browser.
