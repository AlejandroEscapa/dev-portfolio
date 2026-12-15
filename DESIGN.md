# Diseño del portfolio

Actualizado el 12 de diciembre de 2026. Guía del estado actual y decisiones vigentes; las tareas pendientes viven en el [roadmap](docs/ROADMAP.md).

## Dirección

«Hoja 001»: web editorial de papel plano, con líneas de 1 px en tinta, sin radios ni sombras difusas. Dirección elegida el 4 de diciembre de 2026; esta guía es la referencia vigente (la especificación y las maquetas originales están en el historial de git). Modo Experience: el trabajo, los medios y la trayectoria llevan el peso; la decoración (cintas) no compite con el contenido.

## Paleta y tipografías

- Niebla `#E6E3DD` (fondo), papel `#EFEDE8` (superficies), tinta `#111111` (texto y líneas), humo `#A7A39B`, humo oscuro `#5E5A53` (texto secundario).
- Rojo flash `#C8102E` (`--primary`), solo en acciones, en el distintivo «ahora», en el filete del trabajo actual y el contorno del bloque seleccionado del mapa de Trayectoria, y en los rombos de las cintas. El marco blanco de la galería de ficha es deliberado: las capturas conservan su propio blanco.
- Bricolage Grotesque (titulares y logotipo, peso 250–500), Grenze Gotisch (cintas y numeración), Mrs Saint Delafield (la firma «Alejandro» de la cabecera y de la celda de archivo de la hoja), Inter (texto) y JetBrains Mono (etiquetas).

## Implementación y valores

Los tokens de src/styles/tokens/ y las reglas efectivas de src/index.css describen los valores implementados. No reconstruir la escala a partir de propuestas históricas. Regenerar mediante npm run tokens; no editar src/styles/generated a mano.

Comprobar tokens y carga en index.html antes de cambiar familias, pesos o tamaños. Usar ancho de lectura moderado y revisar ES/EN, zoom de texto y fallback.

Los ratios históricos de muestras de paleta no certifican los estados actuales: medir texto, hover, foco y controles con los colores realmente aplicados.

## Composición actual

