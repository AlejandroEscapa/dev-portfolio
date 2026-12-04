# Cómo uso IA, ficha de proyecto y escala: diseño

Fecha: 2 de diciembre de 2026. Estado: **implementado (C + E) el 2 de diciembre de 2026 en `feat/ia-ficha-escala`, sin commit**.

Maqueta interactiva (abrir en el navegador, no necesita servidor):
[2026-12-02-ia-ficha-escala-maquetas.html](../../maquetas/2026-12-02-ia-ficha-escala-maquetas.html).
Es la referencia visual de todas las opciones; este documento fija lo que la maqueta no dice.

## Elección actual

| Parte | Elegida | Alternativas conservadas |
| --- | --- | --- |
| Cómo uso IA | **C · Capas** | A · Declaración, B · Panel petróleo |
| Ficha de proyecto | **E · Qué y cómo** | D · Datos al lado |
| Escala | **Base del 90 % en escritorio** | ver «Enfoques» |

El dueño puede querer probar otra. Las dos partes son independientes: se puede cambiar
una sin tocar la otra. Para cambiar, actualizar esta tabla y aplicar el apartado de esa opción.

La maqueta guarda la vista en la dirección: `#v=a|b|c|d|e`, `&p=<id de proyecto>`, `&z=90|100`.

## Intención

Palabras del dueño: que quien lo evalúa piense que usa la IA con criterio, que sabe explicar
sus proyectos y que sabe personalizarla y adaptarla a las necesidades de la empresa o del entorno.

**Objetivos**

- Mejorar el aspecto de «Cómo uso IA» conservando su copy.
- Dar un lavado de cara a la ficha, de los metadatos a las tecnologías.
- Que el 100 % del navegador se vea como hoy el 90 %.

**Fuera de alcance**

- Cabecera y galería de la ficha, salvo lo que cambie la escala.
- Reescribir relatos de proyectos o recortar las menciones repetidas al stack.
- Portada, archivo, experiencia y formación, salvo la escala.
- Medios nuevos y dependencias nuevas.

**Sería un fracaso**

- Afirmar una adaptación a empresas que los casos publicados no respaldan.
- Texto por debajo de 12 px o controles por debajo de 44 px en escritorio por culpa de la escala.
- Volver a anidar columnas, mezclar líneas negras y grises o usar etiquetas mono en mayúsculas.

## Restricciones

- Tokens, fuentes y colores existentes. ES y EN sincronizados. Desde 320 px, sin animación nueva.
- JS inicial: 79,0 de 80 KB gzip en la última medición guardada (24 de noviembre). Medir con `npm run build && npm run perf:budget`.
- `main` tiene cambios sin commit del dueño en 11 archivos, entre ellos `AiWorkflow.tsx`, `index.css`,
  `project-showcase.css` y `translations.ts`. Conservarlos; crear rama antes de editar.
- La maqueta aplica la escala también en móvil. La web no debe hacerlo.

## Enfoques considerados

### Cómo uso IA

| Opción | Estructura | A favor | En contra |
| --- | --- | --- | --- |
| A · Declaración | Frase del criterio en grande; método (7/12) y flujo vertical (5/12) | Sobria y editorial | La que menos destaca |
| B · Panel petróleo | Bloque sólido con frase y tres pasos; método en tres columnas debajo | Deja claro quién decide | Mucho color en una web tranquila |
| **C · Capas** | Línea de tres pasos; método en tres bandas de tono creciente | La más explicativa | El tono oscuro destaca «Frameworks» sin que sea más importante |

Se recomendó B + E; el dueño eligió C + E.

### Ficha

| Opción | Estructura | A favor | En contra |
| --- | --- | --- | --- |
| D · Datos al lado | Columna fija con datos y tecnologías; relato a la derecha | Consulta rápida | Más neutra |
| **E · Qué y cómo** | Introducción; qué permite a la izquierda, panel petróleo con cómo funciona y datos a la derecha | Separa producto y construcción | Panel alto con varios detalles |

Descartado: intercalar capturas en el relato. Repetiría la galería y no todos los casos tienen una captura por función.

### Escala

- **Elegido: `html { font-size: 90% }` desde 1025 px.** Cambio global; respeta el tamaño de letra y el zoom del visitante. A 1440 px el contenedor pasa de 1216 a 1094 px.
- `zoom: .9` de CSS: puede alterar medidas de pantalla y posiciones de elementos fijos.
- Reducir cada sección a mano: muchos cambios y fácil de descuadrar.

