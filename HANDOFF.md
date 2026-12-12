# Handoff: estado tras F7

Actualizado el 29 de noviembre de 2026. Solo lo que falta; lo hecho está en el código y en el historial de git. Trabajo siguiente: solo el Cierre (`docs/audit/fases/README.md`, `docs/ROADMAP.md`).

## Alcance acordado

El dueño considera la página lista para producción. Los únicos cambios que contempla por ahora, a mayores, son de pulido en:

- Perfil (sección de presentación en la home).
- Proyectos y su ficha: detalles de «Sobre el proyecto», tamaño de imágenes, disposición de pantalla, espaciados y ajustes generales de detalle.

Quedan **marcados, no en curso**. No se abren fases nuevas ni se amplía el alcance sin que el dueño lo pida.

## Decisiones vigentes (no reabrir)

- Ecosistema IA = Copiloto + AE Agent Harness. Orden común home y archivo: `displayOrder` en `src/data/case-studies.ts`.
- Portada: catálogo en capítulos (móvil, personales, IA) con filas horizontales; el archivo mantiene filas detalladas. Casos sin captura usan `ProjectDiagram`. Maquetas en `docs/maquetas/`.
- `shape: "mobile"` en `ProjectMedia`; el CSS depende de `data-shape="mobile"`, no de nombres de fichero.
- Los logos siguen siendo la primera diapositiva de las galerías de las tres apps (los tests lo esperan). Decisión abierta: empezar por una captura.

## Pendiente de pulido

1. Sin probar a mano: foco y teclado en «Sobre el proyecto», EN a 320 px, y la cronología de Experiencia a 320 px.
2. Cronología de Experiencia: la posición de los nodos usa CSS `round()` (Chrome 125, Firefox 118, Safari 15.4). Sin soporte, el nodo queda sin ajuste de píxel; decidir si se añade un fallback.
3. Texto pequeño en las capturas web a 320 px: posible apertura a pantalla completa.

Ruta de prueba: `/es/projects/bd-peliculas` y `/es/projects/gamevision`.

## Reglas a mantener

Escritorio (desde 1025 px) al zoom del 90 % de Chrome: `zoom: .9` en `html` y unidades de pantalla solo con `--vw`/`--vh`/`--svh` (DESIGN.md, «Escala de escritorio»); no revertir al proponer o aplicar mejoras. No commitear `.claude/launch.json`. EN/ES sincronizados. No reintroducir el shell de escritorio. Contenido solo verificado (`AGENTS.md`).

## Cómo seguir

```powershell
npm run dev
```
