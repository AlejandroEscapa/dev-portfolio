# Brainstorm: movimiento, 3D y parallax en «Hoja 001»

14 de diciembre de 2026. Documento de discusión, **no es una decisión ni un encargo**. Nada de esto cambia
`DESIGN.md` hasta que el dueño lo apruebe; cuando algo se apruebe, se pasa allí y se borra de aquí.

Lentes usadas: `taste-skill` (Leonxlnx), `impeccable` (`animate`, `overdrive`, `delight`), las skills de motion de
Emil Kowalski (`find-animation-opportunities`, `choreograph`) y `frontend-design`. Revisado sobre la web real a
1728 × 860 con el zoom del 90 %.

---

## Estado (14/12/2026)

Maquetados en la web real y revisados por el dueño:

- **Aprobado — placa → escenario** (`ProjectWall.tsx`, `project-showcase.css`, `index.css`). Hallazgo: la prop
  `viewTransition` de React Router no hacía nada con `BrowserRouter`; ahora la transición se lanza a mano.
- **Aprobado — nombre con grosor de papel** (`CutoutName.tsx`, `index.css`): entrada «pegada» por sesión y
  levantamiento por cercanía del cursor.
- **Descartado — el sobre de Hablemos.** Retirado del código; el formulario queda como estaba.

Ambos aprobados están ya en `DESIGN.md`. El JS principal queda en ~87 de 88 KiB gzip: lo siguiente debe ser CSS (0 KB
de JS) o liberar presupuesto antes.

---

## 0. La pregunta de verdad

No es «¿pongo 3D?», sino: **¿qué tiene que demostrar esta web ahora que también vende?**

Hasta hoy la web convencía a equipos de contratación: claridad, hechos verificados, proyectos. Si además va a
vender desarrollo web a clientes, la web pasa a ser **la primera demo del producto**. Un cliente que no sabe leer
código juzga por lo que siente al usar la página. Ahí el movimiento sí suma: es la prueba de oficio que se ve sin
leer nada.

Pero hay una trampa. La estética de moda en 2026 (scroll suavizado con Lenis, GSAP con ScrollTrigger, una esfera o
«blob» en Three.js, texto que se parte en letras y sube, cursor personalizado) **ya es plantilla**. Hay cientos de
portfolios así. Si «Hoja 001» se pone esa ropa, pierde lo único que hoy la hace distinta: que parece **una hoja
impresa, recortada y pegada a mano** y no una web más.

> **Tesis: 3D de papel, no 3D de cristal.** El movimiento tiene que salir del material que ya tenemos (papel, tinta,
> tijera, pegamento, sello, imprenta) y no de la tendencia. El papel es plano: su 3D son planos que se doblan, se
> levantan y se giran. Eso CSS lo hace de forma nativa y con 0 KB.

Si lo conseguimos, el visitante no piensa «qué efecto tan chulo», piensa «esto lo ha hecho alguien con criterio».
Ese es el mensaje que vende.

---

## 1. Dónde estamos hoy

Movimiento que ya existe (y que está bien hecho):

| Pieza | Qué hace | Archivo |
| --- | --- | --- |
| Cintas | Bucle horizontal continuo, se para con movimiento reducido | `Cinta.tsx`, `index.css:50` |
| Firma «Alejandro» | Se escribe al cargar (`clip-path`) | `index.css:67` |
| Letras recortadas | Giro ligero que se endereza al pasar el ratón | `CutoutName.tsx`, `index.css:116` |
| Hoja de proyectos | Placa en gris → color con cursor/foco | `index.css:181` |
| Celda de archivo | Pasa a tinta, la flecha crece | `index.css:195` |
| Portada → ficha | `viewTransition` de React Router (sin elementos compartidos) | `ProjectWall.tsx:32` |
| Movimiento reducido | Corte global a 0,01 ms | `index.css:44` |

Lo que **no** hay: coreografía de entrada de página, nada ligado al scroll, transiciones con elementos compartidos
entre rutas, respuesta táctil al pulsar, ni ningún momento «memorable» fuera del nombre.

Diagnóstico: la web es muy buena **quieta** y está casi muda en movimiento. No le falta 3D; le falta **un lenguaje de
movimiento propio**. Primero el lenguaje; el 3D, si llega, es una palabra más de ese lenguaje.

