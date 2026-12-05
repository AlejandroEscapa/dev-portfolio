# Proyectos «Hoja de contactos» y Trayectoria «Mapa de periodos»

Fecha: 05/12/2026 · Rama: `elecciones-maqueta` (desde `origin/main` 7c94b77) · Estado: pendiente de aprobación.

## Intención

El dueño ha elegido dos opciones de la maqueta `docs/maquetas/2026-12-04-trayectoria-proyectos-maquetas.html`:

- **Proyectos 1 · Hoja de contactos.** Quiere quitar la ventana que contiene la hoja y que los cuadrados sean iguales, para que el zoom de cada portada no cambie tanto entre una y otra.
- **Trayectoria 3 · Mapa de periodos**, con un ajuste: los bloques cortos tienen que ser un poco más altos, porque ahora el texto casi no cabe. La escala por tiempo se mantiene, pero cada bloque tiene una altura mínima.

Además, se quita «Full-stack» de las cintas de arriba y de abajo, porque repite «Desarrollo full stack».

## Enfoques considerados

| Sección | Opciones | Elegida | Por qué |
| --- | --- | --- | --- |
| Proyectos | 1 Contactos · 2 Índice · 3 Carril · Actual | 1 | Una sola escala, mantiene los filtros y la vista completa, y funciona a 320 px. |
| Trayectoria | 1 Eje · 2 Registro · 3 Mapa · Actual | 3 | Elección del dueño, que conoce los costes (abajo). |

## Objetivos

- Proyectos (portada y `/projects`): rejilla sin caja, de celdas iguales separadas por filetes de 1 px. Cada portada va en una placa cuadrada de papel, contenida con un margen del 11 %, en gris y con color al pasar por encima o al recibir el foco.
- Trayectoria: eje vertical a escala con tres carriles (desarrollo, antes del desarrollo, formación) y una ficha de detalle.
- Las cintas quedan con tres palabras: nombre, «Desarrollo full stack» y «León».

## No objetivos

- La revisión general del copy, BIG School y «MCP and RAG».
- Las sobras del handoff (claves i18n huérfanas, `<time>` sin `dateTime`, etc.).
- Las fichas `/projects/:id`, y Formación y Certificaciones, que siguen como están.

## Anti-objetivos

- Perder el orden del catálogo, los filtros `?platform=`, el retorno contextual a la ficha o el foco visible.
- Crear textos de menos de 12 px o controles de menos de 44 px. Lo comprueba `tests/desktop-scale.spec.ts`.
- Inventar fechas: todas salen de los periodos que ya están en `translations.ts`.

## Diseño

### Proyectos (`ProjectWall.tsx` y `.wall`/`.pieces` en `index.css`)

- Se eliminan la caja `.wall`, las inclinaciones (`ROTATIONS`) y las proporciones (`ASPECTS`).
- Celda (enlace): arriba, «Nº 01» en gótico y la plataforma; en medio, la placa cuadrada; abajo, el nombre (`h3`) y una línea mono con dos tecnologías y, si toca, «en desarrollo».
- Columnas: 4 en escritorio, 2 hasta 900 px y 1 hasta 480 px.
- Cabecera: el recuento y los filtros (`children`) en la misma línea, con un filete debajo. En el archivo, el título del grupo sigue siendo `h2`.
- La celda firmada se mantiene igual (solo en portada y con el filtro «todos»).
- *Mi decisión:* en `/projects`, los grupos de 2 o 3 proyectos dejan la fila incompleta, sin celdas de relleno.
- *Mi decisión:* todas las portadas van contenidas, también las web, como en la maqueta. Así se cumple la «misma escala».

### Trayectoria (`Experience.tsx` y `.rec` en `index.css`)

- Datos: a cada trabajo y titulación se le añaden en el componente un mes de inicio y otro de fin numéricos. Salen de los periodos actuales; el texto visible sigue viniendo de `translations.ts`.
- Escala: 9 px por mes, de 09/2018 a 12/2026. Las etiquetas de año van en gótico y una línea discontinua marca cada año.
- **Ajuste del dueño:** cada bloque mide `max(64 px, duración × 9 px)`. *Mi decisión:* si al crecer un bloque pisa al siguiente de su carril, el siguiente baja con 6 px de separación. Con los datos de hoy, solo baja MAS Ingeniería, unos 16 px; el resto conserva su posición exacta.
- Bloques: `button` con `aria-pressed` y `aria-controls`, que apunta a la ficha. Llevan el nombre y el periodo (el periodo a 12 px como mínimo y oculto por debajo de 480 px). El estilo depende del carril: desarrollo en tinta, antes en papel y formación con borde discontinuo. El trabajo actual lleva un filete rojo y el bloque seleccionado, un contorno rojo.
- Ficha: periodo, organización con el distintivo «ahora», puesto, detalle y tecnologías. Tiene `aria-live="polite"` y al principio muestra Creators Co. En escritorio se queda fija a la derecha; en móvil va encima del mapa.
- *Mi decisión:* el orden del tabulador sigue la fecha de inicio, de la más reciente a la más antigua y mezclando carriles. No va carril por carril. Así no se cumple el WCAG 1.3.2 por accidente.
- Las cabeceras de carril reutilizan `experience.development`, `experience.previous` y `education.training`. Las titulaciones reutilizan `education.*.title`, `institution` y `period`. Por eso no hace falta copy nuevo, salvo quizá una pista del tipo «Pulsa un bloque…», que iría en EN y ES.

### Cintas

- Se quita `"Full-stack"` en `Nav.tsx` y `SiteFooter.tsx`.
- `Cinta` rellena un número de huecos que es múltiplo de las palabras, con 8 como mínimo. Así la secuencia no se salta ninguna palabra en el empalme. Se hace con TDD en `Cinta.test.tsx`, y la cinta de tecnologías (8 palabras) no cambia.

### Documentación

En AGENTS.md, DESIGN.md y CODEBASE-MAP.md se cambian las reglas de piezas inclinadas y de las «dos columnas de igual altura con nodos».

## Costes aceptados (Trayectoria 3)

- Solo se ve el detalle del bloque seleccionado. El HTML prerenderizado incluye únicamente la ficha de Creators Co.
- La formación aparece también aquí, además de en su propia sección.
- La sección es más alta que la actual: unos 1250 px en escritorio frente a 900.

## Verificación

Se hace con TDD donde hay lógica: la disposición de bloques (altura mínima y desplazamiento) y la cinta. Después, `npm run lint`, `tokens:test`, `test`, `build`, `perf:budget` y `test:e2e`, ajustando los e2e de `projects-mosaic` y `project-showcase` y el test de Experiencia. Por último, una revisión visual a 1440, 390 y 320 px y con movimiento reducido.
