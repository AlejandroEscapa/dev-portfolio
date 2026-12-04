# Hero «Firma» con relevo a la cabecera: diseño

Fecha: 3 de diciembre de 2026. Estado: **sustituido** por [2026-12-03-hero-firma-fondo-design.md](2026-12-03-hero-firma-fondo-design.md) (variante S).

Maqueta interactiva (abrir en el navegador, no necesita servidor):
[2026-12-02-hero-maquetas.html](../../maquetas/2026-12-02-hero-maquetas.html), vista `#v=n3a`.
Es la referencia visual; este documento fija lo que la maqueta no dice.

## Elección

| Parte | Elegida | Alternativas conservadas en la maqueta |
| --- | --- | --- |
| Composición del hero | **L · Firma** (firma grande + nombre + retrato recortado a la derecha) | Actual, A–K, M |
| Relevo hero → cabecera | **N3a · Dos estados** | N2, N3b, N3c |

## Intención

Palabras del dueño: un hero con «cohesión, buen gusto», que mantenga la imagen y un título
adecuado, con «algo de movimiento leve» y «sentido editorial, ya que es el diseño base de la página».
Sobre el relevo: en el hero la firma de la cabecera está oculta; al bajar, la firma del hero se
borra y aparece la de la cabecera.

**Objetivos**

- La firma AOE es la entrada del hero: se escribe trazo a trazo al cargar, en tinta negra.
- Una sola firma visible a la vez: la grande en el hero o la pequeña en la cabecera.
- Retrato más a la izquierda y más arriba que en L, recortando menos cuerpo (ajuste de la ronda 5).

**Fuera de alcance**

- Otras secciones, rutas y la cabecera fuera de `/` y `/es`.
- Copy nuevo (salvo la pregunta abierta 1).
- Retrato nuevo o re-exportado: se usa el aprobado (ver pregunta abierta 2).

**Sería un fracaso**

- Que la cabecera quede sin enlace a inicio usable por teclado, o que un enlace directo
  (`/#contact`) o una recarga a mitad de página muestren el hero «a medio borrar» o la cabecera vacía.
- Que el relevo dependa del scroll de forma que tiemble, salte o deje a la vez dos firmas o ninguna.
- Movimiento con `prefers-reduced-motion: reduce`.

## Enfoques considerados (relevo)

| Opción | Comportamiento | A favor | En contra |
| --- | --- | --- | --- |
| N2 · Por píxeles | El borrado avanza con los primeros ~200 px de scroll | Simple | Desacoplado de la posición real: la firma pequeña puede aparecer con la grande aún lejos |
| **N3a · Dos estados** | Sin barra sobre el hero (solo menú e idioma flotando). Cuando la firma grande llega a la cabecera, esta se ancla con fondo, borde y firma a la vez | Un único momento de cambio, legible; nunca hay dos firmas | Durante el borrado no hay enlace a inicio visible (está el propio hero) |
| N3b · Cabecera que vuelve | La cabecera se aparta al bajar y vuelve anclada y firmada | Limpia | Doble movimiento; la navegación desaparece un momento |
| N3c · Línea de firma | La cabecera muestra siempre la línea de firma; la firma pequeña se escribe sobre ella | Enlace a inicio siempre visible | Un elemento más en la cabecera; metáfora menos evidente |

Se eligió N3a por ser la que hace un solo cambio de estado y no oculta la navegación.

## Diseño

### Hero (solo `/` y `/es`)

- Orden: firma AOE grande (decorativa, `aria-hidden`), `h1` con el nombre, rol, lede, acciones.
  El `h1` sigue siendo el nombre (`home.identity`).
- Firma: los mismos trazos que `.wordmark-signature` de `Nav.tsx`, partidos en 7 trazos
  (cada `M` interno es un trazo), `pathLength="1"`, tinta `--foreground`.
  Entrada: escritura por `stroke-dashoffset`, trazos encadenados; total ≈ 1,85 s
  (tiempos de la maqueta × 0,75), curva ease-in-out fuerte `cubic-bezier(.77,0,.175,1)`.
- Retrato: recorte con alfa (sin el círculo de fondo) a la derecha, anclado a la base del hero,
  con fundido inferior del 13 % en escritorio y del 9 % en móvil. Entrada: sube 7 % en 0,8 s
  con `--ease-out-expo`.
