# Encuadre editorial de capturas móviles

Fecha: 13 de noviembre de 2026. Rama: `redesign/ego-v2`.

## Acuerdo y alcance

El propietario quiere encuadres escogidos por nosotros para las capturas de
GameVision, MatchVision y Sync. Se adaptan al contenedor de portada/archivo y al
detalle. No hay zoom interactivo, arrastre ni animación ligada al scroll.
Se incluye el punto 1 de la revisión: actualizar las tres pruebas unitarias
que quedaron desfasadas al cambiar las galerías y el estado de experiencia.

## Diseño

Cada imagen puede declarar `framing.card` y `framing.detail`. Un encuadre contiene
`fit: "contain" | "cover"`, `position: string` y `zoom: number`. Ausencia de
encuadre conserva la presentación actual. La configuración pertenece a cada
imagen, no al proyecto ni a su posición en la galería. El booleano `preview`
existente distingue tarjeta de detalle en ProjectMedia; no hace falta otro estado.
El alcance inicial son imágenes: los vídeos y sus posters conservan su conducta.

CSS aplica object-fit y object-position, y escala respecto al mismo punto de
origen. La ampliación debe quedar recortada por el contenedor existente. Estos
porcentajes son coordenadas CSS, no un supuesto detector de contenido importante.
Los valores son constantes locales revisadas editorialmente; no proceden del usuario.

En tarjeta se admite destacar la parte superior o central de la pantalla.
En detalle se prioriza conservar información útil: usar contain y zoom 1 si
ampliar corta acciones o texto relevante. No imponer el mismo zoom a todas las
imágenes ni rellenar todo el ancho a costa de perder contexto. Conservar aspecto
y nitidez; no estirar, recrear ni modificar los originales. No añadir marcos de
móvil, controles, servicios de análisis, dependencias ni detectores automáticos.

## Selección de encuadres

Revisar las nueve capturas: GameVision búsqueda/detalle/noticias, MatchVision
inicio/partidos/ajustes y Sync panel/métricas/análisis. Para cada una registrar
fit, posición y escala de tarjeta y detalle, y qué contenido protege. Los números
finales se fijan mirando capturas renderizadas; los ejemplos previos no son valores
aprobados. Si el contenedor cambia de forma, mantener legibilidad antes que llenar.
Portada y archivo comparten el ajuste card; introducir ajustes distintos solo si
la comparación de sus contenedores demuestra que es necesario y explicarlo.

## Aceptación

Sin distorsión ni desbordamiento; navegación y alt intactos; logos relevantes,
títulos y bloques elegidos reconocibles. Comprobar cada medio en detalle y las
portadas en home/archivo, a 1440, 900, 390 y 320 px, incluidos ambos idiomas.
La ausencia de configuración conserva los medios web y los casos sin imagen.
Build y pruebas relevantes correctos; documentar fallos ajenos al alcance.
No ampliar el presupuesto JS ni abordar aurora como parte de este trabajo.
