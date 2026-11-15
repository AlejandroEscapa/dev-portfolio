# Auditoría de diseño y textos · 11 de noviembre de 2026

> Evidencia histórica del 11 de noviembre. El estado actualizado de A1–A12,
> las decisiones posteriores del propietario y el plan de ejecución están en
> el [roadmap consolidado de cierre](2026-11-11-roadmap-anti-slop.md), actualizado
> el 14 de noviembre sobre main 5ef1685. No ejecutar recomendaciones antiguas
> sobre acordeones, mosaico o medios sin consultar esa reconciliación.

## Alcance y criterio

Auditoría de la implementación local en `redesign/ego-v2`, incluidos los cambios sin commit. Inspección de las páginas, catálogo, traducciones EN/ES, componentes compartidos, CSS y tokens. Comprobación visual de portada y archivo en escritorio (1265 px), y ficha MatchVision y herramientas a 320 px. Las siete fichas comparten componente y se revisaron sus textos en fuente; no se comprobó visualmente cada combinación de ruta, idioma, tamaño y estado. No es una auditoría exhaustiva WCAG ni de rendimiento.

Referencia: Taste Skill, `tasteskill/tasteskill`, `skills/taste-skill`, instalada globalmente en `C:/Users/aleja/.codex/skills/design-taste-frontend`. Se leyó el archivo instalado. Las reglas se interpretan dentro de la identidad editorial aprobada: no se recomiendan efectos magnéticos, animaciones perpetuas, dock, gráficos 3D ni cambios de librería de iconos por cumplir una receta.

No existe una prueba que determine si una web está hecha con IA por su apariencia. Los hallazgos siguientes evalúan repetición, especificidad, claridad y utilidad para el visitante. Prioridad alta significa corregir primero por impacto editorial; no implica un fallo crítico de funcionamiento.

## Diagnóstico

La base es coherente: tipografía legible, un acento principal, alineación editorial, navegación directa y proyectos reales. El principal riesgo es el contenido de las nuevas fichas: una estructura rígida produce secciones visualmente completas que aportan poca información adicional. La ornamentación y algunos textos de plantilla refuerzan esa impresión.

## Hallazgos

### A1 · Alta · Tres funcionalidades obligatorias para todos los proyectos

Evidencia: `src/components/ProjectStory.tsx:13` usa `[1, 2, 3]`; `src/index.css:246` fuerza tres columnas iguales. La misma lógica presenta apps móviles, un concepto web y un marco documental. En AE Agent Harness, «Definición / Procedimientos / Evaluación» repite casi literalmente su descripción.

Recomendación: conservar una gramática común, pero permitir cantidades y bloques distintos según el material. Dos funcionalidades bien explicadas pueden ser suficientes. No sustituirlo automáticamente por otra moda de layout.

### A2 · Alta · La ampliación repite el resumen y la lista de tecnologías

Evidencia: Casa Húmedo despliega «Tecnologías» y vuelve a enumerar el stack (`src/i18n/translations.ts:282`), ya visible arriba. En MatchVision, «Consulta partidos y sus datos» (`:259`) apenas desarrolla el resumen. Sync repite estado, tecnologías y nota de demo en su ampliación.

Recomendación: cada bloque inferior debe añadir una decisión, una relación entre componentes o un comportamiento concreto documentado. Si solo reformula la introducción, condensarlo. La decisión de importación incremental de BD Películas (`:275`) es una buena referencia de contenido específico.

### A3 · Alta para publicación · Un desplegable promete contenido que aún no existe

Evidencia: `src/components/ProjectStory.tsx:24` añade «Más detalles» a seis casos, cuyo único contenido es «Más detalles pendientes de documentación» (`src/i18n/translations.ts:249`).

Este placeholder fue solicitado para preparar la estructura y es válido en desarrollo. Antes de publicar, completarlo o mostrar su estado sin obligar a abrir un control. No inventar retos o resultados para rellenarlo.

### A4 · Media · El hero repite su especialidad y termina con una promesa genérica

Evidencia: el rol enumera móvil, web, sistemas e integraciones y el párrafo repite esa enumeración (`src/i18n/translations.ts:325`). «Transformo necesidades concretas en soluciones útiles y mantenibles» podría pertenecer a muchos portfolios.

Propuesta editorial a revisar: «Desarrollo aplicaciones móviles y web. También mantengo sistemas de gestión e integro sus datos con otras herramientas». Usa el contexto ya presente; no añadir métricas ni una nueva especialización. La versión inglesa debe reescribirse con el mismo criterio, no traducirse mecánicamente.

### A5 · Media · Cierre con fórmulas intercambiables

Evidencia: «¿Tienes una idea, una oportunidad o simplemente quieres saludar? Me encantará leerte» (`:350`) y «Hecho con café y cariño» (`:410`), presentes también en EN.

Recomendación: una invitación ajustada al objetivo profesional y un cierre simple. Ejemplo: «Puedes escribirme para hablar de un proyecto o una oportunidad profesional». Eliminar café/corazón si no representan una elección personal del propietario. «Hablemos» por sí solo es una etiqueta comprensible; no necesita ser original a toda costa.

### A6 · Media · Relato profesional con envoltorio de plantilla

Evidencia: «Experiencia, paso a paso» y «De trabajar con personas a construir software…» (`:347`, `:413`). Trabajar con personas también forma parte del software; la frase simplifica innecesariamente la trayectoria.

