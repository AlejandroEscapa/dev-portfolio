# Roadmap editorial y visual · 11 de noviembre de 2026

Documento de ejecución futura basado en la [auditoría anti-slop](2026-11-11-auditoria-anti-slop.md). La meta no es aplicar una estética de moda ni hacer que la web parezca «menos IA» mediante decoración. Es que cada frase, interacción y elemento visual aporte información concreta sobre Alejandro o sus proyectos.

## Resultado que buscamos

- Las siete fichas explican solo lo que el material aprobado permite afirmar; el contenido de cada una tiene la longitud y los bloques que necesita.
- La sección inferior añade contexto al resumen superior en vez de repetirlo, y no muestra controles que solo contienen un aviso de contenido pendiente.
- Los textos ES y EN suenan naturales en cada idioma y describen la misma realidad.
- El visitante puede descubrir las tecnologías y entender qué partes son demo, concepto o trabajo en desarrollo sin tener que adivinarlo.
- La presentación visual conserva el lenguaje editorial existente y da prioridad a contenido real aprobado.
- La navegación, el orden del catálogo, el teclado, los enlaces directos, la adaptación a 320 px y el movimiento reducido siguen funcionando.

## Cómo usar este documento

Ejecutar una fase cada vez, en el orden indicado. Cada fase termina en una revisión local antes de empezar la siguiente. Las propuestas de texto de la auditoría son borradores para discutir, no autorización para publicarlas. Antes de trabajar, comprobar `git status`, la rama `redesign/ego-v2`, los cambios del propietario y el mapa vigente en `docs/CODEBASE-MAP.md`; no restaurar ni sobrescribir cambios existentes.

La auditoría cubrió el código actual, escritorio a 1265 px y partes de la experiencia a 320 px. No revisó visualmente todas las fichas en todos los idiomas y estados, ni fue una auditoría WCAG o de rendimiento completa. La verificación integrada de la fase 6 cubre esas combinaciones relevantes para este alcance.

## Restricciones que aplican a todas las fases

- Publicar solo hechos y descripciones comprobados en las fuentes aprobadas. No inferir empleadores, cargos, fechas, notas, métricas, impacto ni estado de proyecto.
- Mantener el catálogo aprobado de `src/data/case-studies.ts`. Añadir enlaces a repositorios solo cuando sean públicos y estén verificados. Una lectura de repositorio privado puede orientar la investigación, pero no autoriza a divulgar su contenido.
- No añadir CV, capturas privadas, demos, materiales de clientes ni medios sin revisión y aprobación explícita. Los medios actuales tampoco autorizan por sí solos medios nuevos.
- Describir los tres años en hostelería como etapa mientras financiaba la formación solo cuando ayude al contexto. No inventar nombres de empleadores ni fechas.
- Añadir y revisar cada clave pública tanto en inglés como en español, en `src/i18n/translations.ts`.
- El contacto sigue siendo `mailto:`: el texto no debe sugerir que la web envía mensajes automáticamente.
- Usar `src/styles/tokens/*.json` como origen de tokens compartidos; generar CSS/TS con `npm run tokens`, sin editar `src/styles/generated/*` manualmente.
- Preservar acceso por teclado, foco visible, enlaces y botones semánticos, diseños desde 320 px, `prefers-reduced-motion`, estado de ruta/idioma, mosaico de cinco elementos, orden de catálogo/teclado, casos incompletos, retorno contextual y fallback a `/projects`.
- Mantener el alcance de lanzamiento de `AGENTS.md`: no merge, PR, deploy de producción ni push de preview hasta que el propietario apruebe la audiencia y el efecto del push.

## Mapa de archivos

