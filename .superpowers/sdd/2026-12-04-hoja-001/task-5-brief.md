### Task 5: Cómo trabajo — four symmetric cells

**Files:**
- Modify: `src/components/Tools.tsx`, `src/components/Tools.test.tsx`, `src/pages/Index.tsx`, `src/index.css`, `src/i18n/translations.ts`
- Delete: `tests/tools-gallery.spec.ts`

- [ ] **Step 1: Rewrite `Tools.test`.**
  - Four `article` cells with `h3` in the order móvil, frontend, backend, IA, each with numerals I–IV.
  - Each cell has two lists labelled `tools.context.work` and `tools.context.projects`, each with ≤ 3 items.
  - The cells render exactly this data:
    - mobile: work [Kotlin, Android], projects [Jetpack Compose, SwiftUI];
    - web: [Angular, TypeScript], [React, Tailwind CSS];
    - data: [PHP, Laravel, SQL Server], [Python, SQLite];
    - ai: [Cursor, Gemini], [Claude Code, Ollama].
  - There are no buttons and no `aria-expanded`.
- [ ] **Step 2: Run it.** `npx vitest run src/components/Tools.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement the static cells.**
  - The grid is `repeat(2,minmax(0,1fr))` with `grid-auto-rows:1fr`, so the cells are equal; it collapses to 1 column at ≤860px.
  - The tools block is pushed to the bottom with `margin-top:auto`. Each `ul` has `min-height: calc(3 * 1.7em)` so lists of 2 and 3 items align.
  - Remove the icons, the scrollbar and the ResizeObserver logic.
- [ ] **Step 4: Place the section on the home page.**
  - In Index, `#stack` holds a `Cinta` (words `[t("section.stack"), "Laravel", "Kotlin", "Angular", "Claude Code", "SQL Server"]`, `slow`) before the section, then `h2` `section.stack` and `<Tools />`.
  - `stack.intro` is no longer rendered; keep the key, because metadata tests may use it.
- [ ] **Step 5: Shorten the copy** in both locales:
  - `tools.mobile.desc`: «Apps nativas para Android e iOS, de proyectos propios a terminales de almacén.» / «Native Android and iOS apps, from personal projects to warehouse handhelds.»
  - `tools.web.desc`: «Interfaces con Angular y React que conectan flujos, componentes y APIs.» / «Angular and React interfaces that connect flows, components and APIs.»
  - `tools.data.desc`: «Lógica de negocio, bases de datos e integraciones entre aplicaciones.» / «Business logic, databases and integrations between applications.»
  - `tools.ai.desc`: «Agentes para investigar, desarrollar y documentar, con revisión humana.» / «Agents to research, build and document, with human review.»
  - `tools.context.work` = «en el trabajo» / «at work»; `tools.context.projects` = «en proyectos» / «in projects».
- [ ] **Step 6: Run the checks.** `npx vitest run src/components src/i18n`. Expected: PASS.
- [ ] **Step 7: Commit** with the message «Iguala las cuatro áreas de Cómo trabajo».

