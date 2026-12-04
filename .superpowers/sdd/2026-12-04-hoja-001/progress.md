# SDD ledger — plan: docs/superpowers/plans/2026-12-04-hoja-001.md

Spec: docs/superpowers/specs/2026-12-04-hoja-001-design.md
Worktree: C:/Users/alejandrolivares/Desktop/mis-herramientas/gh/dev-portfolio-hoja-001 (feat/hoja-001). Start: e2b6b85.
Owner approval (chat, 04/12): plan + font dependency change approved ("Sí, por subagentes"). Task 1 Step 1 is satisfied.

## Pre-flight scan

| Tasks | Shared file/interface | Finding |
|---|---|---|
| T1↔T2..T9 | src/index.css | T1 strips section CSS; each later task appends its own block. Site is unstyled between tasks — expected, e2e only runs in T10. OK |
| T1↔T2 | Aurora | T1 deletes aurora CSS; App still mounts AuroraBackground until T2 removes it. Transient, OK |
| T2↔T3/T4/T9 | SiteFooter() | T2 produces; T3 (Index), T4 (Archive), T9 (Case) consume. OK |
| T2↔T5 | Cinta({words,variant}) | T5 uses variant "slow". OK |
| T3↔T5↔T6↔T8 | src/pages/Index.tsx | Sequential edits to different sections. OK |
| T4↔T9 | catalogue numbering | Both number by featuredCaseStudies index. OK (see ruling R3) |
| T5↔T10 | tests/tools-gallery.spec.ts | T5 deletes; T10 lists remaining cleanup. OK |
| T6 | AiWorkflow out of #stack | T6 removes adaptations; ProjectCase still supports origin "home-ai" with no producer. Harmless, OK |
| T1 | self | hoja-tokens.test path is under src/ → vitest include `src/**`. OK |
| T2 | self | Cinta count formula in plan is wrong (see R1) |
| T3 | self | h1 accessible name conflicts with visible spans (see R2) |
| T10 | playwright | webServer = preview on 4173; main may run one too (see R4) |
| T4..T9 | self | consistent |

Rulings:
- R1: Cinta test — the run has 8 slots cycling `words` (slot i shows words[i % n]) and the run is rendered twice. Each word appears 2 × |{i in 0..7 : i % n == k}| times, 16 spans total. The plan's formula «2 × ceil(8/n) × n» is wrong — the brief text is defective — cost if wrong: one test fix.
- R2: Hero h1 — both visual spans («Alejandro» signature and «Olivares Escapa») are aria-hidden, and an sr-only span carries «Alejandro Olivares Escapa», so the accessible name is exact — the plan's version would read the surname twice — cost if wrong: a11y-name test fix.
- R3: «Nº» and «Siguiente proyecto» use the featuredCaseStudies order on both the wall and the case page — the wall and the case must agree — cost: renumbering.
- R4: Before T10 runs e2e, check that 4173 is free; Playwright's reuseExistingServer could otherwise test main's build — cost: false green.

## Tasks

