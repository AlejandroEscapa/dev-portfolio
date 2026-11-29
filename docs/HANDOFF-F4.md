# Relevo F4 · Proyectos

Rama: `fase/f4-proyectos` (sale de `main` tras F3). Auditoría 2026 por fases en serie, una rama y un PR por fase (índice: `docs/audit/fases/README.md`, roadmap: `docs/ROADMAP.md`). El contexto de las conversaciones no viaja entre equipos: lo que importa está en este archivo, en `HANDOFF.md`, en los briefs de `docs/audit/fases/` y en el código.

## Decisiones del dueño vigentes (no reabrir)
- Ecosistema IA = Copiloto + AE Agent Harness.
- Tarjeta estándar única (sin jerarquía lead/mid/compact), 2 columnas, 1 en móvil. Orden común home y archivo: `displayOrder` en `src/data/case-studies.ts`.
- Casos sin captura usan `ProjectDiagram`.
- `shape: "mobile"` en `ProjectMedia`; el CSS depende de `data-shape="mobile"`, no de nombres de fichero.
- Los logos siguen siendo la primera diapositiva de las galerías de las tres apps (los tests lo esperan). Decisión abierta: empezar por una captura en su lugar.

## Pendiente
- Feedback del dueño tras verlo en dev (`npm run dev`): `/#projects`, `/projects`, `/projects/<id>` y sus equivalentes con `/es` delante.
- Texto pequeño en las capturas web a 320 px: posible apertura a pantalla completa (no hecho).
- Pendientes de detalle de ficha y Experiencia: ver `HANDOFF.md`.
- Antes del PR: e2e completo (`npm run test:e2e`) y `npm run build`.
- Abrir PR de F4 a `main` solo cuando el dueño lo apruebe; cuerpo según plantilla `matt:pr`, en castellano. Confirmar antes de integrar.
- Después: F5 (`docs/audit/fases/F5-home.md`).

## Reglas a mantener
No commitear `.claude/launch.json`. EN/ES sincronizados. No reintroducir el shell de escritorio. Contenido solo verificado (`AGENTS.md`).

## Retomar en casa
```
git fetch origin
git switch fase/f4-proyectos
npm ci
npm run dev
```