| Archivo | Responsabilidad en este roadmap |
| --- | --- |
| `docs/design/2026-11-11-auditoria-anti-slop.md` | Evidencia A1–A12, diagnóstico y propuestas iniciales. No duplicar el informe en este roadmap. |
| `src/components/ProjectStory.tsx` | Presentación de funcionalidades y detalles desplegables en cada ficha. Hoy fuerza tres funcionalidades y crea un placeholder por defecto. |
| `src/data/case-studies.ts` | Catálogo e información estructural de los siete casos. No expandir el catálogo como parte del rediseño editorial. |
| `src/i18n/translations.ts` | Copy público EN/ES, incluidos resúmenes, funcionalidades, detalles, hero, stack, experiencia, contacto y footer. |
| `src/pages/ProjectCase.tsx` | Orden de galería, resumen, nota de estado, tecnologías, enlaces y sección narrativa. Preservar el comportamiento de retorno. |
| `src/components/Tools.tsx` | Descubrimiento de grupos y tecnologías; interacción actual expansible y desplazable. |
| `src/components/Experience.tsx` | Experiencia agrupada y cronología completa; mantener acordeón de una sola sección abierta y timeline. |
| `src/pages/Index.tsx` | Composición de portada, secciones y orden del contenido. |
| `src/pages/ProjectsArchive.tsx` y componentes de tarjetas | Archivo y mosaico editorial. Mantener orden de catálogo y teclado. |
| `src/index.css` | Estilos de hero, herramientas, experiencia, tarjetas, fichas, espaciado y media queries. |
| `src/styles/tokens/*.json` y `src/styles/generated/*` | Valores compartidos y sus artefactos generados; solo los JSON son editables a mano. |
| Pruebas de componentes, i18n, rutas y e2e existentes | Pruebas a localizar en cada fase; añadir casos donde una condición nueva carezca de cobertura. |

Los números de línea de la auditoría son evidencia del estado del 11 de noviembre y pueden cambiar antes de ejecutar una fase. Volver a localizar los selectores por nombre y confirmar el estado antes de editar.

## Fase 0 · Preparar evidencia y estado de publicación

**Problemas:** prerrequisito para A1–A6 y A9; evita convertir un texto provisional en una afirmación pública.

**Entregable:** una matriz interna por caso con cada afirmación prevista, fuente, estado (implementado / demo / concepto / previsto / por comprobar) y visibilidad permitida. No se muestra en la web.

**Trabajo:**

1. Confirmar rama y estado del árbol; separar los cambios previos de esta intervención y no incluirlos accidentalmente en una revisión.
2. Tomar los siete IDs de `src/data/case-studies.ts`: `gamevision`, `matchvision`, `bd-peliculas`, `casahumedo`, `sync-app`, `copiloto-cerebro` y `ae-agent-harness` (verificar los IDs exactos en el catálogo antes de usar la lista).
3. Revisar para cada caso el material fuente aprobado disponible: README, código relevante, demo accesible, nota de estado y texto actual. Registrar archivo o URL concreta y qué afirma realmente.
4. Distinguir la función comprobada de la anunciada. En particular: las capturas ficticias de Sync, el coaching con IA previsto, el carácter conceptual de Casa Húmedo, las ilustraciones conceptuales de AE Agent Harness y las funciones de Copiloto + Cerebro que requieren revisión de publicación.
5. Marcar información de repositorios privados como interna. No copiar fragmentos, arquitectura sensible ni detalles laborales privados al copy público sin una autorización explícita.
6. Señalar vacíos de evidencia como preguntas para el propietario, no rellenarlos con texto verosímil.

**Criterio de salida:** toda afirmación que se quiera conservar, añadir o ampliar tiene una fuente y una condición de publicación; los puntos dudosos quedan identificados. Si no puede verificarse, no pasa a copy público.

**Revisión del propietario:** confirmar redacción y autorización de publicación del caso Copiloto + Cerebro y de cualquier afirmación no claramente cubierta por fuentes públicas aprobadas. No detener mejoras de copy que sí estén respaldadas.

## Fase 1 · Hacer que las fichas expliquen proyectos distintos

**Problemas:** A1, A2, A3 y A11. Depende de la matriz de evidencia de la fase 0.

**Entregable:** `ProjectStory` presenta una estructura común, pero cada ficha tiene solo las funcionalidades y los apartados que aportan información distinta y comprobada.

**Decisiones de diseño:**

- Mantener la jerarquía actual de título de sección, contenido visible y detalles progresivos.
- No imponer tres funcionalidades ni tres desplegables. Un caso puede tener una, dos, cuatro o ninguna funcionalidad separable si eso refleja mejor sus fuentes.
- Evitar campos vacíos, tarjetas fantasma y controles «Más detalles» que abren una frase de pendiente. El contenido incompleto permanece en la matriz hasta que se documente; no se publica como relleno.
- Los detalles se nombran por el tema real (por ejemplo, importación y conservación de datos) en vez de etiquetas que repiten «tecnologías» o «una decisión del proyecto».
- Mantener `<details>/<summary>` nativos salvo que haya un problema verificado que justifique otro control; comprobar foco, indicador de abierto, lectura del nombre y posibilidad de abrir con teclado.
- La sección inferior explica relaciones o decisiones. La lista de tecnologías se queda en la ficha superior y no se vuelve a copiar debajo.

**Pasos de implementación:**

