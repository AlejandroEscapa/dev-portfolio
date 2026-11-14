# Filas editoriales de proyectos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Presentar los cinco proyectos de la portada en tarjetas horizontales agrupadas, sin alterar el ecosistema IA.
**Architecture:** Reutilizar ProjectGrid y ProjectMedia con una variante editorial exclusiva de los proyectos; agrupar explícitamente los dos másteres y los tres proyectos personales. En móvil, apilar imagen y texto.
**Tech Stack:** React, TypeScript, Vite, CSS, Playwright.
**Spec:** Acuerdo en conversación: filas de ancho completo, imagen izquierda, 55/45, grupos y logos completos.

## Global Constraints
- Mantener enlaces, estado de navegación, contenido, orden y traducciones ES/EN.
- Logos completos; capturas con encuadre ajustado; preservar el bloque IA.
- Evitar scroll horizontal, respetar foco visible y movimiento reducido.

## Review Focus
- Cinco proyectos presentes y agrupados sin duplicados.
- Etiquetas visibles en ambos idiomas.
- Enlaces y retorno conservados.
- Ancho móvil sin desbordamiento.
- Logos visibles y capturas cargadas en escritorio y móvil.

### Task 1: Grupos y tarjetas
**Files:** Modify `src/pages/Index.tsx`, `src/index.css`, `src/i18n/translations.ts`.
**Interfaces:** `ProjectGrid({ projects, origin })` conserva enlaces; `origin="home"` activa la variante editorial.
- [x] Añadir encabezados traducidos y grupos por ID, conservando el orden.
- [x] Aplicar filas 55/45 y logos contain; apilar en móvil; mantener IA sin cambios.
- [ ] Verificar grupos, carga y navegación en navegador para escritorio y móvil.
- [x] Ejecutar `npm run build` y las pruebas relevantes.

Comprobación: build y 3 pruebas de galería aprobadas; escritorio revisado en navegador. Pendiente revisión visual móvil y de todos los encuadres.
