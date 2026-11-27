# F4 · Proyectos

**Skill:** `/impeccable layout` · **Rama:** `fase/f4-proyectos` · **Depende de:** F2 (nombres y textos) y la decisión D4 de [F0](F0-punto-de-partida.md)

## Objetivo

Que el trabajo profesional sea lo primero que se ve. Un reclutador decide en los dos primeros proyectos.

## Qué cubre

**Galería de la home** (`src/components/ProjectGallery.tsx`, `src/data/case-studies.ts`)
- Hoy son siete filas 50/50 que suman unos 2.300 px de scroll.
- Las tres primeras previews son logos sobre gris (GameVision, MatchVision, Sync). Las capturas reales no llegan hasta la 4.ª y la 5.ª.
- El único caso profesional (Copilot) va el penúltimo y su preview es una "I" o "C" de relleno.
- Ninguna tarjeta dice cuál fue tu papel.
- [Pref] La flecha queda despegada a la derecha y la columna de texto sobra en escritorio.

**Lo que se propone**
- **Orden:** Copilot, BD Películas, Casa Húmedo, Sync, y los proyectos de máster al final. Se aplica en `case-studies.ts`, para que la galería y el archivo compartan orden.
- **Bento solo arriba:** un caso destacado grande y dos medianos. El resto va en una lista compacta. Bento solo donde aporta, no en toda la sección.
- **Capturas reales** siempre que existan. Sin logos sobre gris.
- **Papel en cada tarjeta (D4):** por ejemplo «Proyecto de máster · Diseño y desarrollo». La redacción depende de la decisión de F0; si no está tomada, no se publica el papel.
- **Mantener:** los filtros por plataforma, el orden de teclado y el `lazy` bajo el pliegue.

**Archivo `/projects`** (`src/pages/ProjectsArchive.tsx`)
- Tiene el mismo problema de orden y de logos.
- "Ecosistema IA" sale el último.
- Se mantienen las filas rectangulares editoriales, los filtros, los grupos incompletos y el layout responsive (AGENTS.md).

**Nombres.** Hoy compiten tres para lo mismo: "Galería de proyectos", "Explorar proyectos en detalle" y "Mis proyectos en detalle". Se usan los de D3 en F2.

**Detalle del Copilot** (`src/pages/ProjectCase.tsx`, `src/components/ProjectMedia.tsx`)
- Hoy muestra una caja gris enorme con "No public preview is available".
- En su lugar va un diagrama SVG del flujo: **fuentes → copiloto → revisión humana**, con el texto de D10.
- El diagrama se dibuja en SVG con los tokens del sitio, es accesible (`role="img"` y descripción) y no lleva capturas privadas.
- El mismo componente sirve para cualquier caso sin capturas.

## Archivos permitidos

`src/components/ProjectGallery.tsx`, `src/data/case-studies.ts`, `src/pages/ProjectsArchive.tsx`, `src/pages/ProjectCase.tsx`, `src/components/ProjectMedia.tsx`, un componente nuevo para el diagrama, `src/i18n/translations.ts` (solo claves nuevas de esta fase) y sus tests.

## Fuera de alcance

- `srcset` y el peso de las imágenes, que son de F6. Aquí solo se elige qué captura va en cada sitio.
- Imágenes nuevas o generadas con IA. Necesitan aprobación y van en F7.

## Hecho cuando

- [ ] El primer proyecto visible en la home y en `/projects` es el Copilot.
- [ ] Ninguna preview de las tres primeras es un logo sobre gris.
- [ ] El detalle del Copilot muestra el diagrama y no la caja vacía.
- [ ] El orden de teclado sigue al orden visual y los filtros siguen funcionando.
- [ ] Revisado de 320 a 1440 px en ES y EN, y la altura de la sección baja claramente de unos 2.300 px.
- [ ] `npm run build`, `npm test` y `npm run test:e2e` pasan.