### Restricciones que condicionan todo

1. **Ya hubo un hero 3D y se quitó.** `AGENTS.md` prohíbe volver al «desktop-shell» (dock, terminal, Spotlight,
   CRT, hero 3D, Aurora) salvo que lo pidas tú. Antes de nada: ¿por qué no funcionó? (Mi sospecha: competía con el
   contenido y no tenía relación con el oficio). Lo que propongamos no debe repetir ese error.
2. **«No secuestrar scroll»** está escrito en `DESIGN.md`. Lenis/Locomotive (scroll suavizado) es justo eso. Ver §5.
3. **Zoom CSS del 90 % en escritorio.** Afecta a todo lo que mida posiciones: coordenadas del ratón frente a
   `getBoundingClientRect`, tamaño de un `<canvas>` WebGL, ScrollTrigger. Cualquier efecto que siga al cursor o mida
   el scroll hay que probarlo con el zoom puesto. Es el riesgo técnico número uno.
4. **Presupuesto de bundle**: 88 KiB gzip de JS para el chunk principal (ya ronda 82). Three.js son unos
   150–180 KiB gzip. Cualquier cosa pesada va en un chunk aparte, perezoso y con su propio presupuesto.
5. **Sin sombras difusas ni radios.** El 3D convencional vive de sombras suaves. Aquí la profundidad se expresa con
   **sombra dura desplazada en tinta** (o en niebla oscura), filetes de 1 px y perspectiva.
6. **Rojo solo en sus usos.** Ningún efecto puede «colorear» con rojo.
7. **Movimiento reducido, teclado, 320 px, sin información solo en hover.**

---

## 2. Las reglas del juego (filtro para cada idea)

Cada idea de este documento pasa por cuatro preguntas (el «gate» de Emil Kowalski) y dos pruebas (impeccable):

1. **Frecuencia.** ¿Cuántas veces lo ve alguien? Lo que se repite mucho (navegación, filtros, galería) va rápido y
   discreto o sin animar. Lo raro (primera carga, enviar el formulario, 404) es donde se gasta el «presupuesto de
   delicia».
2. **Propósito.** Tiene que ser uno de: respuesta, continuidad espacial, estado, evitar un salto brusco,
   explicación o (solo en momentos raros) delicia. «Queda chulo» no vale.
3. **Duración.** UI < 300 ms. Momentos narrativos, más largos, pero nunca bloqueando la lectura.
4. **Función.** Lo que se lee para decidir (Trayectoria, stack, datos de la ficha) no se mueve por estilo.
5. **Prueba de retirada.** Si lo quitas, ¿alguien lo echa de menos? Si no, sobra.
6. **Un solo momento extraordinario por pantalla.** Varios compitiendo = ruido.

Y una regla técnica de taste-skill: **WebGL solo si la página es de software/tecnología** (lo es: eres
desarrollador), con un tope de contextos, versión estática en móvil y con movimiento reducido.

---

## 3. Tres direcciones para la dinámica general

Antes de las piezas, la idea que las une. Propongo tres; se pueden combinar, pero conviene elegir una como columna.

### A. «El taller de imprenta» — recomendada como columna

Todo se mueve como si se **cortara, pegara, sellara o imprimiera**. Vocabulario cerrado de seis gestos:

| Gesto | Cómo se ve | Técnica | Dónde |
| --- | --- | --- | --- |
| **Pegar** | La pieza cae un pelo grande y girada y asienta con un rebote mínimo | `transform` + `@starting-style` o WAAPI, 280–420 ms | Letras del nombre, placas de proyectos |
| **Cortar** | Aparece con un corte limpio de tijera, recto o en zigzag | `clip-path: inset()` / `polygon()` | Títulos de sección, banda de tinta |
| **Sellar** | Golpe seco: escala 1,15 → 1 con un temblor de 2 px | `transform`, 160 ms | Distintivo «ahora», estado «en evolución» |
| **Imprimir / registro** | Las tintas desplazadas 1–2 px que se alinean (registro de risografía) | `text-shadow` o pseudo-elementos | Titulares al entrar, hover de enlaces |
| **Doblar** | La hoja se pliega por un filete | CSS 3D, `rotateX` con `transform-origin` en la línea | Cambios de fondo, formulario |
| **Levantar** | El papel se despega de la mesa: sombra dura que crece hacia abajo-derecha | `translate` + `box-shadow` sin blur | Hover de piezas, letras |

