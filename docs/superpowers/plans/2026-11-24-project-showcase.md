# Project Showcase Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task in the current branch.

**Goal:** Replace the project detail's fixed split layout with an editorial product showcase across all seven cases.

**Architecture:** Keep ProjectCase as the route and composition owner. Reuse ProjectGallery, ProjectMedia and ProjectStory; extract actual actions and factual metadata into small components. All presentation changes remain scoped to project detail pages.

**Tech Stack:** Existing React, TypeScript, CSS tokens, React Router, Vitest and Playwright. No new dependencies.

**Spec:** Owner's pasted project-detail redesign brief, 24 November 2026; implementation on `codex/project-detail-showcase` only.

## Global Constraints

- Preserve palette, fonts, tokens, logo, navigation, routes, languages and real content.
- Preserve every media file and catalogue order; no generated or external images.
- Vertical composition: return, editorial header, real actions, full-width gallery, metadata, detailed story, existing footer.
- No fake or disabled actions, autoplay, invented facts, empty metadata or future-image placeholders.
- Responsive acceptance: 1920, 1440, 1024, 768, 390 and 320 px; both languages; zero/one/multiple media; keyboard and reduced motion.
- No production deployment or changes to main for this branch request.

## Audit

The current 26rem split columns, expanding description row and repeated summary/detail cause empty areas and an administrative composition. Gallery controls belong to a detached row. Media data already includes real galleries, logos and a no-public-media case. Casa's video playback currently autostarts and must become user initiated in the new detail view.

## Tasks

- [x] Capture existing desktop/mobile pages and hash media files for comparison.
- [x] Add tests for actual actions, optional factual metadata, no-media/single-logo/multiple-image galleries and manual video playback.
- [x] Extend catalogue presentation metadata only for verified architectures, integrations and logo roles; preserve source URLs and ordering.
- [x] Refactor ProjectCase to a vertical header, ProjectActions, gallery, ProjectMetadata and ProjectStory. Keep return/history/locale behavior.
- [x] Refine gallery rendering: contain complete images, limit native/logo size, stable stage, integrated real controls, adjacent preload, keyboard and touch; no autoplay.
- [x] Scope layout, typography, subtle background and responsive styles to this view. Remove obsolete fixed detail layout rules.
- [x] Validate build, lint, unit and browser tests; inspect screenshots at all target widths and repeat after fixes.
- [x] Update code map, branch design notes and evidence; report changed files, checks and limits.

## Review Focus

- A hidden/private repository must never become a public URL or disabled filler action.
- Metadata must omit unavailable architecture/integration values instead of inferring them.
- Source images must retain their proportions, native limits, file contents and catalogue order.
- A gallery with no media must tell the truth; one medium must not imply more slides.
- Home/archive appearance, origin-aware back navigation and browser history must remain intact.
