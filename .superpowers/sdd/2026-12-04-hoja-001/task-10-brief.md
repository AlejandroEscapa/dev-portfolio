### Task 10: E2E, docs and verification

**Files:**
- Modify: `tests/portfolio.spec.ts`, `tests/responsive.spec.ts`, `tests/desktop-scale.spec.ts`, `tests/projects-mosaic.spec.ts`, `tests/certifications-carousel.spec.ts`
- Modify: `AGENTS.md`, `DESIGN.md`, `docs/CODEBASE-MAP.md`

- [ ] **Step 1: Bring the e2e suite up to date with the spec.**
  - Delete the tests for removed features:
    - the signature hero composition;
    - the AI section links;
    - the experience accordions;
    - any remaining aurora or tools-gallery assertions.
  - Keep every route, metadata, history, 404, language, keyboard-skip, 320px and reduced-motion test.
  - Add one test that:
    - the cinta `.run` has `animation-name: none` under reduced motion;
    - on `/es` at 1440px the four `#stack` cells share the same height (±1px);
    - the two trayectoria columns end at the same `bottom` (±1px).
- [ ] **Step 2: Run the suites.** `npm test && npm run lint && npm run build && npm run perf:budget && npm run test:e2e`. Expected: all pass.

  The e2e config starts its own server; if it uses port 8080, run it with `PORT=8081` or the config's port variable so it never touches `main`.
- [ ] **Step 3: Update the docs.**
  - `AGENTS.md`:
    - Replace «Only the green editorial design (audit phases F1–F4) is valid» and the Experience, archive and Aurora paragraphs with the Hoja 001 rules from the spec.
    - Keep the `do not reintroduce the desktop-shell` rule.
  - `DESIGN.md`: the new palette, fonts and components.
  - `CODEBASE-MAP.md`: the route table and the responsibilities list.
- [ ] **Step 4: Verify visually** on the dev server at port 8081.
  - Check 1440, 390 and 320px and reduced motion, against `#c/portada` in the mockup.
  - Take a screenshot of the hero, Cómo trabajo, Trayectoria and the footer.
- [ ] **Step 5: Commit** with the message «Actualiza e2e y documentación para Hoja 001».
- [ ] **Step 6: Report to the owner.**
  - List what changed and the test results.
  - Remind them that the BIG School credential URL is still missing.
  - Ask how to integrate: keep the branch, open a PR or merge. Never merge or push without that answer.
