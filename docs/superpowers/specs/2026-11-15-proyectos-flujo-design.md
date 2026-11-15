# Proyectos: descubrimiento, comparación y caso individual

Fecha: 15 de noviembre de 2026.
Estado: especificación propuesta para aprobación; no acredita implementación.
Complementa las fases 1 y 5 del roadmap de cierre. El roadmap sigue siendo la única lista de trabajo.

## Objetivo

Dar una función distinta a cada vista sin obligar a recorrer tres pantallas para abrir un proyecto:

- Portada: descubrir el trabajo y filtrar por plataforma.
- Archivo: comparar alcance, funciones y tecnologías por contexto.
- Ficha: examinar el producto, su construcción y sus límites.

Audiencia: equipos de selección y colaboradores que evalúan el perfil de software.
Conservar siete casos, rutas, idiomas, medios aprobados y el sistema visual actual.

## Alternativas consideradas

1. Catálogo técnico ampliado: mantiene todos los casos en portada y añade información comparable en el archivo. Recomendación desarrollada aquí; pendiente de aprobación final.
2. Selección reducida en portada: simplifica el recorrido, pero contradice la preferencia actual de mostrar todos los proyectos.
3. Eliminar el archivo: reduce pasos, pero pierde la lectura por categorías y la comparación de alcance.

## Portada: descubrir

- Título «Mis proyectos» y una frase de contexto debajo.
- Acción «Explorar proyectos en detalle» que abre /projects.
- Filtros de selección única: Todos, Android, iOS, Web y Sistemas IA.
- Todos seleccionado por defecto. Mantener el orden actual del catálogo al filtrar.
- Filtro en la URL; sobrevive a recarga, cambio de idioma y navegación atrás.
- Tarjetas breves con portada actual, plataforma/contexto, nombre, resumen y acceso a la ficha.
- Cada tarjeta abre directamente /projects/:id. El archivo es una alternativa para comparar, no un paso obligatorio.
- El estado de desarrollo solo aparece cuando está definido en el catálogo.
- Separación clara: título → descripción → filtros → lista. No pegar filtros a tarjetas.

## Archivo: comparar

Ruta /projects. Título «Mis proyectos en detalle», sin descripción general debajo.

Conservar los grupos en este orden:

1. Desarrollo móvil · Máster: GameVision y MatchVision.
2. Proyectos personales: Casa Húmedo, BD Películas y Sync App.
3. Ecosistema IA: Copiloto + Cerebro y AE Agent Harness.

El archivo no repite los filtros de portada. Su herramienta de exploración es la agrupación por contexto.

### Tarjeta ampliada

Una fila editorial por proyecto. Mismo ancho y altura entre tarjetas de esta vista para una combinación dada de idioma y viewport. Puede ser más alta que la tarjeta breve de portada.

Contenido, en orden:

1. Medio existente, sin modificar el encuadre aprobado.
2. Plataforma, contexto y estado real cuando corresponda.
3. Nombre del proyecto.
4. Una frase específica sobre qué se construyó, en lugar de repetir literalmente el resumen de portada.
5. Dos aspectos representativos del alcance, expresados de forma breve.
6. Hasta tres tecnologías relevantes del catálogo, seleccionadas por utilidad explicativa.
7. Acción visible «Ver caso completo».

Toda la fila es un único enlace a la ficha. Las tecnologías y aspectos son texto, sin enlaces o botones anidados. No añadir repositorios, demos ni controles de galería dentro de la tarjeta.

No añadir estadísticas, años, clientes, resultados o responsabilidades inferidos. Cuando un caso no sostenga dos funciones de producto, usar dos aspectos de su alcance documental; no rellenar con promesas.

### Material de partida para cada caso

Estas selecciones orientan el trabajo editorial; deben contrastarse con CONTENT.md y las fuentes antes de convertirlas en copy público definitivo.

| Caso | Qué distinguir en el archivo |
| --- | --- |
| GameVision | Búsqueda con RAWG y biblioteca personal; Kotlin/Compose y arquitectura documentada. |
| MatchVision | Consulta de información futbolística y autenticación/perfil; SwiftUI, API-Football y Firebase. |
| Casa Húmedo | Presentación editorial y carta; concepto de reserva directa, claramente identificado como demo. |
| BD Películas | Importación incremental y enriquecimiento de datos; catálogo consultable y recomendaciones explicadas. |
| Sync App | Exploración de Health Connect y análisis por reglas; estado en desarrollo. Coaching con IA no se presenta como operativo. |
| Copiloto + Cerebro | Solo alcance ya autorizado y demostrable del asistente/sistema de conocimiento. Revisión de publicación pendiente antes de ampliar el relato profesional. |
| AE Agent Harness | Especificaciones de especialistas y procedimientos de evaluación; marco documental en desarrollo, sin afirmar interoperabilidad verificada. |

