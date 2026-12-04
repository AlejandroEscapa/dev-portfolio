### Task 9: Project case in the sheet style

**Files:**
- Modify: `src/pages/ProjectCase.tsx`, `src/pages/ProjectCase.test.tsx`, `src/styles/project-showcase.css`, `src/i18n/translations.ts`

- [ ] **Step 1: Update `ProjectCase.test`.**
  - It renders `Nº 0x` from the project's catalogue index.
  - A link `case.next` points to the next catalogue project and wraps from the last to the first.
  - The back link logic is unchanged (existing assertions stay).
  - `SiteFooter` is present.
- [ ] **Step 2: Run it.** `npx vitest run src/pages/ProjectCase.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Restyle the case.**
  - The header column holds `Nº`, `h1`, the summary and `ProjectActions`.
  - The gallery column uses the paper background with a 1px ink frame and 10px padding around `ProjectGallery`.
  - `ProjectStory` goes below, followed by the next-project link: display 250 at `clamp(2.6rem,7vw,6rem)`, with a top line.
  - Port only colours, fonts and lines into `project-showcase.css`; keep its layout and the gallery's keyboard, touch and preload behaviour.
- [ ] **Step 4: Add the key** in both locales: `case.next` = «Siguiente proyecto» / «Next project».
- [ ] **Step 5: Run the checks.** `npx vitest run src && npm run typecheck`. Expected: PASS.
- [ ] **Step 6: Commit** with the message «Lleva la ficha de proyecto al estilo Hoja 001».

