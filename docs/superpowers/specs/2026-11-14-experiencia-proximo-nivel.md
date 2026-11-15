# Experiencia — dirección para subir el nivel del portfolio

**Estado:** brainstorm y propuesta; pendiente de decisiones del propietario.  
**Rama examinada:** `redesign/ego-v2`.  
**Ámbito:** sección Experiencia de la portada. No modifica el diseño ni el comportamiento.

**Continuidad:** alternativas conservadas como referencia de decisión para la
fase 3 del [roadmap consolidado](../../design/2026-11-11-roadmap-anti-slop.md).
La implementación examinada se integró después en main 5ef1685; redesign ya
no existe como rama. Las propuestas siguen pendientes de elección.

## Qué elevaría el portfolio

La sección debe contar una historia profesional con una jerarquía fácil de leer: el trabajo de software es el presente y el foco profesional; la hostelería y la logística forman parte real del recorrido y explican cómo se llegó aquí. Un visitante debería captar esa progresión en pocos segundos y poder leer los puestos de desarrollo con suficiente detalle sin abrir varios niveles de interfaz.

El salto de calidad no requiere más decoración. Requiere que el orden visual responda al contenido, que los patrones encajen con la hoja editorial continua del sitio y que el diseño funcione igual de bien con lectura rápida, teclado, pantalla pequeña y ambos idiomas.

## Estado comprobado en esta rama

`src/components/Experience.tsx` presenta tres categorías como acordeón: Desarrollo, Cocina y Logística. Desarrollo empieza abierto; solo se puede mantener una categoría abierta y un segundo botón alterna a una lista completa. Las entradas comparten estructura de fechas, puesto, empresa, resumen y, cuando hay datos, etiquetas tecnológicas.

En esta rama hay tres experiencias de software (Creators Co., MAS Ingeniería y Leasba), tres de cocina (UDON, PEZ TOMILLO SL y Alsea) y una de logística (Hilton Foods). La página también contiene una introducción breve. El sistema visual actual usa filas delimitadas por líneas y títulos sobrios; la sección vive dentro de una página editorial continua.

El acordeón y la vista completa se aprobaron e implementaron anteriormente. Esta propuesta reabre la decisión visual: no presupone que el diseño anterior siga siendo la solución preferida.

## Diagnóstico

- Las tres categorías reciben un peso inicial parecido aunque solo una presenta el trabajo que define el perfil que se quiere comunicar.
- El acordeón oculta contenido profesional y exige interacción antes de comparar puestos.
- El botón de vista completa duplica el modo de navegación y añade dos modelos mentales para un contenido de siete entradas.
- La lista completa tiene un ritmo repetitivo: los detalles y las tecnologías no crean contraste suficiente entre empleos de software y experiencias anteriores.
- Cocina y logística se presentan como categorías del mismo rango que Desarrollo. La jerarquía resultante no refleja necesariamente el objetivo del portfolio.
- La introducción dice que se cuenta una transición, pero la composición actual no hace evidente esa narración.

## Direcciones posibles

### A. Trayectoria editorial en dos capítulos — recomendada

Abrir con «Desarrollo de software» y presentar directamente las tres experiencias en una línea temporal vertical, con fechas en un eje estrecho y contenido en una columna amplia. Creators Co. puede tener algo más de espacio por ser el puesto actual; MAS y Leasba conservarían resúmenes breves y tecnologías. Después, un capítulo visualmente más contenido, «Experiencia previa», agruparía cocina y logística en tres filas compactas, manteniendo empresa y periodo.

La relación entre los capítulos puede explicarse con una sola frase sobre el cambio de sector, siempre que el propietario apruebe ese relato. El eje, filetes y tipografía deben provenir del lenguaje editorial existente; evitar tarjetas decorativas idénticas para cada dato.

**Ventajas:** la prioridad profesional se entiende de inmediato, el contenido importante queda visible y se conserva todo el historial.  
**Coste:** la sección ocupa más altura que el acordeón. Es necesario que los resúmenes de software sigan concisos.

### B. Una cronología única con hitos de distinto peso

Mostrar las siete entradas en orden temporal sobre una sola línea vertical. Los empleos de software tendrían fecha, cargo, empresa y descripción; cocina y logística quedarían como hitos pequeños, con información esencial.

**Ventajas:** la evolución cronológica queda explícita y cada etapa tiene lugar propio.  
**Coste:** vuelve a dar peso visual a periodos que quizá no deben competir con el desarrollo. Hay que comprobar que las fechas disponibles bastan para sostener una cronología precisa.

### C. Desarrollo como lista editorial y experiencia previa como nota

Presentar las tres experiencias de software como filas amplias, similares a un registro profesional, y cerrar con una nota que agrupe cocina y logística. La nota conservaría empleadores y periodos; la explicación de su valor transferible sería secundaria.

