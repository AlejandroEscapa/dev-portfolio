# Task 9 report: Project case, Hoja 001

## Implemented
- ProjectCase: `.case-top` 2-column grid (header column with back link, `Nº 0x`, kicker, h1, summary, intro, actions; paper gallery column with 1px ink frame + 10px padding), then ProjectStory and next-project link (`.project-next`, display 250 clamp(2.6rem,7vw,6rem), top line). SiteFooter replaces the old footer. Back-navigation logic untouched.
- `src/lib/project-number.ts`: `projectNumber` extracted from ProjectWall (shared, avoids react-refresh lint warning); ProjectWall and ProjectCase both use it. Order = `featuredCaseStudies`; next link wraps last -> first.
- `case.next` added in en/es.
- project-showcase.css rewritten in the Hoja palette (no radius, 1px ink lines, labels >= .875rem, 44px targets).

## Restored CSS (from e2b6b85, retinted, in project-showcase.css)
.project-media base sizing/img/video, bd-peliculas, casahumedo 16:9, logo/mobile shape, .project-media-empty, .project-video-toggle/indicator, .gallery-slide, gallery controls/dots/position (buttons, disabled, hover, 44px), diagram (.project-diagram*, .diagram-*, container query), .case-story-note, metadata list (as ruled spec table), story columns >= 1025px, `.button-quiet` (used by ProjectActions and NotFound).
## Dropped
.project-card / .archive-row media rules, .project-illustration (non-showcase only), .text-link, .technology-list (not used by case components), 3D/hover lift, 50% round buttons/dots, green/petrol fills (story panel now ink), `.section-wrap` rules.

## TDD
RED: `npx vitest run src/pages/ProjectCase.test.tsx`
```
 × shows the catalogue number of the project
 × links to the next project in catalogue order
 × wraps the next link from the last project to the first
 × renders the site footer instead of the old case footer
TestingLibraryElementError: Unable to find an element with the text: Nº 02.
```
GREEN: `npx vitest run src` -> Test Files 29 passed (29), Tests 129 passed (129). typecheck clean, lint 0 errors (2 pre-existing warnings), build OK.

## Concerns
- No visual/browser check done; CSS written from the maqueta rules. e2e specs not updated (later task); `.section-wrap` selectors in them may break.
- `main` no longer has `.section-wrap`.
