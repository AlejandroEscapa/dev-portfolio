# EGO v2 — current handoff

This file supersedes the earlier home handoff and is the current continuation
note for `redesign/ego-v2`. Historical briefs remain useful as source context;
the approved specification, plan, owner decisions and current implementation
take precedence when they differ.

## State on 4 November 2026

- Local branch: `redesign/ego-v2`; local commits are based on `f2d406a` and are
  two commits ahead of `origin/redesign/ego-v2`.
- Implementation commit: `211dfd2 feat: implement EGO v2 portfolio`.
- The owner authorized autonomous implementation and local commits. A push has
  not been authorized because it can create a Vercel preview.
- Vercel project `spark-portfolio` previously showed team SSO protection for
  previews (`all_except_custom_domains`). Verify this again before any push; if
  confirmed, explain the audience and get explicit approval. Do not merge, open
  a PR, or deploy to production.
- `main` remains unchanged. No backup ZIP or `ego-data` repository was modified.

## What is implemented

- Bilingual editorial home page, `/projects` archive, `/projects/:id` case
  pages, stable routes across language changes, direct navigation, reload,
  back/forward and localized not-found behavior.
- Approved cases only: GameVision, MatchVision, BD Películas, Casa Húmedo and
  Sync App (in development). External project links are limited to public
  repositories verified during implementation. Unverified demos and media are
  omitted; project art is abstract CSS, not product screenshots.
- Brief software experience, the approved three-year hospitality background,
  verified public profile links, and truthful `mailto:` contact copy.
- Retired the old desktop-shell experience and removed its public assets,
  including the unreviewed CV. Updated design tokens and project docs.

## Verification recorded

- `npm test`: 123 tests pass; `npm run test:e2e`: 7/7 pass.
- `npm run build`, `npm run typecheck`, `npm run tokens:test`, and
  `npm run perf:budget` pass. ESLint has 0 errors and 10 existing warnings.
- Production screenshots reviewed at desktop, tablet and mobile, including
  320px E2E reflow, English/Spanish, keyboard skip navigation and reduced
  motion. The mobile CTA stays on one line and the desktop project grid now
  balances as three cards plus two wider cards.
- GameVision, MatchVision and BD Películas have bilingual details attributed
  to their public READMEs. Casa Húmedo and Sync remain sparse because no
  additional details were verified.
- Impeccable critique is recorded in the continuity log and its snapshot.
  The detector is clean; live overlay injection was unavailable in the
  read-only browser. TasteSkill reports style findings that conflict with
  locked B1 editorial decisions, so they were reviewed without reopening the
  direction.

## Local working files

Do not stage `.claude/settings.local.json`, `.agents/skills/impeccable/`,
`.claude/agents/`, `.claude/skills/`, `.codex/`, `.github/agents/`,
`.github/hooks/`, `.github/skills/`, `.impeccable/`, or generated
`.taste-skill/` screenshots unless the owner explicitly asks. `PRODUCT.md` was
updated and is included in the implementation commit.

## Current local follow-up

- Uncommitted local follow-up changes refine the exact approved palette,
  canonical/OG metadata, 44px language/menu targets, CTA wrapping, project-grid
  rhythm and source-backed case details. Build, unit, E2E, token, lint and
  bundle-budget checks pass. Commit these tracked changes before any push.
- Current Vercel project inspection still reports SSO protection enabled for
  deployments except custom domains. A branch push can create a preview visible
  to team SSO members; obtain explicit owner approval before pushing.