- Cabecera: sin cinta encima (14/12/2026), barra en tres columnas: navegación en el orden de la portada (Proyectos, Trayectoria, Mi stack, IA) a la izquierda, la firma «Alejandro» centrada como enlace a inicio (se escribe al cargar, quieta con movimiento reducido) y, a la derecha, «Hablemos» subrayado (sin rojo) y el idioma como texto «es / en», sin banderas. Formación no va en la cabecera. Por debajo de 1024 px la navegación pasa a un menú `details` en la columna izquierda con los cinco enlaces (Hablemos al final) y la firma sigue centrada. Alto: 64 px (`--nav-height`). Las anclas (Trayectoria, Mi stack, IA, Hablemos, Ver proyectos) dejan la sección pegada bajo la cabecera, 1 px por debajo de su filete para que no se vea doble; el aire hasta el título es el `--section-pad` de cada sección. Mi stack baja 16 px más para que la cinta cruzada no asome.
- Portada (12/12/2026, opción A de las maquetas del hero, en el historial de git): hero a pantalla completa (todo el alto visible bajo la cabecera de 64 px), sin retrato ni eslogan. El titular (`h1`) es el nombre en dos líneas, «Alejandro» / «Olivares Escapa», en letras recortadas de revista: cada letra es texto real en una de seis fuentes de cartel autoalojadas sobre un papel recortado de la paleta «Revista» (amarillo, azul, rosa, naranja, verde, blanco y negro), con letra en tinta, trama de puntos y un ligero giro que se endereza al pasar el ratón. Esos colores son solo del nombre. Ocupa unas dos terceras partes del ancho en escritorio y llena el ancho en móvil. Tras un filete de tinta, el puesto «Desarrollador full-stack» en tinta y «Desarrollo asistido con IA · León, España» en gris (hasta 2,65 rem; si no cabe se parte tras un «·») a la izquierda, y a la derecha cuatro iconos en tinta de 32 a 46 px (PHP, Android, iOS con el logo de Swift, Claude). Cierra una banda en tercios con los filetes al ancho de la cabecera: «Ahora», «Recorrido» (misma etiqueta mono, sin rombo) y las acciones juntas, centradas en su cuadro (botón rojo «Ver proyectos» y botón de filete «Escríbeme», de la misma altura; en tableta se apilan al ancho del cuadro). «Ahora» y «Recorrido» comparten medida (40 ch), aire de 36 px arriba y abajo y tres líneas en escritorio. En móvil el puesto y los iconos se apilan bajo el nombre y los cuadros también. Desde 1025 px la web se ve como con el zoom de Chrome al 90 % (ver «Escala de escritorio»). Después (orden del 14/12/2026, «primero la evidencia»): Proyectos, Trayectoria, cinta, Mi stack, Cómo uso la IA, Formación (con Certificaciones como bloque) y Hablemos. Los títulos de sección son solo el `h2` y siguen el ritmo de «Ritmo y jerarquía».
- Proyectos: una «hoja de contactos» (`ProjectWall`) con las siete piezas numeradas (Nº 01–07) en celdas iguales separadas por filetes de 1 px, sin caja ni inclinación. Cada portada va contenida, con un margen del 11 %, en una placa 4:3 de papel con filete de tinta sobre celda niebla; en gris hasta el cursor o el foco. Debajo, el título, el resumen del caso (tres líneas reservadas en todas las fichas, sin recortar) y una sola línea de tecnologías separadas por « · » (tres, o dos si se muestra «en desarrollo»; se cortan con «…» antes que el estado); las filas se alinean con subgrid. Columnas: 3, 2 hasta 900 px y 1 hasta 480 px. Una celda de archivo cierra la hoja de la portada: enlaza a `/projects` («Ver los N por grupo», «Abrir archivo» y la firma «Alejandro» abajo a la derecha), mide una fila de alto y ocupa las columnas que quedan libres en la última fila (la fila entera si la hoja está completa); pasa a tinta con el cursor o el foco. Solo aparece sin filtro; los filtros por plataforma viven en la URL. El archivo repite la hoja, una por grupo (móvil, personales, IA).
- Fichas (Ficha 2.0, 14/12/2026): la primera pantalla llena exactamente el alto visible en escritorio (≥ 861 px): cabecera (64 px) + bloque `.case-first`. Arriba, una sola rejilla dentro de `.wrap`: texto en 5/12 (Nº, nombre, resumen, acciones y, si existe, la nota de las capturas) y escenario en 7/12. «Volver» queda arriba y el bloque del título se agrupa y se centra en el alto que sobra. El escenario es un único marco de papel con filete de tinta, del mismo tamaño en los siete proyectos (su alto sale de la pantalla, no del contenido); cada pieza se encaja entera y la mejor captura va primero (los logos, al final). Debajo, la franja a sangre «Plataforma · Año · Estado · Origen · Mi papel · Stack» (15/12/2026: de lo más corto a lo más largo), un dato por casilla. En escritorio Plataforma · Año · Estado · Origen llenan los 5/12 de la cabecera (el filete tras Origen continúa el suyo) y Mi papel · Stack los 7/12, con el stack recortado a cuatro tecnologías y «y N más»; los anchos están medidos para que ningún dato se parta en ES ni EN desde 1025 px (entre 1025 y 1199 px la letra baja uno o dos puntos). Sin año verificado, como Copiloto, la casilla Año no se pinta. Cierra en el pliegue. La historia sigue siempre el orden 01 El reto · 02 Qué construí · 03 Decisiones · 04 Cómo lo trabajé · 05 Estado y siguiente paso · 06 Stack completo (solo si la franja recorta el stack: la lista entera en etiquetas mono con filete); cada sección pone número y título en 5/12 y el contenido en 7/12 (alineado con el título, no con el número), y la que no tiene contenido real no se pinta (la numeración sigue seguida). Ritmo único (14/12/2026): 96 px tras la franja (la primera sección no lleva filete: la franja ya cierra con uno), 40 px del filete al número y 64 px hasta el siguiente filete; dentro de las secciones no hay filetes. «Qué construí» es una lista 2 × 2 numerada en gótica cuyas filas pueden saltar a su captura en la galería; en Decisiones el título es lo elegido, el párrafo el porqué y debajo «Descarté» con lo descartado tachado en gris; Estado no repite la etiqueta (ya está en la franja) y usa la letra de «El reto». «Siguiente proyecto» va sin margen propio. Hasta 860 px todo se apila y la franja pasa a dos columnas (el stack a lo ancho si quedan cinco casillas). Guía, presupuestos de texto y fuentes: [Ficha 2.0](docs/design/2026-12-14-ficha-2-estructura.md).
- Mi stack: hoja estática sin numerar de cinco filas (Backend, Bases de datos, Frontend, Móvil nativo, Herramientas). Cada fila lleva su nombre a la izquierda y hasta cinco casillas iguales y horizontales (desde el 14/12/2026, de 84 a 108 px de alto): el logo en tinta a la izquierda y, a su derecha, el nombre y dónde se usó. Primero lo usado en producción en tinta y después lo de proyectos en gris; el final de una fila corta es un solo hueco, sin filetes. Leyenda en mono debajo. En móvil, tres columnas de casillas verticales (logo encima) con el nombre de la fila encima. No es interactiva.
- Cómo uso la IA: bloque oscuro con tres pasos (01–03 en mono), tres piezas de método y la frase firmada «la evidencia y la decisión final son mías». No enlaza los casos.
- Trayectoria: mapa de periodos con eje vertical a escala (16 px por mes, 2018 → hoy) y tres carriles (desarrollo en tinta, antes del desarrollo en papel, formación con borde discontinuo). Cada bloque es un botón que mide exactamente sus meses (el último incluido) con 2 px de separación, sin estirarse ni desplazarse fuera del eje; el tabulador sigue la fecha de inicio, de la más reciente a la más antigua. La ficha de detalle (`aria-live`) empieza en Creators Co. con el distintivo «ahora»; queda fija a la derecha y, hasta 860 px, va encima del mapa y se queda pegada bajo la barra mientras se recorre. El trabajo actual lleva un filete rojo y el bloque seleccionado, un contorno rojo. Hasta 540 px los bloques ocultan el periodo, que se lee en la ficha.
- Formación (14/12/2026): una sola sección con su `h2`. Arriba las dos titulaciones; debajo, separado por `--block-gap` y sin filete, el bloque «Certificaciones» con título de bloque (`h3`, `.subsection-title`), para que los títulos oficiales no pesen lo mismo que los cursos. Hasta 560 px el logo de cada titulación sube encima y el periodo baja a su propia línea, bajo el centro. Cada certificación enlaza a «Ver credencial», salvo BIG School (sin URL verificada: estado no disponible).
- Hablemos: formulario de 3 filas que prepara un borrador `mailto:` («Contáctame»), con la nota de que no envía nada. Pie como estaba (14/12/2026): abre con su cinta de papel en sentido inverso (WMS, integraciones, IA, Android, sistemas, full stack, León) y debajo una línea sin firma: «Alejandro Olivares Escapa · Desarrollador full-stack · León» a la izquierda (nombre en Inter, resto en mono gris), enlaces a la derecha.
- Filetes: cada línea se dibuja una sola vez (en Mi stack la fila pone el inferior y cada celda su derecho; en la hoja de proyectos, en escritorio, cada pieza dibuja derecha y abajo y solo la primera fila y la primera columna añaden arriba e izquierda). Con el zoom del 90 % dos sombras o bordes superpuestos redondean distinto y se ven dobles.
- Cintas (14/12/2026, «cruce suave» de las maquetas): la cruzada antes de Mi stack y la del pie; ninguna en la cabecera. Son dos cintas de papel con filetes de tinta que se cruzan con poca inclinación (−1,8° y 1,4°; −3° y 3° hasta 760 px) en sentidos opuestos: arriba el stack en Grenze Gotisch, abajo un teletipo mono con empresas y proyectos (nombre en seminegrita y qué es en mayúsculas grises: Creators Co. · WMS en producción, GameVision · Android…), sin cifras. Rombos rojos entre piezas. Cada cinta inclinada va en su propia capa (`will-change: transform`) para que Chrome suavice filetes y letras; sin ella el giro deja bordes de sierra. La del pie es una sola cinta de papel recta. Repiten ciclos completos; decorativas y quietas con movimiento reducido. «Cómo uso la IA» queda como la única banda de tinta.