Ventaja: es **inimitable** porque sale de la identidad, no de una librería. Encaja con lo que ya existe (letras
recortadas, trama de puntos, cintas de imprenta, numeración gótica). Casi todo es CSS.

### B. «La mesa de luz» (hoja de contactos de fotógrafo)

La hoja de proyectos ya se llama «hoja de contactos». Llevarlo al extremo: cuentagotas/lupa que recorre los
negativos, marcas de lápiz graso que rodean lo elegido, la imagen que se «revela» en el baño químico (de trama de
puntos a foto). Muy buena para **Proyectos y Fichas**; no da para toda la web.

### C. «Ver cómo está hecha» (la hoja como plano)

Para alguien que vende webs, la mejor demo es **enseñar el andamio**. Un interruptor discreto («Ver la rejilla» /
«Modo plano») que hace aparecer las 12 columnas, los filetes con sus medidas, los nombres de tokens, los `h2`… como
el plano técnico de la hoja. Al quitarlo, todo vuelve a su sitio con una transición. Es meta, es honesto y dice
«sé construir esto», que es exactamente lo que vendes. Funciona como **firma oculta**, no como columna.

**Propuesta:** A como lenguaje de toda la web, B dentro de Proyectos y Fichas, C como guiño opcional (y argumento de
venta en una reunión con un cliente: «mira, así está montada»).

---

## 4. Ideas por sección

Marcadas por nivel: **N1** solo CSS (0 KB), **N2** algo de JS propio o librería pequeña, **N3** WebGL o chunk
pesado. ★ = las que más me convencen.

### 4.1 Global

- ★ **Entrada de la portada coreografiada (N1/N2).** Hoy todo aparece a la vez. Secuencia de ~1,2 s, una sola vez
  por sesión: la cinta entra deslizando → el filete de la cabecera se traza de izquierda a derecha → la firma se
  escribe (ya existe) → las letras del nombre se **pegan** una a una (escalonado no uniforme de 30–70 ms) → el filete
  del hero se traza → la banda Ahora/Recorrido/acciones aparece cortada. Importante: el contenido es visible desde
  el primer pintado (sin `opacity: 0` esperando a JS) para no dañar LCP ni el SEO; la animación «decora» lo que ya
  está.
- ★ **Transiciones entre rutas con elemento compartido (N1/N2).** View Transitions ya está activada; falta darle
  `view-transition-name` a la placa: al pulsar una pieza, **su placa vuela y crece hasta ser el escenario de la
  ficha**, y el título vuela a su sitio. Al volver, el escenario se encoge a su celda. Es continuidad espacial pura
  (pasa el gate con nota) y es el efecto que más «producto caro» transmite. Mismo principio para el cambio de idioma
  (fundido cruzado rápido en lugar de salto).
- **Folio vivo (N1/N2).** En la cabecera o en una esquina, en mono: «Hoja 001 · 03 / 07 Trayectoria», que cambia al
  pasar de sección. Da orientación (propósito: estado) y refuerza la metáfora de la hoja. Con `animation-timeline:
  view()` o un `IntersectionObserver`.
- **Textura de papel (N1).** Grano de papel estático muy sutil (SVG `feTurbulence` en un pseudo-elemento, horneado a
  imagen). No animado: el papel no tiembla. Da materia sin moverse. Probar si mejora o ensucia.
- **Respuesta al pulsar (N1).** Botones y piezas con `:active { transform: translateY(1px) }` y la sombra dura que
  se reduce: el papel se aprieta contra la mesa. 120 ms. Barato y se nota.
- **Cursor personalizado: rechazado** salvo la lupa de §4.3. Es la firma de plantilla de 2026 y perjudica la
  usabilidad.

### 4.2 Hero (el nombre recortado)

Es el momento estrella y ya tiene la mejor materia prima de la web. Opciones de menos a más:

1. ★ **Pegado en la carga (N1).** Ver «entrada coreografiada». Cada letra cae desde `scale(1.12) rotate(±6°)` y
   asienta en su giro natural con un rebote de 2–3°.
