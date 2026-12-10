# Marca del header y hero — 9 de diciembre de 2026

Dos maquetas interactivas sobre Hoja 001. Se sirven con el servidor de desarrollo (`hoja-001`, puerto 8081), que aporta el retrato y las portadas reales:

- `http://localhost:8081/docs/maquetas/2026-12-09-header-marca-maquetas.html` (`#0`, `#a`, `#b`, `#c`)
- `http://localhost:8081/docs/maquetas/2026-12-09-hero-maquetas.html` (`#0` a `#5`, con conmutador escritorio / móvil 390)

Estado: marca del header decidida e implementada (C, firma recta). Hero pendiente: segunda ronda más abajo.

## Marca del header

| Opción | Idea | A favor | En contra |
| --- | --- | --- | --- |
| Actual | «aoe» en Bricolage 250 con final desvanecido | Discreta | Sigla sin significado; el desvanecido parece un fallo a tamaño pequeño |
| A · Monograma gótico | «Aoe» en Grenze Gotisch con el rombo rojo de las cintas | Máxima coherencia con cintas y numeración | Sigue siendo sigla; la gótica pide ≥ 24 px |
| B · Nombre editorial | «Alejandro Olivares» + «Escapa» desvanecido; en móvil sin apellido | Se lee quién eres; hereda el gesto actual | Repite el nombre del hero; ocupa ~240 px |
| C · Firma | Rúbrica «Alejandro» con subrayado al pasar | La más personal | Tres firmas en la portada: obliga a replantear la del hero |

Decisión: **C · Firma**, recta (paralela al eje x, sin el giro del hero), a 2,9 rem, con área de 44 px y subrayado de tinta al pasar o enfocar. La recomendación previa era B: era la única que resuelve el problema real (que se entienda de quién es la web) sin cambiar el sistema; A es la alternativa si se prefiere marca frente a claridad.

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

## Hero, segunda ronda

Maqueta: `http://localhost:8081/docs/maquetas/2026-12-09-hero-ronda-2.html` (`#0`, `#6`, `#7`, con conmutador escritorio / móvil 390).

Diagnóstico del hero actual (1440 × 900): 127 px muertos entre la etiqueta y el nombre, 264 px vacíos sobre el retrato, el rol ocupa la mitad de su columna y, con la firma ya en el header, la del hero queda duplicada.

### Seis ángulos para decidir

1. **Trabajo**: qué tiene que conseguir el primer viewport (que se entienda quién eres, qué haces y adónde ir).
2. **Mensaje**: una frase de posicionamiento con hechos comprobables, no adjetivos.
3. **Espacio**: el aire debe agrupar, no separar; nada vacío sin función.
4. **Retrato**: ¿suma confianza o solo decora? La ilustración low-poly viene de la etapa del escritorio y es el origen de la duda.
5. **Sistema**: tipos, rojo solo en acciones y la marca «ahora»; una firma por pantalla.
6. **Acabado**: alineación a rejilla, una sola animación, móvil a 320 px.

### Propuestas

| Opción | Idea | A favor | En contra |
| --- | --- | --- | --- |
| 6 · Lámina | Nombre, lead y ficha rayada (Ahora, Recorrido, Stack) a la izquierda; retrato enmarcado como lámina con pie a la derecha | Se lee como una ficha profesional; el retrato queda contenido y deja de flotar | Depende del retrato; la ilustración sigue siendo la que es |
| 7 · Titular | Cabecera con nombre y rol; frase grande «Construyo sistemas, integraciones e IA aplicada.»; banda de tres columnas | La más editorial y rápida de leer; no depende de la imagen | Sin cara: menos cercana |

Recomendación: **6 · Lámina** si se mantiene el retrato; **7 · Titular** si se retira. En ambos casos el hero pierde la firma (ya vive en el header) y la etiqueta superior, y habría que crear las claves nuevas en EN y ES. A medio plazo, una fotografía real en blanco y negro resolvería la duda del retrato mejor que cualquier composición.

## Maquetado final del hero 7 (2026-12-10)

Maqueta: [2026-12-10-hero-maquetado-final.html](2026-12-10-hero-maquetado-final.html).

Fallos de la primera implementación: filetes de dos anchos (cabecera al ancho del contenido, banda de borde a borde), frase topada a 15ch que deja vacío ~45 % del ancho, una columna entera para dos botones, columnas de la banda con etiquetas distintas y rol flotando a la derecha del nombre.

Base común: rejilla de 12 columnas; frase en 9 y acciones en las 3 restantes, alineadas con la última línea; todos los filetes al ancho de `.wrap`; banda de dos columnas gemelas con la misma etiqueta mono en una columna fija, y «ahora» marcado solo por el rombo rojo de las cintas.

| Opción | Cabecera | Hero |
| --- | --- | --- |
| A | Firma, siempre visible | «Alejandro Olivares Escapa, desarrollador full-stack en León.» y la frase |
| B | Nombre y rol en mono | Firma y la frase |
| C | Nombre y rol en mono | La frase, firmada a la derecha de la última línea; acciones debajo |

Recomendación: **C**. Las tres eliminan el mecanismo de ocultar la firma de la cabecera con el scroll.

Decisión: **A**, con dos ajustes: las acciones vuelven a la banda en un tercer cuadro ajustado a su contenido (botones centrados) y la firma de la cabecera pasa de 2,9 a 3,4 rem. Con tres cuadros, las etiquetas de Ahora y Recorrido van sobre el texto para no estrecharlo. Tras revisarlo: la firma a 3,4 rem invadía la cinta y el filete, así que baja a 2,6 rem; el ancho máximo de `.wrap` sube de 88 a 104 rem para aprovechar las pantallas grandes, el filete de la cabecera mide lo mismo que los de la banda (ancho de contenido) y «Ahora» lleva mayúscula y el mismo color que «Recorrido».

Revisión final: se cambia a **B**, con ajustes: la firma del hero dibuja el nombre completo y es el `h1`; la cabecera lleva el nombre en texto con el rol y León en mono (en móvil, solo el nombre); el hero vuelve a llenar la pantalla; «Ahora» y «Recorrido» con mayúscula inicial y sin rombo; en la cinta de la cabecera, «Sistemas» pasa a «Sistemas e integración».