1. Diseñar el modelo mínimo de contenido en TypeScript, preferiblemente junto al catálogo, con listas opcionales de funcionalidades y detalles localizables. Evitar acoplar la estructura al ID del caso o a contadores especiales dentro del JSX.
2. Migrar los siete casos con contenido que pase la matriz de evidencia. Cambiar simultáneamente las claves EN/ES; quitar claves públicas que no se usen cuando sea seguro hacerlo.
3. En los casos con poca información, conservar la jerarquía visual sin inventar una sección vacía ni una promesa de contenido futuro. Definir expresamente si el título general se oculta cuando no hay contenido.
4. Revisar el caso BD Películas como referencia de especificidad: mantener la actualización incremental y explicar qué preserva, sin presentar el mismo comportamiento en dos bloques.
5. Reescribir los casos de MatchVision y AE Agent Harness donde las tres columnas actuales repiten el resumen o entre sí. Los títulos y cantidad de funciones deben derivarse de la evidencia, no de simetría visual.
6. Comprobar la estructura de ambos idiomas con una comprobación de claves requerida/localizada o la utilidad de traducciones existente; no permitir que falte la traducción de un bloque presente.

**Archivos principales:** `src/components/ProjectStory.tsx`, `src/data/case-studies.ts` (si adopta estructura de contenido), `src/i18n/translations.ts`, `src/index.css` y pruebas de `ProjectStory`/casos.

**Verificación:** pruebas de render para cantidad variable y ausencia de contenido; correspondencia bilingüe; navegación por teclado de cada `<summary>`; visual local de una ficha breve, BD Películas con varios detalles y una ruta con estado/demo. Verificar que título, summary y bloque de tecnologías no se duplican.

**Criterio de salida:** cada pieza inferior aporta un dato nuevo y rastreable; no aparece un control sin contenido; no hay claves ES/EN asimétricas; la ficha sigue leyéndose bien si solo hay un bloque.

## Fase 2 · Editar el copy general sin sustituirlo por frases de plantilla nuevas

**Problemas:** A4, A5, A6 y la parte de A11 relacionada con nombres y tono. Depende de confirmar el contenido factual de la fase 0; puede ejecutarse en paralelo técnico con fase 1, pero requiere revisión editorial separada.

**Entregable:** texto de portada y cierre breve, específico, natural y fiel; traducciones adaptadas por idioma.

**Trabajo:**

1. Hero: quitar la repetición entre la lista de especialidades y el párrafo. Conservar solo una enumeración de áreas y usar el otro bloque para explicar el tipo de trabajo, si la evidencia disponible lo permite. La propuesta de A4 («Desarrollo aplicaciones…») es un punto de partida para editar, no texto aprobado.
2. Título principal: revisar «Software que resuelve» junto con el rol y el párrafo; conservarlo solo si la combinación completa aporta una voz propia y no repite la misma promesa.
3. Contacto: reemplazar invitaciones intercambiables por una instrucción profesional sencilla si el propietario está de acuerdo. Mantener el aviso de que el enlace abre el cliente de correo y el `mailto:` existente.
4. Footer: retirar «café y cariño» salvo que el propietario confirme que representa una preferencia personal que quiere publicar. No inventar una firma informal nueva para sustituirlo.
5. Experiencia: evaluar «Experiencia, paso a paso» y la transición «De trabajar con personas a construir software…». Evitar presentar hostelería como algo ajeno a trabajar con personas. Solo añadir el contexto de financiar la formación si ayuda a entender la trayectoria.
6. Títulos: probar «Proyectos con IA» y «Herramientas que utilizo» contra la intención real de cada sección. Retirar fórmulas tipo «Una decisión del proyecto» al hacer la fase 1.
7. Escribir inglés como copy idiomático, no traducción palabra por palabra. Revisar lectura en voz alta en ambos idiomas y comprobar que CTA, títulos y párrafos no se contradicen.

**Archivos principales:** `src/i18n/translations.ts`, `src/pages/Index.tsx`, componentes de experiencia y footer según ubicación real, pruebas de copy aprobada.

**Criterio de salida:** cada texto describe algo verificable o indica claramente la acción que puede realizar el visitante; EN y ES están completas; no se ha añadido un claim, métrica o promesa no aprobados; el contacto sigue describiendo correctamente el `mailto:`.

**Revisión del propietario:** presentar el copy EN/ES propuesto completo antes de sustituir textos personales cuyo significado dependa de la voz del propietario.

## Fase 3 · Mejorar la lectura del stack y la experiencia

**Problemas:** A8 y parte de A6/A11. Se beneficia de la revisión de copy de la fase 2.