2. ★ **Papel con grosor (N1).** Cada letra como una tarjeta en CSS 3D (`perspective` en el `h1`): al acercar el
   cursor, las letras cercanas **se levantan** (traslación Z y sombra dura que crece) y se inclinan hacia el ratón,
   con caída por distancia. Como pasar la mano por encima de recortes sueltos. Solo con `(hover: hover) and
   (pointer: fine)`. En móvil, respuesta al tocar.
3. **Parallax de profundidad al hacer scroll (N1, `animation-timeline: scroll()`).** Al bajar, cada letra sube a
   velocidad distinta (tres capas de profundidad) y se endereza; el nombre «se ordena» al alejarse. Sutil:
   desplazamiento máximo 20–40 px. Sin JS donde se soporte; estático donde no.
4. **Letras arrastrables (N2, momento raro).** Puedes coger una letra y moverla con física (resorte, inercia); un
   botón pequeño «recolocar» las devuelve. Es juguete, pero es **el** juguete que la gente enseña a otra persona. Las
   letras son `aria-hidden` y el `h1` sigue siendo texto: accesibilidad intacta. Riesgo: zoom 90 % + coordenadas.
5. **WebGL: recortes de papel sobre una mesa con luz (N3).** Las letras como planos de papel reales con un flexo que
   es el cursor (sombras proyectadas, ligera curvatura del papel). Espectacular, pero: 150+ KiB, el `canvas` con zoom
   CSS, la sombra va contra «sin sombras difusas» (salvo que sea dura), y repite el error del hero 3D anterior.
   **Mi voto: no en la portada.** Mejor llevarlo al laboratorio (§6).

Banda inferior: el punto del distintivo «ahora» con un pulso lento en rojo (es uso permitido); los cuatro iconos se
dibujan (trazo SVG) al entrar. Poco y fino.

### 4.3 Proyectos (hoja de contactos)

- ★ **Revelado (N1 con máscara / N3 con shader).** Al entrar en pantalla, cada placa pasa de **trama de puntos**
  (la misma de las letras) a imagen, como una foto en el revelador, escalonado por columnas. Versión CSS: máscara
  de puntos que crece. Versión WebGL (OGL, ~10 KiB): umbral de semitono animado, y en hover la trama se disuelve
  alrededor del cursor. Conecta proyectos y hero con el mismo motivo visual: eso es sistema, no adorno.
- ★ **Filtro con FLIP (N1, View Transitions en el mismo documento).** Al filtrar por plataforma, las piezas se
  recolocan deslizándose en vez de saltar; las que salen se cortan. Propósito: continuidad. 250 ms.
- **Levantar la placa (N1).** En hover, la placa sube 4 px con sombra dura de tinta y gira ±1° (como coger una copia
  de la mesa). Sustituye o acompaña al gris → color.
- **Lupa (N2).** Una lupa cuadrada con filete de tinta que sigue al cursor sobre la placa y amplía la captura ×2.
  Es la herramienta real de una hoja de contactos. Útil de verdad (las capturas son pequeñas: ver pendiente 3 del
  HANDOFF). Cuidado con el zoom.
- **Lápiz graso (N1).** En hover/foco, un trazo a mano en tinta (SVG `stroke-dashoffset`) rodea el número
  «Nº 0X», como la marca del fotógrafo sobre la copia elegida. En tinta, no en rojo: el rojo no tiene este uso.
  Elegir este **o** levantar la placa, no los dos.
- **Celda de archivo:** la firma «Alejandro» se escribe al pasar el ratón (reusa `wordmark-write`).

### 4.4 Ficha de proyecto

- ★ **Llegada desde la portada** con el elemento compartido (§4.1). Es lo que más eleva toda la experiencia.
- **Galería con física (N2).** Arrastre 1:1 con el dedo/ratón, inercia y resorte al soltar, rebote elástico en los
  extremos. Hoy hay flechas y puntos; esto lo hace sentir nativo (y vendes apps móviles: coherente).
- **«Verlo en la galería»**: al saltar desde «Qué construí», la diapositiva entra y un filete parpadea una vez en el
  marco para decir «es esta». Propósito: estado.
- **Pantallas móviles en papel 3D (N1).** Las capturas de app como si fueran tarjetas impresas apoyadas: una
  inclinación de 6–10° en `rotateY` que se endereza al acercar el cursor. **No** un iPhone 3D en Three.js (es la
  imagen más gastada de 2026).
