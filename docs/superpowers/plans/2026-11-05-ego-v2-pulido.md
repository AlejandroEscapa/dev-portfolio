> Histórico: este documento conserva un plan o diseño anterior. El estado y la hoja de ruta vigentes están en [docs/CODEBASE-MAP.md](../../CODEBASE-MAP.md).

# EGO v2 — Implementation Plan

**Estado de ejecución:** implementación local realizada el 5-11-2026. Resultados,
decisiones y límites en `../ego-v2-polish-progress.md`. Las listas siguientes conservan
el desglose del plan original; los medios de proyectos quedan aplazados por decisión del propietario.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dar protagonismo a Alejandro y a su trabajo mediante retrato, portadas, fichas consistentes, herramientas visuales y trayectoria editorial.
**Architecture:** Mantener React/Vite y las tres rutas. Ampliar el catálogo aprobado y reutilizar un componente multimedia en tarjetas y fichas; controlar navegación y scroll desde App. Los tokens siguen siendo la fuente de verdad.
**Tech Stack:** React 18, TypeScript, Vite 8, Tailwind 4, React Router 7, simple-icons/Lucide, sharp, Vitest y Playwright instalados.
**Spec:** `docs/superpowers/specs/2026-11-05-ego-v2-pulido.md` (leer antes de ejecutar).

## Global Constraints

- Trabajar en `redesign/ego-v2`; preservar cambios locales ajenos y no incluir carpetas de herramientas sin seguimiento.
- Publicar solo catálogo aprobado; autoría de los cinco casos confirmada por el propietario el 5-11-2026.
- Retrato adjunto autorizado para el hero; no reutilizar medios privados de otros archivos sin revisión.
- No añadir dependencias, backend, shell de escritorio, 3D ni configuración de onboarding.
- Copy público bilingüe en translations.ts; generar tokens, nunca editar generated a mano.
- No push/PR/merge/deploy sin cumplir el límite de publicación de AGENTS.md.

## Review Focus

- Historial POP y anclas deben restaurar el contexto del visitante; tarea 5.
- Falta/error de medios no debe romper el marco ni dejar una imagen rota; tarea 2.
- Texto largo ES, 320px y zoom 200% no deben recortar nombres o chips; tareas 3/4/7.
- Movimiento reducido debe dejar todo visible y estático; tarea 6.
- Datos incompletos no deben producir enlaces falsos, autoría empresarial o tecnologías inventadas; tareas 1/2/4.

## Task 1: Catálogo y contrato de contenido

**Files:** modificar `src/data/case-studies.ts`, `src/i18n/translations.ts`, `src/data/projects.test.ts`, `src/i18n/translations.test.ts`, `docs/content/ego-v2-case-audit.md`.
**Consumes:** decisiones y límites de la spec.
**Produces:** `CaseStudy` conserva campos actuales; añade `platform: "android" | "ios" | "web"`, `authorshipKey: string`, `media?: ProjectMedia`. `ProjectMedia` es unión de `{ type: "image"; src: string; altKey: string; width: number; height: number }` y `{ type: "video"; src: string; poster: string; altKey: string; width: number; height: number }`. Exportar `featuredCaseStudies` con los tres IDs fijados en spec.

- [ ] Actualizar tests: mismos cinco IDs; tres destacados exactos; plataformas fijadas; autoría resuelve en ambos idiomas; media ausente permitido; enlaces no aprobados continúan ausentes.
- [ ] Ejecutar `npm test -- src/data/projects.test.ts src/i18n/translations.test.ts`; confirmar fallo por los nuevos campos.
- [ ] Añadir contrato/copy. Mantener información previa; no convertir la confirmación de autoría en permiso para copiar cualquier medio del repositorio.
- [ ] Registrar la nueva autorización de autoría en auditoría de contenido sin borrar su historial sobre medios privados.
- [ ] Repetir tests específicos y confirmar PASS.

## Task 2: Medio compartido y fichas consistentes

**Files:** crear `src/components/ProjectMedia.tsx`, `src/components/ProjectMedia.test.tsx`; modificar `src/pages/ProjectCase.tsx`, `src/pages/ProjectsArchive.test.tsx`, `src/index.css`, traducciones.
**Consumes:** `CaseStudy`, `ProjectMedia` de tarea 1.
**Produces:** `ProjectMedia({ project }: { project: CaseStudy })`, marco 16:10 que muestra medio disponible o ilustración abstracta accesible como fallback.

