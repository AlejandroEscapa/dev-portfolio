# Fases de la auditoría 2026

La auditoría del 26-11-2026 se ejecuta por fases. Cada fase tiene su brief y no depende de leer nada más. Así cada sesión carga solo el contexto que necesita.

- Informe completo: [../2026-11-26-auditoria-informe.md](../2026-11-26-auditoria-informe.md). Es referencia histórica y no hace falta cargarlo para trabajar una fase.
- Intención original del dueño: [../2026-11-26-intencion-auditoria.md](../2026-11-26-intencion-auditoria.md). Léela si una decisión de diseño o de tono no está clara.

## Orden

Las fases van **en serie**, porque varias tocan los mismos archivos (`translations.ts`, `Index.tsx`).

| Fase | Brief | Skill | Rama | Depende de |
|---|---|---|---|---|
| F0 | [Punto de partida](F0-punto-de-partida.md) | — | rama actual → `main` | — |
| F1 | [Base limpia](F1-base-limpia.md) | `/impeccable distill` | `fase/f1-base-limpia` | F0 |
| F2 | [Posicionamiento y copy](F2-posicionamiento.md) | `/impeccable clarify` | `fase/f2-posicionamiento` | F0 (decisiones) |
| F3 | [Idioma y rutas](F3-idioma-rutas.md) | `/impeccable harden` | `fase/f3-idioma-rutas` | F2 |
| F4 | [Proyectos](F4-proyectos.md) | `/impeccable layout` | `fase/f4-proyectos` | F2 |
| F5 | [Resto de la home](F5-home.md) | `/impeccable layout` + `harden` | `fase/f5-home` | F2 |
| F6 | [Rendimiento](F6-rendimiento.md) | `/impeccable optimize` | `fase/f6-rendimiento` | F4, F5 |
| F7 | [Diferenciales](F7-diferenciales.md) | `superpowers:brainstorming` | `fase/f7-diferenciales` | F2–F6 |
| — | [Cierre](cierre.md) | `/impeccable polish` + `audit` | `fase/cierre` | todas |

## Cómo se trabaja cada fase

1. Abre una sesión nueva (o haz `/clear`) y carga solo el brief de la fase, junto con `AGENTS.md` y `docs/CODEBASE-MAP.md`.
2. Pasa por `superpowers:brainstorming` para cerrar el alcance. El resultado es una especificación breve.
3. Escribe el plan con `superpowers:writing-plans` en `docs/superpowers/plans/`.
4. Ejecútalo con `superpowers:subagent-driven-development`, usando la skill de Impeccable que indique el brief.
5. Verifica con `superpowers:verification-before-completion`: `npm run build`, `npm test`, `npm run lint`, y una revisión en el navegador de 320 a 1440 px en ES y EN.
6. Abre un PR a `main` desde la rama de la fase. El cuerpo sigue la skill `pr`.
7. Cuando el PR se integre, marca la fase como hecha aquí y quita de [ROADMAP.md](../../ROADMAP.md) lo que ya no esté pendiente.

## Reglas comunes a todas las fases

- Solo se publican hechos verificados en ego-data. No se inventan métricas, cargos, clientes ni resultados.
- Las claves de traducción de EN y ES se mantienen en paralelo.
- No se instalan dependencias ni se toca `settings.json` sin confirmación del dueño.
- Se conserva la identidad: paleta Porcelana/Petróleo, Space Grotesk/Geist, el retrato, la aurora, la estructura editorial, el foco visible y el `mailto:` honesto.
- Nada de 3D, chatbot, terminal falsa, cursor personalizado ni volver al escritorio antiguo.
- Cada fase se ciñe a sus archivos. Lo que aparezca fuera de alcance se anota en el brief de la fase que le toca, sin arreglarlo de paso.

## Estado

| Fase | Estado |
|---|---|
| F0 | parcial: PR #3 (`codex/project-detail-showcase`) integrado en main el 27-nov; tabla de decisiones del brief sin rellenar |
| F1 | hecha (PR de limpieza integrado en main) |
| F2 | hecha (PR #5 integrado en main el 27-nov) |
| F3 | hecha (PR #6 integrado en main el 27-nov) |
| F4 | en curso (rama `fase/f4-proyectos`, sin integrar en main) |
| F5 | pendiente |
| F6 | pendiente |
| F7 | pendiente |
| Cierre | pendiente |