- **Banda de tinta «Cómo lo trabajé» (N1).** La tinta «se derrama» desde arriba al entrar (`clip-path` ligado a
  `view()`), una sola vez.
- **Números de sección** 01–05 con el gesto «imprimir» (registro que se alinea) al entrar.

### 4.5 Trayectoria

Información que se lee para decidir: aquí, **contención**.

- **Eje que se traza (N1).** La línea vertical y los años se dibujan a medida que bajas (`scroll()`), como una regla
  que se marca. Una sola vez, sin ocultar bloques.
- **Cambio de ficha (N1).** Al pulsar un bloque, el contenido de la ficha hace un fundido cruzado con 8 px de
  desplazamiento en la dirección del tiempo (hacia arriba si es más reciente). 200 ms. Hoy salta.
- Rechazado: bloques que entran uno a uno, parallax en el mapa, cualquier cosa que mueva los datos.

### 4.6 Cinta

- ★ **Cinta que responde al scroll (N2).** La velocidad sube con la velocidad del scroll y cambia de sentido al
  subir. Es el detalle «fluido» que más se asocia a webs premium y aquí sale gratis porque las cintas ya existen. JS
  mínimo (un `requestAnimationFrame` que ajusta `playbackRate` con WAAPI).
- **Cinta cruzada (N1).** La cinta de antes de «Mi stack» entra ligeramente en diagonal (−2°) y se endereza al
  pasar por el centro de la pantalla, como cinta adhesiva que se alisa. Con `view()`.

### 4.7 Mi stack

Decidido como estática y no interactiva. Propongo respetarlo: como mucho, los logos se «imprimen» una vez al
entrar. Prueba de retirada: nadie lo echaría de menos. **Rechazado casi todo.**

### 4.8 Cómo uso la IA (bloque oscuro)

- ★ **El reverso de la hoja (N1, CSS 3D).** Idea fuerte de concepto: el bloque oscuro es **la otra cara de la
  hoja**. Al llegar al borde, el borde superior del papel se curva/pliega hacia atrás (`rotateX` en la franja de
  transición, no en todo el bloque, para no estorbar la lectura) y aparece la tinta. «Hoja 001 · reverso». Hay que
  probarlo: puede ser precioso o mareante.
- ★ **La frase firmada se escribe sola (N1)** al entrar en pantalla, con la misma técnica que la firma de la
  cabecera. Barato, coherente y emocional.
- Pasos 01 → 02 → 03 en secuencia (escalonado 80 ms) con el gesto «cortar».

### 4.9 Formación

Sin cambios, o solo el gesto «sellar» en el logo de cada credencial al entrar. Rechazable.

### 4.10 Hablemos

- ★ **El plegado del borrador (N1/N2, momento raro).** Al pulsar «Contáctame», la tarjeta del formulario **se dobla
  en sobre** (dos pliegues en CSS 3D, 600 ms) y después se abre el cliente de correo. Texto final honesto: «Borrador
  preparado en tu correo; no se ha enviado nada». Es el único momento de «celebración» legítimo de la web y
  refuerza (no contradice) la regla de no insinuar envío automático: el sobre se queda en la mesa, sin sello ni
  vuelo. Ojo: no puede retrasar la apertura del `mailto:` más de lo que dura la animación, y con movimiento reducido
  se abre al instante.

### 4.11 404

- ★ **«Hoja perdida» (N2/N3).** El lugar perfecto para el experimento más loco con riesgo cero: las letras del
  nombre desordenadas por el suelo, arrastrables con física, o una hoja arrugada en WebGL que se alisa al moverla.
  Nadie entra en una 404 para leer; es puro presupuesto de delicia. Buen banco de pruebas antes de tocar la portada.

---

## 5. Lo de 2026: herramientas, una a una

