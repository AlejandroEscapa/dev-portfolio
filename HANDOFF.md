# Handoff: ficha de proyecto, sección «Sobre el proyecto»

Rama `fase/f4-proyectos`. Fecha: 28 de noviembre de 2026.

## Hecho en esta sesión

- Párrafo introductorio (`.case-story-intro`) a ancho completo y filete superior en cada grupo.
- **Opción B** implementada (ver `docs/design/elecciones-detalles-perfil.md` para la crítica y las alternativas descartadas):
  - Etiqueta de grupo como kicker sobre el filete; contenido a todo el ancho.
  - «Qué permite»: rejilla de 3 columnas (2×2 con 4 ítems, 2 columnas en tablet, 1 en móvil).
  - «Cómo funciona»: lista de pasos; numerales 01/02/03 solo si `story.ordered` (solo `bd-peliculas`).
  - El `h4` de un detalle se omite si su título es igual al del grupo («Cómo funciona»), caso real en `copiloto-cerebro` y `ae-agent-harness`.
- Archivos: `src/components/ProjectStory.tsx`, `src/components/ProjectStory.test.tsx`, `src/styles/project-showcase.css`, `src/data/case-studies.ts`.

## Verificación

- Tests de `ProjectStory` y `ProjectCase`: 7 en verde. El subagente reportó typecheck limpio, lint sin errores nuevos, 91 tests en verde y `impeccable detect` sin hallazgos.
- Revisión visual: `bd-peliculas` en ES a ancho de escritorio. El subagente midió 6 proyectos a 1440, 768 y 320 px sin desbordamiento; no reverificado a mano.

## Pendiente / a decidir

1. `casahumedo`: el título de su detalle es «Tecnologías», igual que el grupo de debajo (mismo solape que el ya resuelto).
2. Reglas huérfanas en `src/index.css` (~308-309 y ~317-318, `.case-story-group` en grid lateral) sobrescritas en la ficha. No se borraron por haber cambios sin commitear en ese archivo.
3. Fila coja 3+2 con 5 ítems (`ae-agent-harness`, `sync-app`).
4. Falta probar foco y teclado en la sección y revisar EN a 320 px a mano.

## Fuera del commit (cambios locales previos, sin tocar)

- `src/index.css`: timeline de Experiencia (nodos, pulso del actual).
- `tests/project-showcase.spec.ts`: excepción de blend/filtro para los logos de GameVision y MatchVision.
- `.claude/launch.json` (dev en puerto 8080, cae a 8081 si está ocupado) y `.codegraph/`.

## Cómo seguir

```powershell
npm run dev
```

Ruta de prueba: `/es/projects/bd-peliculas` (3 pasos numerados) y `/es/projects/gamevision` (1 paso, 6 features).
