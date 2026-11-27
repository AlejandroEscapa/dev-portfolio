# Relevo F4 · Proyectos (continuar en otro equipo)

Fecha: 2026-11-27. Rama: `fase/f4-proyectos` (sale de `main` en 4bc32d1, tras F3).

## Dónde estamos del plan
Auditoría 2026 por fases en serie, una rama y un PR por fase (índice: `docs/audit/fases/README.md`, roadmap: `docs/ROADMAP.md`).

| Fase | Estado |
|---|---|
| F0 punto de partida | cerrada |
| F1 base limpia | mergeada (PR #3/#4) |
| F2 posicionamiento | mergeada (PR #5) |
| F3 idioma y rutas | mergeada (PR #6) |
| **F4 proyectos** | **en curso, sin commit ni PR** (esta rama) |
| F5 home, F6 rendimiento, F7 diferenciales, cierre | pendientes |

Sesiones (Claude Code): coordinadora "Auditoría integral del portfolio" y una sesión por fase (F1, F2, F3 terminadas). Esta sesión de F4 informa a la coordinadora. El contexto de las conversaciones NO viaja entre equipos: lo que importa está en este archivo, en los briefs de `docs/audit/fases/` y en el código.

## Qué hay hecho en F4 (todo sin commitear hasta este relevo)
Decisiones del dueño aplicadas:
1. Ecosistema IA = Copiloto + AE Agent Harness (ambos en ese grupo en `/projects`).
2. Se eliminó la jerarquía lead/mid/compact: una tarjeta estándar (grupo, título, una línea, tecnologías), rejilla de 2 columnas, 1 en móvil (válido a 320 px). Las etiquetas de grupo son las de `/projects`.
3. Orden común home y archivo: GameVision, MatchVision, Sync, BD Películas, Casa Húmedo, Copiloto, AE Agent Harness (`displayOrder` al final de `src/data/case-studies.ts`).
4. Casos sin captura (Copiloto) usan `ProjectDiagram` (`src/components/ProjectDiagram.tsx`, nuevo) en el mismo marco.

Galería (visor de detalle y miniaturas):
- `shape?: "mobile"` en la variante imagen de `ProjectMedia` (types en `case-studies.ts`); marcadas las capturas de GameVision, MatchVision y Sync (no los logos). El CSS depende de `data-shape="mobile"`, no de nombres de fichero.
- Visor: imagen entera (`contain`), centrada, escenario de altura fija (~70vh, tope 40rem), controles debajo. Borde y sombra suave en las capturas móviles.
- Miniatura de archivo para `shape mobile`: `contain` con relleno. Home: `cover`; Sync usa `framing.card` (`50% 0%`) sobre `sync-panel2`.
- Visor de webs (BD Películas, Casa Húmedo): se corrigió que se recortaba por abajo (`grid-template: minmax(0,1fr)/minmax(0,1fr)` en el escenario) y se subió la altura a `clamp(24rem, 46vw, 36rem)` en `src/styles/project-showcase.css`.
- Logo de GameVision: sin el gris (filtro brightness/contrast en `src/index.css`).
- Los logos siguen siendo la primera diapositiva de las galerías de las tres apps (los tests lo esperan). Decisión pendiente del dueño: empezar por una captura en su lugar.

Tests actualizados: `ProjectsArchive.test.tsx`, `projects-mosaic.spec.ts`, `portfolio.spec.ts` (el clic de "Back restores" usa GameVision).

## Verificación hecha
typecheck OK, `npm test` 89/89, build OK, e2e completo 84/84 (antes del último ajuste de visor), después showcase+portfolio+responsive 63/63. Lint: 2 warnings previos. No hay desbordes a 320/768/1440 en ES y EN.

## Pendiente
- Feedback del dueño tras verlo en dev (`npm run dev`, puerto 8080): rutas `/#projects`, `/projects`, `/projects/gamevision`, `/projects/matchvision`, `/projects/sync-app`, `/projects/bd-peliculas`, `/projects/casahumedo` (con `/es` delante en español).
- Texto pequeño en las capturas web a 320 px: posible apertura a pantalla completa (no hecho).
- Lanzar e2e completo y `npm run build` una vez más antes del PR.
- Abrir PR de F4 a `main` solo cuando el dueño lo apruebe; cuerpo según plantilla `matt:pr`.
- Después: F5 (`docs/audit/fases/F5-home.md`).

## Reglas a mantener
No commitear `.claude/launch.json`. EN/ES sincronizados. No reintroducir el shell de escritorio. Contenido solo verificado (AGENTS.md).

## Retomar en casa
```
git fetch origin
git switch fase/f4-proyectos
npm ci
npm run dev
```