| Herramienta | Qué aporta | Encaje aquí | Veredicto |
| --- | --- | --- | --- |
| **CSS scroll-driven** (`animation-timeline: scroll()/view()`) | Parallax y revelados sin JS, en el hilo del compositor | Perfecto. Chrome/Edge y Safari 26; Firefox aún sin soporte por defecto (comprobar) → estático allí | ★ Base de todo |
| **View Transitions** (mismo documento) | Morphing entre estados/rutas | Ya activada; falta usarla de verdad | ★ Prioridad |
| **`@starting-style`** | Entradas desde `display:none` sin JS | Menú `details`, ficha de Trayectoria | Sí |
| **CSS 3D** (`perspective`, `preserve-3d`) | Planos que giran y se doblan | El papel es un plano: es **nuestro 3D** | ★ Sí |
| **WAAPI** | Animaciones en JS con rendimiento CSS | Cinta con scroll, escalonados | Sí, sin librería |
| **Motion (motion.dev)** | Resortes, gestos, `animate()` desde ~3 KiB | Galería con física, letras arrastrables | Si hace falta física |
| **GSAP + ScrollTrigger / SplitText** | Ahora gratis y muy potente | Sobra: lo que haríamos con él lo hace CSS. Pesa y empuja a la estética plantilla | No, salvo laboratorio |
| **Lenis** (supongo que es el «Lens» que mencionas) | Scroll suavizado e interpolado | Choca con «no secuestrar scroll», rompe teclado/lector a veces y añade latencia. La fluidez sale de las animaciones, no de falsear el scroll | **No** |
| **Three.js / React Three Fiber** | Escenas 3D reales | 150+ KiB, zoom CSS, riesgo de repetir el hero 3D | Solo en 404 o laboratorio, perezoso |
| **OGL / regl** | WebGL mínimo (~10 KiB) | Shader de revelado de semitono | Candidato si el revelado CSS se queda corto |
| **Spline** | 3D sin código | Runtime pesado y estética genérica | No |
| **Rive / Lottie** | Animación vectorial de diseñador | Podría servir para la firma o el sobre, pero CSS ya llega | No por ahora |

### Detalles técnicos que no se pueden olvidar

- **Movimiento reducido: «más suave», no «cero».** Hoy se corta todo a 0,01 ms. Propuesta: con
  `prefers-reduced-motion` se quedan los fundidos cortos (opacidad) y desaparecen los desplazamientos, giros,
  parallax y física. Y quizá un interruptor visible «Movimiento: sí / no» en el pie: para alguien que vende webs,
  enseñar ese cuidado también vende.
- **Nunca ocultar contenido esperando a la animación.** Si JS falla o el navegador no soporta `view()`, la página
  tiene que estar entera y legible.
- **Solo `transform`, `opacity` y `clip-path`.** Nada de animar `width`, `top` o `filter` pesados en bucle (el
  `grayscale` de las placas en transición está bien porque es puntual).
- **Zoom 90 %:** prueba e2e específica para lo que siga al cursor o mida scroll.
- **Presupuesto:** chunk `fx` perezoso con presupuesto propio en `scripts/bundle-budget.mjs`; el principal no crece.
- **Tests:** todo efecto nuevo necesita su caso en Playwright con movimiento reducido activado (que la página siga
  completa y operable).

---

## 6. Una idea que resuelve la tensión: «Hoja 002», el laboratorio

El conflicto de fondo: quieres demostrar que sabes hacer webs con 3D y motion de 2026 (para vender), y a la vez la
portada funciona porque es sobria. **Las dos cosas no tienen que vivir en la misma página.**

Propuesta: una ruta `/lab` (o «Hojas»): una colección numerada de experimentos, **Hoja 002, Hoja 003…**, cada uno
una pieza de motion/3D autocontenida (el nombre en WebGL sobre la mesa de luz, la hoja que se arruga, el revelado en
shader, un efecto hecho para un cliente…). Misma maqueta de papel, cada hoja con su ficha corta: qué es, técnica,
peso, rendimiento.

- La portada se queda con el lenguaje de imprenta (N1/N2): elegante, rápida, accesible.
- El laboratorio es el **escaparate comercial**: «esto también lo sé hacer», enlazable desde una propuesta a un
  cliente, y te obliga a publicar algo cada cierto tiempo (marca personal).
- La numeración ya existe en la identidad: «Hoja 001» es la web; cada experimento es la hoja siguiente. Encaja solo.

Requiere tu aprobación expresa (ruta nueva, contenido nuevo).

---

## 7. Hoja de ruta posible