Baseline: 26 files / 99 tests passing at e2b6b85.
Task 1: dispatched (base e2b6b85)
Task 1: complete (commits e2b6b85..a98ebe4, review clean). Minor carried to Task 2: skip-link border-radius → 0; secondary/muted/secondary-foreground still old green tints → retint (secondary/muted = paper, secondary-foreground = ink); add `smoke` #A7A39B token; refresh colors.json $description.
Task 2: dispatched (base a98ebe4)
Task 2: review 1 — Important: (1) .language-toggle and mobile summary < 44px; (2) stale Aurora refs (project-showcase.css:2 dead rule; AGENTS.md:100, CODEBASE-MAP.md:16,:34).
Task 2: Ruling: Important (2) docs part (AGENTS.md, CODEBASE-MAP.md) — plan Task 10 Step 3 owns those docs rewrites; doing them now would be rewritten again — cost if wrong: docs stale for 8 tasks on an unmerged branch. The dead CSS rule in project-showcase.css enters the fix loop.
Task 2: minor (deferred): SiteFooter aria-label "Links" hard-coded English (needs i18n key).
Task 2: minor (deferred): .site-footer has no top rule/border vs mockup footer.
Task 2: minor (deferred): .footer-links a ~15px tall targets.
Task 2: minor (deferred): Nav JSX indentation; duplicate Link branches in mobile nav (pre-existing).
Task 2: minor (deferred): .wordmark mask fades focus outline on right edge; mask an inner span instead.
Task 2: fix round 1/5 (2 addressed, 0 open — touch targets 44px; dead aurora CSS; commits 7b4b87e..f7706eb)
Task 2: complete (commits a98ebe4..f7706eb, review clean)
Task 2: minor (folded into Task 3): .wordmark + inner span both padding-right 12px → keep only one.
Task 3: dispatched (base f7706eb)
Task 3: complete (commits f7706eb..0203e80, review clean)
Task 3: minor (carry to Task 8): .button-quiet has no CSS but contact section uses it; home.contact key now unused.
Task 3: minor (deferred): .hero-kicker class has no rule; hero min-height hard-codes 46px+64px (use a CSS var); test checks aria-hidden on .hero-first only.
Task 4: dispatched (base 0203e80)
Task 4: complete (commits 0203e80..c88e48b, review clean)
Task 4: Ruling: minor #6 (plan-mandated count_other → "1 projects") — use count_one when n === 1; copy must be correct — cost: none. Folded into Task 5 with minor #3 (signed note only when filter === "all") and #2 ("Hoja 001" via key projects.sheet_mark, same value en/es).
Task 4: minor (deferred): duplicated findIndex in ProjectWall; wall CSS styles page-supplied .archive-filters; #fff literal; .piece-meta not mono; no test for contain logic; archive.open_case unused key; .section-wrap has no CSS (later tasks use .wrap).
Task 5: dispatched (base c88e48b)
Task 5: complete (commits c88e48b..ce69daa, review clean)
Task 5: minor (folded into Task 6): .cell-numeral inside h3 must be aria-hidden.
Task 5: minor (deferred): tools.scroll_label unused key; possibly orphaned public/icons tool SVGs (do NOT delete public assets without owner approval); cascade comment for .cell borders; no test asserts Cinta placement.
Task 6: dispatched (base ce69daa)
Task 6: complete (commits ce69daa..1544c0a, review clean)
Task 6: minor (deferred): MCP two-line fit only proxied by ≤100 chars (EN ~99) — verify visually in Task 10; #3A3835/#CFCBC3 literals; signature test checks en only; section.rules unnamed region (aria-labelledby).
Task 7: dispatched (base 1544c0a)
Task 7: complete (commits 1544c0a..b4fdc31, review clean)
Task 7: minor (deferred): orphaned keys experience.intro, experience.category.*, experience.skill.* (+ earlier tools.scroll_label, archive.open_case) — final cleanup candidate; <time> without dateTime.
Task 8: dispatched (base b4fdc31)
Task 8: complete (commits b4fdc31..cee4697, review clean)
Task 8: minor (deferred): contact.form_hint unused; Spanish form strings untested; .stub:last-child rule-order fragile; degree cards keep 28px logos (not in mockup).
Task 9: dispatched (base cee4697)
Task 9: complete (commits cee4697..9f12920, review clean)
Task 9: Ruling: minor #3 — --primary is red; active gallery dot is a control (action) so red is allowed, but the diagram arrow/copilot box are not actions → retint to ink. Folded into Task 10 with minor #1 (style .project-illustration fallback in Hoja style, ~4 lines) and #2 (gallery frame #fff literal → keep white for screenshots but via a comment or token).
Task 9: minor (deferred): diagram CSS lives only in the lazy case chunk (unreachable on wall today).
R4 check before Task 10: see netstat output in session.
Task 10: dispatched (base 9f12920)
Task 10: complete (commits 9f12920..e774c95, review clean)
Task 10: minor (deferred to final review): loosened tolerances in projects-mosaic/project-showcase e2e; no Home→case→browser Back test; deleted hero test lost Tab→wordmark and hero-actions/art guards; .stub .cred.pending red (→ ink); waitForTimeout(300); AGENTS.md orphan line under Release boundary.
Visual check (controller, 1440/390/320): section h2s + archive/404 h1 at 16px (no .sh rule ported) — Important. Fix wave V1 dispatched (base e774c95), brief fix-visual-brief.md; also folds .cred.pending→ink and AGENTS orphan line. 320px: overflow 0, no text <12px on /es, /es/projects, /es/projects/sync-app.
Fix wave V1: complete (e774c95..ad7e082). Owner adjustments A1: complete (ad7e082..c21abd9), 89/89 e2e, visually checked by controller at 1440. Not separately reviewed — final review covers it.
Owner adjustments A2 (controller, trivial CSS): 35278f1 — title gap 48px, AI +gap, trayectoria date spans rows, taller education cards/logos. 89/89 e2e.