## Ritmo y jerarquía — 14 de diciembre de 2026

Un solo ritmo para toda la portada (variables en `src/index.css`):

- `--section-pad` (56 → 120 px): aire arriba y abajo de cada sección, es decir, hasta el separador. `--rule-gap` (56 → 96 px): aire después del filete, hasta el título; algo menor que `--section-pad` para que el título quede ligado a la sección que abre. Cada frontera entre secciones lleva una marca, con el mismo aire a cada lado: cinta, cambio de fondo (Cómo uso la IA, Hablemos) o, entre dos secciones de papel seguidas, un filete de tinta (`.section-ruled`: Proyectos → Trayectoria).
- `--title-gap` (28 → 48 px): del título de sección a su contenido, igual en todas.
- `--block-gap` (40 → 72 px): entre bloques dentro de una sección (flujo y método de la IA, la frase firmada).
- `--sub-gap` (16 → 24 px): de un título de bloque, o de un título a su entradilla (Hablemos), a lo que sigue.

Jerarquía: todos los `h2` de sección usan `.section-title` (hasta 6,4 rem, peso 300), también Formación y Hablemos. Certificaciones es un bloque de Formación. Dentro de una sección o de una ficha, los títulos de bloque usan `.subsection-title` (hasta 2,4 rem, peso 400).

## Medios y encuadres

Catálogo y orden: src/data/case-studies.ts. Render: ProjectMedia y ProjectGallery. Recursos activos en public/images/projects y public/videos; material de revisión separado en docs/media-review.

