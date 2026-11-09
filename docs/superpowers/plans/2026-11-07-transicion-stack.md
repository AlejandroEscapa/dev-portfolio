> Histórico: este documento conserva un plan o diseño anterior. El estado y la hoja de ruta vigentes están en [docs/CODEBASE-MAP.md](../../CODEBASE-MAP.md).

# Plan: estabilizar la galería del stack

- Mantener cuatro categorías, títulos horizontales en reposo y selección por ratón, toque y teclado.
- Sustituir el cambio brusco de orientación por dos representaciones visuales del título con una transición coordinada y un único nombre accesible.
- Reservar ancho estable para el contenido y revelarlo después de iniciar la apertura; conservar la información oculta para las tecnologías no seleccionadas.
- Evitar cambios de categoría por el movimiento de las tarjetas bajo un puntero inmóvil; conservar el retorno a reposo al salir.
- Comprobar cambios rápidos, apertura/cierre, teclado, toque, pantallas pequeñas, ambos idiomas y movimiento reducido. Ejecutar pruebas y compilación; revisar el resultado y registrar limitaciones.
