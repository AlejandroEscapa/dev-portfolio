# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring teams and collaborators evaluating Alejandro Olivares Escapa's software
projects and experience.

## Product Purpose

A bilingual portfolio that presents a concise profile, selected academic and
personal software projects, technical focus, work context, and a direct contact
path.

## Positioning

An editorial portfolio with a quiet geometric visual language. It prioritizes
clear project descriptions, verified facts, direct navigation, and readable
responsive layouts.

## Capabilities and Constraints

- Public routes: `/`, `/projects`, and `/projects/:id`; unknown paths return a
  not-found page.
- Public project details are limited to the approved catalog in
  `src/data/case-studies.ts`.
- English and Spanish copy is maintained in `src/i18n/translations.ts`.
- Contact uses a form that prepares a `mailto:` draft; the site has no form backend and does not send messages automatically.
- Project visuals include CSS illustrations and existing project media. Label
  illustrations and demos honestly; existing media does not authorize new media.
- Do not publish unverified client names, titles, grades, metrics, private
  material, CV content, or project media.
- The hospitality background includes the previously approved public employers
  and periods. Content provenance and unresolved questions are recorded in
  `docs/content/CONTENT.md`; do not infer new claims from old private drafts.
- The site is built with React, TypeScript, and Vite and deploys through Vercel.

## Evidence on Hand

Public profile links, approved project descriptions, source code, and verified
repository links. This portfolio does not claim unsupported project launches,
metrics, or client work.

## Product Principles

- Make the developer's focus and next action clear on the first screen.
- Describe projects specifically while separating confirmed facts from unknowns.
- Keep navigation, language selection, and contact usable by keyboard and on
  small screens.
- Respect reduced-motion preferences and preserve visible focus.
- Keep a direct, honest contact path without implying automatic submission.
