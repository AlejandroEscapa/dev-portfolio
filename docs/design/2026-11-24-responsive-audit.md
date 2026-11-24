# Auditoría responsive — 24 de noviembre de 2026

## Alcance y referencia

Base en Git: `fce3930`, commit y push a `main` de los ajustes aprobados de copy,
stack, iconos, formación, certificaciones y contacto.

Esta pasada conserva el diseño de escritorio y adapta los comportamientos a móvil
y tablet. No añade medios, contenido público, rutas ni dependencias de producción.
Las correcciones se incluyen en la publicación autorizada del 24 de noviembre,
junto con la barra del stack, el enlace de Elev8, el orden de BD Películas y el
favicon transparente. El push anterior no las incluía; su despliegue automático
había quedado bloqueado por configuración de cuenta en Vercel.

Se aplicaron los criterios de revisión de `design-taste-frontend` y las guías
[audit](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/reference/audit.md),
[adapt](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/reference/adapt.md)
y craft-floor de Impeccable. Impeccable no estaba instalado localmente: se leyeron
las referencias oficiales y PRODUCT.md / DESIGN.md directamente. No se ejecutó
su detector binario ni su almacenamiento de informes.

## Hallazgos corregidos

El ajuste inicial de espacios se amplió a una [plantilla común de las fichas](2026-11-24-project-template.md).
Desde 1024 px se comprueban medios y ficha de 26rem, con resumen visible bajo
el título, descripción breve, tipo en negrita y tecnologías. Las acciones se sitúan
en los detalles inferiores. En tablet se conserva
altura flexible. El resumen y la descripción móvil permanecen completos;
la comparación geométrica sin cambios corresponde al ajuste inicial, anterior
a la nueva estructura semántica y la revisión de «Sobre el proyecto».

| Prioridad | Ubicación | Problema comprobado | Corrección |
| --- | --- | --- | --- |
| P1 | Contacto, hasta 760 px | `overflow: hidden` y `resize: none` impedían revisar cómodamente mensajes largos | Scroll y redimensionado vertical, conservando la altura inicial |
| P1 | Portada a 320 px, texto al 200 % | Títulos, el puesto y mínimos intrínsecos de contacto ensanchaban el documento: se midieron 424 px | Ajuste de palabras cuando no caben y columnas con mínimo cero; sin reducir el texto |
| P1 | Stack móvil | El foco táctil abría la tarjeta antes de completarse el toque; al cambiar de categoría podía quedar contenido fuera del área visible | Abrir por foco visible de teclado o por clic/toque completado; comprobar las cuatro categorías consecutivamente |
| P2 | Stack móvil cerrado | Reservar la altura de todos los paneles con ancho estrecho generaba franjas muy altas | Paneles cerrados fuera del layout solo en móvil; al abrir se aprovecha el ancho disponible. En escritorio permanece la reserva que evita saltos al hover |
| P2 | Menú móvil | Escape no cerraba el menú desde sus enlaces | Cierre con Escape y retorno del foco al summary |
| P2 | Menú móvil y tablet táctil | Faltaban límites para menús en alturas pequeñas y hit areas amplias en navegación de tablet | Menú con alto máximo y scroll; enlaces de navegación de al menos 44 px en dispositivos de puntero grueso |

No se ocultó el desbordamiento del documento como solución. El scroll horizontal
del stack es local e intencionado; el resto del documento debe ajustarse al ancho.

## Matriz de comprobación

### Evaluación técnica según Impeccable

| Dimensión | Evaluación | Evidencia y límite |
| --- | --- | --- |
| Accesibilidad | 3/4 | Reflow al 200 %, foco, menú, controles y muestras de contraste; sin auditoría completa con lector de pantalla |
| Rendimiento | 3/4 | Build y presupuesto gzip correctos; sin medición en hardware móvil modesto |
| Theming | 4/4 | Paleta aprobada y tokens conservados; no se introduce un modo oscuro nuevo |
| Responsive | 4/4 en la matriz | Rutas, tamaños, orientación, entradas y texto ampliado; no extrapolable a todos los dispositivos físicos |
| Integridad | 3/4 | Identidad y contenido conservados, pruebas de regresión; detector binario de Impeccable no disponible |
| Total orientativo | 17/20 | Evaluación técnica acotada, no certificación de accesibilidad ni nota de rediseño |

- Portada, archivo, las siete fichas, ruta desconocida e ID desconocido: 11 rutas.
- Español e inglés, con persistencia de idioma en entrada directa.
- 320×740, 390×844, 600×960, 768×1024, 820×1180, 1024×768, 844×390 y 1440×900.
- 176 comprobaciones de ruta/idioma/tamaño por motor de navegador.
- Toque en las cuatro categorías del stack a 320, 390, 768, 820 y 1024 px;
  contenido dentro de su tarjeta y del contenedor visible.
- Mensaje de contacto de 15 líneas, sin envío ni apertura del cliente de correo.
- Texto al 200 % a 320, 768 y 1024 px en portada, archivo y Sync App.
- Menú móvil con teclado y Escape; galerías y retorno contextual cubiertos por
  las suites existentes.
