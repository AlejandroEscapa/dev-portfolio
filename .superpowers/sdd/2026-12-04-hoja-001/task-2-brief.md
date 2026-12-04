### Task 2: Shell — Cinta, Nav and SiteFooter; Aurora removed

**Files:**
- Create: `src/components/Cinta.tsx`, `src/components/Cinta.test.tsx`, `src/components/SiteFooter.tsx`, `src/components/SiteFooter.test.tsx`
- Modify: `src/components/Nav.tsx`, `src/App.tsx`, `src/pages/NotFound.tsx`, `src/i18n/translations.ts`, `src/index.css`
- Delete: `src/components/background/AuroraBackground.tsx`, `tests/aurora.spec.ts`

**Interfaces:**
- Produces:
  - `Cinta({ words, variant }: { words: string[]; variant?: "fast" | "slow-reverse" | "slow" }): JSX.Element`
  - `SiteFooter(): JSX.Element`. It takes no props: `useLanguage` supplies the copy and `portfolioConfig` the name and links.

- [ ] **Step 1: Write the tests.**
  - `Cinta.test`:
    - the root has `aria-hidden="true"`;
    - every word appears exactly 2 × ceil(8 / words.length) × words.length times (the 8-slot run is rendered twice for the loop);
    - the root class contains the variant.
  - `SiteFooter.test`:
    - it renders the visible name `Alejandro Olivares Escapa`;
    - it renders `${t("home.role")} · ${t("footer.location")}`;
    - it has links named GitHub, LinkedIn and Email, where Email's href starts with `mailto:`;
    - the signature element is `aria-hidden`;
    - it renders a `Cinta`.
- [ ] **Step 2: Run them.** `npx vitest run src/components/Cinta.test.tsx src/components/SiteFooter.test.tsx`. Expected: FAIL (module not found).
- [ ] **Step 3: Implement both components.**
  - The cinta CSS comes from the mockup's `.cinta` rules:
    - 46px band, ink background, Grenze Gotisch 600 at 21px;
    - each word is followed by a red diamond made with `::after`;
    - `@keyframes` translate `-50%` over 38s (`fast`) or 60s (`slow`, `slow-reverse`);
    - `animation: none` under `prefers-reduced-motion`.
  - `SiteFooter` shows `Cinta` with words `[t("nav.contact"), "Olivares Escapa", t("cinta.software"), t("footer.location")]` and variant `slow-reverse`.
  - Below it, one flex row:
    - signature `Alejandro` in Mrs Saint Delafield 2.6rem, line box 2.4rem;
    - name with a mono small line;
    - links nav.
  - The row aligns items to the centre, and the signature hides below 560px.
- [ ] **Step 4: Rewrite the Nav.**
  - Above the header, render `Cinta` with words `["Olivares Escapa", t("cinta.software"), "Full-stack", t("footer.location")]`.
  - The wordmark link holds the text `escapa`: display font, weight 250, 30px, with a mask fading to transparent from 55%. Keep `aria-label={t("nav.home")}`.
  - The language toggle renders `es / en` as text, with the current one bold, and keeps its `aria-label` and class `language-toggle`.
  - Keep the mobile `details` menu and its Escape behaviour.
  - The header is sticky with a 1px ink bottom line, as in the mockup's `.hd`.
- [ ] **Step 5: Wire the shell into the pages.**
  - Remove `<AuroraBackground />` from App and delete the component and `tests/aurora.spec.ts`.
  - Use `SiteFooter` in NotFound; Tasks 3, 4 and 9 swap it into the other pages.
- [ ] **Step 6: Add the keys** in both locales: `cinta.software` = «Desarrollo de software» / «Software development».
- [ ] **Step 7: Run the checks.** `npx vitest run src/components src/i18n && npm run typecheck`. Expected: PASS.
- [ ] **Step 8: Commit** with the message «Añade cinta, cabecera escapa y pie de una línea».

