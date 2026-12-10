# Hero: cinco direcciones y título de Proyectos (2026-12-10)

Maqueta: [2026-12-10-hero-cinco-direcciones.html](2026-12-10-hero-cinco-direcciones.html). Requiere `npm run dev` (configuración `hoja-001`). El estado se guarda en el hash: `#<opción>/<copy>/<proyectos>/<ancho>`, por ejemplo `#c/p/despues/d`.

## Diagnóstico del hero actual (`feat/pulido-final`, 1440 × 900)

- **Nombre repetido.** El nombre completo aparece dos veces en 260 px: en la cabecera y en la firma, que hace de `h1`. Rol y León se repiten en la cabecera y en la cinta, y la cinta repite la frase («Sistemas e integración», «IA aplicada»).
- **Vacío estructural.** El hero ocupa el 100 % del alto con solo tres bloques de texto. Quedan unos 200 px muertos entre la cabecera y la firma, y en torno al 45 % derecho por encima de las acciones está vacío.
- **Sin trabajo en el primer pantallazo.** En un portfolio (modo Experience), la obra tiene que asomar antes del scroll.
- **El dato más fuerte, enterrado.** Creators Co. y el WMS en producción van en letra pequeña.
- **Acciones con nombres distintos.** «Escríbeme» en el hero, «Hablemos» en la navegación y «Contáctame» en el contacto.
- **Fallo en la banda.** El `.wrap` de la banda se encoge dentro del flex en columna del `.hero` y mide 1009 px frente a los 1329 px de la cabecera. Contradice DESIGN.md, que pide que los filetes de la banda tengan el ancho de la cabecera. Arreglo: `.hero > .wrap { width: 100% }`. Se aplica junto con la dirección que se elija.

## Direcciones

| Opción | Nombres | Llena con | Gana | Cuesta |
| --- | --- | --- | --- | --- |
| A · Titular firmado | 1 y la firma «Alejandro» | Alto natural; asoma Proyectos | Mínimo riesgo, casi todo CSS | Sigue siendo un hero de texto |
| B · Portada con piezas | 1 | Hoja 2×2 de piezas reales | La obra antes del scroll | Eco con la hoja de Proyectos |
| C · Plano del sistema | 1 | Esquema SVG de 1 px de tu trabajo actual | El más tuyo; explica qué haces | Componente nuevo (unas 80 líneas); pequeño en móvil |
| D · Monograma | 1 y las iniciales | «AOE» gótico en trazo | Gráfico y barato | Dice poco; compite en móvil |
| E · Retrato en tinta | 1, la cara y la firma | Retrato tratado como impresión | Cercanía | Disimula el low-poly; pide una foto real |

En todas, el nombre completo queda solo en la cabecera y la banda va a todo el ancho.

**Copy propuesto** (conmutador «propuesto»): «Conecto almacén, tienda y ERP, *y construyo apps e IA aplicada.*». Sale de hechos verificados (WMS, Magento, Odoo y apps Android). Es una propuesta y requiere aprobación.

## Recomendación

**C, con el copy propuesto.** Es la única dirección que llena el hueco con información, no con decoración. Además pone delante el WMS en producción, que es lo que te diferencia. Si se quiere el mínimo cambio, A es la alternativa segura.

## Segunda vuelta: A1, A2 y A3 (sobre A)

Partimos de A con las condiciones del propietario:

- **Firma en la cabecera.** «Alejandro», a 2.5rem y con su animación de escritura, va centrada entre la navegación y el selector de idioma. El conmutador «Firma» la pasa a la izquierda.
- **Centrado vertical de la firma.** La caja se ajusta a 0,5em, la altura del cuerpo de las minúsculas. Medido a 40 px, el cuerpo (x-height) y la tinta completa quedan centrados en el mismo punto, porque el bucle de la A compensa la J. Su centro está a 0,5 px del eje de la barra (conmutador «eje»). La J y la A sobresalen sin aumentar el alto de la cabecera.
- **Hero a pantalla completa.** Cinta, cabecera y hero suman el alto de la ventana (900 px en escritorio).
- **Banda al pie, en tercios.** Ahora, Recorrido y acciones ocupan 1/3 cada uno. En el tercer cuadro, «Ver proyectos» va a la izquierda y «Escríbeme» a la derecha.
- **Copy y etiqueta.** Se usa el copy actual. «Ahora» va sin rombo en toda la maqueta; la web real ya no lo lleva.

| Opción | Bajo la frase | Gana | Cuesta |
| --- | --- | --- | --- |
| A1 · Nombre y puesto | Nombre completo y «Desarrollador full-stack · León» | La más clara; el nombre sale una sola vez | La que menos llena |
| A2 · Puesto al detalle | Puesto y sede, y el stack de Creators Co. en etiquetas | El stack se ve sin hacer scroll | Se solapa con «Ahora» y hay que mantenerlo |
| A3 · Sobre mí y formación | Cómo trabajas con la IA, y DAM (2023) y máster (2026) | Criterio y credenciales | Mucho texto; repite parte de Trayectoria |

Todo el texto sale de `translations.ts`: `home.role`, `home.lede`, `experience.creators.detail` y `education.*`. El nombre corto del ciclo («Técnico Superior en DAM») y el del máster son abreviaturas de los títulos completos.

## Decisión e implementación

Elegida **A1**, con ajustes del propietario ya aplicados en la web:

- La línea bajo la frase dice «Alejandro Olivares Escapa | Desarrollador full-stack en León», en la fuente display a peso 400. El nombre va en tinta y es el `h1`; el puesto va en gris, separado por un filete vertical fino.
- En la misma línea, tras otro filete, van los iconos de Java, Kotlin, PHP, SQL Server y Claude, pequeños y en tinta. Se añaden más en `heroTech`, en `Index.tsx`.
- El bloque del hero queda centrado en vertical.
- La banda es algo más alta. «Ver proyectos» y «Escríbeme» van juntas en el tercer cuadro.
- La firma va centrada en la cabecera. La navegación pasa a menú por debajo de 1024 px para que no la descentre.
- El pie queda en una línea, sin firma.

## Título de Proyectos

Medido en la web: las piezas empezaban a **136 px** del título, frente a los **48 px** del resto de secciones. La causa es la barra del recuento y los filtros, de 60 px con su filete, más 28 px de margen, colocada entre el título y las piezas.

Arreglo aplicado (solo en la portada): la barra sube a la fila del título, alineada a la derecha y sin filete, y las piezas quedan a `--title-gap`. Por debajo de 900 px, la barra se apila 16 px bajo el título. El archivo `/projects` no cambia.
