# Hero «Firma de fondo» en pantallas grandes

Fecha: 3 de diciembre de 2026. Estado: **decidido; en implementación**.

## Decisión del dueño

- Escala y rejilla: **E** (escala fluida de 90 % a 100 %, hero que llena el pantallazo, una sola rejilla de 76rem).
- Retrato: **menos zoom**.
- Composición: **retrato en alto**; el avatar manda y la firma nunca lo cruza (halo).
- Firma: **grande, sangrando**, con el trazo más tenue en opacidad (no más fino): de 0,115 a 0,085.
- El móvil (≤ 760 px) no cambia.

Todas las opciones siguen en la maqueta para compararlas.

Maqueta: [hero-signature-maquetas.html](../../maquetas/hero-signature-maquetas.html). Ábrela con el servidor
de desarrollo (`http://localhost:8080/docs/maquetas/hero-signature-maquetas.html`): carga la portada
real (`/es`) en un marco y le aplica el CSS de cada variante, con anchos de 1920, 1440 y 1280 y el de tu pantalla.

## Diagnóstico (1910 × 960, rama `feat/hero-firma`)

- El hero mide 720 px (tope de 50rem con la escala del 90 %) y hay 888 px disponibles: sobran 168 px bajo él.
- El texto se queda en una franja estrecha: nombre de 72 px, párrafo de 14,4 px y botones de 47 px.
- Hay dos rejillas: la cabecera usa 84rem (logo en x = 343) y el contenido 76rem (nombre en x = 400).
  El logo no cae sobre el nombre ni la bandera sobre «Ver todos los casos».
- Causa de fondo: la escala del 90 % es fija desde 1025 px; en 1440 encaja, en 1900 se queda pequeña.

## Variantes

| Vista | Qué cambia | A favor | En contra |
| --- | --- | --- | --- |
| **A · Llenar el pantallazo** | Hero hasta 64rem de alto; retrato hasta 54rem y más a la derecha en pantallas grandes; nombre hasta 6rem, rol hasta 2rem, párrafo a 1,125rem, botones más altos | Solo toca el hero | El resto de la página sigue a escala pequeña: el hero queda más grande que las secciones de después |
| **B · Una sola rejilla** | A y, además, la cabecera en la misma columna de 76rem | Logo sobre el nombre y bandera sobre el borde del contenido | Igual que A en cuanto a escala |
| **C · Escala fluida** | Toda la web pasa del 90 % (1440 px) al 100 % (unos 1900 px) | Todo crece en proporción, con texto, iconos y botones a la vez | Por sí sola no llena el alto del hero ni arregla la rejilla |
| **D · Todo junto** | C, A y B | Resuelve la causa (escala) y la composición (alto y rejilla) | Toca la escala de toda la web: hay que revisar el resto de secciones a 1900 px |

Medido en la maqueta: hay al menos 117 px entre los botones y el retrato en todas las variantes y anchos,
y ninguna desborda en horizontal.

| **E · C + D** | Escala fluida (C) para todo, incluido el texto del hero; de D, el alto, el retrato y la rejilla, sin el escalón tipográfico propio del hero | Una sola escala en toda la web; el nombre sigue el token `page-title`, sin tamaños locales | El hero crece algo menos que en D en 1900 px (párrafo a 16 px en lugar de 18) |

Medido en la maqueta:

| Ancho | Nombre C / D / E | Párrafo C / D / E | Botones-retrato en E | Logo sobre el nombre en E |
| --- | --- | --- | --- | --- |
| 1910 | 80 / 84 / 80 px | 16 / 18 / 16 px | 215 px | Sí (x = 340) |
| 1440 | 72 / 64,8 / 72 px | 14,4 / 16,2 / 14,4 px | 278 px | Sí (x = 165) |
| 1280 | 72 / 64,8 / 72 px | 14,4 / 16,2 / 14,4 px | 271 px | Sí (x = 85) |

