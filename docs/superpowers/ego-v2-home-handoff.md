# EGO v2 — current handoff

This file supersedes the earlier home handoff and is the current continuation
note for `redesign/ego-v2`. Historical briefs remain useful as source context;
the approved specification, plan, owner decisions and current implementation
take precedence when they differ.

## State on 4 November 2026

- Local and remote `redesign/ego-v2` are at `24e0817` before the Vercel
  attribution follow-up below.
- Implementation commit: `211dfd2 feat: implement EGO v2 portfolio`.
- The owner authorized the push after reviewing its preview effect. The five
  commits are now on `origin/redesign/ego-v2`; `main`, PRs and production are
  untouched.
- Vercel still reports team SSO protection for previews
  (`all_except_custom_domains`). The pushed commit's preview record is
  `BLOCKED` and points to account configuration. Build logs were not available
  to this connector (403 scope authorization). Local commits used a different
  author email than the prior READY commit, so attribution is a likely cause,
  not a confirmed diagnosis. Follow up with the owner-linked author identity;
  do not change Vercel access settings without separate approval.
- `main` remains unchanged. No backup ZIP or `ego-data` repository was modified.

## What is implemented

- Bilingual editorial home page, `/projects` archive, `/projects/:id` case
  pages, stable routes across language changes, direct navigation, reload,
  back/forward and localized not-found behavior.
- Approved cases only: GameVision, MatchVision, BD Películas, Casa Húmedo and
  Sync App (in development). GameVision and MatchVision link to verified public
  repositories. The BD Películas repository link is withheld because its
  README screenshot exposes personal catalog data; its demos and media are
  also omitted. Project art is abstract CSS, not product screenshots. See
  `docs/content/ego-v2-case-audit.md` for source and media decisions.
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
  motion. A 640 CSS-pixel layout viewport proxy for 200% zoom was also checked
  on home, archive and GameVision case routes with no horizontal overflow or
  offscreen main links. Native browser zoom at 200% remains unverified. The
  mobile CTA stays on one line and the desktop project grid now balances as
  three cards plus two wider cards.
- GameVision, MatchVision and BD Películas have bilingual details attributed
  to their public READMEs. Casa Húmedo and Sync remain sparse because no
  additional details were verified.
- The BD Películas root demo was found to expose a personal catalog. The
  separate `/demo` path did not visibly label its content as synthetic, so
  neither URL is linked. The repository and demo are outside this portfolio
  branch and were not modified. Owner privacy review remains outstanding before
  any public launch.
- A 640 CSS-pixel effective layout viewport was checked as the 200% reflow
  equivalent. Native browser zoom could not be invoked in the available
  headless browser; the CUA Windows browser check was stopped because it could
  not establish the active browser URL.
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

## Current remote follow-up

- The preview created from `24e0817` is `BLOCKED` before a usable deployment.
  Vercel's current troubleshooting guidance says private-repo deploys require
  a connected Git identity and team membership; commit attribution is the
  leading hypothesis because the last READY deployment used a different
  author identity. A documentation checkpoint using that previously accepted
  owner identity will test this without rewriting pushed commits.
- No Vercel project settings, deployment protection, branch protection, or
  production aliases were changed.