**Entregable:** tecnologías principales visibles sin obligar a explorar una tarjeta; el detalle interactivo sigue aportando contexto y funciona con ratón, tacto y teclado.

**Trabajo:**

1. Definir qué nombres son tecnologías principales con la lista verificada existente; no usar la interfaz como excusa para añadir herramientas que no figuran en el perfil aprobado.
2. Comparar dos tratamientos locales en la composición real: una línea/lista de selección siempre visible más expansión de categorías, o mantener tarjetas con una pista clara del contenido. Elegir el que descubra mejor el stack con menos carga visual.
3. Mostrar una selección comprensible antes de abrir la interacción. La interacción puede revelar la lista completa, iconos o contexto, pero no debe ocultar todas las tecnologías.
4. Revisar las tarjetas altas y estrechas a 320 px, el desplazamiento horizontal, los grupos que quedan fuera del viewport y el indicador de que se pueden recorrer.
5. Conservar `aria-expanded`, relación `aria-controls`, foco visible, una sola categoría activa si ese comportamiento se mantiene, y el scrollIntoView sin saltos bruscos.
6. Revisar los grupos de experiencia: conservar acordeón de una sola categoría abierta y la cronología completa. No quitar datos ni alterar fechas como efecto visual.

**Archivos principales:** `src/components/Tools.tsx`, `src/components/Experience.tsx`, `src/index.css`, traducciones `tools.*` y pruebas/interacciones existentes.

**Verificación:** ratón, teclado (Tab/Enter/Space), tacto o viewport sin hover; 320 px, móvil ancho y escritorio; scroll horizontal; `prefers-reduced-motion`; labels y regiones en lector de pantalla si está disponible.

**Criterio de salida:** al primer vistazo se entiende al menos el stack principal; todo el inventario sigue alcanzable; no aparecen recortes, regiones invisibles o controles sin indicación.

## Fase 4 · Reducir decoración redundante y revisar jerarquía de medios

**Problemas:** A7 y A9. Depende de respetar la aprobación de medios y el orden fijo del catálogo.

**Entregable:** portada, herramientas, experiencia y archivo priorizan retrato, texto y medios que explican el caso; la decoración restante tiene una función clara.

**Trabajo:**

1. Hacer inventario visual de cada recurso actual y marcarlo como identidad (retrato), evidencia del producto, ilustración conceptual o decoración.
2. Evaluar las órbitas del hero por separado del retrato facetado. Conservar el retrato si el propietario lo prefiere; probar quitar o simplificar órbitas redundantes sin cambiar el concepto de identidad.
3. Comparar los fondos borrosos de herramientas y experiencia con fondos simples de tokens. Evitar que el difuminado compita con el texto o sugiera capturas reales que no existen.
4. Retirar o simplificar monogramas y círculos decorativos del copiloto solo si no cumplen una función de identificación. No agregar nuevas ilustraciones generadas para tapar la falta de capturas.
5. Revisar el encuadre de las imágenes ya disponibles por su capacidad de comunicar uso. En concreto, comparar el logo de MatchVision y bienvenida de GameVision con capturas existentes aprobadas; no degradar la jerarquía solo por el patrón de `nth-child`.
6. Mantener el mosaico de cinco elementos y el orden de lectura del catálogo y teclado. Si la importancia de una tarjeta cambia, ajustar el estilo por ID/contenido sin reordenar silenciosamente los elementos.
7. No añadir capturas nuevas ni convertir imágenes conceptuales en supuestas capturas de aplicación. Pedir aprobación explícita del propietario para cada medio nuevo o privado y mantener datos ficticios en las demos.

**Archivos principales:** `src/index.css`, componentes de hero/proyectos/herramientas/experiencia/copiloto, `src/data/case-studies.ts` si cambia solo una referencia ya autorizada, textos alternativos en `src/i18n/translations.ts`.

**Verificación:** comparar antes/después en escritorio y 320 px; confirmar que cada medio conserva su descripción honesta y texto alternativo, que el mosaico soporta grupos incompletos y que la navegación por teclado conserva el orden del catálogo.

**Criterio de salida:** cada imagen tiene una función identificable; decoración secundaria no compite con el texto; no se añadió ningún medio sin permiso; el mosaico y su orden permanecen intactos.

## Fase 5 · Simplificar el ritmo y consolidar valores compartidos

**Problemas:** A10 y A12. Hacer después de estabilizar el contenido de las fases 1–4; el contenido determina la altura real de los bloques.

**Entregable:** un ritmo vertical coherente desde la ficha superior a la ampliación y un conjunto reducido de escalas compartidas.

