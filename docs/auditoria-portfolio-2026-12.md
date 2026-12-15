# Auditoría crítica del portfolio — diciembre de 2026

15/12/2026. Solo diagnóstico: no se ha cambiado código, textos ni configuración. Revisado como reclutador exigente
y como director creativo. Base: `main` en `0e53f11`, la web en vivo (https://aoe-dev.vercel.app) y los repositorios
públicos `GameVisionTFM` y `MatchVisionTFM` (clonados el 15/12).

**Veredicto en una frase:** el sitio está muy bien hecho (Lighthouse 98–100 en todo, cero errores, voz visual propia)
y cuenta la historia equivocada: abre con un nombre en letras de rescate y siete proyectos sin jerarquía, y lo único que
te distingue (un sistema en producción y la IA que montaste para mantenerlo) está escondido en el panel de
Trayectoria, plegado en móvil, y en la ficha nº 06, que es la más pobre de las siete.

---

## 1. Inventario (paso 0)

### 1.1 Qué hay

| Ruta | Contenido |
| --- | --- |
| `/es`, `/` | Hero (nombre en recortes `CutoutName`, puesto, 4 logos, banda Ahora / Recorrido / acciones) → Proyectos (hoja de 7 piezas + filtros) → Trayectoria (mapa de periodos) → cinta → Mi stack → Cómo uso la IA → Formación + Certificaciones → Hablemos (`mailto:`) → pie |
| `/es/projects`, `/projects` | Archivo: las 7 piezas en tres grupos (móvil, personales, IA) |
| `/es/projects/:id` | Ficha 2.0 (primera pantalla + El reto, Qué construí, Decisiones, Cómo lo trabajé, Estado) |
| Desconocida | 404 real (HTTP 404 del servidor, no un 200 disfrazado) |

Catálogo (`src/data/case-studies.ts:209`, `displayOrder`):

| Nº | Caso | Origen | Estado publicado | Código / demo | Ficha |
| --- | --- | --- | --- | --- | --- |
| 01 | GameVision | TFM, hoy personal | En evolución | Repo público | Completa (reto, 4 capacidades, 3 decisiones, 3 pasos, estado) |
| 02 | MatchVision | TFM | Terminado | Repo público | Solo capacidades y estado: sin reto ni decisiones |
| 03 | Sync | Personal | **En desarrollo** | Repo privado | Completa, datos ficticios |
| 04 | BD Películas | Personal | Terminado | Demo en Vercel (sin repo enlazado) | Completa |
| 05 | Casa Húmedo | Personal | **Concepto** (restaurante ficticio) | Nada | Sin «Cómo lo trabajé» |
| 06 | Copiloto Incidencias | **Profesional** | Prototipo | Nada (interno) | **La más pobre**: sin año, sin reto, sin decisiones, sin estado, ilustración genérica |
| 07 | Agent Harness | Personal | **En desarrollo** | Nada | Ilustraciones conceptuales, «aún no hay especialistas evaluados» |

Animaciones: `CutoutName` (entrada por sesión, levantamiento con el cursor, «papel al aire»), placa ⇄ escenario con View
Transitions (`src/lib/case-transition.ts`), dos cintas en bucle. No hay fundidos al hacer scroll.

### 1.2 Web en vivo

**Capturas** (Playwright + Chromium, 15/12/2026; portada, archivo y las siete fichas en ES a 390 y 1440 px, portada y
fichas en EN a 1440, y la portada EN a 390). Por la regla de «un solo archivo» no están en el repositorio: viven en el
scratchpad de la sesión, `/tmp/claude-0/s/627770254159/scratchpad/shots/` (`<página>-<ancho>-fold.png` = primera
pantalla, `-full.png` = página entera). Si las quieres versionadas, dímelo y las subo a `shots/` en otro commit.
Las más útiles para esta auditoría: `es-home-1440-fold.png`, `es-home-390-fold.png`, `es-home-1440-full.png`,
`es-copiloto-cerebro-1440-full.png`, `es-gamevision-1440-fold.png`.

> Aviso de método: en las capturas `-full` a 1440 aparece una franja vacía bajo el pie. **No es un fallo del sitio**: es un
> artefacto de `fullPage` con `html { zoom: .9 }`. Comprobado: con scroll al final, el pie termina justo en el borde
> (`scrollHeight` 7803 px, pie a 900 px de un viewport de 900).

**Consola:** 0 errores y 0 avisos en las 33 cargas (todas las rutas, ES/EN, 390/1440). Solo la 404 registra su propio 404,
que es lo correcto.

**Lighthouse 13.8** (Chromium sin interfaz, desde un contenedor en la nube; los tiempos son orientativos):

| Página | Perf. | Accesib. | Buenas prácticas | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/es` móvil | 99 | 100 | 100 | 100 | 1,4 s | 0 | 90 ms |
| `/es` escritorio | 100 | 100 | 100 | 100 | 0,3 s | 0,001 | 0 ms |
| `/` móvil | 100 | 100 | 100 | 100 | 0,9 s | 0,001 | 60 ms |
| `/es/projects/gamevision` móvil | 98 | 100 | 100 | 100 | 2,3 s | 0,001 | 0 ms |
| `/es/projects/casahumedo` móvil | 100 | 100 | 100 | 100 | 1,9 s | 0,001 | 10 ms |

Avisos menores que se repiten: `label-content-name-mismatch` (el botón de idioma muestra «es/en» pero se llama «Cambiar
a inglés»: falla WCAG 2.5.3 para control por voz), `unsized-images` (logos de Tokio School e IES San Andrés sin
`width`/`height`), JS sin usar y LCP de la ficha que se descubre tarde (la captura de GameVision).

**Enlaces externos** (todos los `a[href^=http]` de todas las páginas):

| Enlace | Resultado |
| --- | --- |
| `bd-peliculas-weld.vercel.app/demo` | 200, carga «Mi catálogo — stats» |
| `aula.elev8.school/cert/1940306502CF` | 200, a tu nombre |
| Credly IBM AI Fundamentals | 200, a tu nombre |
| Credly Agile y Scrum | 200, a tu nombre |
| `github.com/AlejandroEscapa`, `/GameVisionTFM`, `/MatchVisionTFM` | Públicos (clonados sin credenciales). Por HTTP directo el proxy de esta sesión no deja llegar a github.com, así que no he comprobado la página web del perfil |
| LinkedIn | 999: LinkedIn bloquea bots. No es un enlace roto, pero no lo he podido verificar |
| BIG School | Sin URL, muestra «Credencial no disponible» (como manda `AGENTS.md`) |

Ningún enlace roto.

### 1.3 Repositorios públicos

**GameVisionTFM** (último commit en `master`: 03/10/2026, hace 2,5 meses):

| Lo que dices | Comprobado |
| --- | --- |
| README con capturas como `*[Screenshot]*` | **Sí**, `README.md:54`: cuatro celdas `*[Screenshot]*`. Y hay capturas reales en `docs/plan/re-anclaje-2026-10/*.jpg` sin usar |
| AGENTS.md de 281 líneas | **Sí**, 281 |
| ~132 archivos Kotlin | **Sí**, 132 |
| 20 de tests | **Casi**: 20 en `app/src/test` + 5 instrumentados en `app/src/androidTest` (25). 207 `@Test` unitarios, que es lo que dice la ficha |
| CI | **Sí**, `.github/workflows/ci.yml`: build + tests JVM, reglas de Firestore con el emulador, `check-docs` y tests instrumentados en AVD |

Además, lo que un revisor va a ver y no te ayuda:
- Badge de Kotlin **2.1.0** (`README.md:13`) cuando el proyecto usa **2.4.20** (`gradle/libs.versions.toml`). El README es
  el de junio (CHANGELOG 1.0.0 del 08/06) y no refleja la visión de producto ni las fases.
- Firma del README: «Software Engineer · Frontend & Mobile Developer · Kotlin & Angular Specialist» (`README.md:348`).
  MatchVision: «iOS & Android Developer · Swift & Kotlin Specialist» (`README.md:358`). La web: «Desarrollador full-stack».
  Tres identidades distintas.
- Rama pública llamada `yolo`.
- Licencia «All Rights Reserved»: bien para un portfolio, pero dilo en una línea, no en un bloque.
- Lo bueno de verdad está enterrado en `docs/`: 13 ADR con alternativas (`docs/metodologia/adr/`), visión de producto
  con niveles de confianza (`docs/product-vision-2026.md:11`), auditoría por fase firmada por el agente y validada por ti
  (`docs/metodologia/auditoria-de-cierre.md:7`), regla «una decisión, un ADR» (`docs/metodologia/readme.md:153`).
  El README no enlaza nada de eso en su primera pantalla.
- Fase 3 «en ejecución» desde el 02/10 (`docs/roadmap/README.md:46`) sin commits desde el 03/10, y la ficha del portfolio
  dice «A octubre de 2026 sigue en curso la fase 3» (`src/i18n/case-story-translations.ts:158`). En diciembre se lee
  como proyecto parado.
- No está publicado en Google Play. `[FALTA: ¿hay APK, prueba interna o fecha de publicación?]`

**MatchVisionTFM** (último commit: 16/06/2026): mismo README de plantilla con `*[Screenshot]*` (`README.md:53`),
38 archivos Swift y **ningún test**. Es correcto como TFM, pero no suma nada que GameVision no diga mejor.

**Otros:** Sync es privado; BD Películas tiene demo pero ningún repo enlazado; Agent Harness y Copiloto no tienen ni repo
ni demo. Tu sistema de empresa por agentes no aparece en ningún sitio.

### 1.4 «En desarrollo», «prototipo» y «concepto»

4 de los 7 casos no están terminados de cara al público: Sync (en desarrollo), Agent Harness (en desarrollo, sin
especialistas evaluados), Copiloto (prototipo) y Casa Húmedo (concepto ficticio). GameVision, «en evolución», lleva
2,5 meses sin commits.

### 1.5 Lo que no he podido verificar

- Los datos de mercado del encargo: no los he vuelto a investigar (pediste no repetirlos). Ninguno me chirría como
  imposible; el más frágil es lo de los FDE (2,6 → 5,7 por cada 1.000 ofertas en cuatro meses): es una tasa sobre una base
  diminuta y no conviene construir la identidad sobre ese número.
- Nada de Creators Co. fuera de lo que ya está en el repositorio. Todo lo que diga del WMS, la auditoría o el copiloto
  sale de `src/i18n/translations.ts` y `docs/content/CONTENT.md`.

---

## 2. Diagnóstico priorizado

### Crítico

**C1. Tu caso más fuerte está escondido y es la ficha más pobre.** Confirmo la hipótesis 2, con un matiz que no te va a
gustar.
- El Copiloto es el nº 06 de 7 (`src/data/case-studies.ts:209`), detrás de dos TFM, un proyecto en desarrollo, un
  catálogo de películas y un restaurante inventado.
- Su ficha no tiene ni reto, ni decisiones, ni estado, ni año (`src/data/case-studies.ts:168-183`). Su único medio es
  una ilustración de círculos verdes que podría ser de cualquier SaaS (`es-copiloto-cerebro-1440-full.png`). Su botón
  principal es «Consultar proyecto», que lleva al formulario de contacto.
- Lo que sí es diferencial (el módulo de auditoría de cambios en producción, la base espejo, 44 incidencias, 12
  historias) **no está en ninguna ficha**: vive en el panel de Creators Co. dentro de Trayectoria
  (`translations.ts:637-642`), y hasta 860 px queda plegado tras «Ver detalle» (`src/components/Experience.tsx:121`).
  En móvil, un reclutador no lo ve nunca.
- El matiz: no es un despiste. `docs/ROADMAP.md:7` dice «Diferido por decisión del dueño: caso profesional a fondo y
  KPIs (por privacidad de datos)». Mientras esa decisión siga en pie, no hay portfolio que te salve. Hay que reabrirla
  (pregunta 1).

**C2. El titular no dice nada que te diferencie.** Confirmo la hipótesis 1.
- Lo que se ve es «Desarrollador full-stack · Desarrollo asistido con IA · León, España» (`translations.ts:363`, `:624`).
  En 2026, «desarrollo asistido con IA» lo puede firmar cualquiera que use Copilot: describe una herramienta, no un
  criterio.
- La frase buena ya existe y **no se ve**: `home.lede` («Desarrollo y mantengo un sistema de gestión de almacén en
  producción… Uso agentes de IA para investigar incidencias, siempre con revisión humana antes de actuar»,
  `translations.ts:365`) solo se usa como meta description (`src/lib/route-metadata.ts:18`). `home.title` («Software que
  resuelve.») es una clave muerta.
- En la primera pantalla a 1440 px, el nombre ocupa casi la mitad del alto y la propuesta no existe
  (`es-home-1440-fold.png`).

**C3. Siete proyectos planos = «júnior generalista».** Confirmo la hipótesis 3.
- Siete celdas iguales y numeradas: misma importancia para un concepto ficticio (Casa Húmedo) que para el trabajo en
  producción.
- 4 de 7 sin terminar (1.4). Unas 29 tecnologías distintas solo en las fichas, más las del stack y la trayectoria: Kotlin, Swift,
  Python, Next.js, Laravel, Angular, AL…
- Los filtros por plataforma (Android / iOS / Web / Sistemas IA) refuerzan la lectura de «sé un poco de todo».
- Un buen caso diluido por seis medianos vale menos que dos buenos solos.

**C4. Se cuenta qué hace cada app, no qué decidiste ni qué pasó después.** Confirmo la hipótesis 4, a medias.
- Los resúmenes de la hoja son de tienda de apps: «Descubre videojuegos, organiza tu biblioteca…»
  (`translations.ts` `case.gamevision.summary`).
- Pero la Ficha 2.0 sí tiene «Decisiones» con lo descartado, y GameVision y BD Películas lo hacen bien.
- Lo que falta en todos es el **resultado**: nadie usa nada todavía, y donde sí hay uso (Creators) no se cuenta.

**C5. «Cómo uso la IA» es una lista de herramientas, no una prueba.** Confirmo la hipótesis 5.
- Se lee: «grilling», «Superpowers», «CodeGraph y Graphify», «MCP y RAG», «Skills propias» (`translations.ts:382-396`).
  Para un cliente es jerga. Para un responsable técnico es una lista de nombres sin nada que comprobar.
- La sección «no enlaza casos» por diseño (`DESIGN.md`, `AiWorkflow.tsx`), justo lo contrario de lo que necesita.
- «La evidencia y la decisión final son mías» es una buena frase, pero no se acompaña de ninguna evidencia.
- Es exactamente lo que Adecco dice que falta (instruir, verificar, integrar), contado sin una sola prueba.

### Importante

**I1. Hay un desajuste de honestidad con Creators Co. que te puede estallar en una entrevista.**
- Me dices que eres becario y que la beca acaba en enero. La web dice «Desarrollador de software · 07/2026 — actualidad»
  (`translations.ts:606`) y no indica modalidad, mientras que MAS y Leasba sí llevan «Prácticas».
- Además, `docs/content/CONTENT.md:9` fija que «el WMS es mantenimiento/evolución de un sistema ajeno; no atribuir
  creación ni propiedad», y la web dice «Desarrollo y mantengo un WMS» (`translations.ts:608`). Es defendible, pero está
  en el límite.
- El mismo `CONTENT.md:85` dice que «los estados agregados del gestor de incidencias no permiten atribuir resoluciones
  individuales», y la web publica «44 incidencias resueltas». `AGENTS.md` dice que las cifras están aprobadas: confírmalo
  tú (pregunta 3).
- La beca no te resta: «Becario que diseñó y puso en producción el módulo de auditoría» suena mejor que un cargo
  genérico que luego se descubre que es una beca.

**I2. La Trayectoria da tanto peso visual a la hostelería como al desarrollo.** Confirmo la hipótesis 8b.
- En el mapa a escala (16 px por mes), Alsea (12 meses) y Udon (11) son bloques tan grandes como Creators, y Leasba o MAS
  son tiras (`es-home-1440-full.png`).
- La sección es el segundo bloque de la portada y ocupa casi una pantalla y media de escritorio, con mucho vacío.
- La hostelería es un buen dato de carácter («pagándome los estudios»), pero con una línea basta. Para un cliente de
  hostelería, en cambio, es oro (ver 4.3).

**I3. Sin un público ni una oferta en «Hablemos».**
- «Si tu equipo trabaja en producto web, integraciones o apps Android, escríbeme y cuéntame el contexto»
  (`translations.ts:402`) no dice qué buscas (empleo, contrato, proyecto), ni qué ofreces a un cliente, ni cuándo
  estás disponible.
- No hay CV descargable ni un enlace para agendar una llamada (las dos cosas necesitan tu aprobación).

**I4. Lo que has publicado fuera de la web no está terminado.** Confirmo la hipótesis 6: README sin capturas en los dos
TFM, versiones desfasadas, tres identidades distintas, rama `yolo`, GameVision parado desde octubre y la ficha con
fecha de octubre (1.3).

**I5. Los medios de los casos de IA son ilustraciones genéricas.**
- Copiloto y Agent Harness usan dibujos conceptuales («Ilustraciones conceptuales, no capturas»,
  `case.harness.art_note`). Es honesto, pero en un portfolio de IA las piezas de IA son las únicas sin nada real que
  ver.
- Un fragmento de una spec, un ADR o un diff (anonimizados) vale más que cualquier ilustración (sección 6).

### Detalle

- **D1. Nombre letra a letra:** la hipótesis 8a no se confirma como problema. Hay `sr-only` con el nombre y letras
  `aria-hidden` (`CutoutName.tsx:177-178`), y Lighthouse da 100 en SEO y accesibilidad. El `textContent` del `h1` es
  «Alejandro Olivares EscapaAlejaNdRO…»: un rastreador que lea el texto plano ve el nombre dos veces. El riesgo es bajo
  porque `title`, meta y JSON-LD llevan el nombre.
  El problema de verdad es de mensaje, no técnico: una nota de rescate en recortes de revista transmite juego y
  anonimato justo donde tu tesis es «fiable y con criterio». Es memorable, pero no debe ser lo único que se vea.
- **D2. Certificaciones:** las tres verificadas son reales, pero suman poco. Fundamentos de IA de IBM y Agile y Scrum (ambas en Credly)
  son de nivel de entrada y, a un responsable técnico, le recuerdan la etiqueta de «solo cursos». La de Elev8 (agentes y
  MCP) sí acompaña tu tesis. Propuesta: dejar Elev8 (y BIG School cuando tenga URL), y bajar IBM y Scrum a una línea o
  quitarlos.
- **D3. Mi stack:** cinco filas con logos y la leyenda producción / proyectos. La distinción es buena; la sección no
  ayuda a decidir nada y añade otra pantalla. Puede ir comprimida dentro de cada caso.
- **D4.** El botón de idioma: nombre accesible y texto visible no coinciden (Lighthouse). Los logos de formación no
  tienen dimensiones.
- **D5.** La captura que abre GameVision es una portada de Sonic (`es-gamevision-1440-fold.png`): lo primero que ves es
  arte ajeno, no tu interfaz. Mejor abrir con la biblioteca o el diario, que son tuyos.
- **D6.** La letra manuscrita (Mrs Saint Delafield) firma la cabecera, la celda de archivo y la frase de la sección de
  IA. Con el nombre gigante del hero, el sitio habla mucho de quién eres y poco de qué resuelves.

### Hipótesis 7, «estética IA»: rechazada en lo esencial

| Señal | En el sitio | Veredicto |
| --- | --- | --- |
| Inter o Geist sola | Inter solo en el texto; Bricolage Grotesque, Grenze Gotisch, JetBrains Mono, Mrs Saint Delafield y seis de cartel | No |
| Etiquetas en mayúsculas encima de cada título | Etiquetas mono en minúscula («Ahora», «Plataforma», «Nº 01»); un solo `text-transform: uppercase` en `index.css` | Casi no, pero el patrón «etiqueta mono + título» se repite en todas partes |
| Rejilla de tarjetas idénticas | **Sí**: la hoja de contactos son siete celdas iguales | Sí, y es el problema C3 |
| Iconos en cuadraditos de color | No | No |
| Fundido al hacer scroll | No hay ningún reveal; el `IntersectionObserver` solo pausa el «papel al aire» | No |
| Degradados y manchas difuminadas | Solo filetes de 1 px y la trama de puntos de los recortes; prohibidas las sombras difusas | No |

**El portfolio sí tiene voz propia** («taller de imprenta», papel, tinta, rojo de imprenta, gótica para numerar). Es
mucho más personal que GameVision, que sí cae en Inter y el azul de manual. El riesgo es el contrario: **demasiada
dirección de arte para el mensaje que lleva**. La forma grita «diseñador con oficio» y el fondo dice «júnior con siete
proyectos». Conserva el lenguaje visual y cambia lo que dice.

---

## 3. Titulares

Restricción: tienen que ser verdad hoy con lo que ya está aprobado. El copiloto figura como «prototipo»
(`case.state.prototype`), así que no puedo escribir «IA en producción» sin que me lo confirmes (pregunta 2).

1. **«Construyo sistemas de IA que trabajan con criterio».** El tuyo.
   - A favor: nombra el hilo real (specs, límites, verificación, ADR).
   - En contra: «con criterio» es un adjetivo que se autoconcede, no un resultado. «Sistemas de IA» suena a entrenar
     modelos, justo lo que no haces. Y hoy el único sistema de IA con uso real es un prototipo interno.
   - Sirve como lema, no como titular.
2. **«Mantengo un WMS en producción y construyo la IA que ayuda a mantenerlo, con límites y revisión humana».**
   - A favor: verificable hoy, une las dos mitades (sistemas reales e IA aplicada) y lo puede repetir tu jefe en una
     reunión.
   - En contra: largo; necesita una segunda línea corta.
3. **«Meto la IA en sistemas que ya funcionan, sin romperlos».** Encaja con AI engineer y FDE.
   - A favor: es un nicho, se entiende en un segundo y tiene el tono del ejemplo que dio 4 ofertas.
   - En contra: promete algo que solo podrás demostrar cuando el caso del Copiloto tenga resultado.
4. **«IA para tu operación de comercio electrónico (Magento, Odoo, almacén), con alguien que responde de lo que hace».**
   Para clientes.
   - A favor: es el nicho donde tienes experiencia demostrable y pocos competidores.
   - En contra: espanta a los empleadores de producto.
5. **«De la incidencia al arreglo verificado».**
   - A favor: corto y concreto.
   - En contra: te encasilla en soporte.

**Recomendación:** el **2** como titular de la portada (EN: «I keep a production WMS running and build the AI that helps
maintain it, with guardrails and human review»), con el **3** como dirección: en cuanto el Copiloto tenga un resultado
publicable, se acorta a «Meto la IA en sistemas que ya funcionan, sin romperlos». El 4 va en la página de clientes, no
en la portada. Deja «full-stack» en el puesto pequeño, no como identidad.

---

## 4. Arquitectura nueva de la portada

### 4.1 Los primeros 5 segundos

- **Línea 1** (titular, `h1` real): la propuesta 2.
- **Línea 2:** «Alejandro Olivares Escapa · León · remoto o híbrido · disponible en febrero de 2027» `[FALTA: confirmar
  disponibilidad]`.
- **Una prueba al lado, no debajo:** «Módulo de auditoría de cambios en producción · 44 incidencias resueltas con método
  documentado · 12 historias de producto».
- **Dos acciones:** «Ver el caso Creators Co.» (rojo) y «Hablemos de tu proyecto», que lleva a la página de clientes.
- **El nombre en recortes**, más pequeño y a un lado, como firma. Se conserva el movimiento aprobado: solo cambia de
  tamaño y de jerarquía, así que la animación no necesita aprobación nueva; el cambio de jerarquía sí (pregunta 9).

### 4.2 Orden

1. Hero (4.1).
2. **Casos principales: 3, en formato largo** (una fila por caso, no una rejilla): Creators Co. (WMS + auditoría +
   Copiloto) → Sistema de agentes (anónimo, ver sección 6) → GameVision.
3. **Cómo trabajo con IA**, con pruebas: tres fragmentos reales (sección 6) en lugar de tres pasos y tres herramientas.
4. **Otros trabajos:** una lista de una línea por proyecto (MatchVision, BD Películas con demo, Sync, Agent Harness),
   enlazada al archivo.
5. **Trayectoria compacta:** tres hitos de desarrollo en una lista; la hostelería en una línea.
6. **Hablemos**, con dos caminos: «Busco puesto» y «Tengo un proyecto».

**Sale de la portada:** la hoja de 7 celdas y sus filtros (pasan al archivo), Mi stack como sección (el stack va dentro
de cada caso), las certificaciones de entrada (IBM, Scrum) y Casa Húmedo (al archivo, o fuera: es un concepto con un
restaurante inventado y no demuestra nada que BD Películas no demuestre mejor). La cinta cruzada puede quedarse como
separador.

### 4.3 ¿Un camino o dos?

**Una narrativa y dos puertas.** La historia es la misma: haces que la IA trabaje dentro de sistemas reales sin romperlos.
- **Empleadores:** la portada.
- **Clientes:** una ruta `/es/clientes` (nueva, necesita tu aprobación) con tres ofertas cerradas, por ejemplo «revisión
  de tu integración Magento/Odoo», «un asistente interno de incidencias de solo lectura» y «automatizar un proceso
  repetido». Para cada una: qué recibe el cliente, cuánto tarda y desde cuánto cuesta `[FALTA: precios]`. Aquí la
  hostelería sí cuenta («conozco una cocina por dentro»).
- **Tu jefe:** la web no basta. Necesita una página corta (una sola hoja, fuera de la web o en una ruta sin indexar) con
  una propuesta de puesto: qué problemas del WMS atacarías con IA en el primer trimestre, con qué límites y cómo se
  mediría. Es lo que más probabilidades tiene de convertirse en contrato en enero.

**Orden de públicos:** 1) tu jefe, porque la decisión es en enero y es la única que ya te conoce; 2) los responsables
técnicos de AI engineer, product engineer y FDE; 3) los clientes freelance. Hoy el sitio no sirve bien a ninguno:
- al jefe no le dice nada que no sepa ni le propone nada;
- al reclutador le enseña un generalista;
- al cliente no le ofrece nada que comprar.

---

## 5. Guiones de los casos principales

### Caso 1 · Creators Co.: un WMS en producción y la IA para mantenerlo

- **Problema:** un WMS en producción, integrado con Magento y Odoo, con PDAs Android en el almacén. Las incidencias
  llegan por Redmine y cada una se investiga desde cero. `[FALTA: tiempo típico por incidencia antes del copiloto, si
  se puede publicar en rangos]`.
- **Decisión 1, auditoría de cambios:** diseñaste e implementaste el módulo (base de datos, servicio e interfaz con
  filtros, gráficos y exportación). `[FALTA: por qué hacía falta; qué pregunta no se podía responder antes]`.
  Alternativa descartada: `[FALTA: p. ej. logs de base de datos o triggers sin interfaz]`.
- **Decisión 2, base espejo:** las lecturas operativas pasan a una réplica para quitar carga a producción. Descartado:
  `[FALTA]`. Resultado: `[FALTA: efecto medible o, si no se midió, dilo]`.
- **Decisión 3, el copiloto de solo lectura y con revisión humana:** el copiloto propone y una persona decide y ejecuta;
  separa los métodos documentados de las pistas por comprobar. Descartado: un agente con permisos de escritura o
  ejecución. Este es tu mejor argumento de criterio: es la decisión que un FDE tiene que saber tomar.
- **Resultado:** 44 incidencias resueltas con método documentado y 12 historias de producto (aprobadas). Auditoría en
  producción. Copiloto `[FALTA: ¿cuántas personas lo usan? ¿desde cuándo?]`.
- **Aprendizaje:** `[FALTA: algo que cambiaste tras usarlo; p. ej. una pista que resultó falsa y cómo cambió el
  flujo]`.
- **Medios:** una captura anonimizada de la auditoría (filtros y gráfico, datos difuminados) `[FALTA: permiso de la
  empresa]` y un caso de incidencia reescrito con datos inventados y marcado como tal.

### Caso 2 · Un sistema propio operado por agentes (sin nombrar la marca)

- **Problema:** dirigir sola una persona algo con ocho áreas sin perder el hilo de las decisiones. `[FALTA: qué produce
  el sistema; qué sale de él cada semana]`.
- **Decisiones:**
  - ocho departamentos como agentes con skills propias y límites;
  - hooks que verifican antes de dar algo por bueno;
  - registro de decisiones.
  Descartado: `[FALTA: p. ej. un único agente generalista, o automatización sin registro]`.
- **Resultado:** `[FALTA: volumen, tiempo, errores cazados por los hooks]`.
- **Aprendizaje:** `[FALTA]`.
- **Anonimato:** se puede contar **el sistema sin la marca**: la estructura de departamentos, un `SKILL.md` y un hook
  reales con el nombre y el dominio sustituidos, y el registro de decisiones con el contenido genérico. Riesgos:
  - el estilo, los nombres internos o una captura pueden delatarla;
  - en una entrevista te preguntarán «¿y qué marca es?».

  Mi opinión: **compensa solo si puedes enseñar un resultado**. Sin resultado, es otro sistema de agentes más y pone
  en riesgo el anonimato a cambio de poco. Agent Harness ya cubre el «cómo». Pregunta 6.

### Caso 3 · GameVision: producto, no TFM

- **Problema:** quien sigue sus juegos usa una app para registrarlos y otra para decidir qué jugar, y deja de registrar
  en pocas semanas (ya en la ficha, con fuente en `docs/product-vision-2026.md`).
- **Decisiones** (ya escritas y verificadas en sus ADR):
  - catálogo tras una interfaz (ADR-0001), descartando llamar a RAWG desde los ViewModels;
  - Steam por un Cloudflare Worker (ADR-0011), descartando Cloud Functions de pago;
  - el `uid` como clave única (ADR-0008), descartando el email.
- **Resultado:** 207 tests unitarios, reglas de Firestore probadas en CI, fases 0–2 cerradas. Falta lo más importante:
  `[FALTA: publicación en Play o prueba cerrada; nº de testers]`. Un producto pequeño con usuarios reales es «la señal
  más rara»: aquí está tu oportunidad más barata.
- **Aprendizaje:** `[FALTA: qué cambió tras la auditoría de cierre de una fase]`.

---

## 6. Cómo enseñar el método con pruebas

Sustituir los tres pasos y las tres herramientas de «Cómo uso la IA» por **tres fragmentos reales**, cada uno con una
frase de contexto y un enlace a su origen:

1. **Una decisión escrita con lo descartado:** `GameVisionTFM/docs/metodologia/adr/0001-adapter-catalogo-rawg.md`, la
   tabla «Alternativas consideradas» (tres alternativas con pros, contras y por qué no). Público y verificable hoy.
2. **El agente ejecuta, la persona valida:** `docs/metodologia/auditoria-de-cierre.md:7` («la ejecuta y firma el
   agente; la valida el propietario») y una auditoría firmada de verdad,
   `docs/metodologia/auditoria-fase-1-bloque-5-2026.md:7` (validada el 29/09/2026). Junto a la regla «una decisión, un
   ADR» (`docs/metodologia/readme.md:153`).
3. **Una revisión que cazó un error de la IA (antes y después):** **no he encontrado ninguna documentada** en los
   repositorios públicos. Es la prueba que más vale y la que falta. `[FALTA: un PR, commit o nota en la que la IA
   propusiera algo mal, cómo lo detectaste y qué cambiaste]`. Candidatos que conoces tú: la migración email → `uid`
   (ADR-0008), si la detectó una auditoría y no el agente, o un caso del Copiloto en el que la pista era falsa.

Extra, el contrato con los agentes: un extracto de 10–15 líneas del `AGENTS.md` de GameVision (281 líneas) o de este
mismo repositorio (reglas de privacidad: «no inventes métricas…»). Este portfolio es en sí una prueba: está construido
con agentes bajo un `AGENTS.md` que les prohíbe inventar datos. Contarlo en una línea es más convincente que «Skills
propias».

Y el `check-docs` en CI de GameVision (`scripts/check-docs`, job en `ci.yml`): una verificación automática de la
documentación que mantienen los agentes. Es exactamente «verificar lo que produce la IA».

---

## 7. Qué terminar antes de enviar el enlace

**GitHub**
1. README de GameVision: sustituir `*[Screenshot]*` por las capturas de `docs/plan/re-anclaje-2026-10/`; actualizar el
   badge de Kotlin (2.1.0 → 2.4.20); un primer párrafo con el problema y el estado; enlaces a ADR, visión y auditorías
   en la primera pantalla.
2. README de MatchVision: capturas reales o una línea honesta («TFM terminado, sin mantenimiento»).
3. Unificar la firma de los README con el titular nuevo.
4. Borrar o renombrar la rama `yolo`.
5. Fijar (pin) en el perfil de GitHub los repositorios que importan, con una descripción de una línea. `[FALTA: no he
   podido ver el perfil]`.
6. Decidir si BD Películas tiene repositorio público. Hoy hay demo sin código.

**Web y demos**
7. Ficha de GameVision: el estado dice «a octubre». Actualizarlo o reanudar el proyecto.
8. Copiloto: año, reto, decisiones y estado (sección 5), o fuera de la portada hasta tenerlos.
9. Casa Húmedo: confirmar que la reserva se identifica como simulación (ya pendiente en `docs/ROADMAP.md:12`) o sacarla.
10. Sync y Agent Harness: no enseñar «en desarrollo» en la primera capa.
11. Comprobar la vista previa en LinkedIn (pendiente en `docs/ROADMAP.md:15`).
12. Botón de idioma con un nombre accesible que contenga el texto visible; dimensiones de los logos de formación.

---

## 8. Preguntas para ti

1. ¿Reabres la decisión de `docs/ROADMAP.md:7` («caso profesional a fondo diferido por privacidad»)? Sin eso, el caso 1
   no existe.
2. ¿El Copiloto está en uso real por el equipo o sigue siendo un prototipo? ¿Cuántas personas lo usan y desde cuándo?
3. ¿Las 44 incidencias son tuyas individualmente? `CONTENT.md:85` dice que el gestor no permite atribuirlas.
   ¿Y «desarrollo» el WMS o lo mantengo y evoluciono (`CONTENT.md:9`)?
4. ¿Quieres que la web diga que eres becario? Mi recomendación es que sí, con lo que diseñaste delante.
5. ¿Qué permiso tienes de Creators Co. para enseñar capturas anonimizadas de la auditoría o del copiloto?
6. Marca anónima: ¿prefieres contar el sistema sin nombrarla (con un resultado que enseñar) o dejarlo fuera? ¿Hay algún
   resultado que puedas publicar sin delatarla?
7. ¿Tienes un caso documentado en el que la revisión cazó un error de la IA? Es la prueba que más falta.
8. GameVision: ¿lo publicas (aunque sea una prueba cerrada) antes de buscar trabajo, o lo presentas como terminado en la
   fase 2?
9. ¿Apruebas bajar el nombre en recortes de titular a firma? El movimiento no cambia; cambia la jerarquía.
10. ¿Apruebas una ruta nueva para clientes y su contenido (ofertas, plazos y precios desde)?
11. ¿Cuál es tu disponibilidad (fecha, remoto, híbrido, freelance a jornada parcial)?
12. ¿Quieres preparar la propuesta de puesto para tu jefe como documento aparte? ¿Qué problemas del WMS te gustaría
    atacar?
13. ¿Quitas las certificaciones de IBM y de Scrum, o las bajas a una línea?
14. ¿Sacas Casa Húmedo del catálogo?

---

## 9. Plan por fases

Cada fase cabe en una sesión y necesita tu aprobación previa del contenido (las reglas de `AGENTS.md` siguen vigentes).

1. **Fase 1, titular y primera pantalla** (máximo impacto, mínimo riesgo): titular nuevo ES/EN, una línea de
   disponibilidad, una prueba visible con las cifras ya aprobadas y el nombre como firma. Depende de las preguntas
   4, 9 y 11.
2. **Fase 2, reordenar y recortar:** tres casos destacados arriba y el resto en una lista. La hoja de 7 y los filtros
   pasan al archivo. Fuera de la portada: Casa Húmedo, Mi stack como sección y certificaciones de entrada. Trayectoria
   compacta. No necesita contenido nuevo; depende de las preguntas 13 y 14.
3. **Fase 3, el caso Creators Co.:** ficha completa con el guion de la sección 5 (auditoría, espejo, copiloto, cifras).
   Depende de las preguntas 1, 2, 3 y 5.
4. **Fase 4, el método con pruebas:** «Cómo uso la IA» pasa a tres fragmentos reales con enlaces (ADR-0001, auditoría
   firmada y la revisión que cazó un error). Depende de la pregunta 7.
5. **Fase 5, GitHub presentable:** README de GameVision y MatchVision, firmas, rama `yolo`, repositorios fijados y
   estado de GameVision en la ficha. Se trabaja en sus repositorios, no en este.
6. **Fase 6, dos puertas:** «Hablemos» con dos caminos y una ruta para clientes con tres ofertas. Aparte, la página para
   tu jefe. Depende de las preguntas 10 y 12. El caso 2 (sistema de agentes) entra aquí o se descarta según la
   pregunta 6.