**Ventajas:** máxima claridad para selección técnica y lectura rápida.  
**Coste:** cuenta menos la transición personal y reduce cocina/logística a contexto.

### D. Mantener el acordeón, pero darle una jerarquía clara

Conservar las categorías desplegables y las cards actuales, pero distinguir Desarrollo como bloque principal, reducir la presencia inicial de cocina y logística y retirar el modo «Ver experiencia completa» si repite la misma información.

**Ventajas:** menor cambio de interacción y reutilización del contenido existente.  
**Coste:** los puestos profesionales seguirían ocultos para quienes no abran el grupo; la jerarquía dependería en gran medida del usuario.

## Recomendación desarrollada

Elegir A como base: capítulo principal de desarrollo abierto y visible, seguido por experiencia previa en una presentación compacta. Eliminaría la duplicación entre acordeón y lista completa. No convertiría automáticamente «Ver experiencia completa» en una página aparte; primero comprobaría si el contenido breve justifica otra vista.

Usaría la cronología vertical con moderación, como guía de lectura y fechas, no como ilustración dominante. No añadiría cifras, resultados ni afirmaciones que no estén en los datos. Las tres experiencias de software mantendrían sus cards breves y concisas; la diferencia estaría en la composición, el espacio y el peso tipográfico. Cocina y logística conservarían nombre de empresa y periodo, con una descripción compacta cuando esté respaldada por la información existente.

La narrativa de transición puede aportar personalidad, pero es una decisión de contenido, no un adorno. La frase actual «De trabajar con personas a construir software…» es una hipótesis de tono útil; debe revisarse junto al texto final para evitar presentar la hostelería como un mero prólogo o atribuirle competencias no verificadas.

## Qué se puede asumir al preparar un prototipo

- El objetivo principal de la sección es ayudar a evaluar el perfil profesional de software.
- Las tres experiencias de software merecen estar visibles sin interacción inicial.
- Cocina y logística siguen formando parte del historial; se reduce su tamaño visual, no se descartan.
- Fechas, puestos, empresas y tecnologías actuales son el contenido de partida; no se inventan logros ni periodos.
- Se conserva el sistema tipográfico, la paleta, el fondo, los filetes editoriales y el idioma ES/EN del portfolio.
- El movimiento es opcional y prescindible: la jerarquía debe entenderse sin animación y con movimiento reducido.

## Decisiones que faltan antes de cerrar el diseño

1. **Relato:** ¿se formula explícitamente la transición cocina → software o se deja que las fechas y los capítulos la comuniquen?
2. **Peso del empleo actual:** ¿Creators Co. recibe un tratamiento algo más amplio o las tres experiencias de desarrollo mantienen exactamente el mismo peso?
3. **Experiencia previa:** ¿se conserva una línea por cada empresa (UDON, PEZ TOMILLO, Alsea y Hilton Foods) o se agrupan cocina y logística bajo un resumen con las empresas listadas?
4. **Fechas:** ¿los periodos existentes están confirmados y pueden mostrarse tal cual? Evitar inferir meses ausentes o solapamientos.
5. **Vista completa:** ¿hay contenido adicional aprobado que justifique una página o modo expandido, o se elimina el control redundante?
6. **Profundidad de las cards:** ¿se mantienen los resúmenes actuales y las tecnologías como etiquetas, o se quiere reducir a cargo, empresa, fechas y una sola frase?
7. **Orden:** ¿orden inverso con el puesto actual primero, recomendado para evaluación rápida, o cronología ascendente para enfatizar evolución?

## Por terminar antes de implementación

- Confirmar la dirección A y resolver las decisiones 1–5; las decisiones 6–7 se pueden cerrar en el prototipo si el texto existente las sostiene.
- Revisar los datos y textos en ES/EN, sobre todo los periodos, el nivel de detalle y la explicación de la transición.
- Bosquejar escritorio y móvil para validar la jerarquía, longitud y ritmo con el contenido real.
- Definir qué ocurre con foco de teclado, enlaces, lectores de pantalla y movimiento reducido; evitar interacciones que escondan el contenido principal.
- Comprobar el resultado dentro del flujo real de la portada y su relación con Formación y Proyectos, para evitar repetir hitos educativos o detalles ya explicados en otra sección.
- Solo entonces preparar un plan de implementación con archivos y verificaciones concretos.

## Criterio de éxito

En una mirada se identifica el trabajo de software y su progresión; las tres experiencias principales se pueden comparar sin abrir controles; la experiencia anterior queda presente y comprensible sin dominar la sección; ningún dato se duplica con Formación; y el resultado conserva la continuidad visual, la lectura móvil, el teclado, ambos idiomas y la preferencia por movimiento reducido.
