# Encuadre editorial móvil y actualización de pruebas — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Corregir las tres pruebas desfasadas y mostrar capturas móviles con encuadres editoriales por imagen y contexto.

**Architecture:** Extender los datos de imagen y reutilizar ProjectMedia y su prop preview. CSS realiza el recorte y la escala; no hay función TS de geometría, estado nuevo ni listener de scroll.

**Tech Stack:** React 18, TypeScript, CSS existente, Vitest, Testing Library y Playwright instalados.

**Spec:** [Diseño acordado](../specs/2026-11-13-mobile-media-framing-design.md).

## Global Constraints

- Trabajar en `redesign/ego-v2`; comprobar estado y respetar cambios concurrentes.
- No hay zoom interactivo, arrastre ni animación ligada al scroll.
- Sin dependencias nuevas, alteración de originales ni cambios del presupuesto JS.
- Conservar accesibilidad, textos ES/EN, controles de vídeo y fallback de carga.
- El plan no autoriza commit, push, merge ni despliegue; esas acciones se acuerdan al finalizar.

## Review Focus

1. Imagen sin configuración: conserva presentación y fallback (tarea 2).
2. Cambio de diapositiva: utiliza el encuadre del nuevo medio (tarea 2).
3. Diferencias de forma entre tarjeta horizontal y detalle: no deformar ni ocultar contenido esencial (tarea 3).
4. Vídeo, poster y caso sin medio: siguen funcionando sin estilos de imagen heredados (tarea 2).
5. 320 px y texto localizado: no hay desbordamiento ni saltos de navegación (tarea 3).

## Archivos y responsabilidades

- `src/data/case-studies.ts`: tipo ImageFraming y configuración de las nueve imágenes móviles.
- `src/components/ProjectMedia.tsx`: seleccionar contexto y aplicar estilos solo a imágenes configuradas.
- `src/index.css`: reglas acotadas del encuadre sin sustituir reglas generales de web/vídeo.
- `src/components/ProjectMedia.test.tsx`: añadir o extender pruebas del componente.
- `src/components/Experience.test.tsx`: expectativas del acordeón.
- `src/pages/ProjectsArchive.test.tsx`: contrato actualizado de ficha/galería.
- `tests/project-gallery.spec.ts`: extender navegación y cambio de imagen.
- `docs/design/project-cards.md`, `docs/CODEBASE-MAP.md`: documentar formato y tabla final de encuadres.
- Revisar llamadores `Index.tsx`, `ProjectsArchive.tsx`, `ProjectGallery.tsx`: ya usan preview para tarjetas y lo omiten para detalles; modificarlos solo si la comprobación contradice esto.

### Tarea 1: Restablecer las pruebas del comportamiento aprobado

**Interfaces:** Se conserva la API de Experience, ProjectCase y ProjectGallery.

- [x] Ejecutar `npx vitest run src/components/Experience.test.tsx src/pages/ProjectsArchive.test.tsx`; confirmar los tres fallos identificados.
- [x] Experience: esperar Desarrollo abierto y MAS Ingeniería visible inicialmente; abrir Logística y comprobar cierre de Desarrollo, aparición de Hilton Foods y cierre posterior de Logística. Al volver de cronología, verificar Desarrollo abierto y foco en el botón de alternancia.
- [x] Ficha por ID: sustituir la expectativa del texto README retirado por heading GameVision, enlace correcto de repositorio y primera imagen `/images/projects/gamevision-search.webp`.
- [x] Galería: esperar tres botones Go to slide, navegar con Next y comprobar búsqueda → detalle → noticias; Previous desactivado al inicio y Next al final. No rebajar la prueba a contar imágenes únicamente.
- [x] Ejecutar el comando inicial y esperar todas las pruebas de ambos archivos correctas.

Resultado fase 1 (13/11/2026): reproducidos 3 fallos y 7 aciertos antes de editar; después, 10/10 pruebas correctas en ambos archivos. Solo se modificaron pruebas. Dev iniciado en http://localhost:8080/ y abierto en el navegador. Fases 2 y 3 pendientes.

### Tarea 2: Contrato mínimo de encuadre por imagen

**Interfaces:** Exportar `ImageFraming = { fit: "contain" | "cover"; position: string; zoom: number }` desde case-studies. Solo la variante image de ProjectMedia recibe `framing?: { card?: ImageFraming; detail?: ImageFraming }`. La firma del componente permanece igual.

