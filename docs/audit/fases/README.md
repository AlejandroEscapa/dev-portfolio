# Fases de la auditoría 2026

La auditoría del 26-11-2026 se ejecuta por fases. Cada fase tiene su brief y no depende de leer nada más. Así cada sesión carga solo el contexto que necesita.

- Informe completo: [../2026-11-26-auditoria-informe.md](../2026-11-26-auditoria-informe.md). Es referencia histórica y no hace falta cargarlo para trabajar una fase.
- Intención original del dueño: [../2026-11-26-intencion-auditoria.md](../2026-11-26-intencion-auditoria.md). Léela si una decisión de diseño o de tono no está clara.

## Orden

Quedan solo el [Cierre](cierre.md) y lo listado en [ROADMAP.md](../../ROADMAP.md).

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

F0–F7 están hechas; sus briefs se retiraron y siguen en el historial de git. F0: `og:image` = retrato; el resto de decisiones abiertas (KPIs, máster individual, caso a fondo) quedan como «no publicar». Pendiente: [Cierre](cierre.md).
