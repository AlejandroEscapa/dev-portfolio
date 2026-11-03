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

La spec, el briefing y las decisiones expresas del propietario SIEMPRE prevalecen sobre sugerencias o reglas genéricas de las skills. No repitas decisiones visuales ya aprobadas ni cambies de dirección. Usa Ponytail full para simplificar; Impeccable dirige la evaluación visual dentro de la identidad acordada y TasteSkill aporta apoyo complementario. No dejes que TasteSkill cambie la paleta, las tres familias tipográficas ni el motion aprobado.

Estado al 3 nov 2026: base `redesign/ego-v2` en `887d153`. El propietario confirmó retirar el shell OS y el hero 3D; usar archivo `/projects` y casos `/projects/:id`; incluir GameVision, MatchVision, BD Películas, Casa Húmedo y Sync App (en desarrollo); excluir WMS, Leasba, NixNexo y métricas EGO; y conservar solo una mención genérica de experiencia sin empresa ni detalles internos. La spec y el plan reflejan estas decisiones y la auditoría documental posterior. No se ha implementado código de la web. El propietario debe revisar el plan y autorizar expresamente la implementación.

TasteSkill v2 está instalada en `.agents/skills/design-taste-frontend/` y registrada en `skills-lock.json`. El último intento de instalar Chromium de Playwright se interrumpió al 10%; comprueba si terminó posteriormente. Línea base ejecutada: `npm ci` OK (scripts postinstall de SWC/esbuild bloqueados por configuración local); `npm test` 40 archivos/165 tests OK con avisos de APIs no implementadas en jsdom; `npm run lint` 0 errores/10 warnings; `npm run build` OK; `npm run perf:budget` OK (JS principal 225,4 KiB gzip, HeroScene 281,1 KiB, CSS 24,9 KiB). `npm run test:e2e` no llegó a abrir navegador porque no existía el Chromium requerido. No presentes ese resultado como fallo funcional ni como prueba pasada.

Continúa con la auditoría de solo lectura/capturas de la versión actual, usando un navegador Chromium/Edge disponible, y revisa el plan actualizado con las decisiones de arriba. Las categorías y selección de casos ya están decididas; verifica copy, enlaces, disponibilidad de demos y derechos de los medios, omitiendo cualquier activo no verificable. Conserva todas las restricciones de privacidad del briefing: no exponer información interna de EGO ni del WMS; Sync sigue en desarrollo.

Trabaja exclusivamente en `redesign/ego-v2`. No implementes hasta que el propietario revise el plan actualizado y autorice expresamente la ejecución. No hagas merge, despliegue, automerge ni publiques información. Antes de futuros push, verifica si la rama produce una preview pública/protegida. Deja un resumen claro de verificaciones y próximos pasos.
```

> **Prioridad vigente:** dirección acordada e implementación pendiente de autorización expresa. Impeccable guía la evaluación visual; TasteSkill es complementaria. No instalar herramientas durante la revisión si no están disponibles.

> **Comprobación Vercel, 4 nov 2026:** la rama ha generado previews; el proyecto `spark-portfolio` declara autenticación SSO para despliegues salvo dominios personalizados. El despliegue de `887d153` figura BLOCKED; no se verificó su causa. La protección puede cambiar: comprobar la audiencia efectiva antes de publicar contenido y no dar por validada una preview por existir.
