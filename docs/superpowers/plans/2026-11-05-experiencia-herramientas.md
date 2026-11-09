> Histórico: este documento conserva un plan o diseño anterior. El estado y la hoja de ruta vigentes están en [docs/CODEBASE-MAP.md](../../CODEBASE-MAP.md).

# Experiencia y herramientas — plan de implementación

**Spec:** `docs/superpowers/specs/2026-11-05-experiencia-herramientas.md`, aprobada por el propietario.
**Objetivo:** tres tarjetas accesibles con detalle por categoría y vista cronológica completa; herramientas editoriales con iconos existentes.
**Archivos:** `src/components/Experience.tsx`, `src/components/Experience.test.tsx`, `src/components/Tools.tsx`, `src/pages/Index.tsx`, `src/index.css`, `src/i18n/translations.ts` y `tests/portfolio.spec.ts`.

- [x] Crear tests de apertura exclusiva, cierre, lista completa sin duplicados y retorno con foco conservado; registrar fallo previo.
- [x] Implementar un único catálogo de seis experiencias y categorías Desarrollo/Cocina/Logística; Logística reutiliza Creators Co. con su puesto real. La vista completa incluye las seis una vez.
- [x] Botones con `aria-expanded` y `aria-controls`, paneles identificados, teclado nativo y etiquetas ES/EN; la acción de alternar vista conserva foco.
- [x] Poner el título de Herramientas arriba y mostrar cuatro grupos sin frases, usando los iconos y nombres existentes. Cuatro/dos/una columnas según ancho, conservando espaciados exteriores.
- [x] Ejecutar pruebas unitarias, typecheck/build y pruebas de navegador para 320/390/768/1440, idioma, teclado y movimiento reducido; comprobar la vista previa local.
- [x] Mantener las rutas, cambios locales y restricciones de publicación existentes. No subir ni desplegar.

Resultado: tests de componentes en rojo antes de implementar y verdes después;
18 pruebas de navegador y presupuesto de recursos aprobados. Revisión visual móvil en preview local.
