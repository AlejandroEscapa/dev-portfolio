# Handoff

Actualizado el 15 de diciembre de 2026. Solo lo que falta o sigue vigente; lo hecho está en el código y en git.

## Alcance acordado

El dueño considera la página lista para producción. Los únicos cambios previstos son de pulido en:

- Perfil (presentación en la home).
- Proyectos y su ficha: «Sobre el proyecto», tamaño de imágenes, disposición, espaciados y detalles.

Quedan marcados, no en curso. No se abren fases nuevas ni se amplía el alcance sin que el dueño lo pida.

## Decisiones vigentes (no reabrir)

- Ecosistema IA = Copiloto + AE Agent Harness. Orden común de portada y archivo: `displayOrder` en `src/data/case-studies.ts`.
- `shape: "mobile"` en `ProjectMedia`; el CSS depende de `data-shape="mobile"`, no de nombres de fichero.
- Movimiento (aprobado el 14 y pulido el 15/12/2026): nombre que se posa, se levanta con el cursor y «papel al aire»; placa ⇄ escenario entre portada y ficha (ida y vuelta). El sobre del formulario está descartado. Detalle y reglas en `DESIGN.md` («Movimiento y accesibilidad»).
- Los logos son la primera diapositiva de las galerías de las tres apps (los tests lo esperan). Decisión abierta: empezar por una captura.

## Pendiente de pulido

1. Sin probar a mano: foco y teclado en «Sobre el proyecto», EN a 320 px y la Trayectoria a 320 px.
2. Trayectoria: la posición de los nodos usa CSS `round()` (Chrome 125, Firefox 118, Safari 15.4). Decidir si se añade fallback.
3. Texto pequeño en las capturas web a 320 px: posible apertura a pantalla completa.

Rutas de prueba: `/es/projects/bd-peliculas` y `/es/projects/gamevision`.

Reglas de edición: `AGENTS.md`. Diseño vigente: `DESIGN.md`.