- Escritorio (≥ 1025 px): proporción del marco 1010/810, imagen a `top: -18.5%`, ancho
  `min(46rem, 50.5vw, altura × 1,02)`, desplazado 4rem hacia dentro respecto al borde derecho.
  No debe pisar los enlaces sociales (en 1881 px quedan ~30 px de aire).
- Móvil (≤ 1024 px): una columna, el retrato a todo el ancho entre la firma y el `h1`, con el CTA
  principal dentro del primer pantallazo en 390 × 844.

### Relevo (N3a)

- Progreso `p` = 1 − (centro vertical de la firma grande − borde inferior de la cabecera anclada) / distancia inicial,
  acotado a [0, 1]. Medido con `getBoundingClientRect` en un `requestAnimationFrame`
  por evento de scroll pasivo (como `Nav.tsx` hoy). Medidas base recalculadas al redimensionar.
- La firma grande se borra del último trazo al primero, siguiendo `p`.
- Estado de la cabecera: `anclada` cuando `p ≥ 0,8`; si no, `flotante`.
  - Flotante: fondo transparente, sin borde, sin wordmark (oculto también para teclado y lectores:
    `visibility: hidden`, el hero ya enlaza al contenido). Menú e idioma visibles.
  - Anclada: fondo actual `.is-scrolled` (85 % + blur 12 px + borde) y la firma pequeña se escribe
    trazo a trazo (escalonado, ≤ 0,5 s en total).
- Altura de la cabecera fija en 3,5rem en `/` y `/es` (no encoge, para que el punto de relevo no se mueva).
- Fuera de `/` y `/es`, la cabecera se comporta como hoy (incluido el encogido a 3,5rem al bajar).
  Al navegar desde la portada a otra ruta, la cabecera toma el estado de esa ruta sin animar el relevo.

### Estados de entrada

- Carga en scroll 0: hero completo, cabecera flotante.
- Enlace directo con ancla, recarga a mitad de página o vuelta atrás (`RouteScroll`): calcular `p`
  tras restaurar el scroll; si `p ≥ 0,8`, cabecera anclada con la firma pequeña ya escrita, sin animarla.
- Cambio de idioma: no reinicia el estado.

### Movimiento reducido

Sin escritura ni borrado ni subida del retrato: la firma grande pasa de visible a invisible
con opacidad (0,2 s) en el mismo umbral, y la cabecera cambia de estado sin trazar la firma.

## Restricciones

- Tokens: las duraciones y curvas nuevas van a `src/styles/tokens/semantic/motion.json`
  (hoy solo hay `ease-out-expo`); regenerar con `npm run tokens`.
- ES y EN sincronizados; desde 320 px sin desbordamiento horizontal.
- Presupuesto JS: medir con `npm run build && npm run perf:budget` (último dato guardado: 79,0 de 80 KB gzip).
  El relevo debe caber en CSS + un hook pequeño, sin dependencias.
- El retrato sigue siendo el LCP: `fetchPriority="high"` y `srcset` como hoy.

## Verificación

Playwright (`npm run test:e2e`), en ES y EN, a 1440 y 390:

- Scroll 0: wordmark de cabecera no visible ni enfocable; firma grande visible.
- Al bajar hasta el relevo: cabecera anclada, wordmark enfocable y con enlace a inicio.
- Al volver arriba: se invierte.
- Carga directa de `/#contact` y recarga a mitad: cabecera anclada desde el primer frame.
- `reducedMotion: 'reduce'`: sin animaciones de trazo.
- Rutas `/projects` y `/projects/:id`: cabecera como hoy.

## Decisiones del constructor (llamadas mías, corregibles)

- Nombre y forma del hook del relevo, y si la medición vive en `Index.tsx` o en `Nav.tsx`
  (recomendación: el hero publica `p`/estado; `Nav` solo lee un atributo en `<body>` o un contexto).
- Nombres de los tokens nuevos de movimiento.
- Partición exacta de los trazos de la firma pequeña para su escritura.

## Preguntas abiertas (del dueño)

1. **Rol secundario.** La maqueta L no muestra «Sistemas, integraciones e IA aplicada»
   (`home.role_secondary`), que hoy sí está en la web. ¿Se mantiene bajo el rol o se retira?
2. **Retrato recortado.** L necesita una versión del retrato aprobado sin el círculo de fondo
   (mate alfa derivado de `public/images/alejandro-hero-1280.webp`, mismo encuadre), en 640/960/1280.
   Es un archivo de imagen nuevo en `public/images/`. ¿Apruebas publicarlo?
