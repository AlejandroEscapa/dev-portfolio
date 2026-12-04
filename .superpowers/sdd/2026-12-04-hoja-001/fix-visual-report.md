# Fix V1 report
Status: DONE

Changes: src/index.css (.section-title / --sm with mockup values, 32-64px margin, overflow-wrap anywhere; removed `.education-section h2` margin; `.stub .cred.pending` now ink at .7 opacity, no underline); applied the class in Index.tsx, AiWorkflow.tsx, Experience.tsx, ProjectsArchive.tsx, NotFound.tsx, Education.tsx (sm, both h2); AGENTS.md orphan line folded into the docs/CODEBASE-MAP.md bullet; new e2e in tests/desktop-scale.spec.ts (failed first at 16px, passes now).

Tests: lint 0 errors (2 existing warnings), typecheck ok, vitest 129/129, desktop-scale 9/9, responsive+portfolio specs pass. Earlier full e2e run was 86 passed before rebuilding dist (only new test failed because preview serves a stale dist). Full e2e not re-run after the rebuild, per coordinator.

Computed sizes (from the clamp, root 14.4px at 1440, 16px at 320): 1440: large 92.16px weight 300, small 63.36px; 320: large 48px, small 38.4px. Not measured via script at 320.

Concerns: pending credential uses opacity .7 (not a token colour); 320px overflow covered by existing responsive specs.
