# A1 adjustment wave: report

Status: DONE. Base ad7e082, branch feat/hoja-001.

## Files changed
- src/components/Nav.tsx: wordmark «escapa» → «aoe» (mask and aria-label unchanged).
- DESIGN.md, docs/CODEBASE-MAP.md: wordmark mention updated (AGENTS.md had no mention).
- src/index.css:
  - `:root { --title-gap: clamp(24px, 3vw, 40px) }`, used by `.section-title` margin-bottom.
  - Removed stacking extras: grid gaps on `.projects-section`, `.como-section` and `.story-section`, plus the `.rules-flow` top margin. The archive grid keeps its 32px gap between walls, so `.archive-page > .section-title` subtracts it through `--stack-gap`.
  - `.edu2`/`.education-card` share the `.stub` box rules (`.edu2, .stubs` outer 1px ink line; `.education-card, .stub` padding 20px and inner divider). The cards use 2 columns and stack at ≤860px with a bottom divider.
  - `.footer-who` gap 16 → 28px.
  - `.hero-first` margin-bottom -.12em → .12em.
  - `.cita textarea`: fixed 96px height removed (rows=2, min-height 72px, resize vertical). New `.contact-icons` row: 44×44 squares, 1px ink border, 8px gap, invert on hover/focus-visible, .15s colour transition (killed by the global reduced-motion rule), global focus ring kept.
- src/pages/Index.tsx: textarea rows 2. Adds GitHub/LinkedIn/Mail icon links (lucide 18px, stroke 1.5) under the email using `portfolioConfig.github`, `portfolioConfig.linkedin` and the same mailto. External links use target _blank and rel noreferrer.
- src/i18n/translations.ts: `contact.icon_github`, `contact.icon_linkedin` and `contact.icon_email` in EN and ES.
- src/pages/Index.anchors.test.tsx: rows "2". The old assertion «no GitHub/LinkedIn link in contact» is replaced by positive checks for the three icon links.
- tests/responsive.spec.ts: new e2e «hero signature clears the surname» at 1440 and 390. It takes the baseline from a zero-size inline marker and glyph extents from canvas `measureText` of the computed fonts, then asserts that the bottom of the «j» descender is ≤ the top of the «O» cap + 2px.

## Spacing: section-title bottom to first content, 1440×900, /es
| Section | Before | After |
|---|---|---|
| Proyectos → wall | 112 | 40 |
| Cómo trabajo → cells | 107 | 40 |
| Cómo uso la IA → flow | 64 | 40 |
| Trayectoria → first column h3 | 107 | 40 |
| Formación → cards | 64 | 40 |
| Certificaciones → stubs | 64 | 40 |
| /es/projects h1 → first sheet | 96 | 40 |
| Formación content → Certificaciones title (section break) | 112 | 112 |

The AI section measured 64 > 40, so per the brief the shared value is clamp(24px, 3vw, 40px). The small titles use the same value.

## Hero: signature glyph bottom vs «Olivares» cap top (positive = air)
| Width | Before | After |
|---|---|---|
| 1440 | -17.3px | +3.4px |
| 1024 | -12.3px | +2.5px |
| 768 | -10.4px | +1.1px |
| 390 | -10.4px | +1.1px |
| 320 | -10.4px | +1.1px |

## Contact balance (1440)
Left column content 353px vs form 365px (form was 389 before).

## Tests
- lint: 0 errors, 2 react-refresh warnings in files this wave did not touch (LanguageContext.tsx and an .agents skill template).
- typecheck: OK.
- vitest: 129/129 in 29 files.
- build: OK (main JS 81.33 kB gzip).
- e2e: 89/89 (includes the 2 new tests).

## Concerns
- The hero gap is computed without the -4° rotation; the rotation lifts the «j» slightly, so real air is a hair larger. The e2e is conservative.
- The archive subtracts the grid gap with calc(); on NotFound (which shares `.archive-page`), h1→message is now 40px instead of 32+64.
- I did not run `npm run perf:budget`. The JS grew only by three lucide icons.
- The existing `.rec .now { color: #fff }` and the `.rules` hex colours are untouched (pre-existing).