## Diseño por opción

### Bloque común: adaptación

Va al final de «Cómo uso IA» en A, B y C: título y dos enlaces a fichas con sus resúmenes actuales
(`case.copilot.summary` y `case.harness.summary`).

**Título aprobado el 2 de diciembre de 2026: «La adapto al entorno» / «I adapt it to the context».**
Copiloto Incidencias lo respalda (prototipo interno con Redmine). Agent Harness solo en parte:
su ficha dice que su adaptación a distintos entornos sigue en revisión. Acordado: conservar el
título y ambos enlaces, mostrando junto a Agent Harness el estado publicado «En desarrollo»
(`case.status.development`).

Enlaces: `LocaleLink` a `/projects/copiloto-cerebro` y `/projects/agent-harness`, sin origen,
de modo que «volver» lleva al archivo. Si el dueño prefiere volver a esta sección, hay que añadir un origen nuevo.

### A · Declaración

- Título, frase (`ai_workflow.intro`) en Space Grotesk `clamp(2rem, 4vw, 3rem)`, máximo 22ch.
- Rejilla 7/5: método como lista (título 11rem, texto) con líneas finas; flujo como `ol` vertical con línea y puntos petróleo.
- Se retiran las claves `ai_method.*.layer` en ambos idiomas.

### B · Panel petróleo

- Panel `--primary`, radio `--radius-lg`, texto `--primary-foreground`: frase, máximo 26ch, y `ol` de tres pasos unidos por una línea con puntos.
- Método en tres columnas sin líneas debajo.
- Se retiran las claves `ai_method.*.layer`. Con E, dos paneles iguales en rutas distintas dan continuidad.

### C · Capas (elegida)

- Título e introducción a tamaño de lectura. Primero el flujo, después el método.
- Flujo: `ol` de tres columnas sobre una línea petróleo de 2 px; puntos huecos y el último, relleno.
- Método: `ul` con tres bandas en un contenedor de radio `--radius-lg`; columnas título / texto / capa. Se conservan las claves `layer`, en texto normal alineado a la derecha.
- Tonos derivados de `--primary` sobre `--background` con `color-mix`; la tercera banda, `--primary` con texto `--primary-foreground`. Comprobar 4,5:1 en las tres.
- Hasta 44rem de ancho de la sección (unos 750 px de ventana; en rem, también con la letra ampliada): bandas apiladas, capa debajo del texto; el flujo pasa a línea vertical a la izquierda (en la maqueta aún son líneas horizontales sueltas).

### D · Datos al lado

- Rejilla 17rem / 1fr desde 1025 px; una columna por debajo, con los datos primero.
- Columna `sticky` bajo la cabecera, fondo `--secondary`, con plataforma, contexto, arquitectura y tecnologías.
- Relato: introducción a 1.25rem, funciones en filas título / texto con línea fina, y cómo funciona al final.

### E · Qué y cómo (elegida)

- «Sobre el proyecto», introducción a 1.25rem y máximo 62ch, y la nota si existe.
- Rejilla 7/5 desde 1025 px; una columna por debajo, con las funciones primero.
- Izquierda: funciones apiladas, título y texto, sin líneas. Derecha: panel `--primary` con los detalles y una `dl` de datos.
- **El panel no es `sticky`**, aunque en la maqueta lo sea: con Agent Harness puede superar la altura de la ventana.
- Numeración solo si `ordered` y hay más de un detalle (BD Películas), como hoy.
- Si faltan funciones o detalles, una sola columna. Sin relato, se muestran solo los datos.

### Reglas comunes a D y E

- Una sola lista de tecnologías, como texto y no como etiquetas.
- Se retira la fila «Integraciones»: en los siete casos todas están ya en `technologies`.
- «Tecnologías» omite lo que ya figura en «Arquitectura» (MVVM, Clean Architecture).
- Títulos de grupo en frase, sin mayúsculas ni etiqueta pequeña. Se conserva `#case-story-title`, destino del botón de la cabecera.
- Casa Húmedo: el detalle «Tecnologías» pasa a titularse «Cómo funciona» / «How it works», para que se omita como en Copiloto. Resuelve el punto 1 de HANDOFF. La maqueta aún muestra el título antiguo.

