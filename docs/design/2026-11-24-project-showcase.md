# Project Showcase — branch implementation

Branch: `codex/project-detail-showcase`. Base: `6ae7a4c`. This replaces the fixed
detail composition on this branch; main and production are not release targets.

## Audit and direction

The former two-column introduction reserved 26rem for text, separated its actions
from the opening and repeated the summary in a lateral description. The new
composition is vertical: contextual return, editorial header, actual actions,
full-width media stage, technical metadata and the existing detailed story.

Space Grotesk, Geist, porcelain/petroleum colours, tokens, navigation and routes
remain. The header uses the existing page-title token capped at 72px. All major
blocks share a 1200px container with responsive outer margins. Ambient Aurora
opacity is reduced only when a project detail is present.

## Components and facts

- ProjectCase retains origin-aware return and route behavior, and composes the page.
- ProjectActions offers only configured public repository/demo links, existing
  email contact when neither exists, and an internal story link. No disabled filler.
- ProjectMetadata renders a definition list. Platform/context come from the
  catalogue; optional architecture/integrations are explicitly stored facts.
  Missing values produce no cells. Source: existing catalogue and approved case stories.
- ProjectGallery keeps source order and adjacent preloading, with keyboard and
  touch navigation, an integrated control band, exact slide count and live position.
- ProjectMedia's showcase mode contains complete media within native size limits;
  card/archive framing is unchanged. Casa videos use native controls with no autoplay.
- ProjectStory retains approved detailed copy and entries. The complete technology
  list lives in its own detailed group rather than repeating the metadata directly.

## Media states

The three catalogue logos are explicitly marked with `role: logo`, in their
original cover and gallery entries. Their paths, colours, order and bytes remain
unchanged. Logo size is bounded; a one-logo gallery has a shorter stage and no
controls. Multi-item galleries keep one stage height across slide changes.
The logo stage uses the existing white card token so original white image
backgrounds blend into the stage without editing the files or blending their pixels.

No media: an honest localized absence message replaces the decorative initial.
No synthetic screenshot, external image or future-slide placeholder is introduced.
One-media presentation is tested with an isolated fixture using an existing logo;
the actual multi-item catalogues are not reduced for that check.

## Verification ledger

- Baseline screenshots: `.taste-skill/showcase/before-matchvision-{width}.png`.
- Source asset hash manifest: `.taste-skill/showcase/assets-before.json`.
- New behavior tests were run before implementation: absent components, empty
  gallery and autoplay checks failed as expected, then passed after implementation.
- Responsive acceptance covers all seven cases at 1920, 1440, 1024, 768, 390 and
  320px in both languages; separate tests cover longer copy, keyboard, native
  video controls, preloading and a Chromium touch gesture.
- Final check results and remaining limitations are recorded below after validation.

The local screenshots and manifests are review artifacts, ignored by Git. No
physical-device or full screen-reader certification is implied.

## Final checks

| Check | Result |
| --- | --- |
| Build / typecheck | Correct; no new dependencies or token changes |
| Bundle budget | Initial JS 79.0 / 80KB gzip; shared CSS 26.4KB and detail CSS 1.6KB, within the existing limits |
| Unit suite | 168 tests across 44 files pass |
| Chromium full suite | 80 pass |
| Final gallery/showcase repeat | 20 pass, including intact colours/cropping and manual video playback |
| Firefox/WebKit | 69 pass and 4 CDP-specific skips in the first full run; one Firefox test compared 43.99994px with 44px. Measurement is rounded to hundredths; that scenario passes on repeat, completing all 70 unique scenarios |
| Touch | Actual Chromium CDP swipe changes slides without changing stage height |
| Asset integrity | All 99 public files match baseline SHA-256 hashes; no media paths or ordering changed |
| Browser exceptions | No uncaught page errors on the seven built detail routes |
| Home/archive comparison | At 1440/390px, equal full-page dimensions; three comparisons have zero changed pixels. Desktop archive differs by 25 pixels with a maximum channel delta of 1 (edge antialiasing), with no geometry change |
| Main / release | Main remains at 6ae7a4c; no merge, push to main or production deployment |

The old unavailable-repository unit assertion was updated to the brief's explicit
requirement to show contact instead of a disabled filler action, then the entire
unit suite was rerun successfully. The existing WebGL fallback test intentionally
logs its simulated error while passing; it is not a project-detail runtime error.

Taste's inspector ran on the production preview at 1440/768/390px. Its raw result
is 5 stylistic FAIL and 8 WARN, preserved in `.taste-skill/showcase/inspection/`.
The brief explicitly requests the contextual eyebrow, existing Aurora/palette,
thin metadata separators, existing media only and restrained motion; those
requirements override the detector's generic alternatives. Labels at 11–12px,
an intentionally narrow reading area in a wide editorial header and the existing
font roles also explain warnings. This is not presented as a zero-FAIL Taste report.

A fresh source review found inherited image cropping, contrast and blend effects;
they were reset only inside the showcase and browser tests now cover them.
No other actionable source-review issue was found.

## Files and review artifacts

- Route: `src/pages/ProjectCase.tsx`.
- New components: `ProjectActions.tsx`, `ProjectMetadata.tsx` and their unit tests.
- Refactored: `ProjectGallery.tsx`, `ProjectMedia.tsx`, `ProjectStory.tsx`; gallery state unit tests added.
- Data/copy: `src/data/case-studies.ts`, `src/i18n/translations.ts`, `src/data/projects.test.ts`.
- Styling: `src/styles/project-showcase.css`; obsolete fixed detail rules removed from `src/index.css`.
- Checks: `tests/project-showcase.spec.ts`, `tests/project-gallery.spec.ts`, `tests/portfolio.spec.ts`, `src/pages/ProjectsArchive.test.tsx`, `playwright.responsive.config.ts`.
- Documentation: `DESIGN.md`, `docs/CODEBASE-MAP.md`, this report, the historical fixed-template note and the implementation plan.
- Comparison: `.taste-skill/showcase/before-after.png`.
- Final Spanish screenshots: `.taste-skill/showcase/final-es-matchvision-{1920,1440,1024,768,390,320}.png`.
- Isolated real-logo/empty states: `.taste-skill/showcase/fixture-{logo,empty}-{1440,390}.png`.

Remaining limits: no physical iOS/Android hardware run and no complete manual
screen-reader session. The pre-existing content/privacy roadmap remains open;
this redesign neither adds demos nor certifies their external flows.
