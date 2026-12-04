### Task 4: ProjectWall on home and archive

**Files:**
- Create: `src/components/ProjectWall.tsx`, `src/components/ProjectWall.test.tsx`
- Modify:
  - `src/pages/Index.tsx`: replace `ProjectChapters`; keep the filters.
  - `src/pages/ProjectsArchive.tsx`, `src/pages/ProjectsArchive.test.tsx`
  - `src/index.css`, `src/i18n/translations.ts`

**Interfaces:**
- Consumes: `featuredCaseStudies`, `projectGroup`, `projectGroupTitleKey`, `ProjectMedia` (preview mode) from existing modules.
- Produces:
  ```ts
  ProjectWall({ projects, title, origin, filter, signed }: {
    projects: CaseStudy[];
    title: string;
    origin: "home" | "archive";
    filter?: string;
    signed?: boolean;
    children?: ReactNode;
  }): JSX.Element
  ```
  `children` renders in the sheet header; the home page passes the filters there.

- [ ] **Step 1: Write `ProjectWall.test`.**
  - It renders one link per project, in the given order, to `/projects/<id>`, with `state` `{ projectOrigin, projectFilter }`.
  - Each piece shows `Nº 01`…`Nº 07`, numbered by its index in `featuredCaseStudies`, not its index in the filtered list.
  - The header shows `<n> ${t("projects.count_other")}`.
  - With `signed`, the closing cell shows `t("projects.sheet_note")`.
  - `projects.sheet_note` in each locale names counts equal to the group sizes of `featuredCaseStudies`. Assert `mobile=2`, `personal=3`, `ai=2` from the catalogue, so the copy cannot drift.
- [ ] **Step 2: Run it.** `npx vitest run src/components/ProjectWall.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement `ProjectWall`** with the mockup's `.wall`, `.pieces`, `.pc` and `.signed` rules.
  - Layout: 4 columns, then 2 at ≤1024px and 1 at ≤560px; `overflow-x: clip`.
  - Rotation and aspect ratio: `--rot` comes from `[-1.2,.8,-.6,1.3,-.9,.5,-.4]` and `--ar` from `["4/5","1/1","4/5","1/1","4/3","4/5","1/1"]`, both indexed by catalogue position.
  - Hover and focus-visible: the piece straightens and recovers colour.
  - Under reduced motion there are no transitions, and the rotation stays static.
  - The caption is `h3` name plus Grenze `Nº`, with the meta line `platform · first two technologies[ · en desarrollo]`.
- [ ] **Step 4: Use the wall on the home page.**
  - Section `#projects` holds `h2` `section.my_projects` and `<ProjectWall signed title={t("projects.sheet")} origin="home" filter={platform}>`, with the existing filter buttons as children.
  - Keep `<span id="ai-ecosystem" />` before the wall.
- [ ] **Step 5: Use it on the archive.**
  - The page shows `h1` `archive.detail_title`, then one `ProjectWall` per group with `title={t(group.title)}` and `origin="archive"`.
  - Keep the back link logic and use `SiteFooter`.
  - Update `ProjectsArchive.test`: assertions on rows, highlights and «open case» go. Groups, order, links and state stay.
- [ ] **Step 6: Add the keys** in both locales:
  - `projects.sheet` = «Hoja 001 · proyectos» / «Sheet 001 · projects».
  - `projects.sheet_note`:
    - ES: «Dos apps del máster, tres proyectos personales y dos sistemas de IA, cada uno con su ficha.»
    - EN: «Two master's apps, three personal projects and two AI systems, each with its own case page.»
  - `archive.detail_title` = «Archivo de proyectos» / «Project archive».
- [ ] **Step 7: Run the checks.** `npx vitest run src/components src/pages src/i18n`. Expected: PASS.
- [ ] **Step 8: Commit** with the message «Muestra los proyectos como hoja de piezas».

