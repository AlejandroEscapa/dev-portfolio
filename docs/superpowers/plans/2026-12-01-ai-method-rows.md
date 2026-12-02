# Rediseño de "Mi método" en filas editoriales — Plan de implementación

> **For agentic workers:** ejecución nativa en la sesión (cambio pequeño de JSX y CSS). Los pasos usan sintaxis de checkbox.

**Goal:** Convertir los tres bloques de "Mi método" en filas editoriales con etiqueta de capa en mono, con más contraste tipográfico y filos definidos.

**Architecture:** `AiWorkflow.tsx` mantiene la lista `methods`; cada `li` pasa a una rejilla de dos columnas (etiqueta | título + texto). Solo se cambian reglas de `.ai-blocks` para el modo método; el bloque de flujo no cambia.

**Tech Stack:** React, i18n por claves en `src/i18n/translations.ts`, CSS en `src/index.css` con tokens existentes (`--text-item-title`, `--font-mono`, `--foreground`).

**Spec:** la conversación del 1 de diciembre de 2026 (enfoque B aprobado) y `DESIGN.md`.

## Global Constraints

- Sin colores ni tokens nuevos; solo los existentes de `src/styles/tokens`.
- Claves ES y EN sincronizadas en `src/i18n/translations.ts`.
- Sin numeración en el bloque de método: las capas no son pasos.
- Desde 320 px sin desbordamiento horizontal; sin animaciones nuevas.

## Review Focus

- Textos largos en ES en el ancho de 320 px: el título y el párrafo deben romper líneas, no desbordar.
- Etiqueta de capa en EN ("CONNECTION") a 320 px: debe caber o envolver.

## Tasks

### Task 1: Claves de capa

**Files:**
- Modify: `src/i18n/translations.ts` (bloques `ai_method.*` en EN y ES)

- [ ] **Step 1:** añadir `ai_method.skills.layer`, `ai_method.mcp.layer` y `ai_method.docs.layer`: EN "Knowledge", "Connection", "Method"; ES "Conocimiento", "Conexión", "Método".
- [ ] **Step 2:** `npm run typecheck` debe pasar.

### Task 2: Markup

**Files:**
- Modify: `src/components/AiWorkflow.tsx`

- [ ] **Step 1:** en la lista de método, cada `li` añade `<span className="ai-method-layer">` con `t(\`ai_method.${key}.layer\`)` antes del título, y envuelve título y texto en `<div className="ai-method-text">`. La lista recibe la clase `ai-blocks--method`.

### Task 3: Estilos

**Files:**
- Modify: `src/index.css` (reglas `.ai-blocks` y bloque `@media (max-width: 760px)`)

- [ ] **Step 1:** `.ai-blocks--method` pasa a una columna; cada `li` usa rejilla `9rem | 1fr`, filo superior de 2 px en `--foreground` y filo inferior en la última fila.
- [ ] **Step 2:** `.ai-method-layer` en mono, mayúsculas, color primario; `.ai-blocks--method h5` usa `--text-item-title`.
- [ ] **Step 3:** en `@media (max-width: 760px)` cada fila apila etiqueta y texto.

### Task 4: Verificación

- [ ] **Step 1:** `npm run typecheck` y `npm run lint` sin errores.
- [ ] **Step 2:** navegador en `/es` y `/en` a 1440 y 390 px: sin desbordamiento, capas visibles, flujo sin cambios.