**Trabajo:**

1. Medir la separación visual completa entre datos principales, sección inferior, subtítulos, controles desplegables y footer; identificar el elemento que actualmente aporta cada margen/padding.
2. Elegir un solo propietario del espacio entre ficha y ampliación. Evitar sumar margen inferior, margen superior y padding vertical para producir la misma separación.
3. Probar la transición con ficha breve, ficha larga y galería con vídeo en móvil y escritorio. Ajustar proporciones con los tokens existentes antes de inventar valores locales.
4. Agrupar los `clamp()` de títulos y espaciados que realmente expresan una escala repetida. Actualizar JSON de tokens y regenerar con `npm run tokens`; no promover valores únicos solo para reducir líneas CSS.
5. Comparar contraste, longitud de línea, jerarquía del H1/H2/H3, líneas debajo de subtítulos y pie. Evitar subrayar cada título: el acento del hero y las reglas cortas de ficha tienen funciones distintas.

**Archivos principales:** `src/index.css`, `src/styles/tokens/*.json`, artefactos generados solo mediante `npm run tokens`.

**Verificación:** `npm run tokens:test`, build/typecheck y revisión visual de 320 px, escritorio y estado con todos los detalles abiertos. Revisar footer en una ficha con poco contenido y otra larga.

**Criterio de salida:** se puede explicar qué regla controla cada separación; no hay hueco acumulado antes del footer; el ritmo sobrevive a la longitud real de contenido.

## Fase 6 · Revisión integrada y decisión de publicación

**Problemas:** cierre de A1–A12 y controles transversales.

**Entregable:** una revisión local reproducible del conjunto, lista de defectos pendientes y contenido exacto que se propondría para preview.

**Matriz mínima de revisión:**

- Las siete rutas de proyecto directas; `/`, `/projects`, filtros de área existentes, IDs desconocidos y ruta desconocida.
- ES y EN: fichas, portada, herramientas, experiencia, contacto, estados de demo/concepto/en desarrollo y contenido desplegable.
- 320 px, viewport móvil corriente y escritorio; una ficha con un solo detalle, BD Películas con varios detalles, vídeo y grupos incompletos en el archivo.
- Teclado desde carga: skip link, navegación, cambio de idioma, tarjetas, acordeón, galería, enlaces de vuelta y `<details>`; foco visible y orden correcto.
- Recarga en ruta profunda, historial atrás/adelante, origen del enlace de regreso y fallback del enlace directo a `/projects`.
- `prefers-reduced-motion`, texto alternativo, títulos accesibles y ausencia de contenido significativo solo en hover.
- Contacto abre correo mediante `mailto:` y no afirma que el sitio envía el mensaje.

**Comandos sugeridos según alcance:**

```sh
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run tokens:test
npm run perf:budget
npm run build
git diff --check
```

No asumir que los resultados anteriores de `CODEBASE-MAP.md` describen esta revisión. La auditoría previa registró un fallo conocido de e2e sobre el texto «opens your email app»; al verificar, confirmar si sigue vigente y distinguirlo de fallos nuevos en vez de corregirlo fuera de alcance automáticamente.

**Criterio de salida:** las pruebas definidas terminan con resultado registrado; cada defecto no resuelto tiene descripción y alcance; las afirmaciones publicables tienen fuente; el propietario puede inspeccionar la versión local y una lista exacta de cambios.

**Aprobación externa al roadmap:** antes de push de preview, el propietario confirma audiencia y efecto del push. Merge, PR y producción requieren la aprobación que establece `AGENTS.md`.

## Registro de progreso

Marcar una tarea solo al completarla y añadir fecha, commit o referencia de revisión local cuando sirva para retomarla. No marcar las fases como cerradas por haber escrito este documento.

- [ ] Fase 0 · Matriz de evidencia y publicación
- [ ] Fase 1 · Estructura y contenido variable de fichas
- [ ] Fase 2 · Copy general ES/EN
- [ ] Fase 3 · Descubrimiento de herramientas y experiencia
- [ ] Fase 4 · Decoración y jerarquía de medios
- [ ] Fase 5 · Espaciado y tokens
- [ ] Fase 6 · Revisión integrada y aprobación de publicación

## Relación con la continuidad del proyecto

Este documento aborda la auditoría del 11 de noviembre. Para el estado global del portfolio, cambios locales, tareas previas, verificaciones recientes y otras dependencias, consultar `docs/CODEBASE-MAP.md`. No actualizar la sección de estado global hasta que una fase se implemente y se verifique; este roadmap no indica que ningún hallazgo esté corregido.