Recomendación: «Experiencia» como título y contexto factual sobre los tres años de hostelería mientras financiaba su formación, si resulta necesario. Preservar las entradas y fechas verificadas; no convertirlas en una historia de superación inventada.

### A7 · Media · Imagen decorativa con semántica técnica genérica

Evidencia visual: retrato facetado con órbitas en el hero; fondos muy desenfocados en herramientas y experiencia; monograma con círculos para el copiloto. CSS en `src/index.css:78`, `:95`, `:138` y `:182`.

El retrato identifica al propietario y no debe descartarse por ser ilustrado. Las órbitas y fondos tecnológicos resultan más intercambiables. Revisar qué aporta cada uno: conservar el retrato si gusta, simplificar adornos redundantes y priorizar los artefactos reales ya aprobados. Cualquier foto o captura nueva requiere la aprobación indicada en AGENTS.md.

### A8 · Media · Herramientas ocultas detrás de una interacción vistosa

Evidencia: todas las categorías empiezan cerradas (`src/components/Tools.tsx:13`, `:20`). A 320 px se ven paneles altos y estrechos con imágenes borrosas; los nombres de tecnologías requieren abrirlos y parte de las categorías queda fuera de la vista horizontal.

Recomendación: mostrar una selección de tecnologías directamente y usar la interacción para detalles adicionales. Si se conserva el comportamiento aprobado, hacer más evidente que se abre y que hay contenido lateral. No sustituirlo sin considerar el diseño y comportamiento existentes.

### A9 · Media · La importancia visual de cada proyecto depende del orden

Evidencia: las clases `project-card-1…5` y los selectores de archivo `nth-child(5n + 1)` asignan tamaños por posición. El logo de MatchVision y la pantalla de bienvenida de GameVision comunican menos funcionalidad que las capturas del catálogo, aunque tengan un área importante.

Recomendación: revisar encuadres y prioridad con el material aprobado disponible. Mantener el mosaico de cinco y el orden de catálogo/teclado exigidos por AGENTS.md. No agregar capturas ni reordenar casos como efecto secundario de esta auditoría.

### A10 · Media · El aire se acumula entre la ficha y la ampliación

Evidencia: `src/index.css:239` añade 3.5 rem inferiores al bloque superior; `:242` suma margen de 4–7 rem y relleno de 3–5 rem. Son distancias repartidas alrededor del separador, pero su suma alarga la transición. No confundirlo con el hueco inferior al footer, ya corregido.

Recomendación: definir una única separación entre bloques y comprobarla con una ficha corta, una larga y vídeo, en móvil y escritorio. Unificar propietarios del espaciado antes de añadir nuevas líneas o adornos.

### A11 · Baja · Títulos vagos y redacción poco natural

Evidencia: «Ecosistema IA» (`src/i18n/translations.ts:331`), «Herramientas en las que trabajo» (`:340`) y «Una decisión del proyecto» (`:274`). «Su README público describe…» (`:363`, `:367`) conserva procedencia, pero suena a informe de investigación dentro del portfolio.

Propuestas: «Proyectos con IA», «Herramientas que utilizo» y, en BD Películas, «Importar sin borrar datos». Para las apps, redactar directamente lo verificado y guardar las fuentes en documentación editorial. No retirar notas que distinguen demo, concepto y funciones previstas. Mantener los nombres oficiales de cursos y tecnologías aunque estén en inglés.

### A12 · Baja · Sistema visual consistente, pero con demasiadas decisiones locales

Evidencia: CSS declara escalas de títulos y separaciones con distintos `clamp()` mientras existen tokens tipográficos y de layout. Los ajustes sucesivos de esta sesión muestran el coste de esa dispersión.

Recomendación: consolidar escala y ritmo en tokens cuando se acometa el pulido. Mantener Geist y Space Grotesk por coherencia; cambiar una fuente por aparecer en una lista de clichés no mejora por sí solo la identidad. Los subrayados cortos de las fichas y el acento del hero ya cumplen funciones distintas: no extenderlos a todos los títulos.

## Elementos que conviene preservar

- Alineación a la izquierda, paleta contenida y contraste visual entre título y cuerpo.
- Material real de los proyectos, con sus notas honestas de demo, concepto y desarrollo.
- Descripciones concretas de trabajo con SQL Server, Laravel, Android industrial y ERP.
- Mosaico editorial, acordeón de experiencia, navegación contextual y control de idioma.
- Enlaces con acciones claras, detalles nativos y soporte de movimiento reducido.
- Ausencia de testimonios, métricas de impacto, logos de clientes o resultados inventados.

## Orden recomendado de trabajo

1. Edición del contenido de las fichas: eliminar duplicación y dar nombre a decisiones reales.
2. Permitir estructuras según la información disponible; conservar placeholders hasta que se revisen para publicación.
3. Reescribir hero, experiencia, contacto y footer en ambos idiomas.
4. Revisar imágenes decorativas y descubrimiento del stack, respetando lo aprobado.
5. Consolidar espaciado y tipografía y comprobar el conjunto en móvil y escritorio.

La prioridad es añadir especificidad y criterio editorial. Más movimiento, asimetría o decoración no resuelven textos genéricos.

## Cambios y límites de esta auditoría

Se instaló la skill global y se creó este informe. No se modificó la UI ni se desplegó nada. No se ejecutaron pruebas de implementación porque el trabajo fue de inspección. Los cambios de UI y hooks que ya estaban en el árbol de trabajo se conservaron.