| Nivel | Qué entra | Coste | Riesgo | Impacto |
| --- | --- | --- | --- | --- |
| **N1 · Lenguaje** (CSS, 0 KB) | Entrada coreografiada, elemento compartido placa → escenario, filtro con FLIP, levantar placa, papel con grosor en el nombre, frase firmada que se escribe, cinta cruzada, respuesta al pulsar, movimiento reducido «suave» | 2–4 días | Bajo | Alto |
| **N2 · Tacto** (JS propio / Motion) | Cinta ligada al scroll, galería con física, revelado de semitono en CSS, lupa, sobre del formulario, folio vivo, reverso de la hoja | 3–5 días | Medio (zoom, tests) | Alto |
| **N3 · Escaparate** (WebGL perezoso) | 404 jugable, laboratorio «Hoja 002+», revelado en shader | 1–2 semanas | Medio-alto (peso, zoom, móvil) | Alto en marca, bajo en contratación |

Orden sugerido: N1 entero → elegir 2–3 de N2 → N3 solo en 404/laboratorio. Cada paso, con la prueba de retirada.

---

## 8. Rechazadas a conciencia

- **Scroll suavizado (Lenis/Locomotive):** contra la regla de no secuestrar scroll; la fluidez se consigue sin él.
- **Hero WebGL en portada:** repite el error del hero 3D anterior y pesa más que toda la web actual.
- **Cursor personalizado global:** marca de plantilla, peor usabilidad.
- **Texto partido en letras que sube en cada titular:** el efecto más gastado de 2026; además, ya tenemos letras
  recortadas, que son mucho mejores.
- **Animar Trayectoria o Mi stack bloque a bloque:** son datos para leer.
- **Revelar secciones con fundido al hacer scroll en toda la web:** cansa al tercer scroll y oculta contenido.
- **iPhone 3D girando con las capturas:** imagen genérica; mejor papel impreso inclinado.
- **Sonido:** no.

---

## 9. Preguntas para ti (para madurar el documento)

1. ¿Por qué se quitó el hero 3D y el «desktop-shell»? Saberlo evita repetirlo.
2. ¿La web sigue siendo para contratación, pasa a ser para clientes, o ambas? ¿Habrá una web aparte de «servicios»
   (la «cara pública» que mencionas)? Si la habrá, esta puede quedarse más sobria y el espectáculo irse allí o al
   laboratorio.
3. De las tres direcciones (imprenta, mesa de luz, plano técnico), ¿cuál te representa más?
4. ¿Te encaja la idea del laboratorio «Hoja 002+»?
5. ¿Cuánto peso aceptas? (p. ej., «la portada no crece; lo pesado, solo bajo demanda»).
6. ¿Interruptor de movimiento visible en el pie: sí o no?
7. De las ★, ¿cuáles quieres ver primero en maqueta? Propongo maquetar 3: placa → escenario, nombre con grosor de
   papel y el sobre del formulario.

---

## 10. El scroll, a fondo (14/12/2026, en discusión, sin código)

### 10.1 «Scroll» son cuatro cosas distintas

| | Qué es | Ejemplo | Postura |
| --- | --- | --- | --- |
| **El desplazamiento** | Cómo se mueve la página al girar la rueda o arrastrar | Lenis, scroll «con inercia» | **No se toca.** Scroll nativo siempre (regla de `DESIGN.md`) |
| **Ligado al scroll** | La posición del scroll es la línea de tiempo: avanza al bajar y se deshace al subir | Parallax, un trazo que se dibuja, un indicador | Sí, con cuentagotas |
| **Disparado por el scroll** | Al entrar en pantalla se reproduce una vez, con su propio tiempo | La firma que se escribe, un revelado | Sí, solo en momentos raros |
| **Velocidad del scroll** | Responde a lo rápido que bajas | La cinta que acelera | Como mucho uno |

La regla que lo resume: **el movimiento obedece al scroll, nunca lo manda**. Nada de secciones fijadas que «retienen»
el scroll, galerías horizontales movidas por la rueda ni snap.

### 10.2 La portada como una partitura

Una nota por sección y silencios largos. Intensidad 0–3:

