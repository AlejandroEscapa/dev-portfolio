# Handoff: estado tras F4

Actualizado el 29 de noviembre de 2026. Solo lo que falta; lo hecho está en el código y en el historial de git. Trabajo siguiente: fases F5–F7 y Cierre (`docs/audit/fases/README.md`, `docs/ROADMAP.md`).

## Alcance acordado

El dueño considera la página lista para producción. Los únicos cambios que contempla por ahora, a mayores, son de pulido en:

- Perfil (sección de presentación en la home).
- Proyectos y su ficha: detalles de «Sobre el proyecto», tamaño de imágenes, disposición de pantalla, espaciados y ajustes generales de detalle.

Quedan **marcados, no en curso**. No se abren fases nuevas ni se amplía el alcance sin que el dueño lo pida.

## Decisiones vigentes (no reabrir)

- Ecosistema IA = Copiloto + AE Agent Harness. Orden común home y archivo: `displayOrder` en `src/data/case-studies.ts`.
- Tarjeta estándar única, 2 columnas, 1 en móvil. Casos sin captura usan `ProjectDiagram`.
- `shape: "mobile"` en `ProjectMedia`; el CSS depende de `data-shape="mobile"`, no de nombres de fichero.
- Los logos siguen siendo la primera diapositiva de las galerías de las tres apps (los tests lo esperan). Decisión abierta: empezar por una captura.

## Pendiente de pulido

1. `casahumedo`: el título de su detalle es «Tecnologías», igual que el grupo de debajo (mismo solape que ya se resolvió en `copiloto-cerebro` y `ae-agent-harness`).
2. Reglas huérfanas en `src/index.css` (`.case-story-group` en grid lateral), sobrescritas por `src/styles/project-showcase.css`. Borrarlas es un cambio aparte.
3. Fila coja 3+2 con 5 ítems en «Qué permite» (`ae-agent-harness`, `sync-app`).
4. Sin probar a mano: foco y teclado en «Sobre el proyecto», EN a 320 px, y la cronología de Experiencia a 320 px.
5. Cronología de Experiencia: la posición de los nodos usa CSS `round()` (Chrome 125, Firefox 118, Safari 15.4). Sin soporte, el nodo queda sin ajuste de píxel; decidir si se añade un fallback.
6. Texto pequeño en las capturas web a 320 px: posible apertura a pantalla completa.

Ruta de prueba: `/es/projects/bd-peliculas` y `/es/projects/gamevision`.

## Reglas a mantener

No commitear `.claude/launch.json`. EN/ES sincronizados. No reintroducir el shell de escritorio. Contenido solo verificado (`AGENTS.md`).

## Cómo seguir

```powershell
npm run dev
```
