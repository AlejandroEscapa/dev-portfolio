### Task 8: Formación, Certificaciones and Hablemos

**Files:**
- Modify: `src/components/Education.tsx`, `src/components/Education.test.tsx`, `src/pages/Index.tsx` (contact), `src/index.css`, `src/i18n/translations.ts`

- [ ] **Step 1: Update `Education.test`.**
  - Two `h2` in order: `education.training`, then `education.certifications`.
  - The degrees are Tokio School first, then IES San Andrés.
  - The credentials are, in order, elev8, big, scrum, ibm. Each `credential.<id>.date` stays.
  - elev8, scrum and ibm render `a` with `href` equal to the URLs already in `Education.tsx`, `target="_blank"` and an accessible name containing `credential.view`.
  - big renders the existing unavailable `span` with role `note`.
- [ ] **Step 2: Extend `Index.anchors.test` for the contact form.** The submit button's text is `contact.form_action`, the `textarea` has `rows=3`, and `contact.note` is visible.
- [ ] **Step 3: Run the tests.** `npx vitest run src/components/Education.test.tsx src/pages/Index.anchors.test.tsx`. Expected: FAIL.
- [ ] **Step 4: Implement the sections.**
  - Education: degrees in 2 columns; certifications in 4 bordered stubs (2 at ≤1024px, 1 at ≤560px) with a grayscale 40px logo and the link pinned to the bottom.
  - Contact: two columns. The left holds `h2` `home.contact_heading`, the invitation and the email. The right holds the paper form: email, a 3-row message without the auto-grow handler, the red button with `contact.form_action`, and the visible `contact.note`.
- [ ] **Step 5: Update the keys** in both locales:
  - New `education.training`: «Formación» / «Education».
  - `contact.form_action`: «Contáctame» / «Contact me».
  - `home.contact_heading` must be «Hablemos» / «Let's talk»; change it only if it differs.
- [ ] **Step 6: Run the checks.** `npx vitest run src/components src/pages src/i18n`. Expected: PASS.
- [ ] **Step 7: Commit** with the message «Separa Formación y Certificaciones y ajusta el contacto».