- [x] Leer todos los usos de ProjectMedia y los tests existentes antes de editar.
- [x] Probar un medio sintético con card cover/50% 20%/1.25 y detail contain/50% 0%/1.05: con preview se aplican los valores card; sin preview los detail. Probar también ausencia de framing o del contexto seleccionado: no añadir estilos que cambien el comportamiento previo.
- [x] Probar rerender con otra imagen y otro framing: cambia src y encuadre, sin arrastrar valores anteriores. Probar error de carga y fallback. Probar vídeo y preview de vídeo: conservan controles/poster y no reciben encuadre de imagen.
- [x] Ejecutar `npx vitest run src/components/ProjectMedia.test.tsx`; observar fallos nuevos antes de implementar.
- [x] Aplicar estilos únicamente cuando existe el encuadre seleccionado. Usar objectFit, objectPosition, transform scale y transformOrigin (mismo position). Conservar tamaño, alt, lazy loading, onError y wrapper overflow hidden. Una variable o selección inline basta; no crear helper/export de geometría ni nuevo componente.
- [x] Pasar las pruebas anteriores. La comprobación integrada con datos definitivos queda para tarea 3, cuando existan encuadres calibrados.

Resultado fase 2 (13/11/2026): dos pruebas nuevas fallaron antes de implementar; después pasaron 16/16 pruebas relevantes y typecheck. Configuración limitada a imágenes y estilos inline opcionales; no se requieren nuevas reglas CSS. No se han asignado valores a capturas reales.

### Tarea 3: Calibración editorial y comprobación visual

**Interfaces:** Consumir ImageFraming y la selección preview de tarea 2; ninguna API nueva.

- [ ] Inspeccionar originales y render actual de las nueve imágenes. Usar capturas existentes; no instalar herramientas ni publicar recursos adicionales.
- [ ] Calibrar primero portada/archivo: comenzar con contain/50% 0%/1 y aumentar escala en pasos pequeños hasta dar protagonismo al bloque elegido sin cortar logos o encabezados importantes. Si cover ya corta demasiado, mantener contain. No adoptar automáticamente los valores de una imagen para otra.
- [ ] Calibrar cada detalle: comenzar con contain/50% 0%/1; ampliar solo cuando quede visible el contenido esencial. Preservar especialmente buscador, acciones del detalle, ligas/logotipo, encabezados de ajustes y métricas.
- [ ] Escribir constantes finales explícitas en cada imagen y su portada equivalente de case-studies. Mantener ambas copias coherentes sin refactorizar todo el catálogo.
- [ ] Capturar home, archivo y los tres detalles a 1440/900/390/320 px. Recorrer las tres imágenes de cada galería; comprobar ES/EN en extremos. Verificar ausencia de desbordamiento, nitidez, punto de enfoque y retorno a tarjetas. Guardar tabla de ajustes con explicación del contenido protegido en project-cards.md.
- [ ] Ejecutar `npm test`, `npm run build`, y después `npx playwright test tests/project-gallery.spec.ts tests/certifications-carousel.spec.ts tests/aurora.spec.ts`. Anotar fallos ajenos; no cambiar expectativas sin contrastar comportamiento.
- [ ] Actualizar CODEBASE-MAP con archivos, decisiones, verificaciones reales y pendientes. No afirmar suite completa de navegador si solo se ejecutó la selección anterior.
- [ ] Revisar `git diff --check` y el diff completo; presentar preview local y resumen para revisión del propietario.

Fase 3 revertida el 13/11/2026 a petición del propietario: no se conservan los encuadres calibrados ni el contexto archive. Fases 1 y 2 permanecen.

## Fuera del alcance

Reducir bundle/aurora, reescribir contacto, sustituir capturas vacías, editar vídeos o añadir visor interactivo. Estas tareas no son necesarias para el encuadre ni para corregir las tres pruebas.

## Revisión del plan

Se ha contrastado preview=true en home/archivo y su omisión en galería. El componente es el punto compartido y los datos son locales tipados. Las decisiones visuales finales quedan expresamente sujetas a calibración, no a una heurística que pretenda reconocer logos. Las tres tareas cubren los cinco riesgos de Review Focus.