En D, el tamaño local del nombre (`clamp(4.5rem, 4.4vw, 6rem)`) lo encoge por debajo del actual hasta unos 1640 px.

## Recomendación

**E** (actualizada tras la petición del dueño de juntar C y D). Corrige la causa con una escala única, llena el
primer pantallazo y unifica la rejilla, sin tamaños tipográficos propios del hero que contradigan los tokens.

## Encuadre del retrato

El «zoom» no viene de la escala global sino del marco: la imagen se pinta al 124 % del ancho del marco y solo se ve
del 12 % al 76 % de su alto. Pasa en todas las variantes y en producción. Límite: por debajo del ~74 % del alto del
recorte aparece el arco del círculo original, así que no se puede bajar más sin re-exportar el retrato.

| Opción (≥ 761 px) | Imagen / marco | Se ve (alto) | Figura | Marco a 1910 px | Aire botones–retrato (1910 / 1440 / 1280) |
| --- | --- | --- | --- | --- | --- |
| Actual | 124 % | 12–76 % | — | 785 × 630 | 215 / 278 / 271 px |
| **Menos zoom** | 108 %, `left: -4%`, `top: -13.6%`, marco `1 / .713`, ancho `min(48rem, 42vw, alto × 1,3)` | 9–75 % | −13 %, mano entera | 768 × 548 | 233 / 254 / 241 px |
| Busto entero | 100 %, `top: -7.2%`, marco `1 / .69`, ancho `min(44rem, 38vw, alto × 1,3)` | 5–74 % | −20 % | 704 × 486 | 297 / 312 / 292 px |

Recomendación: **menos zoom**. El busto entero deja la figura pequeña y baja en el hero, con mucho vacío encima.
El móvil (≤ 760 px) no cambia.

## Composición vertical (E + menos zoom)

Diagnóstico (1903 × 960): el texto está centrado en el alto del hero y el retrato apoyado en la base. El centro del
texto queda 105 px por encima del centro del retrato, así que el nombre flota sobre la cabeza y el retrato parece hundido.

| Opción (≥ 761 px) | Qué cambia | Centro texto − centro retrato (1903 / 1440 / 1280) | Aire sobre el texto en 1903 |
| --- | --- | --- | --- |
| Centrado (actual) | — | −105 / −66 / −56 px | 142 px |
| **Misma base** | `align-content: end`, `padding-bottom: clamp(2.5rem, 7svh, 4.5rem)`, firma a `top: 46%` | +6 / −17 / −36 px | 232 px, ocupado por la firma |
| Base + hero corto | Lo anterior y hero 7rem más bajo que la pantalla (tope 56rem): asoma «Proyectos» | +6 / −35 / −62 px | 121 px |
| Retrato en alto | Texto centrado; el retrato sube un 14 % del alto y se funde antes de la base | +5 / +15 / +15 px | 132 px |

Negativo: el texto queda más alto que el retrato. Botones–retrato sin cambios (232 / 254 / 241 px) salvo en «hero corto».

Recomendación: **misma base**. Texto y retrato se apoyan en la misma línea, como un bloque, y el nombre cae a la altura
de la cara; el retrato sigue apoyado en la base. «Retrato en alto» equilibra mejor los números, pero el retrato flota.
«Hero corto» empeora en 1440 y 1280. El móvil (≤ 760 px) no cambia.

Elección del dueño: **retrato en alto**, con la condición de que la firma no pase por encima del avatar.

## Firma de fondo (con retrato en alto)

Con el retrato en alto, su parte baja se funde y dejaba ver los trazos de la firma sobre la camiseta. Las tres opciones
nuevas llevan un **halo**: una máscara radial en la firma (`radial-gradient(… at right … bottom …, transparent 62%, #000)`)
centrada en el cuerpo, de modo que la firma se apaga alrededor del retrato y nunca lo cruza. Ojo: Chrome no pinta la
máscara si la posición usa `calc(100% - …)`; hay que usar la forma `right X bottom Y`.