| Caso | Funciones | Detalles | Arquitectura | Particularidad |
| --- | --- | --- | --- | --- |
| GameVision | 6 | 1 | MVVM · Clean Architecture | — |
| MatchVision | 6 | 1 | MVVM | — |
| Sync | 5 | 1 | MVVM | Nota de demo bajo la galería, sin cambios |
| BD Películas | 4 | 3 | — | Detalles numerados |
| Casa Húmedo | 4 | 1 | — | Título del detalle |
| Copiloto Incidencias | 4 | 1 | — | Título del detalle omitido |
| Agent Harness | 5 | 4 | — | Nota de ilustraciones; un título omitido |

## Escala

1. `@media (min-width: 1025px) { html { font-size: 90%; } }` en `src/index.css`.
2. `nav-height` en `tokens/semantic/layout.json`: de 80px a 5rem; `npm run tokens`.
3. `.button`: altura mínima `max(44px, 3rem)`. Con 90 % las acciones de la ficha miden 43 px.
4. Mínimo de 12 px, con `max(<valor>, 12px)`:

| Regla | Con 90 % |
| --- | --- |
| `.tools-context h4`, `.project-kicker`, `.gallery-position` | 10,8 px |
| `.project-metadata dt`, `.case-story-heading` | 10,8 px (los sustituyen D y E) |
| `.tools-preview` | 11,5 px |
| `.technology-list li` (ficha) y los `LI` de la portada que miden 11,7 px | 11,7 px |
| Etiquetas `.ai-row-label`, `.ai-method-layer`, `.ai-flow-number` | 11,7 px (las sustituyen A, B y C) |

Medido a 1440 px en portada, archivo y ficha de Agent Harness, en español. El archivo no tiene texto por debajo de 12 px.
No será idéntico al zoom del navegador: los puntos de ruptura y las medidas en px no se reducen.

## Archivos

| Parte | Archivos |
| --- | --- |
| IA | `AiWorkflow.tsx`, reglas `.ai-*` de `index.css`, `translations.ts` |
| Ficha | `ProjectCase.tsx`, `ProjectStory.tsx`, `ProjectMetadata.tsx`, `project-showcase.css`, `case-story-translations.ts`, `translations.ts` |
| Escala | `index.css`, `tokens/semantic/layout.json`, `project-showcase.css` |
| Documentación | `CODEBASE-MAP.md`, `DESIGN.md`, `HANDOFF.md`, `ROADMAP.md` |

## Pruebas

- `tests/portfolio.spec.ts` (showcase alineado): espera `.project-metadata` como bloque de ancho completo entre galería y relato. Cambia con D y E.
- `ProjectMetadata.test.tsx`: integraciones y número de definiciones (pasa de 2 a 3 con tecnologías).
- `ProjectStory.test.tsx`: grupos vacíos, numeración y título repetido deben seguir pasando.
- `tests/responsive.spec.ts`: inyecta 200 % de letra; comprobar que sigue ganando a la regla del 90 %.
- Nueva comprobación: a 1440 px, ningún texto visible por debajo de 12 px en portada, archivo y ficha, y botones de al menos 44 px.
- Typecheck, lint, unitarias, e2e, `tokens:test` y `perf:budget`. Revisión visual a 1440, 1025, 1024, 768, 390 y 320 px, ES y EN.

## Orden

1. Escala. 2. Cómo uso IA. 3. Ficha. Cada una se puede revisar y revertir por separado.

## Decisiones tomadas por el redactor

Corregibles por el dueño: escala desde 1025 px y mínimo de 12 px; panel de E sin `sticky`; fila de integraciones
retirada; título del detalle de Casa Húmedo; flujo vertical de C en móvil; enlaces de adaptación sin origen.

## Qué se ha comprobado

La maqueta, en español: las cinco opciones con los siete proyectos a 1440 px y con tres proyectos a 390 px,
sin desbordamiento horizontal ni textos rotos. Contraste calculado con los colores de la maqueta:
bandas claras de C 8,8 y 7,6; blanco sobre petróleo 5,5; términos del panel de E 4,6. Repetir con los colores finales.
Lo anterior se refiere a la maqueta. La implementación se comprueba con las pruebas del plan; falta el lector de pantalla.
