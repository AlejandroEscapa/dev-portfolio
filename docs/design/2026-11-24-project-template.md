# Plantilla de los proyectos — 24 de noviembre de 2026

Referencia del diseño fijo publicado en `main` (`6ae7a4c`). La rama
`codex/project-detail-showcase` implementa una [propuesta vertical posterior](2026-11-24-project-showcase.md)
según el nuevo documento del propietario; esta referencia se conserva como historial.

La revisión final sustituye el ajuste provisional de espacios por una plantilla
común para los siete casos, conservando paleta, fuentes, botones y medios.
Se aplican Taste y frontend-design dentro de la dirección editorial existente.

## Introducción

- Se revierte la composición de altura natural por petición del propietario.
  Desde 1024 px, galería y ficha tienen un tamaño prediseñado de 26rem (416 px
  con la escala normal). Se alinean arriba y conservan el mismo marco entre casos.
- La ficha superior contiene exclusivamente descripción, tipo y tecnologías.
  El área de descripción reserva el espacio restante; tipo y tecnologías ocupan
  las filas inferiores, con separación de 1.5rem y una reserva de 8rem para las
  tecnologías, manteniendo sus posiciones entre los siete casos. Los botones se muestran al final
  de «Sobre el proyecto», en el grupo «Enlaces del proyecto».
- El resumen bajo el título está visible en todos los tamaños. Las claves bilingües
  `case.overview.<id>` condensan hechos ya aprobados para la descripción visible.
- Hasta 760 px se conservan el resumen y la descripción completa; no se limita
  su extensión ni se oculta texto. En tablet la ficha tiene altura flexible.
- Las notas sobre demos permanecen visibles: junto a los medios en tablet/PC y
  dentro de la ficha en móvil.
- La excepción al marco fijo es el contenido que requiere más espacio por
  accesibilidad: la altura mínima intrínseca evita solapar texto ampliado. Sin elipsis,
  scroll interno ni `overflow: hidden` en el texto.

## Criterios para futuros contenidos

- La descripción breve debe caber en el marco prediseñado, normalmente dos a
  cuatro frases. Los desarrollos extensos pertenecen al relato inferior.
- Mantener las etiquetas y el orden de campos. Las tecnologías se envuelven en
  nuevas filas. Las acciones permanecen en el bloque inferior de enlaces.
- No añadir texto de relleno ni recortar con elipsis. Las áreas reservadas de la
  plantilla mantienen la disposición entre proyectos con distintas descripciones.
- Los controles de galería y las notas pertenecen al flujo del documento y deben
  ocupar espacio incluso cuando aumentan por idioma o tamaño de texto.

## Sobre el proyecto

Tres grupos: funciones, implementación y enlaces. Cada grupo tiene un título lateral y un
área de contenido. Las funciones usan dos columnas con espacios iguales entre
filas; la implementación conserva un ancho legible. Solo se separan con una línea
los grupos principales. No hay separadores verticales ni sangrías por índice.
En móvil se usa una columna y se conserva todo el contenido.

## Verificación

Revisión de marco fijo: 15 pruebas unitarias de las fichas, relatos, catálogo y
traducciones correctas; cinco pruebas seleccionadas de Chromium y diez de
Firefox/WebKit verifican la nueva disposición. Los botones se comprueban dentro
del relato y fuera de la cabecera. La plantilla comprueba también las posiciones
relativas de tipo y tecnologías entre los siete casos en ambos idiomas.
El diseño de altura natural documentado en la revisión siguiente queda sustituido.

Revisión de densidad de contenido: build correcto, lint sin errores y bundle
dentro de presupuesto (JS inicial 78,6 KB / 80 KB, CSS 27,0 KB / 30 KB).
Cinco pruebas seleccionadas de Chromium cubren rutas, ambos idiomas, reflow,
las siete fichas y el cambio entre copy corto y largo. Diez pruebas de
Firefox/WebKit cubren 1024/1440 px y texto al 200 %. Todas correctas.
Las cifras que siguen documentan la verificación anterior de la plantilla completa.

La prueba de las fichas comprueba los siete casos en ambos idiomas a 1024 y
1440 px: medios y ficha de 416 px, acciones en los detalles inferiores,
etiqueta de descripción visible, tipo en negrita y resumen bajo el título visible.
Una prueba adicional sustituye temporalmente la descripción por una frase y por
un texto de longitud editorial normal para comprobar que el marco mantiene
su tamaño sin solapar el tipo. Es contenido de prueba, no copy publicado.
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
