# Fases de la auditoría 2026

La auditoría del 26-11-2026 se ejecuta por fases. Cada fase tiene su brief y no depende de leer nada más. Así cada sesión carga solo el contexto que necesita.

- Informe completo: [../2026-11-26-auditoria-informe.md](../2026-11-26-auditoria-informe.md). Es referencia histórica y no hace falta cargarlo para trabajar una fase.
- Intención original del dueño: [../2026-11-26-intencion-auditoria.md](../2026-11-26-intencion-auditoria.md). Léela si una decisión de diseño o de tono no está clara.

## Orden

Quedan solo el [Cierre](cierre.md) y lo listado en [ROADMAP.md](../../ROADMAP.md).

## Reglas comunes

- Solo se publican hechos verificados. No se inventan métricas, cargos, clientes ni resultados.
- Las claves de traducción de EN y ES se mantienen en paralelo.
- No se instalan dependencias sin confirmación del dueño.
- Se conserva la identidad actual descrita en [DESIGN.md](../../../DESIGN.md) y las reglas de [AGENTS.md](../../../AGENTS.md).
- Verificación antes de dar algo por hecho: `npm run build`, `npm run lint`, `npm test` y, si toca UI, `npm run test:e2e`.
- Lo que aparezca fuera de alcance se anota, sin arreglarlo de paso.
