### Task 1: Tokens, fonts and base stylesheet

**Files:**
- Modify: `package.json`, `package-lock.json`, `src/main.tsx`
- Modify: `src/styles/tokens/semantic/colors.json`, `src/styles/tokens/themes/indigo.json`, `src/styles/tokens/semantic/typography.json`
- Modify: `src/index.css` (strip to base)
- Test: `src/scripts/token-contrast.test.ts` (existing), `src/styles/tokens/hoja-tokens.test.ts` (new)

**Interfaces:**
- Produces:
  - CSS variables `--background` (fog), `--card` (paper), `--foreground` (ink), `--muted-foreground` (smoke-ink), `--primary` (red), `--border` (ink).
  - Font variables `--font-display`, `--font-sans`, `--font-mono`, `--font-gothic`, `--font-signature`.
  - Utility class `.label`: mono, `0.875rem`, smoke-ink.

- [ ] **Step 1: Ask the owner to approve the dependency change**

  The change adds these packages:
  - `@fontsource-variable/bricolage-grotesque`
  - `@fontsource/grenze-gotisch` (weight 600)
  - `@fontsource/mrs-saint-delafield`
  - `@fontsource-variable/inter`
  - `@fontsource-variable/jetbrains-mono`

  It removes these:
  - `@fontsource-variable/geist`
  - `@fontsource-variable/geist-mono`
  - `@fontsource-variable/space-grotesk`

  Do not install until the owner says yes; this is a global user rule.
- [ ] **Step 2: Write `hoja-tokens.test.ts`**

  The test loads the JSON and asserts:
  - `background` = `40 15.25% 88.43%` (#E6E3DD), `card` = `42.86 17.95% 92.35%` (#EFEDE8), `foreground` = `0 0% 6.67%` (#111);
  - `primary` = `350.22 85.19% 42.35%` (#C8102E), `muted-foreground` = `38.18 6.21% 34.71%` (#5E5A53);
  - `font-display` starts with `"Bricolage Grotesque Variable"`;
  - `font-gothic` contains `"Grenze Gotisch"`, `font-signature` contains `"Mrs Saint Delafield"`;
  - `font-sans` starts with `"Inter Variable"`, `font-mono` starts with `"JetBrains Mono Variable"`.

  Check each HSL triple against its hex with a small converter inside the test.
- [ ] **Step 3: Run it.** `npx vitest run src/styles/tokens/hoja-tokens.test.ts`. Expected: FAIL.
- [ ] **Step 4: Update the token files.**
  - Set those values in `semantic/colors.json`. `card` = paper `#EFEDE8`, `border` and `input` = ink. Make `themes/indigo.json` override the same keys with the same values.
  - In `typography.json`, replace the three families and add `font-gothic` and `font-signature`.
  - In `src/main.tsx`, replace the three Geist/Space Grotesk imports with the five new packages. Grenze Gotisch imports the `600.css` entry only.
- [ ] **Step 5: Install the packages** (only after Step 1 approval): `npm install <adds>`, then `npm uninstall <removes>`.
- [ ] **Step 6: Reduce `src/index.css` to the base.**
  - Keep: the Tailwind import, the generated tokens import, `html` 90% from 1025px, skip-link, `.sr-only`, focus-visible as a 2px red outline with 3px offset, and the reduced-motion base.
  - Add: body background fog, colour ink, Inter 16px/1.6, `.label`, `.wrap` (max 88rem, padding `clamp(16px,3.5vw,48px)`), `h1–h4` in the display family.
  - Delete every section rule; later tasks add their own block under a `/* ── <Section> ── */` comment.
- [ ] **Step 7: Run the checks.** `npm run tokens && npx vitest run src/styles src/scripts/token-contrast.test.ts src/scripts/build-tokens.test.ts`. Expected: PASS.

  Measured contrast: smoke-ink on fog 5.35:1, on paper 5.86:1; white on red 5.88:1. AA holds. If the contrast test fails, darken smoke-ink only.
- [ ] **Step 8: Commit** with the message «Pasa tokens y fuentes a Hoja 001».

