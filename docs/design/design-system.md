# Sistema de diseño EGO v2

> Documento de dirección histórica. Los tokens y el código actuales son la
> autoridad para la implementación; consulta `docs/CODEBASE-MAP.md` y el
> handoff de 2026-11-08 para el estado vigente.

## Principios

1. **Evidencia antes que adorno:** cada bloque explica una capacidad o demuestra un trabajo.
2. **Jerarquía editorial:** contraste de escala y espacio, con composición asimétrica.
3. **Consistencia:** una familia de superficies, radios, sombras, acento y movimiento.
4. **Accesibilidad:** color con contraste, foco visible, teclado, semántica y movimiento reducido.
5. **Responsive:** el contenido se reordena; no se encoge una maqueta desktop.
6. **Honestidad:** demos, capturas, diagrama, métricas y estado del producto identificados con precisión.

## Aplicación al proyecto

- Mantener React, TypeScript, Vite, Tailwind v4 y el pipeline JSON de tokens existentes mientras la auditoría no justifique un cambio.
- `src/styles/tokens/**.json` es la fuente de verdad del sistema actual; sus artefactos generados no se editan a mano.
- Inspeccionar package.json, lockfiles y scripts desde el commit base antes de ejecutar; AGENTS y README pueden tener notas obsoletas.
- Reutilizar componentes accesibles existentes cuando sigan el nuevo lenguaje. Revisar cada cambio visual en la página, no solo en una story aislada.
- Usar fuentes locales si ya existen o, de lo contrario, documentar origen, licencia, carga y fallback antes de incorporarlas.

## Validación de diseño pendiente

Contraste de estados, escalas fluidas, radios, breakpoints, recorte de imágenes, densidad de móvil, animaciones y fallback de fuentes se fijarán en prototipo. La escala y colores de estas guías no son todavía tokens implementados.