| Sección | Qué haría | Tipo | Intensidad |
| --- | --- | --- | --- |
| Hero | (Aprobado) pegar y levantar. **Salida**: al bajar, los recortes se separan en tres profundidades y se enderezan; al subir, vuelven | Ligado | 3 → 1 |
| Cabecera (sticky) | Orientación: el enlace de la sección en la que estás se subraya, o un folio «03 · Trayectoria» | Ligado | 1 |
| Proyectos | Nada nuevo (ya tiene la transición aprobada y el gris → color) | — | 0 |
| Trayectoria | **Cursor del tiempo**: un filete horizontal fino a media pantalla cruza el mapa y el año del eje que estás leyendo pasa a tinta. No mueve ni un bloque | Ligado | 1 |
| Cinta | Entra algo inclinada (−2°) y se endereza al cruzar el centro; avanza un poco con el scroll además de su bucle | Ligado | 2 |
| Mi stack | Nada | — | 0 |
| Cómo uso la IA | **La tinta sube**: el bloque oscuro se descubre de abajo arriba al entrar. La frase firmada se escribe al llegar | Ligado + disparado | 2 |
| Formación | Nada | — | 0 |
| Hablemos y pie | Nada (el sobre se descartó) | — | 0 |

Curva: fuerte arriba, silencio en el trabajo, un pico a media página (cinta o IA) y calma al final. En la ficha, el
mismo gesto de «la tinta sube» serviría para la banda «Cómo lo trabajé»: un solo patrón reutilizado es sistema, no
decoración.

### 10.3 Por qué estos y no otros

- **Salida del nombre**: continúa lo aprobado; sin ella, el nombre «despierta» al cursor pero se queda muerto al
  bajar. Desplazamiento máximo de 24–40 px, no más.
- **Cursor del tiempo**: es el único con función real. El mapa mide unos 1600 px (16 px por mes, de 2018 a hoy) y al
  bajar se pierde en qué año estás. Pasa el filtro porque no mueve los datos: marca dónde estás.
- **Orientación en la cabecera**: estado, no adorno. Puede ser invisible a medias (solo el subrayado del enlace).
- **Un solo momento de frontera** (cinta **o** tinta, no los dos): cada frontera ya lleva marca (cinta, cambio de
  fondo, filete). Animar una de ellas da ritmo; animarlas todas lo convierte en feria.

### 10.4 Rechazado para el scroll

Scroll suavizado; secciones fijadas con escenas («scrollytelling»); galería horizontal movida por la rueda; texto que
se ilumina palabra a palabra al bajar (lo más visto en 2026 y molesto para leer); todo apareciendo con un fundido al
entrar; zoom que atraviesa el hero; parallax en Mi stack, Formación o los bloques de Trayectoria.

### 10.5 Cómo se haría (cuando toque)

- **CSS, 0 KB de JS**: `animation-timeline: scroll()` / `view()` con `animation-range`. Chrome y Edge desde 2023,
  Safari 26 y, según InfoQ, Firefox 159 (27/10/2026) ya lo activa por defecto: todos los navegadores actuales.
  Envuelto en `@supports (animation-timeline: view())`; sin soporte, la página queda quieta y completa.
- **Disparados**: `animation-trigger` en CSS (anunciado para Chrome 145) o un `IntersectionObserver` mínimo de
  respaldo.
- **Orientación**: el scroll-spy en CSS (`scroll-target-group`, `:target-current`) en Chrome reciente, con un
  `IntersectionObserver` de respaldo.
- **No pelear con lo aprobado**: el levantamiento usa `transform` en `.cutout-piece`. El parallax iría en las
  propiedades sueltas `translate` y `rotate`, que se componen con `transform` en vez de pisarlo.
- **Movimiento reducido**: lo ligado al scroll se apaga entero (el parallax es el disparador vestibular clásico).
  Ojo: la regla global de `index.css` acorta duraciones, pero no basta para animaciones con `animation-timeline`; hace
  falta `animation: none` explícito.
- **Nada empieza oculto**: el estado al principio de cada rango es el normal del contenido.
- **Zoom del 90 %**: las líneas de tiempo las calcula el navegador, pero se prueba igual en `tests/desktop-scale.spec.ts`.
- **Presupuesto**: todo en CSS, así que el JS principal (87 de 88 KiB) no crece.

### 10.6 Para decidir

1. ¿Scroll solo en la portada, o también en la ficha (banda de tinta)?
2. ¿Salida del nombre: sutil (24 px) o notoria (40 px)?
3. Momento de frontera: ¿la tinta que sube en IA, la cinta que se endereza o ninguno?
4. Orientación: ¿subrayado del enlace activo, folio «03 · Trayectoria», o cabecera quieta?
5. ¿El cursor del tiempo en Trayectoria te parece útil o ruido?
