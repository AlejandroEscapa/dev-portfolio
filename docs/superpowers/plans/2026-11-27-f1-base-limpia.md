# F1 · Base limpia Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Quitar del repo todo el código, dependencias y recursos del portfolio antiguo sin cambiar nada visible.

**Architecture:** Borrado guiado por alcanzabilidad de imports desde `src/main.tsx` + `vite.config.ts` + tests vivos. Se mide el CSS y se capturan pantallas antes/después. **No se hace commit, push ni PR sin que el dueño lo pida**: todo queda en el working tree de `fase/f1-base-limpia`.

**Tech Stack:** React 18, TS 5.8, Vite 8, Tailwind 4, Vitest 5, npm.

**Spec:** `docs/audit/fases/F1-base-limpia.md` + decisiones del dueño en esta sesión: alcance "todo lo huérfano", desinstalar 52 deps + 2 dev, borrar `bun.lockb` y los 4 temas no por defecto.

## Global Constraints

- No cambia nada visible; si aparece algo visible al borrar, parar y preguntar.
- Mantener ES/EN en paralelo en `translations.ts`.
- No ejecutar `npm run onboard`. No reintroducir el escritorio antiguo.
- Conservar `@testing-library/dom` (peer de `@testing-library/react`).
- Conservar `#ai-ecosystem` (lo usan `ProjectCase.tsx:21` y `ProjectsArchive.tsx:21`); solo se quita `#trayectoria`.
- No editar `src/styles/generated/*` a mano: `npm run tokens`.
- Línea base: build OK, CSS `dist/assets/index-*.css` = 156 510 B (27,08 kB gzip), lint 10 avisos, tests 168 en 44 ficheros.

## Review Focus

- Un import dinámico o `vi.mock` apuntando a un fichero borrado: `npm run typecheck` + `npm test` lo cazan.
- Un test vivo (Index, ProjectCase, Archive, Nav…) no debe desaparecer junto al código muerto.
- `npm uninstall` altera `package-lock.json` más de lo esperado: react, react-router-dom, lucide-react y vite mantienen versión.
- `tokens.css` pierde el tema por defecto al quitar temas: `:root` debe seguir generándose (indigo).
- `scripts/` (p. ej. `check-bundle-budget`) referencian chunks o paquetes borrados: ejecutar `npm run perf:budget`.

---

### Task 1: Línea base visual

- [ ] Servir el `dist` actual (`npm run preview`) y capturar con Playwright (ya instalado) `/`, `/projects` y `/projects/casahumedo` a 390 y 1440 px, ES, página completa, `reducedMotion: 'reduce'`. Guardar en `<scratchpad>/shots/before/`.
- [ ] El CSS base ya está copiado en `<scratchpad>/dist-before`. Expected: 156 510 B.

### Task 2: Borrar carpetas heredadas, Footer y huérfanos de src

**Files:** Delete: `src/components/{bento,boot,cli,crt,dock,section,sections,spotlight,theme-switcher,three,fx}/`, `Footer.tsx`, `NavLink.tsx`, `brand-icons.tsx`, `background/ImageBackground.tsx`, `src/components/ui/` entero, y lo inalcanzable de `src/lib`, `src/hooks`, `src/data` (con sus `.test`).

- [ ] Calcular huérfanos con `<scratchpad>/reach.mjs` desde `src/main.tsx`, `vite.config.ts` y los tests vivos (`src/components/*.test.tsx` que no estén en carpetas borradas, `src/pages/*.test.tsx`, `src/i18n/*.test.ts`, `src/test/*.test.ts`, `src/scripts/*.test.ts`, `contact-mailto.test.ts`, `route-metadata.test.ts`). Excluir `src/styles/generated/*`, `src/test/setup.ts`, `src/vite-env.d.ts`, `src/index.css`.
- [ ] Para cada candidato en `lib/hooks/data`, `grep` en `src/`, `scripts/`, `tests/` por referencias vivas. En `src/test/hooks.test.ts`, `example.test.ts`, `config.test.ts`: conservar lo que cubra código vivo y recortar lo demás.
- [ ] `git rm -r` de la lista; repetir el cálculo hasta que no aparezcan huérfanos nuevos.
- [ ] Run: `npm run typecheck` → sin errores. Run: `npm test` → pasa.

