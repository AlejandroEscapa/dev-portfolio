# Task 7 report — Trayectoria, dos columnas iguales

Status: DONE. Commit b4fdc31 "Pasa la trayectoria a dos columnas iguales".

## Implemented
- Experience.tsx rewritten: h2 + `.rec` grid, two `Column`s (h3 + `ol aria-label`), li = time, h4 (org + `.now` badge for Creators), role, detail, `.t` technologies (lowercase, ` · `), only for software entries. Accordion state/keyboard handler/buttons removed; data array kept (added `current`).
- Index.tsx: experience section now `.wrap story-section`, id kept.
- index.css `/* ── Trayectoria ── */`: ported .rec rules without `.d-c`, labels/time/badge 0.875rem, no radius, 860/560 breakpoints.
- translations.ts: 7 shortened details in en+es, new `experience.now` (now / ahora). `experience.intro` key left in place (unused, keeps locale sync).

## TDD
RED: `npx vitest run src/components/Experience.test.tsx` -> `Tests  6 failed (6)` (e.g. "expect(screen.queryAllByRole("button")).toHaveLength(0)" failed; tech item received text "Software DeveloperCreators Co.07/2026 — Present...PHPLaravelAndroidSQL ServerMySQL").
GREEN: same command -> `Test Files  1 passed (1)  Tests  6 passed (6)`.
Full: `npm test` -> `Test Files  29 passed (29)  Tests  122 passed (122)`. typecheck clean; lint 0 errors (2 pre-existing warnings).
(An intermediate full run failed Index.anchors.test needing list name "Before software"; fixed with aria-label on ol.)

## Files
src/components/Experience.tsx, Experience.test.tsx, src/index.css, src/i18n/translations.ts, src/pages/Index.tsx.

## Self-review / concerns
- Not visually checked in browser. e2e specs untouched (later task).
- Mockup used 12px/11px for time/tech/badge; raised to 0.875rem per instruction.
