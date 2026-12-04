### Task 6: Cómo uso la IA — dark rules block

**Files:**
- Modify: `src/components/AiWorkflow.tsx`, `src/components/AiWorkflow.test.tsx`, `src/pages/Index.tsx`, `src/index.css`, `src/i18n/translations.ts`
- Delete: `src/components/AiMotif.tsx`, once nothing imports it.

- [ ] **Step 1: Update `AiWorkflow.test`.**
  - `h2` `ai_workflow.title`.
  - An `ol` of 3 steps with numerals I–III and the `ai_flow.*.title` headings.
  - 3 method items with `ai_method.*.layer` labels.
  - The final `p` equals `ai_workflow.signature`.
  - There is no `ai_workflow.intro` text and no links to `/projects/`.
  - The `ai_method.mcp.desc` value is at most 100 characters in each locale, so it fits two lines.
- [ ] **Step 2: Run it.** `npx vitest run src/components/AiWorkflow.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement the block** as its own `section.rules` after `#stack`, with an ink background.
  - Steps go in 3 columns separated by `#3A3835` lines; methods go in 3 columns under a top line.
  - The quote is in the signature font at `clamp(2.4rem,5vw,4.6rem)`.
  - At ≤860px everything is 1 column.
  - Remove the adaptations list and `AiMotif`.
- [ ] **Step 4: Update the keys** in both locales:
  - `ai_method.mcp.desc`: «Conecto el agente a herramientas y datos por MCP y recupero contexto con CodeGraph y Graphify.» / «I connect the agent to tools and data through MCP and retrieve context with CodeGraph and Graphify.»
  - `ai_method.skills.desc`: «Procedimientos que el agente carga solo cuando los necesita, hechos para mi stack.» / «Procedures the agent loads only when it needs them, built for my stack.»
  - `ai_method.docs.desc`: «Trabajo por fases con Superpowers: specs, planes y handoffs. Reviso código y PRs a mano.» / «I work in phases with Superpowers: specs, plans and handoffs. I review code and PRs by hand.»
  - New `ai_workflow.signature`: «la evidencia y la decisión final son mías» / «the evidence and the final call are mine».
- [ ] **Step 5: Run the checks.** `npx vitest run src/components src/i18n`. Expected: PASS.
- [ ] **Step 6: Commit** with the message «Rehace Cómo uso la IA como bloque de normas».