| Opción (≥ 761 px) | Tamaño | Opacidad / trazo |
| --- | --- | --- |
| Actual | 80rem de ancho, centrada al 62 % del contenido | 0,115 / 0,85 (sin halo: cruza el retrato) |
| **Grande** | Todo el hero (`inset: 0`, el SVG encaja en su caja) | 0,115 / 0,6, el mismo grosor en píxeles que ahora |
| Grande, sangrando | Un 20–30 % mayor que el hero, recortada por sus bordes | 0,115 / 0,5 |
| Grande y tenue | Todo el hero | 0,085 / 0,45 |

Recomendación: **grande**. Llena el hueco, se sigue leyendo como la firma AOE y mantiene la opacidad pedida. «Sangrando»
se lee como textura, y «tenue» es la alternativa si la grande compite con el nombre.

## Cambio ya aplicado (sin maqueta)

Panel de herramientas: iconos de 22 a 26 px (luego vueltos a 22 px a petición del dueño), texto de 0,9 a 1rem y etiquetas de sección de 0,75 a 0,8rem.
Ningún elemento se sale del panel en los cuatro grupos a 1910 px.

## Implementación

- La subida del retrato no es un 14 % fijo: su centro se alinea con el del hero (`--cut-lift`), que es donde queda el
  texto. En 1903 px da lo mismo que la maqueta; en tableta evita que el retrato quede 127 px por debajo del texto.
- Tableta (761–1024 px): retrato a `min(44vw, 29rem, alto × 1,3)` para dejar al menos 64 px junto a los botones en inglés.
- Firma sangrando con opacidad 0,065 (antes 0,085, rebajada a petición del dueño) y trazo 0,5.
- **La firma se recorta con la silueta real del retrato**, no con un halo elíptico (el halo dejaba trazos cruzando el
  brazo, el hombro y el fundido). La capa `.hero-signature-layer` lleva tres máscaras: todo, menos la silueta
  (`alejandro-hero-mask.webp`, derivada del alfa del recorte, ensanchada unos píxeles) colocada igual que el retrato, y
  limitada a la caja del retrato más un 6 % por debajo, donde los trazos reaparecen ya fuera de la imagen.
- Comprobado píxel a píxel (captura con y sin firma, y sin retrato para saber qué es imagen): de 5 a 27 píxeles sueltos
  en el contorno (halo de alfa casi invisible del recorte) en 768, 900, 1024, 1280, 1440 y 1903 px; ningún trazo cruza.
- Medido: centros de texto y retrato a 0 px en 768, 1024, 1440 y 1903; sin desbordamiento horizontal.
- Desde 1025 px el retrato se aparta del borde derecho (`--cut-right` con −12rem en lugar de −14rem, mínimo 1,5rem):
  unos 22 px en 1440 y 32 px en 1903. En tableta no cambia (dejaría menos de 64 px junto a los botones) ni en móvil
  (cortaría la mano). La máscara de la firma usa la misma variable, así que sigue alineada.

## Panel «Cómo trabajo» (mismo encargo)

- Escritorio: el panel abierto llena la tarjeta y coloca una columna de 23rem a un cuarto del espacio libre desde la etiqueta (entre pegada a la izquierda y centrada) (el ancho de reposo, para no
  cambiar la altura al abrir); las descripciones siguen empezando a la misma altura en las cuatro categorías.
- Móvil: en reposo solo se ve la categoría, sin la vista previa de herramientas. Las tarjetas reservan la altura del
  panel más alto (`--tools-panel-h`, medido en `Tools.tsx`) y al abrir solo se desplaza la galería en horizontal: la
  página ya no se mueve.
- Ajuste posterior: columna a un octavo del espacio libre (casi pegada a la etiqueta), contenido centrado en vertical
  (sustituye a la alineación superior común), espaciados más compactos entre herramientas
  y bloques. Títulos: «Cómo uso la IA» y «Ejemplos de adaptación y ejecución» (EN: «Examples of adaptation and execution»).
