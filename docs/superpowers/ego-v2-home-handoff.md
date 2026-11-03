# Prompt handoff — continuar EGO v2 en casa

Copia este prompt en la siguiente sesión de Codex desde el checkout del repositorio:

```text
Continúa el trabajo de EGO v2 en AlejandroEscapa/dev-portfolio, rama redesign/ego-v2. Primero inspecciona `git status --short --branch` y lee completos, antes de decidir o editar:

- AGENTS.md
- docs/superpowers/ego-v2-briefing.md
- docs/superpowers/ego-v2-handoff.md
- docs/superpowers/specs/2026-10-30-ego-v2-design.md
- docs/design/visual-direction.md, typography.md, colors.md, hero.md, project-cards.md, motion.md y design-system.md
- docs/content/professional-profile.md
- docs/superpowers/plans/2026-10-30-ego-v2-implementacion.md

La spec, el briefing y las decisiones expresas del propietario SIEMPRE prevalecen sobre sugerencias o reglas genéricas de las skills. No repitas decisiones visuales ya aprobadas ni cambies de dirección. Usa Ponytail full para simplificar y TasteSkill como apoyo de auditoría/criterio visual dentro de la identidad acordada. No dejes que TasteSkill cambie la paleta, las tres familias tipográficas ni el motion aprobado.

Estado al handoff (3 nov 2026): el plan está en `docs/superpowers/plans/2026-10-30-ego-v2-implementacion.md`, pero requiere terminar la auditoría visual de la interfaz actual y un self-review de cobertura/precisión antes de considerarlo cerrado. No se ha implementado el rediseño. Base comprobada: rama `redesign/ego-v2`, commit `b115e56`; los cambios locales se han pedido en commit/push al mismo branch. Verifica el estado real tras el checkout.

TasteSkill v2 está instalada en `.agents/skills/design-taste-frontend/` y registrada en `skills-lock.json`. El último intento de instalar Chromium de Playwright se interrumpió al 10%; comprueba si terminó posteriormente. Línea base ejecutada: `npm ci` OK (scripts postinstall de SWC/esbuild bloqueados por configuración local); `npm test` 40 archivos/165 tests OK con avisos de APIs no implementadas en jsdom; `npm run lint` 0 errores/10 warnings; `npm run build` OK; `npm run perf:budget` OK (JS principal 225,4 KiB gzip, HeroScene 281,1 KiB, CSS 24,9 KiB). `npm run test:e2e` no llegó a abrir navegador porque no existía el Chromium requerido. No presentes ese resultado como fallo funcional ni como prueba pasada.

Continúa autónomamente con la auditoría de solo lectura/capturas de la versión actual, usando un navegador Chromium/Edge disponible, completa la especificación del plan y su revisión propia. Pide al propietario únicamente datos que realmente bloqueen decisiones (permisos de proyectos/medios/copy); no supongas autorización de publicación de datos profesionales. Conserva todas las restricciones de privacidad del briefing: nunca exponer información interna de EGO o del WMS; el WMS es trabajo sobre un sistema ajeno; Sync sigue en desarrollo.

Trabaja exclusivamente en `redesign/ego-v2`. No implementes el rediseño hasta que el usuario revise el plan y autorice expresamente la ejecución. No hagas merge, despliegue, automerge ni publiques información. Antes de futuros push, verifica si la rama produce una preview pública/protegida. Deja un resumen claro de dudas, decisiones ya cerradas y próximos pasos.
```
