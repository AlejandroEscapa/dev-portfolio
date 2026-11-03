# EGO v2: handoff de repositorio y estado

> **Histórico:** este handoff refleja un momento anterior. Para el estado y decisiones vigentes, consultar `ego-v2-home-handoff.md`, la spec y el plan actuales. La dirección está acordada; la implementación requiere autorización expresa posterior del propietario. Las afirmaciones inferiores sobre ausencia de plan o selección pendiente son históricas.

## Fuente de verdad

Este handoff y sus guías viven en `AlejandroEscapa/dev-portfolio`, rama `redesign/ego-v2`. No dependen del PC ni de archivos locales.

- Repositorio privado de portfolio: `AlejandroEscapa/dev-portfolio`.
- Base: `main` en `1d2a38cd56dd8089412b0d0a7e35c3a6859d4ef6`.
- Repositorio privado EGO: `AlejandroEscapa/ego-data`, default `master`. Fuente de hechos internos, no se replica íntegramente aquí.
- README indica que Vercel despliega automáticamente `main`. No se verificó la consola ni el comportamiento de previews.
- Búsqueda de ramas antes de iniciar: no se encontró `redesign/ego-v2`; fue creada desde la base anterior.
- No había entornos Codex Cloud guardados en la cuenta consultada el 30-10-2026. No hay tarea Cloud en ejecución.

## Índice

- Especificación y alcance: `docs/superpowers/specs/2026-10-30-ego-v2-design.md`.
- Dirección visual: `docs/design/visual-direction.md`.
- Tipografía: `docs/design/typography.md`.
- Color y ratios: `docs/design/colors.md`.
- Hero: `docs/design/hero.md`.
- Tarjetas y proyectos: `docs/design/project-cards.md`.
- Motion: `docs/design/motion.md`.
- Reglas del sistema visual: `docs/design/design-system.md`.
- Extracto profesional publicable: `docs/content/professional-profile.md`.
- Instrucciones futuras de agentes: sección «EGO v2» en `AGENTS.md`.

## Orden de trabajo y puertas

1. Revisar y aprobar explícitamente la especificación y el perfil publicable.
2. Inspeccionar el estado real del código en la base de esta rama, revalidar la auditoría anterior, rutas, stack, medios, SEO, accesibilidad y automatismos de Vercel.
3. Después de aprobación, crear el plan técnico Superpowers en `docs/superpowers/plans/`.
4. Preparar un entorno Codex Cloud que tenga acceso al repo, Node/npm y dependencias necesarias. Confirmar el ref exacto `redesign/ego-v2`.
5. Antes de implementar, comprobar qué despliega un push de rama y quién puede acceder a la preview. Mantenerla apagada si supone publicación no aprobada.
6. Implementar exclusivamente en `redesign/ego-v2`, con revisiones y capturas. No fusionar, desplegar a producción ni activar automerge.

## Limitaciones y datos pendientes

- Esta rama contiene documentación; no incluye implementación ni plan porque el flujo exige aprobar el diseño antes de escribir el plan.
- Sin acceso comprobado a Vercel Settings no se puede afirmar que los previews de rama estén desactivados o sean privados.
- El borrador previo estaba en un directorio distinto del actual y fue accesible; su contenido se consolidó aquí. El inventario de esa sesión local no es necesario para usar este handoff.
- Selección final de casos, copy ES/EN, enlaces, medios y permisos requiere revisión del propietario.
