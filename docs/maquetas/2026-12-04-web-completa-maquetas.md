# Web completa: cinco direcciones

Maqueta interactiva: [2026-12-04-web-completa-maquetas.html](2026-12-04-web-completa-maquetas.html). Cada dirección tiene portada, archivo y ficha de proyecto, con la copia real en español, el catálogo, las imágenes de `public/` y los enlaces reales. La barra superior cambia de dirección (A–E), de página y de proyecto. "Web actual" abre `localhost:8080/es` (requiere `npm run dev`) y "Sin movimiento" simula `prefers-reduced-motion`. La URL guarda el estado: `#c/ficha/sync-app`.

Para verla con imágenes hay que servir la raíz del repo, porque las rutas son `../../public/...`: configuración `maquetas` de `.claude/launch.json` (puerto 8091), o `python -m http.server` en la raíz.

## A · Porcelana afinada (evolución 1)

Tu diseño actual, depurado. Se mantienen la paleta Porcelana/Petróleo, Space Grotesk + Geist y el retrato.

- Idioma en texto (`ES · EN`) en vez de bandera, porque una bandera representa un país y no un idioma.
- El nombre y el rol van a dos tamaños. El lede se acorta y hay una línea "Ahora en Creators Co." con un dato verificable.
- Se retiran los chips de tecnología (pasan a texto), la numeración 01/02/03 y la aurora, que era ruido detrás del contenido.
- Proyectos en filas grandes con el título del grupo fijo al hacer scroll y filtro con contadores.
- "Cómo trabajo" como selector de áreas con panel de herramientas (trabajo frente a proyectos).
- IA en un bloque oscuro: la línea del flujo avanza con el scroll.
- Formulario de contacto real que prepara el `mailto:`, y el nombre a todo el ancho en el pie.
- **Se gana:** lo mismo, más claro y con menos ruido. Riesgo mínimo de implementación.
- **Cuesta:** sigue siendo un portfolio correcto más que memorable.

## B · Petróleo profundo (evolución 2)

La misma identidad llevada al límite.

- Campo petróleo a sangre, Schibsted Grotesk muy grande y la firma AOE real (de `HeroSignature.tsx`) que se escribe al cargar.
- El lede se ilumina palabra a palabra con el scroll.
- Proyectos en un carril horizontal fijado, con zoom de la pantalla centrada y una barra de progreso navegable.
- Trayectoria dibujada como línea de tiempo con las fechas reales (trabajos y formación).
- Imagen flotante al pasar por cada área de herramientas.
- **Se gana:** mucha más presencia sin perder reconocimiento.
- **Cuesta:** el carril fijado necesita cuidado en móvil (allí pasa a lista vertical) y en movimiento reducido (también lista vertical).

## C · Hoja 001 (urbana, territorio FLASH) · elegida

Aplica la decisión D-014 del kit de marca (`Desktop/brand`, territorio FLASH con la disciplina CINTA) sin el nombre de la marca. Es la dirección elegida el 04/12/2026; la maqueta ya recoge las correcciones del propietario.

- Las cintas repiten tu nombre como la goma de una prenda, con todas las palabras en Grenze Gotisch.
- Los proyectos son una hoja de flash de tatuaje: piezas de autor numeradas, en blanco y negro, que recuperan el color al pasar el cursor.
- Cada sección muestra solo su título, sin copy a la derecha.
- "Cómo trabajo" son cuatro celdas simétricas (mismo alto y ancho) con un máximo de tres herramientas por lista.
- IA en bloque oscuro: tres pasos, tres piezas del método (MCP en dos líneas) y la frase firmada.
- Trayectoria en dos columnas de igual altura, con "ahora" junto a Creators Co.
- Formación y Certificaciones son secciones separadas; cada certificación enlaza a su credencial.
- Contacto con el botón "Contáctame" y un pie de una línea con firma, nombre y enlaces.
- Tipografías: Bricolage Grotesque 250 con el final que se desvanece, Grenze Gotisch en cintas y números, Mrs Saint Delafield para la firma, Inter y JetBrains Mono.
- Colores: niebla `#E6E3DD`, tinta `#111` y rojo flash `#C8102E` solo en la acción.

### Correcciones del 04/12

- Es un portfolio, no una tienda: se retiran la selección de piezas, los sellos "elegida", la bandeja, la tarifa con puntos guía, el "recibo" y el "pedir cita".
- La cabecera dice "escapa". El hero pierde "Hoja 001" y el retrato baja y se centra en su celda.
- La credencial de BIG School no tiene URL verificada: la maqueta lo marca en rojo hasta que el propietario la aporte.

## D · Editorial

El portfolio como revista.

- Cabecera con tu apellido a todo el ancho y portada a tres columnas: entradilla con capitular, retrato y sumario que navega.
- Cita central con tu frase sobre IA.
- Proyectos como reportajes (dos grandes y cinco breves) con pie de foto y ficha técnica.
- Método como ensayo a dos columnas e IA como entrevista: las preguntas son un recurso de formato y las respuestas son tu copia.
- Currículum en dos columnas y contacto como "cartas al autor". Newsreader + Geist.
- **Se gana:** se lee como un perfil serio y largo; transmite criterio y escritura.
- **Cuesta:** exige textos más largos y cuidados para no quedar vacía.

## E · Escáner (muy rompedora)

La idea sale de tu trabajo real: haces apps para terminales industriales de almacén.

- Negro, naranja de seguridad y Archivo de ancho variable: tu apellido se comprime con el scroll.
- Cada proyecto es un bulto con etiqueta, referencia y código de barras. El escáner lo "lee": la pantalla se revela y la descripción se decodifica.
- Herramientas como inventario filtrable, IA como cinta de proceso y trayectoria como registro de movimientos.
- **Se gana:** el concepto más memorable y más tuyo; ningún otro portfolio de desarrollador lo tiene.
- **Cuesta:** es la más ruidosa. Hay que vigilar la fatiga visual del naranja y el rendimiento del texto de ancho variable.

## Decisión

Se eligió **C · Hoja 001** con las correcciones de arriba. Se implementará en una rama propia (`feat/hoja-001`), en un worktree aparte, sin tocar `main`.

## Recomendación previa

**B como base, con dos piezas de las otras:** el carril y la línea de tiempo de B, más la elección de piezas de C como acción de contacto, sobre la paleta petróleo.

- B conserva lo que ya funciona (retrato, firma, petróleo) y sube el nivel donde la web actual se queda corta: el primer pantallazo, el ritmo y los proyectos.
- C es la opción si quieres que el portfolio sea también la primera pieza de tu marca personal.
- E es la opción si buscas que te recuerden por encima de todo.

## Notas de honestidad

- Los códigos de barras de E son decorativos, de dibujo propio, y no codifican ningún estándar.
- "Diciembre de 2026" en D es la fecha de edición, no un dato del perfil.
- Las preguntas de la entrevista de D son un recurso de formato.
- No se añaden métricas, clientes ni estados: E muestra el estado solo cuando el catálogo lo declara.
- Las imágenes son las existentes en `public/`; no se añaden medios nuevos.

## Verificación

- Las 15 vistas (5 direcciones × 3 páginas) cargan sin errores de consola.
- Sin desbordamiento horizontal a 390 y 320 px.
- Con movimiento reducido todo el contenido queda visible y el carril de B pasa a lista vertical.
- Revisadas a 1440 px las portadas de las cinco y las fichas de A y E.
- No es una auditoría de contraste ni de teclado completa.