- [ ] Añadir tests para imagen con dimensiones/alt, vídeo con controles/poster y sin autoplay, medio ausente y evento error que muestra fallback.
- [ ] Ejecutar test nuevo y confirmar fallo; implementar el componente mínimo con recuperación de error.
- [ ] Usarlo en las cinco fichas, conservando columnas aprobadas; colocar autoría después de descripción y antes de chips.
- [ ] Acción: `githubUrl` verificado o mailto de configuración con asunto construido mediante encodeURIComponent. Label bilingüe; nunca botón deshabilitado de demo.
- [ ] Ajustar test de caso escaso: sigue sin inventar README, pero contiene autoría y acción válida. Verificar GameVision, Casa Húmedo y ruta desconocida.
- [ ] Resolver variantes CSS anteriores: eliminar selectores duplicados o situar variantes después de estilos base; comprobar que tarjeta y detalle comparten el mismo fallback.
- [ ] Ejecutar tests del componente y `src/pages/ProjectsArchive.test.tsx`; confirmar PASS.

## Task 3: Hero, retrato y bento

**Files:** modificar `src/pages/Index.tsx`, `src/pages/Index.anchors.test.tsx`, `src/index.css`, tokens de layout/tipografía, traducciones. Crear `public/images/alejandro-hero-640.webp`, `alejandro-hero-960.webp`, `alejandro-hero-1280.webp`.
**Consumes:** retrato aprobado, featuredCaseStudies, ProjectMedia.
**Produces:** hero personal y tres destacados con plataformas y portadas.

- [ ] Optimizar imagen con sharp instalado conservando original; registrar dimensiones reales, evitar ampliaciones. No generar otra cara ni editar el retrato.
- [ ] Sustituir eslogan H1 por nombre; implementar título/presentación bilingüe exactos de spec y acciones existentes.
- [ ] Quitar átomo CSS y colocar retrato con srcset/sizes, width/height y carga inmediata. No cortar mano/cabeza ni duplicar órbitas.
- [ ] Mostrar tres destacados con bento 4/2/6 columnas, tercera tarjeta horizontal en escritorio; una columna en móvil. Reutilizar ProjectMedia y mantener enlace de tarjeta completa.
- [ ] Actualizar tests de nombre H1, tres rutas destacadas, etiquetas de plataforma y cinco casos en archivo; conservar anclas antiguas.
- [ ] Regenerar tokens con `npm run tokens`; ejecutar tests de Index y traducciones.
- [ ] Capturar antes/después a 320/390/768/1440px en ES/EN; revisar wrapping, retrato y CTAs sin overflow.

## Task 4: Herramientas, trayectoria y contacto

**Files:** modificar `src/pages/Index.tsx`, `src/index.css`, traducciones, `src/pages/Index.anchors.test.tsx`; crear SVG en `public/icons/` solo para marcas mostradas. Crear `src/data/experience.ts` únicamente al disponer de entradas aprobadas.
**Consumes:** capacidades aprobadas, iconos de simple-icons instalado, configuración de contacto.
**Produces:** sección Herramientas con iconos, estructura editorial de trayectoria y tres botones de contacto.

- [ ] Extraer los SVG de las marcas efectivamente usadas a archivos locales. Nombres visibles, SVG decorativos; no importar todo simple-icons al cliente ni fingir logos de patrones como MVVM.
- [ ] Implementar cuatro grupos de capacidades sin líneas horizontales. H2 Herramientas/Tools; medidas y espaciado de spec.
- [ ] Preparar inventario de experiencia en documento privado de revisión con organización, puesto, fechas, responsabilidades y permiso; no copiar el borrador privado a la web.
- [ ] Cuando esté aprobado, representar entradas con `<ol>` y `<article>`: fecha, puesto, organización, descripción y capacidades; sin animación horizontal del componente antiguo. Si aún falta, conservar textos aprobados y marcar esta entrega editorial pendiente en el plan.
- [ ] Email/GitHub/LinkedIn con misma altura mínima 48px; secundarios con borde y foco visible; dirección de email solo en href.
- [ ] Comprobar mailto correcto, nombres accesibles, destino de redes, recorrido de teclado y responsive; tests funcionales de enlaces y de datos aprobados cuando existan.

## Task 5: Archivo, scroll e historial

