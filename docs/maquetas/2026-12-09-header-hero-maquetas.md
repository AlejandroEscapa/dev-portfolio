# Marca del header y hero — 9 de diciembre de 2026

Dos maquetas interactivas sobre Hoja 001. Se sirven con el servidor de desarrollo (`hoja-001`, puerto 8081), que aporta el retrato y las portadas reales:

- `http://localhost:8081/docs/maquetas/2026-12-09-header-marca-maquetas.html` (`#0`, `#a`, `#b`, `#c`)
- `http://localhost:8081/docs/maquetas/2026-12-09-hero-maquetas.html` (`#0` a `#5`, con conmutador escritorio / móvil 390)

Estado: pendiente de elección. No hay cambios en el código de la web.

## Marca del header

| Opción | Idea | A favor | En contra |
| --- | --- | --- | --- |
| Actual | «aoe» en Bricolage 250 con final desvanecido | Discreta | Sigla sin significado; el desvanecido parece un fallo a tamaño pequeño |
| A · Monograma gótico | «Aoe» en Grenze Gotisch con el rombo rojo de las cintas | Máxima coherencia con cintas y numeración | Sigue siendo sigla; la gótica pide ≥ 24 px |
| B · Nombre editorial | «Alejandro Olivares» + «Escapa» desvanecido; en móvil sin apellido | Se lee quién eres; hereda el gesto actual | Repite el nombre del hero; ocupa ~240 px |
| C · Firma | Rúbrica «Alejandro» con subrayado al pasar | La más personal | Tres firmas en la portada: obliga a replantear la del hero |

Recomendación: **B**. Es la única que resuelve el problema real (que se entienda de quién es la web) sin cambiar el sistema; A es la alternativa si se prefiere marca frente a claridad.

## Hero (de menos a más rompedor)

| Opción | Idea | Coste |
| --- | --- | --- |
| 1 · Afinada | Misma composición sin la etiqueta superior, retrato entero sin fundido, «Hablemos» como segunda salida y fila «ahora» | Bajo |
| 2 · Portada de periódico | Apellido a todo el ancho con la firma encima; tres columnas: rol y «ahora», retrato, índice con datos comprobables | Medio |
| 3 · Hoja de contactos | El hero es la hoja: nombre, retrato y tres piezas reales (Nº 01, 03, 04) | Medio |
| 4 · Tinta | Fondo tinta, nombre en Grenze Gotisch a escala de cartel, retrato en gris y cinta de papel al pie | Medio |
| 5 · Cintas cruzadas | Dos cintas gigantes cruzan delante y detrás del retrato; ficha de papel con rol y acción | Alto; contradice la regla de DESIGN.md de que las cintas no compiten con el contenido y usa el rojo fuera de acciones |

Recomendación: **2 · Portada de periódico**. Da el salto editorial que pide Hoja 001 sin romper sus reglas y mejora la claridad del primer viewport. Si se quiere arriesgar más, **4** es la versión rompedora que sigue siendo coherente con las cintas.

Notas comunes a todas las propuestas:

- La 1, 2, 3 y 5 dividen `home.role_line` en rol y «ahora»; habría que crear las claves en EN y ES.
- La etiqueta «León · desarrollo de software» desaparece en todas: León pasa al rol.
- Solo el retrato se anima al cargar (revelado de abajo arriba); con movimiento reducido no hay animación y las cintas quedan quietas.
- Las cifras del índice de la 2 (7 proyectos, 4 bloques, 2018 → hoy) salen del catálogo, de Cómo trabajo y del eje de Trayectoria.
