# F0 · Punto de partida

**Skill:** ninguna, es una fase de gestión · **Rama:** `codex/project-detail-showcase` → `main` · **Depende de:** nada

## Objetivo

Que todas las fases partan de la misma base en `main` y de decisiones ya cerradas, para que ninguna se quede bloqueada a mitad del trabajo.

## Qué cubre

1. **Integrar la rama actual en `main`.**
   - `codex/project-detail-showcase` va 2 commits por delante de `main`: bc53a79 (detalles como showcase de producto) y 6ae7a4c.
   - Las páginas de detalle nuevas solo existen en esta rama. Producción probablemente sirve `main`.
   - Hace falta un PR y **el OK explícito del dueño** para integrarlo (lo exige AGENTS.md, "Release boundary").
2. **Guardar la auditoría en el repo.** Ya están en `docs/audit/` el informe, la intención y estos briefs. Falta incluirlos en un commit.
3. **Cerrar las decisiones abiertas.** Se anotan aquí abajo, porque F2, F4, F5 y F7 dependen de ellas.

## Decisiones del dueño

Rellena la columna "Decisión". Mientras una esté vacía, la fase que depende de ella la trata como "no publicar".

| # | Pregunta | Opciones | Fase | Decisión |
|---|---|---|---|---|
| D2 | ¿Qué título va en el hero? | a) «Desarrollador full-stack» + línea «Sistemas, integraciones e IA aplicada» (recomendado, encaja con `voz.md`) · b) «Software Engineer» (D-001, choca con el mapa anti-inflación) | F2 | |
| D7 | ¿Digo explícitamente en contacto que busco empleo? | sí / no | F2, F5 | |
| KPI | ¿Publico «210 issues atendidos (creados o asignados)» y «44 incidencias con método documentado»? Hay que usar la redacción exacta de `kpis.md`. | ninguno / uno / los dos | F2, F7 | |
| D4 | ¿Los proyectos de máster fueron individuales? | individual / en equipo / varía por proyecto | F4 | |
| OG | ¿Qué imagen uso para `og:image`? | retrato / tarjeta tipográfica nueva / otra | F7 | |

## Fuera de alcance

Cualquier cambio de código, copy o estilos. Esta fase no toca `src/`.

## Hecho cuando

- [ ] El PR de `codex/project-detail-showcase` está integrado en `main` con OK del dueño.
- [ ] `docs/audit/` está en un commit de `main`.
- [ ] La tabla de decisiones está rellena, o las vacías están marcadas como "no publicar".