## Ficha: profundizar

Mantener /projects/:id y la galería actual, con controles accesibles y vídeos bajo demanda.

La ficha desarrolla lo que la tarjeta anticipa:

- Qué es el proyecto y qué permite hacer.
- Funciones verificadas que necesita ese caso, sin imponer tres a todos.
- Decisiones técnicas con explicación concreta cuando exista evidencia.
- Estado, límites y evidencia disponible mediante enlaces ya aprobados.

Retirar bloques de «pendiente de documentación» al preparar el contenido específico. Omitir secciones vacías. Evitar repetir tecnologías sin aportar explicación. Mantener el relato inferior abierto, sin acordeones.

## Navegación

- Portada → ficha: volver recupera filtro y posición del catálogo de portada.
- Portada → archivo: abre la cabecera del archivo; el catálogo completo conserva sus categorías.
- Archivo → ficha: volver recupera la tarjeta y posición del archivo.
- Acceso directo a una ficha: retorno al archivo.
- Atrás/Adelante del navegador conserva rutas, filtros y posición con RouteScroll.
- Los IDs desconocidos mantienen NotFound.

## Diseño, dimensiones y adaptación

- Conservar paleta Porcelana/Petróleo, tipografía y marcos existentes.
- Sin bento, tarjetas alternas, tamaños privilegiados ni reordenación visual.
- Escritorio: medio a la izquierda y contenido a la derecha; una proporción común para todas las filas de cada vista.
- Mismos bordes, radios, padding, columnas, separación y alineación de las tarjetas.
- Móvil: medio arriba y contenido debajo; proporción de imagen común y contenidos completos.
- La altura uniforme se obtiene con una geometría compartida y contenido editorial acotado. No usar line-clamp ni recortar texto para forzar igualdad.
- Si un texto o el zoom de accesibilidad necesita más espacio, aumentar la altura común del conjunto. No fijar un alto que oculte contenido.
- La altura no debe variar al aplicar un filtro: la referencia es el catálogo completo en ese viewport/idioma.
- Movimiento limitado a feedback y transiciones breves; contenido visible sin animación y soporte de movimiento reducido.

## Datos e implementación prevista

- case-studies.ts sigue siendo la autoridad de catálogo, clasificación, medios, tecnologías y URLs.
- Añadir referencias de traducción para la frase ampliada y dos aspectos del archivo; no duplicar proyectos ni copiar datos técnicos a componentes.
- ES/EN tienen las mismas claves y estructura. Ajustar longitud y saltos en ambos idiomas.
- Index.tsx consume el resumen breve y filtros; ProjectsArchive.tsx consume el contenido ampliado por grupos; ProjectCase/ProjectStory desarrollan el caso.
- ProjectMedia conserva la configuración selectiva existente. No añadir recursos ni cambiar encuadres para esta fase.
- Actualizar el título y metadatos de /projects de forma coherente con la vista ampliada.

## Criterios de cierre

- La portada permite descubrir y filtrar los siete casos.
- Cada tarjeta del archivo aporta información específica adicional respecto de portada.
- Cada ficha ofrece profundidad adicional respecto de su tarjeta ampliada.
- Todas las tarjetas de cada vista tienen las mismas dimensiones y separación en la revisión de ES/EN a 1440, 902, 768, 390 y 320 px.
- Las mismas dimensiones se conservan al filtrar, incluyendo categorías de uno y dos resultados.
- Sin desbordamiento, texto cortado o controles inaccesibles; revisión adicional con zoom de texto.
- Filtros por teclado con estado anunciado; enlaces con foco visible; orden DOM igual al visual.
- Retornos, recarga y Atrás/Adelante comprobados desde ambos orígenes y acceso directo.
- Build/typecheck, pruebas de filtros/datos/rutas y pruebas de navegador pertinentes pasan; documentar cualquier comprobación que no pueda ejecutarse.
- No marcar como verificados contenido, medios o resultados pendientes solo por implementar su presentación.

## Límite de esta especificación

No incluye nuevos medios, backend, publicación, métricas de impacto ni nuevos proyectos. La revisión de contenido y permisos del roadmap sigue aplicando. El copy final se valida en la pasada editorial; los datos necesarios para construir las tarjetas deben estar verificados antes de mostrarlos.