**Files:** modificar `src/pages/ProjectsArchive.tsx`, `src/App.tsx`, `src/index.css`, `tests/portfolio.spec.ts`; crear `src/components/RouteScroll.tsx`.
**Consumes:** router BrowserRouter actual y cinco casos de catálogo.
**Produces:** `RouteScroll(): JSX.Element | null`, montado dentro de BrowserRouter, y archivo con cabecera alineada.

- [ ] Añadir E2E: bajar a proyectos, abrir archivo, verificar scroll al inicio y foco en main; volver con Back restaura posición; abrir detalle y recargar conserva ruta; anclas #stack/#hero/#trayectoria llegan a su objetivo; cambiar idioma no cambia scroll.
- [ ] Ejecutar esos casos y registrar fallos actuales antes de implementar.
- [ ] Usar location.key/useNavigationType para guardar/restaurar coordenadas por entrada; PUSH/REPLACE de ruta nueva al inicio; POP restaura; hash válido tiene prioridad. Guardado acotado a la sesión de la pestaña, sin historial que crezca ilimitadamente; decidir sessionStorage solo si la recarga exige persistencia.
- [ ] Quitar smooth global para cambios de ruta; suavidad solo en anclas cuando no hay movimiento reducido. Posicionar tras render y enfocar main al entrar en otra ruta; no robar foco al alternar idioma.
- [ ] Conservar H1 Proyectos alineado con lista, retirar etiqueta superior redundante y mostrar los cinco casos.
- [ ] Ejecutar casos E2E anteriores y comprobar PASS.

## Task 6: Textura, aire y parallax

**Files:** modificar tokens de layout/colores y `src/index.css`; añadir textura ligera en `public/images/` si CSS no reproduce el acabado. Ajustar clases de Index para objetivos de movimiento.
**Consumes:** composición final de tareas 3/4.
**Produces:** ritmo compartido, fondo sobrio y dos momentos de parallax con alternativa estática.

- [ ] Aplicar 96–160px escritorio / 64–96px móvil mediante tokens fluidos; evitar huecos por min-height arbitrario. Mantener párrafos legibles y márgenes exteriores iguales.
- [ ] Textura estática muy sutil y halo localizado opcional; revisar que el fondo del retrato se integre sin un cuadrado de color distinto. No cargar fondo global 4K.
- [ ] Parallax CSS con @supports y transform, máximo 24px, en retrato y una portada. Estático por defecto y con prefers-reduced-motion o pointer:coarse; no animar foco, texto o controles.
- [ ] Añadir E2E con reducedMotion:reduce: contenido visible, animaciones opcionales desactivadas y navegación funcional. Revisar que no cambie la altura del documento ni aparezca scroll horizontal.
- [ ] Regenerar tokens y ejecutar caso reducido. Inspeccionar desktop/móvil y herramientas de rendimiento; no declarar fluidez sin observarla.

## Task 7: Revisión integrada y entrega local

**Files:** `tests/portfolio.spec.ts`, pruebas existentes afectadas, documentos de auditoría/continuidad.

- [ ] Ejecutar `npm run typecheck`, `npm run lint`, `npm test`, `npm run tokens:test`, `npm run build`, `npm run perf:budget`, `npm run test:e2e`. Investigar fallos; no modificar expectativas de privacidad para ocultarlos.
- [ ] Revisar ambas lenguas y todas las rutas a 320/390/768/1440px, zoom 200%, foco/teclado, carga lenta, fallo de medios y reducción de movimiento. Fotografías sin saltos de layout; vídeos con controles.
- [ ] Revisar HTML generado y metadatos por ruta; actualizar prueba del titular anterior y comprobar canonical/OG siguen coherentes. No cambiar dominio.
- [ ] Medir carga/medios y comparar con baseline, diferenciando laboratorio de métricas de campo. No ampliar presupuesto para hacer pasar una regresión sin justificarla.
- [ ] Revisar diff y dejar fuera configuración local y carpetas ajenas. Preparar capturas y resumen de materiales todavía pendientes.
- [ ] Entregar preview local y propuesta de audiencia/efecto de un futuro push. No crear PR, push, merge o deploy durante esta planificación.

## Dependencias y cierre

Orden: 1 → 2 → 3 → 4 → 5 → 6 → 7. Los materiales se recopilan durante las tareas 1–4.
La implementación visual puede avanzar con fallback; la entrega editorial completa exige
medios específicos, experiencia aprobada y descripción/tecnologías faltantes.
Plan revisado contra los diez puntos del propietario; las dependencias de contenido son explícitas.
Este documento no representa aprobación automática para ejecutar o publicar.
