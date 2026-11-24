# Plantilla de los proyectos — 24 de noviembre de 2026

La revisión final sustituye el ajuste provisional de espacios por una plantilla
común para los siete casos, conservando paleta, fuentes, botones y medios.
Se aplican Taste y frontend-design dentro de la dirección editorial existente.

## Introducción

- Desde 1024 px: nombre con escala acotada, galería de 26rem y ficha con la misma
  altura base. Descripción y tecnologías comparten el estilo de etiqueta; el tipo
  utiliza una lista de definición con etiqueta en negrita. La acción cierra la ficha.
- El resumen redundante bajo el título se oculta en PC. Las claves bilingües
  `case.overview.<id>` condensan hechos ya aprobados para la descripción visible.
- Hasta 760 px se conservan el resumen y la descripción completa; no se limita
  su extensión ni se oculta texto. En tablet la ficha tiene altura flexible.
- Las notas sobre demos permanecen visibles: junto a los medios en tablet/PC y
  dentro de la ficha en móvil.
- La altura de PC es una base de composición, no un recorte: texto ampliado y
  contenido que no quepa pueden aumentar la altura de la ficha. Sin elipsis,
  scroll interno ni `overflow: hidden` en el texto.

## Sobre el proyecto

Dos grupos: funciones e implementación. Cada grupo tiene un título lateral y un
área de contenido. Las funciones usan dos columnas con espacios iguales entre
filas; la implementación conserva un ancho legible. Solo se separan con una línea
los dos grupos principales. No hay separadores verticales ni sangrías por índice.
En móvil se usa una columna y se conserva todo el contenido.

## Verificación

La prueba de las fichas comprueba los siete casos en ambos idiomas a 1024 y
1440 px: altura de medios de 416 px, información contenida en esa altura,
etiqueta de descripción visible, tipo en negrita y resumen de PC oculto.
La matriz responsive cubre además tablet, móvil y texto al 200 %.
Build y presupuesto de bundle correctos; lint sin errores (diez avisos previos).
Chromium: 66 pruebas correctas, más repetición aislada de la prueba de plantilla
después de añadir la comprobación de notas visibles. La suite unitaria terminó
con 161 correctas y un timeout de 5 segundos en el filtro de portada; las cuatro
pruebas de ese archivo pasaron al repetirlo aislado, sin cambiar código ni límites.
Los límites de dispositivos físicos y lector de pantalla siguen documentados en
[la auditoría](2026-11-24-responsive-audit.md).

El inspector de Taste se ejecutó también sobre el build servido con preview a
1440, 865 y 390 px; capturas e informe quedan en
`.taste-skill/project-template-production/` (artefactos locales). Mantiene seis
avisos FAIL estilísticos: detecta el enlace de retorno como etiqueta, el fondo
Aurora, los dos separadores de grupos, una sola imagen de galería visible, el
título acotado y la animación contenida. Se conservan por el alcance solicitado:
mantener la identidad, limitar el título y ordenar una ficha de proyecto, sin
añadir imágenes o animación ajenas al contenido. La descripción de la app está
visible en el primer bloque aunque el detector marque el nombre como título sin
contexto. No se presenta como un resultado de cero FAIL del inspector.
