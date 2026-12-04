### Task 7: Trayectoria — two equal columns

**Files:**
- Modify: `src/components/Experience.tsx`, `src/components/Experience.test.tsx`, `src/index.css`, `src/i18n/translations.ts`

- [ ] **Step 1: Rewrite `Experience.test`.**
  - `h2` `story.heading`, and no `experience.intro` text.
  - Two `h3`: `experience.development`, then `experience.previous`.
  - The first `ol` holds Creators Co., MAS Ingeniería and Leasba in that order; the second holds Udon, Pez Tomillo, Alsea and Hilton Foods.
  - Creators' `h4` contains the organisation and a `.now` element with `t("experience.now")`.
  - There are no buttons and no `hidden` attributes.
  - Development entries show their technologies, lowercased and joined with ` · `.
- [ ] **Step 2: Run it.** `npx vitest run src/components/Experience.test.tsx`. Expected: FAIL.
- [ ] **Step 3: Implement the columns** following the mockup's `.rec`.
  - The grid is two `minmax(0,1fr)` columns with `align-items:stretch`. Each column is a flex column, its `ol` uses `flex:1`, and each `li` uses `flex:1`, so both columns end level.
  - Each `li` grid is `8.5rem` time plus content; it collapses to one column at ≤560px.
  - The badge is red with white mono text, inline after the organisation.
  - Remove the accordion state and keyboard handler.
- [ ] **Step 4: Shorten the copy** in both locales:
  - `experience.creators.detail`: «Mantengo el sistema de almacén con Laravel y SQL Server y desarrollo apps para terminales Android industriales.» / «I maintain the warehouse system with Laravel and SQL Server and build apps for industrial Android handhelds.»
  - `experience.mas.detail`: «Interfaz Angular de un kiosco táctil de vending, con los contratos de API junto a backend.» / «Angular interface for a touchscreen vending kiosk, with API contracts agreed with backend.»
  - `experience.leasba.detail`: «Facturación y flujos de negocio en Business Central con AL, e integraciones en Java.» / «Invoicing and business flows in Business Central with AL, plus Java integrations.»
  - `experience.udon.detail`: «En León, mientras terminaba el máster.» / «In León, while finishing my master's.»
  - `experience.pez.detail`: «En Málaga, mientras cursaba el máster.» / «In Málaga, while studying for my master's.»
  - `experience.alsea.detail`: «A tiempo parcial en León.» / «Part-time in León.»
  - `experience.hilton.detail`: «Mi primer trabajo, en un almacén de Zaandam (Países Bajos).» / «My first job, in a warehouse in Zaandam (Netherlands).»
  - New `experience.now`: «ahora» / «now».
- [ ] **Step 5: Run the checks.** `npx vitest run src/components src/i18n`. Expected: PASS.
- [ ] **Step 6: Commit** with the message «Pasa la trayectoria a dos columnas iguales».

