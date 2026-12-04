# Handoff: elegir y aplicar Trayectoria y Proyectos (Hoja 001)

Fecha: 04/12/2026. Punto de reanudación: el dueño elige una opción de Proyectos y otra de Trayectoria en la maqueta; después se implementan en `feat/hoja-001`.

## Ramas (no deben pisarse)

| Rama | Dónde | Último commit | Contenido |
| --- | --- | --- | --- |
| `feat/hoja-001` | worktree `../dev-portfolio-hoja-001` | `2eda183` + este handoff | Implementación de la dirección C «Hoja 001» |
| `docs/maquetas-web-completa` | checkout principal `dev-portfolio` | `ee62930` | Maquetas en `docs/maquetas/` |

Ninguna está fusionada en `main`. Ambas están subidas a origin. No fusionar ni empujar a `main` sin aprobación del dueño.

## La elección pendiente

- Maqueta: `docs/maquetas/2026-12-04-trayectoria-proyectos-maquetas.html`, en la rama de docs.
- Notas, pros y contras: `docs/maquetas/2026-12-04-trayectoria-proyectos-maquetas.md`.
- Para verla, sirve la raíz del checkout principal: configuración `maquetas` de `.claude/launch.json`, `python -m http.server 8091`. Después abre `http://localhost:8091/docs/maquetas/2026-12-04-trayectoria-proyectos-maquetas.html`. El hash `#proyectos/1/desk` cambia sección, opción y vista.
- **Proyectos** (hoy está en `src/components/ProjectWall` y la parte `.wall`/`.pieces` de `src/index.css`):
  1. Hoja de contactos — recomendada;
  2. Índice + muestra;
  3. Carril.
- **Trayectoria** (hoy está en `src/components/Experience.tsx` y `.rec` en `src/index.css`):
  1. Eje central;
  2. Registro — recomendada;
  3. Mapa de periodos.
- Todas las opciones de Proyectos comparten una placa cuadrada de papel, con la imagen contenida y un margen del 11%, para que todas las portadas salgan a la misma escala.

## Al implementar

- AGENTS.md:
  - mantener el orden del catálogo, los filtros y el foco;
  - en Experiencia: un nodo por trabajo sobre una línea vertical, con el trabajo actual destacado;
  - responsive hasta 320px y `prefers-reduced-motion`.
  Si la opción elegida cambia la regla de Experiencia, actualiza AGENTS.md y DESIGN.md.
- Al cambiar el marcado, revisa los e2e de `projects-mosaic` y `project-showcase`, y el test de Experiencia.
- Comprobaciones:
  1. `npm run lint`, `npm run typecheck` y `npm test`;
  2. `npm run build`;
  3. `npm run test:e2e` (Playwright sirve `dist/` en el puerto 4173; comprueba antes que esté libre).
- Estado verificado en `2eda183`: lint con 0 errores, 129/129 unit, 89/89 e2e.

## Otros pendientes

1. **Pedir aprobación al dueño** para dos tecnologías de «Cómo trabajo» (`src/components/Tools.tsx`) que no están verificadas en el trabajo: Jetpack Compose (columna móvil) y MCP (columna IA).
2. **Cintas de arriba y de abajo**: «Desarrollo full stack» y «Full-stack» se repiten. Proponer quitar «Full-stack».
3. **Revisión final de toda la rama** (subagent-driven-development, final review), antes de cerrarla. El ledger está en `.superpowers/sdd/2026-12-04-hoja-001/progress.md`, que Git ignora y no está en remoto. Allí se aplazaron estas menores:
   - claves i18n huérfanas;
   - `aria-label` «Links» del footer sin traducir;
   - `<time>` sin `dateTime`;
   - tolerancias e2e relajadas;
   - `waitForTimeout(300)`.
4. **URL de la credencial de BIG School**: pedírsela al dueño, nunca inventarla.