Respetar proporción y legibilidad. El marco común no exige rellenar toda la caja ni igualar espacio libre entre imágenes de proporciones distintas. Usar el ajuste selectivo card/detail del modelo cuando sea necesario; evitar zoom global.

Logos originales centrados y contenidos en superficie secundaria. En el detalle se presentan con sus colores íntegros, sin contraste añadido, mezcla de color ni recortes; la portada y el archivo conservan su integración anterior. MatchVision tiene un PNG generado alternativo no conectado: no sustituir el logo original automáticamente. Evitar recortar marca, títulos o controles para aumentar tamaño.

Casa usa vídeos sin pista de audio, controles, poster y preload=none. Las galerías tienen flechas y puntos; con cero/un medio no muestran controles. Revisar teclado y comportamiento de vídeo al cambiar composición.

No simular capturas de productos inexistentes. Sync muestra demo con datos ficticios; AE Agent Harness usa ilustraciones conceptuales. La etiqueta AI Insights de una captura no acredita coaching operativo.

## Movimiento y accesibilidad

Las cintas son decorativas (`aria-hidden`) y se detienen con `prefers-reduced-motion`; el estado estático conserva lectura y acciones. No secuestrar scroll ni exigir hover para información esencial.

Preservar teclado, foco visible, controles semánticos, textos alternativos y tamaños desde 320 px. Comprobar alturas bajas y contenido largo: el objetivo de primer viewport nunca justifica recortar información.

## Cambios de diseño pendientes

Consultar el roadmap para las verificaciones y revisiones restantes. Queda por aportar la URL verificada de la credencial de BIG School.

## Escala de escritorio — 2 de diciembre de 2026, zoom del 90 % desde el 11 de diciembre

Decisión del propietario, reiterada el 11/12/2026: en escritorio (desde 1025 px) la web se ve como en Chrome con el zoom al 90 %, no al 100 %. No es opcional ni se revierte al proponer o aplicar mejoras.

- Cómo: `src/index.css` fija `--zoom: .9` y `html { zoom: var(--zoom) }` dentro de `@media (min-width: 1025px)`. El zoom encoge por igual px, rem, bordes, iconos y botones, como el del navegador.
- Unidades de pantalla: el zoom de CSS también encoge `vw`/`vh`, el del navegador no. Por eso en el CSS escrito a mano no se usan en crudo: `calc(N * var(--vw))`, `var(--vh)` y `var(--svh)` deshacen el zoom y dejan los `clamp()` fluidos igual que con el zoom de Chrome.
- Letra base: sigue siendo fluida y en porcentaje (`clamp(90%, …, 100%)`: 90 % hacia 1440 px y 100 % hacia 1900 px de ancho visto con el zoom), para respetar el tamaño de letra de cada visitante.
- Medido el 11/12/2026 a 1728 × 860 (el ancho de pantalla del propietario) contra Chrome al 90 % sin el zoom de CSS: cabecera 57,6 px, nombre del hero de entonces 1411 px de ancho y navegación 13,5 px en ambos casos, es decir, idénticos.
- Mínimos en px de CSS: ningún texto visible baja de 12 px ni ningún botón de 44 px. Los tamaños en px de la escala siguiente son los de CSS, antes del zoom.
- Maquetas y capturas de escritorio se juzgan con el zoom aplicado: una maqueta de escritorio carga la web real o aplica el mismo `zoom: .9`.
- Lo protegen `src/styles/desktop-zoom.test.ts` (el zoom sigue en `index.css` y no hay `vw`/`vh` en crudo) y `tests/desktop-scale.spec.ts` (zoom 0.9 desde 1025 px, 1 hasta 1024 px, hero entero en la primera pantalla, nombre en dos líneas sin desbordes y mínimos).

## Escala tipográfica compartida — 15 de noviembre de 2026

Roles en src/styles/tokens/semantic/typography.json: page-title, section-title, chapter-title, item-title, detail-title e intro. Los valores efectivos de Hoja 001 están en src/index.css (tipografías de la sección anterior); no añadir clamps locales para estos mismos roles.

Títulos balanceados y párrafos con ajuste pretty. Tracking de display -0.03em y títulos pequeños -0.025em. No añadir introducciones de relleno a formación.

## Flujo de proyectos consolidado

Portada para descubrir y filtrar, archivo para comparar por grupo y ficha para profundizar. Acceso directo a cada ficha desde ambas hojas. Filtro en URL; retorno contextual y restauración mediante RouteScroll, con fallback al archivo. Conservar el orden del catálogo y la lectura completa; no usar recorte de texto para forzar igualdad de alturas.
