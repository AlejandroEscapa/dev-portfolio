# Handoff: pendientes de F4

Rama `fase/f4-proyectos`. Actualizado el 29 de noviembre de 2026. Solo lo que falta; lo hecho está en el código y en el historial de git.

## Alcance acordado (29-nov-2026)

El dueño considera la página lista para producción. Los únicos cambios que contempla por ahora, a mayores, son de pulido en:

- Perfil (sección de presentación en la home).
- Proyectos y su ficha: detalles de «Sobre el proyecto», tamaño de imágenes, disposición de pantalla, espaciados y ajustes generales de detalle.

Quedan **marcados, no en curso**: no se hacen ahora. No se abren fases nuevas ni se amplía el alcance sin que el dueño lo pida. F5–F7 y Cierre siguen sin ejecutarse (ver `docs/audit/fases/README.md`).

## Pendiente / a decidir

1. `casahumedo`: el título de su detalle es «Tecnologías», igual que el grupo de debajo (mismo solape que ya se resolvió en `copiloto-cerebro` y `ae-agent-harness`).
2. Reglas huérfanas en `src/index.css` (líneas 307-308 y 316-317, `.case-story-group` en grid lateral), sobrescritas por `src/styles/project-showcase.css`. Borrarlas es un cambio aparte.
3. Fila coja 3+2 con 5 ítems en «Qué permite» (`ae-agent-harness`, `sync-app`).
4. Sin probar a mano: foco y teclado en «Sobre el proyecto», EN a 320 px, y la cronología de Experiencia a 320 px.
5. Cronología de Experiencia: la posición de los nodos usa CSS `round()` (Chrome 125, Firefox 118, Safari 15.4). Sin soporte, el nodo queda sin ajuste de píxel; decidir si se añade un fallback.
6. `tests/project-showcase.spec.ts` (líneas 27-28) exige `filter: none` y `mix-blend-mode: normal` en toda imagen de la galería, pero el logo de GameVision lleva `darken` y filtro a propósito (`src/index.css:502-504`). Ese e2e fallaría: o se exceptúa el logo en el test, o se decide otra cosa.

Ruta de prueba: `/es/projects/bd-peliculas` y `/es/projects/gamevision`. El resto del cierre de F4 está en [docs/HANDOFF-F4.md](docs/HANDOFF-F4.md).

## Cómo seguir

```powershell
npm run dev
```