### Task 3: Restos en Index, vite.config y public

**Files:** Modify: `src/pages/Index.tsx`, `src/pages/Index.anchors.test.tsx`, `vite.config.ts`. Delete: `public/images/aoe-signature.png`, `public/images/projects/matchvision-mark-transparent.png`.

- [ ] `Index.tsx`: sustituir el uso de la función local `ArrowUpRight` por `<ArrowRight aria-hidden="true" className="card-arrow" size={18} />` y borrar la función; quitar `<span id="trayectoria" />`; conservar `#ai-ecosystem`.
- [ ] `Index.anchors.test.tsx`: quitar la aserción de `#trayectoria`.
- [ ] `vite.config.ts`: `__dirname` → `import.meta.dirname` (3 usos); quitar `@tanstack/react-query` y `@tanstack/query-core` de `resolve.dedupe`.
- [ ] Borrar las dos imágenes (sin referencias, confirmado con grep); comprobar `src/scripts/public-assets.test.ts`.
- [ ] Run: `npm run build` → sin aviso de `__dirname`.

### Task 4: Temas heredados y lockfile

**Files:** Modify: `src/styles/tokens/tokens.index.json`, `src/scripts/token-contrast.test.ts`, `src/scripts/build-tokens.test.ts` (solo si lee ficheros reales). Delete: `themes/{catppuccin,dracula,tokyo-night,amber}.json`, `bun.lockb`.

- [ ] Quitar las 4 entradas de `tokens.index.json`; conservar `themes/indigo.json`.
- [ ] `token-contrast.test.ts`: lista esperada de temas → `["indigo"]`.
- [ ] Run: `npm run tokens` → `themes: indigo=99`; el diff de `src/styles/generated` solo elimina bloques `[data-theme=…]`. Run: `npm run tokens:test` → pasa.
- [ ] `git rm bun.lockb`.

### Task 5: Claves de traducción huérfanas

**Files:** Modify: `src/i18n/translations.ts` (solo borrar claves, ES y EN a la vez).

- [ ] Una clave es huérfana si ni su literal ni un prefijo dinámico (`nameKey`, `mediaNoteKey`, plantillas `t(\`x.${…}\`)`, `src/data/case-studies.ts`, `case-story-translations.ts`) aparecen en `src/` fuera de `translations.ts`. Ante la duda, conservar.
- [ ] Run: `npm test -- src/i18n` → pasa (paridad ES/EN).

### Task 6: Desinstalar dependencias (autorizado por el dueño)

**Files:** Modify: `package.json`, `package-lock.json`.

- [ ] `npm uninstall` de todo `dependencies` salvo `react react-dom react-router-dom lucide-react @testing-library/dom` (52), y `npm uninstall -D @gltf-transform/cli @types/three`.
- [ ] Run: `npm ls --depth=0` → solo las esperadas; react, react-router-dom, lucide-react y vite sin cambio de versión.
- [ ] Run: `npm run typecheck && npm run build && npm test && npm run lint && npm run perf:budget`. Expected: todo pasa, lint ≤ 10 avisos.

### Task 7: Medir CSS y comparar capturas

- [ ] Medir `dist/assets/index-*.css` (bytes y gzip) frente a 156 510 B / 27,08 kB; anotar si la hipótesis de Tailwind 4 se confirma. Si no baja, identificar qué pesa y anotarlo sin cambiarlo.
- [ ] Repetir las capturas de Task 1 en `after/` y compararlas (diff de PNG con script en scratchpad, sin instalar nada en el repo). Expected: sin diferencias.

### Task 8: Documentación

**Files:** Modify: `docs/CODEBASE-MAP.md`, `docs/audit/fases/README.md` (estado F1).

- [ ] Quitar de `CODEBASE-MAP.md` la línea de componentes heredados y toda mención a lo borrado; anotar que ya no existen `ui/` shadcn ni los temas alternativos.
- [ ] `grep` de los nombres borrados en `docs/` (excluyendo el histórico de `docs/audit`) → sin menciones vivas.
