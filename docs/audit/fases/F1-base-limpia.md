# F1 · Base limpia

**Skill:** `/impeccable distill` · **Rama:** `fase/f1-base-limpia` · **Depende de:** F0

## Objetivo

Quitar los restos del portfolio antiguo (el escritorio con dock, terminal y 3D) para que las fases siguientes trabajen sobre código vivo. **No debe cambiar nada visible.**

## Qué cubre

**Carpetas heredadas sin montar en `src/components/`** (11): `bento`, `boot`, `cli`, `crt`, `dock`, `section`, `sections`, `spotlight`, `theme-switcher`, `three`, `fx`.
- `fx/` solo lo importa `Footer.tsx`, que tampoco se usa.
- El único hallazgo del detector de Impeccable está en `sections/TechBento.tsx`, que es código heredado.

**Archivos y restos sueltos**
- `src/components/Footer.tsx`, sin usar.
- Las anclas vacías `#ai-ecosystem` (`Index.tsx:70`) y `#trayectoria` (`Index.tsx:81`). Antes de quitarlas, comprueba que nada enlaza a ellas.
- El icono llamado `ArrowUpRight` que en realidad pinta `ArrowRight`. El nombre tiene que coincidir con lo que dibuja.
- Uno de los dos lockfiles (`bun.lockb` o `package-lock.json`). AGENTS.md usa `npm`, así que lo lógico es quitar `bun.lockb`.
- Archivos sin referenciar en `public/`: `matchvision-mark-transparent.png` (789 KB) y `aoe-signature.png` (396 KB).
- El aviso de Vite por `__dirname` en `vite.config.ts:55`, que el cargador nativo de configuración no admite. Se cambia por `import.meta.dirname` o `fileURLToPath`.
- Los componentes shadcn de `src/components/ui/` que no se usan (se usan unos 10 de 50).
- Las claves de traducción que solo usaba el código heredado.

**Dependencias.** Hay 57 y no afectan al bundle por el tree-shaking, pero sí al mantenimiento y a la instalación.
- 5 que no se importan en ningún sitio: `@react-three/postprocessing`, `@tanstack/react-query`, `@testing-library/dom`, `date-fns`, `lenis`.
- 12 que solo importa el código heredado (three, gsap, zod…). Se confirman después de borrar las carpetas.

**Hipótesis a comprobar.** El CSS pesa 156,5 kB (27 kB gzip). Los 5 temas heredados solo suman 2,8 kB. La sospecha es que Tailwind 4 escanea las carpetas heredadas y genera sus utilidades. Mide el CSS antes y después de borrar.

**Los 5 temas heredados** que siguen en el pipeline de tokens. Revisa si alguno se usa antes de quitarlo de `src/styles/tokens/`, y regenera con `npm run tokens`.

## Archivos permitidos

`src/components/*` (solo para borrar), `src/components/ui/*`, `src/pages/Index.tsx` (solo las anclas), `src/i18n/translations.ts` (solo borrar claves), `src/styles/tokens/*`, `public/`, `package.json`, el lockfile, `vite.config.ts`.

## Fuera de alcance

Cambios de copy, de layout o de estilos visibles. Si al borrar aparece algo que se ve en pantalla, se para y se pregunta.

## Antes de empezar

- **Confirmación del dueño** para desinstalar dependencias y borrar el lockfile (CLAUDE.md lo exige para dependencias).
- Haz capturas de referencia de `/`, `/projects` y un detalle a 390 y 1440 px, para comparar al final.

## Hecho cuando

- [ ] No queda ningún import a las carpetas borradas (`npm run typecheck`).
- [ ] `npm run build`, `npm test` y `npm run lint` pasan, con los mismos avisos o menos que antes (había 10).
- [ ] Las capturas de antes y después coinciden.
- [ ] Anotado en el PR el tamaño del CSS antes y después, y si la hipótesis de Tailwind se confirma.
- [ ] `docs/CODEBASE-MAP.md` actualizado si menciona algo borrado.