- Desplazamiento horizontal del stack y vertical de la página con eventos de
  toque sintetizados por CDP en Chromium. Ese test se omite en Firefox/WebKit;
  sus comprobaciones de toque y layout no acreditan ese gesto en esos motores.

Firefox se ejecuta con viewport y `hasTouch`; Playwright no permite `isMobile` en
ese motor. WebKit de Playwright en Windows no equivale a un Safari físico.

## Conservación visual y criterios de diseño

Se guardaron capturas completas antes y después en `.taste-skill/responsive/`
(artefactos locales ignorados por Git). En escritorio a 1440 px se compararon
portada, archivo, Sync App y Casa Húmedo en ambos idiomas: ocho imágenes, mismas
dimensiones y **cero píxeles distintos**.

El inspector de Taste se ejecutó contra el build de producción a 1440, 768 y
390 px. No encontró desbordamiento del documento, imágenes rotas ni muestras de
texto con contraste insuficiente en esas capturas. Sus reglas de estilo sí
señalan categorías sobre títulos, bordes, aurora, tarjetas y texto auxiliar menor
de 13 px. Se conservan porque son parte del diseño aprobado; esto no constituye
un resultado global de cero FAIL del inspector. El scroll del stack también se
señala como advertencia y se conserva por ser un control comprobado.

Revisión visual: portadas móvil/tablet/escritorio, hojas completas de escritorio
y tablet del inspector, y capturas completas en español de móvil y tablet. Se
mantienen jerarquía, márgenes, retrato, orden del catálogo y cuadrícula de
certificaciones. No se adoptaron reglas estilísticas que implicasen rediseñar.

### Crítica Taste, dentro del alcance de conservación

ROUND 1

Seen in one second: identidad del desarrollador y sus proyectos.

Idea: trabajo, medios y trayectoria en una composición editorial existente.

Live thing: filtros, stack y galerías funcionan con entradas distintas.

Layout words by section: hero=identidad y retrato / proyectos=filas / stack=tarjetas
expandibles / experiencia=capítulos / formación=cuadrícula / contacto=texto y formulario.

Scores: design 6.5 · usability 7 · creativity 6.5 · content 8 → overall 6.0.

Caps applied: límite de Taste por FAIL estilísticos del diseño que se debe conservar.

Top three problems: stack cerrado demasiado alto en móvil (home-mobile.png),
mensaje largo recortado y reflow al ampliar texto (pruebas funcionales). Resueltos.

ROUND 2

Seen in one second: la misma identidad y dirección visual.

Idea y live thing: se conservan; mejora de entrada táctil y reflow.

Layout words by section: mismos que en la ronda 1.

Scores: design 6.5 · usability 8 · creativity 6.5 · content 8 → overall 6.0.

Caps applied: siguen los FAIL estilísticos fuera del alcance; no se infla la nota.

Top three problems: ninguno nuevo de layout en las capturas finales revisadas;
quedan las preferencias de estilo de Taste y la comprobación física de dispositivos.

## Límites de la verificación

Las capturas y pruebas automatizadas no certifican todos los dispositivos reales,
el teclado virtual de iOS/Android, rendimiento en móviles modestos ni una auditoría
completa con lector de pantalla. No se afirma conformidad WCAG completa. La
procedencia y permisos de los medios y las demos pendientes siguen en ROADMAP.md.

## Repetir comprobaciones

Resultado final:

- Build y typecheck: correctos.
- Vitest: 41 archivos y 162 pruebas correctos. La ejecución final limitó la
  concurrencia a dos workers; una ejecución simultánea a los navegadores agotó
  el timeout de dos tests, sin fallo de aserción. La repetición completa pasó.
- Chromium: 66 pruebas correctas en la revisión final, incluidas la barra del stack y la altura de las siete fichas en ES/EN.
- Firefox/WebKit: 46 correctas y dos omisiones previstas del gesto por CDP,
  ninguna prueba fallida al repetir con servidor independiente. Tras compactar
  las fichas desde 761 px, se repitieron las 28 comprobaciones de ambos motores
  que cubren tablet, escritorio y texto ampliado: todas correctas.
- Lint: cero errores; diez advertencias de Fast Refresh en archivos ajenos a las
  correcciones, ya presentes antes de esta pasada.
- Presupuesto gzip de la publicación: JS inicial 78,6 KB / 80 KB y CSS 27,0 KB / 30 KB;
  todos los chunks dentro del presupuesto.
- Comparación visual: ocho capturas de escritorio sin diferencias de píxel.
- Diff sin errores de whitespace.

```sh
npm run build
npx vitest run --maxWorkers=2
npm run lint
npm run test:e2e
npx playwright install firefox webkit
npx playwright test --config playwright.responsive.config.ts
npm run perf:budget
```

La configuración adicional usa el puerto 4174 para que su servidor no dependa del
4173 de la suite principal. Un primer intento paralelo compartió servidor y
produjo errores de conexión al finalizar la otra suite; no se contabilizan como
defectos de UI. El resultado final se registra después de repetir con servidor propio.
