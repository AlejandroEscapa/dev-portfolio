# Elecciones: detalles del perfil de proyecto

Sección «Sobre el proyecto» de la ficha (`src/components/ProjectStory.tsx`, estilos en `src/styles/project-showcase.css`). Fecha: 28 de noviembre de 2026.

## Ya aplicado

- El párrafo introductorio (`.case-story-intro`) ocupa todo el ancho del contenedor (antes `max-width: 46rem`).
- Cada grupo (`Qué permite`, `Cómo funciona`, `Tecnologías`) lleva un filete superior con `--border`, incluido el primero, que queda bajo el párrafo.
- Trade-off: a 1440 px el párrafo llega a ~150 caracteres por línea; `DESIGN.md` fija 65ch para introducciones.

## Crítica del diseño anterior

1. Tres ejes verticales que compiten: párrafo en x=99, contenido en 486 y segunda columna en 986; hueco grande bajo cada etiqueta lateral.
2. «Qué permite» se lee en zigzag (rejilla de 2 columnas) y las filas de 1 y 2 líneas desalinean las líneas base.
3. Los dos grupos comparten gramática (`h4` + párrafo) aunque son tipos de contenido distintos: producto (qué) frente a ingeniería (cómo).
4. Jerarquía invertida: las etiquetas laterales (22 px, peso normal) pesan menos que los `h4` de sus ítems (peso 600).
5. Cabecera pesada para poco contenido: `features` tiene 4–6 ítems, pero `details` tiene 1 ítem en 5 de 7 proyectos.
6. Posible título duplicado: en `copiloto-cerebro` y `ae-agent-harness` el título del detalle ya es «Cómo funciona» (`case-story-translations.ts` líneas 171 y 187).

## Opciones

### A. Pulir lo actual (columna lateral)
Mantener el reparto, alinear al mismo grid de 12 columnas, dar más peso a las etiquetas y numerar «Cómo funciona».
- Gana: riesgo mínimo, poco CSS.
- Cuesta: no arregla el hueco lateral ni el zigzag.

### B. Etiqueta arriba + rejilla compartida (elegida)
Etiqueta pequeña sobre el filete y contenido a todo el ancho debajo.

```
────────────────────────────────────────────────
QUÉ PERMITE
Explorar el catálogo   Conocer tus gustos   Comparar valoraciones
Elegir qué ver
────────────────────────────────────────────────
CÓMO FUNCIONA
01  Importación incremental    Incorpora cambios del CSV…
02  Enriquecimiento selectivo  Consulta TMDB y OMDb…
```

- Gana: una sola alineación izquierda, lectura por filas sin zigzag, coherente con el párrafo a ancho completo; el «cómo» se distingue con numerales.
- Cuesta: abandona el patrón etiqueta-lateral de Experiencia y Certificaciones; con 4 ítems en 3 columnas queda una fila coja (fijar columnas según recuento: 2×2 para 4, 3×2 para 6).
- Cautela: numerar solo si el orden es secuencia real (`bd-peliculas` sí; el orden `detail2, 3, 4, 1` de `ae-agent-harness` no lo parece).

### C. Filas editoriales (como el archivo de proyectos)
Cada ítem es una fila rectangular con filete: título a la izquierda en ancho fijo, descripción a la derecha, para ambos grupos.
- Gana: máxima cohesión con el archivo y alineación perfecta.
- Cuesta: mucha altura y muchos filetes; «Cómo funciona» se parece demasiado a «Qué permite».

### D. Qué | Cómo en dos columnas paralelas (descartada)
4–6 ítems frente a 1–3 dejan una columna casi vacía.

## Decisión

Se implementa **B**. Pendiente al implementarla: resolver el título duplicado «Cómo funciona», el caso de un solo ítem y verificar en ES/EN y a 320 px.
