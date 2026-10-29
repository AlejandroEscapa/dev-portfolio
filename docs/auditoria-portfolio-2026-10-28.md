# Auditoría crítica del portfolio

**Fecha:** 28 de octubre de 2026
**Estado:** auditoría base del 28-10-2026 más registro de ejecución local actualizado el 29-10-2026. Los cambios locales ejecutados y sus verificaciones figuran en §10; el sitio no se ha publicado ni desplegado.
**Uso:** documento interno. Incluye referencias a repositorios privados y no debe publicarse tal cual.

## 1. Resumen ejecutivo

En la revisión inicial, el portfolio tenía una identidad visual reconocible y proyectos reales, pero su relato profesional no estaba alineado con el posicionamiento vigente. La primera pantalla priorizaba mobile/full-stack; la experiencia de producción e integración estaba enterrada y el CV público seguía describiendo una búsqueda de prácticas anterior. La IA agéntica sí es una especialidad declarada y respaldada por tres certificaciones y práctica profesional actual. La ejecución local descrita en §10 corrige buena parte de ese desfase; la auditoría conserva aquí la evidencia de partida para que se pueda entender cada decisión.

La revisión de GitHub cambió además una conclusión importante: `bd-peliculas` enlazaba a un repositorio privado, aunque la demo está publicada. Entre los repos privados aparecen trabajos que pueden aportar pruebas más fuertes —Sync, TPV y Heritage—, pero tienen límites distintos: salud y datos personales, información laboral y funcionalidades reales que deben depurarse. Confirmas que la migración del TPV de C# a Python fue íntegramente tuya, pero queda en el roadmap hasta cerrar su alcance. La IA agéntica aplicada es una especialidad respaldada por tres certificaciones y práctica profesional actual con Claude, Cursor, skills y MCPs.

No recomiendo añadir todos los repositorios por volumen. El portfolio debería contar una trayectoria coherente y aportar pruebas verificables, no actuar como índice de GitHub.

## 2. Alcance, fuentes y método

### Portfolio y ejecución

- Inspección del proyecto abierto en `C:\Users\Developer\Desktop\Proyectos\Portfolio\main\dev-portfolio`: fuente, configuración, metadatos, datos de proyectos, componentes relevantes, PDF público, tests presentes y documentación del repositorio.
- Comprobación de tipo y compilación Vite en memoria; no escribieron archivos de build.
- Revisión manual en Chromium de escritorio y viewport móvil de 390 px; no se observaron excepciones JavaScript en las vistas revisadas. Se reprodujeron la activación incorrecta de la tarjeta del carrusel al pulsar Enter sobre su enlace y el botón móvil del formulario sin nombre accesible.
- Comprobación HTTP de la página, CV y enlaces de proyecto. Un `200` acredita que la URL respondió, no que todas sus funciones sean correctas.
- La captura local observó recursos iniciales de tamaño elevado en la parte 3D. No son datos de campo ni una medición de Core Web Vitals.

### Fuentes profesionales

Para contrastar perfil y trayectoria se usaron las fuentes profesionales vigentes de `ego-data`, en particular `estrategia/posicionamiento.md`, `data/persona.md`, `data/skills.md`, `data/proyectos.md` y los documentos de evidencia. La fuente fija como eje general **Software Engineer · IA agéntica aplicada · Sistemas e integraciones**; da más peso profesional a PHP/Laravel, SQL Server y sistemas reales que a la marca mobile genérica. El 28-10-2026 confirmaste además que Claude, Cursor, skills y MCP forman parte de tu práctica actual en Creators Co.; el registro se añadió a `persona.md` y `skills.md`, con sincronización de LinkedIn pendiente.

El teléfono del CV se identifica como expuesto, pero no se copia en este documento. No se reprodujeron datos de salud, credenciales, contactos privados, clientes, identificadores internos ni información de negocio de los repositorios privados.

### GitHub

La conexión autenticada enumeró 12 repositorios accesibles al usuario: tres públicos y nueve privados. Se leyeron README o archivos descriptivos de los candidatos y se inspeccionaron árboles de archivos para entender estructura y estado. No se descargó ni ejecutó el código privado, no se ejecutaron tests de esos repositorios y no se realizó un secret scan completo. La conexión reportó la búsqueda de código como no indexada para los repositorios; por tanto, una búsqueda sin resultados no demuestra ausencia de secretos.

### Límites

- No se ejecutaron la suite del portfolio, axe, Lighthouse ni una matriz completa de navegadores o lectores de pantalla.
- No se midieron LCP, INP, CLS de campo ni rendimiento móvil en un dispositivo físico.
- Los tests y estados de los repositorios GitHub citados a continuación son datos declarados por los README/estado del repositorio; no los volví a ejecutar.
- El listado de GitHub refleja lo accesible a la cuenta conectada en esta revisión. No permite concluir que un proyecto no exista bajo otra organización o cuenta.

## 3. Hallazgos del portfolio

Cada hallazgo separa evidencia observada de valoración y propuesta. Las propuestas describen el diagnóstico original; su estado tras la ejecución local se indica en §10.

### P-01 — La portada conserva un posicionamiento anterior

**Eje:** narrativa, SEO y coherencia profesional
**Severidad:** alta
**Evidencia:** [index.html:7](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/index.html:7), [index.html:8](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/index.html:8) y [translations.ts:26](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/i18n/translations.ts:26) describen “Full-Stack Developer focused on mobile”. La estrategia vigente define el titular en [posicionamiento.md:18](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/estrategia/posicionamiento.md:18) y destaca sistemas e integraciones en [posicionamiento.md:30](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/estrategia/posicionamiento.md:30). La respuesta de la página publicada tiene otra versión del titular: el HTML live y la fuente local no coinciden.

**Por qué importa:** un recruiter puede clasificarte como perfil mobile antes de ver el trabajo de sistemas en producción. Además, no hay una fuente única del mensaje que se despliega.

**Qué haría:** rehacer el titular, el resumen y las descripciones SEO/OG/Twitter para que presenten IA agéntica aplicada como especialidad, respaldada por tres certificaciones y uso profesional actual de Claude, Cursor, skills y MCP. Mantener sistemas e integraciones como contexto técnico y no sugerir experiencia en ingeniería de modelos que la evidencia no acredita. Comprobar después que el HTML publicado corresponde al commit esperado.

**Esfuerzo:** medio.

### P-02 — Los proyectos destacados no muestran pronto la evidencia profesional más fuerte

**Eje:** selección, orden y narrativa de proyectos
**Severidad:** alta
**Evidencia:** el carrusel empieza con GameVision y MatchVision en [projects.ts:117](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/data/projects.ts:117) y [projects.ts:137](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/data/projects.ts:137). El WMS en producción se describe en [proyectos.md:23](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/proyectos.md:23), y NixNexo en [proyectos.md:121](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/proyectos.md:121); ninguno tiene hoy una ficha equivalente en el carrusel.

**Por qué importa:** en 30 segundos se ve más formación y mobile que sistemas e integraciones en uso real. No hace justicia a tu experiencia vigente.

**Qué haría:** crear un caso técnico nombrando a **Creators Co. como empleador**, sin nombrar clientes, marcas ni proyectos internos. Resumir el WMS como sistema de gestión de almacenes con SQL Server, PHP/Laravel, panel web, inventario, stock, ubicaciones y pedidos; explicar tu alcance y aportaciones sin incluir capturas, datos ni detalles operativos protegidos. Añadir NixNexo si su publicación está permitida y describirlo expresamente como prácticas de posgrado. Relegar los TFMs, no eliminarlos.

**Esfuerzo:** medio.

### P-03 — El CV público está desactualizado y su texto no es extraíble

**Eje:** contenido, confianza y ATS
**Severidad:** alta
**Evidencia:** [public/cv.pdf](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/public/cv.pdf), servido también como `/cv.pdf`, todavía presenta una búsqueda de prácticas, no recoge Creators Co. y muestra fechas de Leasba que difieren de [persona.md:84](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/persona.md:84). Contiene MongoDB, que se marca como no defendible en [skills.md:151](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/skills.md:151). La extracción local del texto del PDF devuelve vacío.

**Por qué importa:** el CV contradice la trayectoria actual y puede dejar de ser legible para sistemas de selección. El resultado de extracción no prueba que todos los ATS fallen, pero sí es una señal concreta de riesgo.

**Qué haría:** regenerar el CV con empleo actual, fechas y stack contrastados con las fuentes vigentes; quitar tecnologías no defendibles; exportar texto seleccionable y verificar la extracción y lectura visual. Verificar también que la URL pública sirve la nueva versión.

**Esfuerzo:** medio.

### P-04 — El CV público expone el teléfono

**Eje:** privacidad
**Severidad:** alta
**Evidencia:** teléfono visible en la primera página de `public/cv.pdf`, que se sirve públicamente en `/cv.pdf`. No reproduzco el número aquí.

**Por qué importa:** el PDF puede indexarse y redistribuirse; el teléfono facilita contacto no deseado y es más difícil de retirar una vez copiado.

**Qué haría:** retirar el móvil del CV público, como ya confirmaste. Revisar también si el antiguo sitio de GitHub Pages sigue publicado: su `index.html` incluye un enlace `tel:`.

**Esfuerzo:** bajo.

### P-05 — La trayectoria contiene detalles incorrectos o no respaldados

**Eje:** precisión factual
**Severidad:** alta
**Evidencia:** el texto atribuye HealthKit y Google Fit al proyecto del máster en [translations.ts:106](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/i18n/translations.ts:106) y [translations.ts:439](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/i18n/translations.ts:439). La fuente sitúa Health Connect en Sync App ([proyectos.md:332](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/proyectos.md:332)). Para Creators Co., [translations.ts:144](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/i18n/translations.ts:144) muestra “Full-time · on-site”; la fuente describe una beca de seis meses en [persona.md:33](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/persona.md:33), pero no respalda claramente esa modalidad.

**Por qué importa:** es contenido verificable en entrevista y una discrepancia concreta puede debilitar la credibilidad de otras afirmaciones.

**Qué haría:** corregir la atribución del proyecto de salud. En el portfolio público, omitir modalidad y tipo de contrato de Creators Co.; el dato de la beca se conserva únicamente en EGO para uso interno.

**Esfuerzo:** bajo.

### P-06 — La sección de tecnologías mezcla niveles y omite parte del núcleo profesional

**Eje:** coherencia técnica y búsqueda
**Severidad:** alta
**Evidencia:** Flutter figura en [TechBento.tsx:54](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/sections/TechBento.tsx:54), aunque [skills.md:260](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/skills.md:260) indica que no hay experiencia con Flutter. Vue y NestJS también se presentan como skills en [TechBento.tsx:49](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/sections/TechBento.tsx:49) y [TechBento.tsx:64](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/sections/TechBento.tsx:64), sin evidencia equivalente en la matriz revisada. Angular, Kotlin, Swift, SQL Server y los sistemas integrados no tienen una jerarquía acorde a la evidencia de [skills.md:37](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/skills.md:37) y [skills.md:95](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/skills.md:95).

**Por qué importa:** una lista plana sugiere niveles equivalentes y dispersa la señal que debería captar el recruiter.

**Qué haría:** eliminar Flutter; clasificar las tecnologías como producción, académicas o exploratorias y ordenarlas por objetivo. Revisar Vue/NestJS contra evidencia antes de conservarlas.

**Esfuerzo:** bajo.

### P-07 — El carrusel no funciona correctamente con teclado y declara contenido oculto que sigue enfocable

**Eje:** accesibilidad y funcionalidad
**Severidad:** alta
**Evidencia:** la tarjeta maneja teclado y aplica `aria-hidden` en [ProjectCard.tsx:61](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/sections/projects/ProjectCard.tsx:61) y [ProjectCard.tsx:63](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/sections/projects/ProjectCard.tsx:63). En la prueba manual, Enter sobre el enlace GitHub abrió el detalle de tarjeta en vez de seguir el enlace. Los controles de tarjetas inactivas pueden seguir recibiendo foco aunque la tarjeta esté oculta a tecnologías de asistencia.

**Por qué importa:** la acción de teclado no coincide con el control enfocado y la navegación puede llegar a controles invisibles.

**Qué haría:** no interceptar Enter/Espacio sobre enlaces o botones; retirar controles descendientes del orden de tabulación cuando la tarjeta no esté activa y sincronizar foco y estado accesible.

**Esfuerzo:** medio.

### P-08 — La terminal se anuncia como diálogo sin completar el modelo modal

**Eje:** accesibilidad WCAG
**Severidad:** alta
**Evidencia:** [CliTerminal.tsx:79](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/cli/CliTerminal.tsx:79) usa `role="dialog"`; [CliTerminal.tsx:80](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/cli/CliTerminal.tsx:80) lo etiqueta. El componente bloquea scroll al abrir, pero no se observó confinamiento/restauración del foco ni cierre con Escape.

**Por qué importa:** el usuario puede navegar detrás del diálogo o perder su posición cuando lo cierra.

**Qué haría:** implementar el ciclo de foco del modal, semántica modal, cierre con Escape y devolución del foco al control que lo abrió. Probar con teclado y lector de pantalla.

**Esfuerzo:** medio.

### P-09 — El hero 3D descarga contenido pesado desde la primera vista y no tiene fallback de error aislado

**Eje:** rendimiento y robustez
**Severidad:** media
**Evidencia:** `HeroScene` se carga con `lazy` en [HeroShowcase.tsx:32](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/sections/HeroShowcase.tsx:32), pero se monta de inmediato en [HeroShowcase.tsx:65](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/sections/HeroShowcase.tsx:65). En la carga local observada, el chunk 3D rondó 1,10 MB, el GLB 1,18 MB y el decoder WASM 193 KB. `Scene` crea directamente `Canvas` ([Scene.tsx:20](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/three/Scene.tsx:20)); no encontré una frontera específica de error/fallback.

**Por qué importa:** el split de código no aplaza una descarga si el componente se monta en el hero. Si falla el chunk, modelo o WebGL, la parte decorativa puede degradar la primera vista. No medí LCP/INP/CLS ni repetí tamaños en móvil.

**Qué haría:** medir el caso móvil en condiciones controladas; comparar carga con póster estático y 3D diferido; conservar un fallback HTML/CSS fuera del Canvas y probar WebGL desactivado y carga fallida.

**Esfuerzo:** medio/alto.

### P-10 — El cambio de idioma desaparece en móvil

**Eje:** funcionalidad responsive
**Severidad:** media
**Evidencia:** el dock móvil excluye la opción de idioma en [Dock.tsx:242](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/dock/Dock.tsx:242), mientras el dock de escritorio no está visible en ese viewport.

**Por qué importa:** el portfolio es bilingüe, pero en móvil no encontré una acción visible para cambiar idioma.

**Qué haría:** incluir el selector en la barra inferior o abrirlo desde una acción móvil identificable.

**Esfuerzo:** bajo.

### P-11 — El formulario depende de `mailto:` y el botón móvil queda sin nombre accesible

**Eje:** funcionalidad y accesibilidad
**Severidad:** media
**Evidencia:** `form.reset()` se ejecuta tras lanzar el `mailto:` en [ContactForm.tsx:64](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/sections/contact/ContactForm.tsx:64). El texto del botón se oculta en móvil en [ContactForm.tsx:142](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/sections/contact/ContactForm.tsx:142); en la inspección a 390 px el botón quedó sin nombre accesible.

**Por qué importa:** si el cliente de correo no se abre o el usuario cancela, puede perderse el texto; el icono por sí solo no nombra la acción.

**Qué haría:** preservar el texto mientras no haya confirmación razonable de apertura, y dar al botón un nombre accesible independiente del texto visual.

**Esfuerzo:** bajo.

### P-12 — Vite puede exponer el servidor de desarrollo en Windows

**Eje:** seguridad de desarrollo
**Severidad:** alta bajo condiciones concretas
**Evidencia:** [package-lock.json:10955](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/package-lock.json:10955) fija Vite 5.4.19; [vite.config.ts:49](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/vite.config.ts:49) fija `host: "::"`. La versión cae dentro de los rangos descritos por los avisos oficiales [GHSA-93m4-6634-74q7](https://github.com/vitejs/vite/security/advisories/GHSA-93m4-6634-74q7) y [GHSA-fx2h-pf6j-xcff](https://github.com/vitejs/vite/security/advisories/GHSA-fx2h-pf6j-xcff) para el servidor Vite en Windows expuesto en red.

**Por qué importa:** el riesgo es del servidor de desarrollo accesible por red, no evidencia de vulnerabilidad del sitio de producción.

**Qué haría:** limitar `host` a localhost salvo necesidad concreta de LAN y actualizar a una rama mantenida/corregida antes de volver a exponerlo.

**Esfuerzo:** bajo para limitar la interfaz; medio para actualización y validación.

### P-13 — La prueba Playwright presente falla antes de medir

**Eje:** tests y mantenibilidad
**Severidad:** media
**Evidencia:** en [left-edge.spec.ts:41](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/tests/left-edge.spec.ts:41) se calculan `effectiveH2` y `effectiveLabel`, pero en [left-edge.spec.ts:43](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/tests/left-edge.spec.ts:43) se usan otros identificadores. El selector de Trayectoria en [left-edge.spec.ts:30](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/tests/left-edge.spec.ts:30) no coincide con el ancla documentada. No se encontró un workflow CI que ejecute esta prueba.

**Por qué importa:** la prueba no protege la alineación que pretende medir y el error puede pasar inadvertido sin ejecución automática.

**Qué haría:** corregir selector y variables, confirmar que la medición compara el borde geométrico correcto y añadirlo a CI una vez estabilizado.

**Esfuerzo:** bajo/medio.

### P-14 — El onboarding puede descartar una preferencia existente

**Eje:** mantenibilidad
**Severidad:** baja
**Evidencia:** el objeto escrito por [onboard.mjs:45](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/scripts/onboard.mjs:45) no preserva necesariamente `features.terminalCursor`, configurado en [portfolio.config.json:14](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/portfolio.config.json:14) y leído por [TerminalCursor.tsx:34](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/components/fx/TerminalCursor.tsx:34).

**Por qué importa:** volver a ejecutar el asistente puede cambiar una preferencia que no se pretendía modificar.

**Qué haría:** conservar propiedades existentes que el wizard no edita y verificar una ejecución de ida y vuelta.

**Esfuerzo:** bajo.

### P-15 — Falta un enlace de teclado para saltar al contenido

**Eje:** accesibilidad y navegación por teclado
**Severidad:** media
**Evidencia:** en la versión revisada originalmente no había un enlace de salto ni en `Index.tsx` ni en `Nav.tsx`; una persona que navega con Tab tenía que recorrer los controles repetidos antes de llegar al contenido. La ejecución añadió el enlace bilingüe en [Index.tsx](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/pages/Index.tsx) y hace enfocable el destino `#hero`.

**Por qué importa:** reduce navegación repetitiva y da acceso directo al contenido principal a personas que usan teclado o tecnología de asistencia.

**Qué se hizo:** añadir “Skip to main content / Saltar al contenido principal”, visible al recibir foco, y una prueba que verifica el destino enfocable.

**Esfuerzo:** bajo.

### E-01 — El agregado de issues se describe como si fueran todos resueltos

**Eje:** precisión profesional y coherencia con la fuente personal
**Severidad:** alta si se lleva esa frase al CV o al portfolio
**Evidencia:** [evidencia/kpis.md:18](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/evidencia/kpis.md:18) define 210 como issues únicos “creados o asignados”; la misma fuente limita el 65,7% a cierres formales ([kpis.md:22](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/evidencia/kpis.md:22), [kpis.md:23](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/evidencia/kpis.md:23)). Sin embargo, [persona.md:225](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/persona.md:225) dice “más de 200 incidencias resueltas”, y [persona.md:292](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/data/persona.md:292) combina esa frase con el cierre formal. La nota de honestidad de [kpis.md:105](C:/Users/Usuario/Desktop/Desarrollo/Proyectos/ego-data/evidencia/kpis.md:105) ya advierte que el porcentaje no es una tasa de resolución.

**Por qué importa:** “210 issues creados o asignados” no prueba por sí solo que resolvieras los 210. La discrepancia vuelve vulnerable una cifra que un recruiter puede pedirte desglosar.

**Qué haría:** unificar el relato con la definición verificable: “El tracker registra 210 issues únicos creados o asignados; 138 tienen cierre formal (65,7%). Además, documenté un método reutilizable para 44 incidencias y trabajé en 12 historias de producto”. No usar “resolví 210” salvo que una fuente distinta pruebe ese alcance. Confirmar antes que Creators Co. permita publicar estos agregados.

**Esfuerzo:** bajo.

## 4. Revisión de GitHub y decisiones de portfolio

### Inventario visible a la cuenta conectada

| Repositorio | Visibilidad observada | Lectura para portfolio |
|---|---|---|
| `GameVisionTFM` | Público | Mantener como proyecto académico mobile; aclarar alcance y no presentarlo como experiencia de producción. Tiene README y estructura por capas. El README usa capturas como placeholders, por lo que conviene revisar la presentación visual. |
| `MatchVisionTFM` | Público | Mantener como evidencia iOS/SwiftUI/Firebase, subordinado al trabajo de producción. El README describe claves placeholder/vacías en los archivos revisados; no hice un barrido exhaustivo de secretos. |
| `bd-peliculas` | **Privado** | Buena opción para publicar tras limpiar datos de IMDb y revisar despliegue/secretos. La demo existe, pero la CTA actual del portfolio apunta a un repo que el público no puede abrir. El README declara Python/SQLite sin dependencia runtime, MIT y 140 tests. |
| `sync-app` | **Privado** | Candidato fuerte como proyecto personal y de producto; no publicar el repo ni datos de salud sin revisar licencia, datos y permisos. Mostrar demo/capturas anonimizadas con datos mock claramente rotulados. |
| `tpv-migracion` | **Privado** | Caso potente de migración C# → Python, que confirmas haber realizado íntegramente. No compartir repositorio, funcionalidades reales, datos laborales ni imágenes mientras no estén depurados. El README dice que no se ha desplegado y que el entrypoint conecta solo parte del flujo. |
| `heritage-web-design` | **Privado** | Puede demostrar producto web configurable, Next/React/Supabase/RLS. El estado lo sitúa en validación comercial; no presentarlo como solución ya implantada en clientes. Falta README raíz; crear uno saneado antes de usarlo como tarjeta. |
| `alejandroescapa.github.io` | **Privado** | Sitio/CV antiguo, no proyecto destacado. HTML conserva posicionamiento mobile y enlace telefónico; comprobar si GitHub Pages sigue sirviendo una copia. |
| `creatorsco-obsidian-vault` | **Privado** | Vault de contexto/notas de trabajo, no candidato de portfolio. Mantenerlo privado; no publicar notas ni ejemplos de negocio/cliente. |
| `ego-data` | **Privado** | Fuente personal de verdad, no proyecto público. Mantener privada. |
| `dev-portfolio` | **Privado** | Código del portfolio; no es un proyecto aparte que deba aparecer en su propio carrusel. |
| `AlejandroEscapa` | Público | Repo de perfil; mantenerlo como perfil personal, no como proyecto destacado. |
| `https---github.com-mas-group-ambiental-chingaza-data` | Privado y vacío | No hay contenido que evaluar o mostrar. |

La lista conectada no mostró un repositorio de NixNexo bajo la cuenta personal. Esto no prueba que no exista en una organización o bajo otro acceso.

### GitHub: hallazgos y recomendaciones por candidato

#### G-01 — `bd-peliculas` está enlazado como repositorio aunque es privado

**Eje:** navegación, evidencia de código
**Severidad:** alta
**Evidencia:** la tarjeta local contiene el enlace GitHub en [projects.ts:168](C:/Users/Developer/Desktop/Proyectos/Portfolio/main/dev-portfolio/src/data/projects.ts:168); el inventario autenticado de GitHub marca `AlejandroEscapa/bd-peliculas` como privado. La demo live respondió durante la auditoría.

**Por qué importa:** un recruiter sin acceso ve un enlace inutilizable o un 404 y puede asumir que el proyecto se ha retirado.

**Qué haría:** antes de abrirlo, revisar si la base de datos, export IMDb, notas, historial de títulos, claves o capturas contienen datos personales. Si queda limpio, hacer público el repo (el README declara licencia MIT) y comprobar CI. Si debe seguir privado, quitar el CTA de repositorio o sustituirlo por una ficha pública honesta que diga que el código es privado; conservar la demo.

**Esfuerzo:** medio.

#### G-02 — Sync App es una prueba más fuerte de producto propio, con límites de privacidad y estado

**Eje:** proyecto personal, Android, privacidad
**Severidad:** recomendación; riesgo alto si se publica sin depurar
**Evidencia:** `AlejandroEscapa/sync-app` es privado. README/arquitectura describen Kotlin, Jetpack Compose, Health Connect, MVVM/Hilt, insights offline y un modo demo con datos simulados. El README lo declara propietario y reconoce que las capturas pueden usar Demo Mode; el documento de showcase también enumera elementos visuales o interacción que no estaban listos en la revisión de julio. No ejecuté build ni tests.

**Qué demuestra:** autonomía de producto, arquitectura Android, integración de datos de salud, modelado/estado de UI y criterio de privacidad. Encaja con mobile como fortaleza complementaria y con sistemas/datos, aunque no es prueba de experiencia profesional ni de IA en producción.

**Qué haría:** añadirlo como caso personal con etiqueta clara “proyecto propio, código privado / MVP en desarrollo”; usar vídeo/capturas con datos ficticios y marcar la demo como simulada. Mostrar Health Connect y reglas de procesamiento local; no copiar datos biométricos reales ni decir que el coaching IA está implementado si sigue siendo una fase futura. No publicar el repo hasta revisar licencia y contenido.

**Esfuerzo:** medio.

#### G-03 — TPV Migration es el caso más alineado con sistemas, pero aún no está desplegado

**Eje:** backend, integraciones, sistemas legacy, autoría y privacidad laboral
**Severidad:** recomendación; riesgo alto si se reutilizan materiales reales sin depurar
**Evidencia:** `AlejandroEscapa/tpv-migracion` es privado. Su README describe la migración de un TPV de C# a Python/PySide6 y afirma que no hay despliegue; solo login/venta están conectados al arranque, otras pantallas existen como código y hardware/SQL Server no está cubierto por la suite. El README informa 203 tests pasados el 28-10-2026 en un entorno nuevo; no los repetí. **Confirmación del usuario:** la migración fue realizada íntegramente por él y puede describirse de forma abstracta.

**Qué demuestra:** autoría integral de una migración C# → Python, además de criterio para abordar un sistema legacy. Puede ser la evidencia privada más cercana a “sistemas e integraciones”, siempre que el relato no atribuya despliegue productivo si no lo hubo.

**Qué haría:** presentar únicamente el hecho general: “migré íntegramente un TPV de C# a Python”. Mantener privado el repositorio y no copiar código, nombres, datos laborales/personales, imágenes, pantallas, fixtures, resultados de venta, rutas ni detalles de funcionalidades reales. Si se desea añadir una imagen, crear un diagrama o mockup nuevo con datos ficticios y sin derivarlo de una pantalla real. Revisar el material final antes de publicar para retirar identificadores y otros datos protegidos. Indicar con precisión que el código no se ha desplegado y que algunas partes aún no estaban conectadas al arranque, según el estado del README revisado.

**Esfuerzo:** medio/alto por preparar material ficticio y comprobar que no revele datos laborales o personales.

#### G-04 — Heritage puede enseñar producto web, pero no se debe vender como cliente validado

**Eje:** frontend, producto, SaaS y Supabase
**Severidad:** recomendación condicionada
**Evidencia:** `AlejandroEscapa/heritage-web-design` es privado. El `package.json` declara Next 15, React 19, TypeScript, Tailwind 4 y Supabase. `STATE.md` describe demo técnica, tablas/RLS y validación comercial todavía en curso; también menciona datos de seed y credenciales de producción. No hay README en la raíz.

**Qué demuestra:** diseño de producto web configurable y flujo de datos frontend/DB, además de evolución de una demo hacia un servicio. Es útil si quieres sostener una candidatura web/full-stack, pero ahora es menos directa que TPV para sistemas/integraciones.

**Qué haría:** si decides incluirlo, escribir primero un README público que identifique el estado como prototipo/validación, cree arquitectura con datos ficticios y no nombre negocios/leads. Revisar el repo completo, historial, seed, Supabase y despliegue para retirar credenciales/PII. No prometer multi-tenant seguro/producción sin revisar y demostrar las políticas RLS.

**Esfuerzo:** alto antes de hacerlo público.

#### G-05 — Los repositorios de trabajo y el vault no deben convertirse en enlaces de portfolio

**Eje:** privacidad y confidencialidad
**Severidad:** alta si se publicaran accidentalmente
**Evidencia:** `creatorsco-obsidian-vault` contiene estructura de bitácora/contexto y nombres de notas de trabajo; `ego-data` contiene datos personales; `tpv-migracion`/Heritage incluyen documentación de sistemas y negocio. Todos figuran privados en el inventario.

**Por qué importa:** el informe, los screenshots y los READMEs pueden filtrar más que el código: nombres, incidentes, datos de clientes, rutas, seed o decisiones internas.

**Qué haría:** mantenerlos privados. Para el WMS se puede nombrar Creators Co. como empleador; mantener anónimos clientes, marcas, proyectos internos y datos operativos. Para el portfolio, usar solo un relato saneado, capturas sintéticas y repositorio demo separado. Antes de cualquier cambio de visibilidad revisar archivos actuales, historial Git, Issues, Actions, releases, artifacts y dominios/variables del despliegue.

**Esfuerzo:** alto para auditoría previa a publicación.

### Qué aprendemos al revisar GitHub

1. **Sí conviene añadir proyectos privados como casos de estudio**, no necesariamente como repos públicos. Sync, TPV y Heritage cubren pruebas distintas: producto mobile, integración de sistemas y producto web configurable.
2. **TPV es el mejor puente hacia tu posicionamiento actual**: se puede contar que realizaste íntegramente la migración C# → Python. Debe mantenerse en abstracto, sin materiales reales, y el límite “no desplegado” debe quedar explícito.
3. **Sync es la mejor prueba de iniciativa propia**, pero debe separar funciones reales, datos mock y planes futuros; los datos de salud hacen obligatorio extremar la sanitización.
4. **Heritage puede demostrar producto y web full-stack**, pero hoy el estado de validación y las credenciales/seed documentadas impiden publicarlo tal cual.
5. **`bd-peliculas` podría ser el repo público más sencillo de habilitar** y ya tiene demo y tests declarados, pero primero hay que revisar datos personales porque es un catálogo derivado de tu cuenta IMDb.
6. **GameVision y MatchVision pueden seguir visibles** como proyectos académicos auténticos. No deben encabezar por encima de producción/integraciones si el objetivo general es software engineer.

## 5. Prioridad de acciones

Ordenadas por impacto frente a esfuerzo aproximado:

| Orden | Acción | Impacto | Esfuerzo |
|---:|---|---|---|
| 1 | Actualizar el CV, corregir hechos y quitar el teléfono público. | Muy alto | Bajo/medio |
| 2 | Alinear hero, resumen y metadatos con el posicionamiento vigente; comprobar el HTML desplegado. | Muy alto | Medio |
| 3 | Añadir el caso WMS nombrando Creators Co. como empleador y anonimizando clientes, proyectos internos y datos operativos. | Muy alto | Medio/alto |
| 4 | Corregir atribución HealthKit/Google Fit y revisar modalidad laboral. | Alto | Bajo |
| 5 | Depurar las skills y ordenarlas por evidencia y objetivo. | Alto | Bajo |
| 6 | Corregir foco/teclado del carrusel y semántica modal de terminal. | Alto | Medio |
| 7 | Reducir o diferir el 3D y medir LCP/INP/CLS en móvil. | Alto | Medio/alto |
| 8 | Resolver enlace privado de `bd-peliculas`; revisar datos antes de abrir el repo. | Alto | Medio |
| 9 | Añadir Sync como proyecto propio con estado honesto y material sintético; mantener TPV en roadmap hasta cerrar alcance y Heritage pendiente de saneamiento. | Alto | Medio/alto |
| 10 | Limitar servidor Vite, actualizar rama vulnerable, reparar Playwright y añadir CI. | Medio/alto | Medio |

## 6. Reposicionamiento propuesto

Abrir con **Software Engineer · IA agéntica aplicada · Sistemas e integraciones**. Presentar la IA agéntica como especialidad aplicada, respaldada por las tres certificaciones y el uso profesional actual de Claude, Cursor, skills y MCPs; distinguirla de ingeniería de modelos y no afirmar una trayectoria completa de AI Engineer. La primera prueba debe ser el WMS de producción con alcance propio y resultados verificables, sin detalles operativos protegidos. Sync puede mostrar iniciativa de producto con demo sintética y estado transparente. TPV queda en roadmap hasta cerrar alcance; si se añade, solo se describirá la migración C# → Python realizada íntegramente por ti, sin código, datos, imágenes ni funcionalidades reales. Heritage debe esperar a que producto y datos estén saneados; los TFMs quedan como evidencia mobile secundaria.

## 7. Qué conservaría

- **La identidad visual propia:** evita el aspecto de plantilla, aunque la animación no debe competir con el mensaje o el rendimiento.
- **GameVision y MatchVision:** son proyectos reales con una historia académica defendible y repositorios públicos; los mantendría, pero bajo evidencia de producción e integración.
- **La web bilingüe y el contacto por `mailto:`:** son decisiones coherentes si se completan el cambio de idioma móvil, el nombre accesible y la conservación del texto.
- **La consideración de movimiento reducido:** el proyecto contiene degradación de animación; conservar esa política y completar foco/teclado antes de declarar accesibilidad.

## 8. Preguntas que quedan

1. No quedan preguntas de contenido abiertas para ejecutar el plan local acordado. La publicación de las cifras agregadas sigue condicionada a las reglas de confidencialidad de Creators Co.; el texto ya distingue 210 issues creados o asignados de los 138 cierres formales y no afirma que se resolvieran 210.

## 9. Registro de cambios

Se creó este documento por petición expresa. El perfil EGO registró la práctica profesional de IA agéntica y la especialidad confirmada en `ego-data/data/persona.md` y `ego-data/data/skills.md`; LinkedIn no se sincronizó. La validación de EGO continúa fallando por seis referencias V18 rotas y devuelve cinco avisos de LinkedIn; no se afirma que haya pasado. El checkout del portfolio ya contenía modificaciones y rutas sin seguimiento antes de la auditoría; esas rutas no se restauraron ni borraron.

## 10. Estado de ejecución local — 29 de octubre de 2026

Los cambios de esta sección se hicieron en el checkout local. No se publicó el sitio, no se abrió ningún repositorio privado y no se desplegó una versión nueva. “Hecho” significa incorporado localmente; no implica que esté en producción.

| Hallazgo/acción | Estado | Resultado y límite |
|---|---|---|
| P-01: posicionamiento, SEO y metadatos | Hecho local | Portada, descripción, Open Graph, Twitter y JSON-LD presentan Software Engineer con especialidad en IA agéntica aplicada, sistemas e integraciones. El sitio live sigue pendiente de despliegue y comprobación. |
| P-02: orden y evidencia de proyectos | Hecho parcial | WMS y Sync encabezan la selección; WMS nombra a Creators Co. como empleador y no incluye clientes ni datos operativos. El TPV no se publica como tarjeta todavía: permanece en el roadmap hasta cerrar alcance. NixNexo no se añadió al no tener confirmación de publicación. |
| P-03/P-04: CV y privacidad | Hecho local | `public/cv.pdf` se regeneró en una página, con texto extraíble, sin teléfono y sin etiqueta pública de becario. Se extrajeron 2.457 caracteres y se revisó el render visual. La URL desplegada no se reemplazó. |
| P-05/P-06: hechos y tecnologías | Hecho local | Se quitó la atribución errónea de HealthKit/Google Fit al TFM; Health Connect queda en Sync. La trayectoria actual no expone modalidad de beca. Se revisó el bloque de tecnologías contra EGO. |
| P-07: teclado y tarjetas de proyectos | Hecho local | La tarjeta no captura Enter/Espacio si el foco está en un enlace o botón y sus controles inactivos salen del foco. Tests del componente incluidos. |
| P-08: diálogo de terminal | Hecho local | Se sustituyó el diálogo incompleto por el primitive modal de Radix, con foco inicial en el input, Escape, foco confinado, semántica modal y devolución del foco al elemento activo al abrir. Test de cierre y restauración incluido. |
| P-09: escena 3D | Hecho local; medición parcial | Fallback HTML/CSS ante fallos; en escritorio el chunk espera 900 ms y en móvil o con movimiento reducido no se solicita. E2E verifica los tres estados. No hay LCP/INP/CLS de campo ni medición en un dispositivo móvil físico. |
| P-10/P-11: móvil y formulario | Hecho local | El cambio de idioma es visible en la barra móvil. El formulario conserva el borrador después de lanzar `mailto:` y el botón tiene nombre accesible. `mailto:` sigue dependiendo del cliente de correo de la persona. |
| P-12/P-13: desarrollo, E2E y CI | Hecho local | El servidor Vite queda en `localhost`. Se corrigió la prueba Playwright y se añadió workflow de CI; el E2E pasó localmente. El workflow remoto aún no se ejecutó. |
| P-14: onboarding | Hecho local | La configuración conserva propiedades que el asistente no edita. |
| P-15: acceso directo por teclado | Hecho local | Se añadió un enlace bilingüe visible al recibir foco que salta a `#hero`; prueba de ancla y `tabindex` incluida. |
| E-01: cifra del tracker | Parcial | WMS y CV distinguen 210 issues creados o asignados, 138 cierres formales (65,7%), 44 métodos documentados y 12 historias; no afirman que se resolvieran 210 incidencias. EGO aún conserva una frase interna antigua que habla de más de 200 incidencias resueltas; no la cambié en esta ejecución del portfolio. La publicación de cifras sigue sujeta a reglas de confidencialidad laboral. |
| G-01: repositorio privado enlazado | Hecho local | Se retiraron enlaces que conducían a `bd-peliculas` privado y a un perfil general de GitHub presentado como repositorio del proyecto. La demo queda separada del CTA de repo. |
| G-02: Sync App | Hecho local | Se añadió como producto personal en desarrollo, con recurso visual sintético, Health Connect y aviso de código privado/datos de ejemplo sintéticos. No se enlazó el repositorio ni se afirma que el coaching futuro esté terminado. |
| G-03: TPV | En roadmap | Puede describirse como migración C# → Python íntegramente realizada por ti, pero no se añadió al portfolio. Antes de redactar una ficha habrá que cerrar alcance y revisar cualquier material para eliminar datos, imágenes y funcionalidades laborales reales. |
| G-04/G-05: Heritage y datos de trabajo | Sin publicar | Heritage no se añadió. Los repos privados, el vault y EGO no se enlazan ni se abren. No se realizó un escaneo exhaustivo de secretos de esos repositorios. |
| Dependencias vulnerables | Hecho local | Actualización de Vite, Vitest y dependencias incompatibles hasta `npm audit` con cero vulnerabilidades reportadas. Es un resultado del advisory actual de npm y puede cambiar con nuevas publicaciones. |
| Presupuesto y rendimiento | Parcial | Build gzip: JS principal 225,4 KB/240 KB; escena 3D 281,1 KB/320 KB; CSS 25,4 KB/30 KB; presupuesto pasa. La build advierte chunks sin comprimir de 712,11 KB y 1.076,29 KB. Estos tamaños no sustituyen Web Vitals ni una medición móvil. |

### Verificación posterior

- `npm run typecheck`: pasó.
- `npm test`: pasó, 40 archivos y 165 pruebas. JSDOM/GSAP/media emiten avisos durante algunas pruebas; también queda una advertencia de `act(...)` en `useTerminalHistory.test.ts`.
- `npm run build`: pasó con Vite 8.3.5; advierte uso de `__dirname` en la configuración y chunks JS mayores de 500 kB sin comprimir.
- `npm run perf:budget`: pasó con los tres presupuestos configurados.
- `npm run test:e2e`: pasaron en Chromium local la alineación de encabezados, la navegación del enlace de salto y la carga diferida del 3D (3 pruebas).
- `npm run lint`: pasó sin errores, con diez avisos existentes de `react-refresh/only-export-components`.
- `npm audit --audit-level=moderate`: cero vulnerabilidades reportadas.
- PDF: una página, texto extraíble, se ve correctamente en el render local; la comprobación confirmó que no contiene teléfono ni etiqueta de prácticas/beca.

### Pendientes antes de considerar el portfolio publicado

1. Medir LCP, INP y CLS con Lighthouse/DevTools y datos de campo si están disponibles, en móvil real o perfiles móviles controlados. La carga diferida ya se comprobó por red en Chromium; los valores de Web Vitals siguen sin medirse. No hay métricas inventadas en este informe.
2. Revisar el resultado del workflow de CI en GitHub después de que el usuario decida publicar los cambios.
3. Confirmar reglas internas de Creators Co. para publicar cifras agregadas, aun cuando el texto no incluya clientes ni detalles de operaciones.
4. Desplegar solo tras autorización expresa y verificar que la web pública sirve el nuevo titular, el PDF y los recursos sintéticos.

## 11. Debates y decisiones aprobadas

Este registro resume las decisiones conversadas antes de implementar. Sirve para que el commit preserve el razonamiento y no solo el resultado visual.

| Tema | Decisión acordada | Aplicación y límites |
|---|---|---|
| Identidad profesional | La IA agéntica aplicada es una especialidad, con tres certificaciones y práctica laboral actual en Claude, Cursor, creación/mejora/mapeo de sistemas, skills y MCP. | Presentarla como especialidad aplicada con base de ingeniería de software; no atribuir experiencia en entrenamiento de modelos ni llamarte AI Engineer sin evidencia. Mantener la modalidad de beca fuera de la presentación pública y conservar el dato en el sistema EGO. |
| Creators Co. y WMS | Se puede nombrar Creators Co. como empleador. Puede describirse el SGA/WMS, panel PHP/Laravel, SQL Server, inventario, stock, ubicaciones, pedidos e integraciones. | Sin clientes, nombres internos, pantallas, imágenes de trabajo, datos reales ni detalles operativos protegidos. Las cifras se expresan como agregados: 210 issues creados/asignados, 138 cierres formales, 44 métodos documentados y 12 historias; no se dice que se resolvieran 210. Confirmar que las reglas internas permitan publicar los agregados antes del despliegue. |
| TPV privado | Migración C# → Python realizada íntegramente por ti, pero el alcance del caso aún no está cerrado. | Se mantiene en el roadmap; no hay tarjeta ni materiales reales. Si se añade después, requerirá un relato abstracto y materiales nuevos con datos ficticios, sin funciones, imágenes ni datos laborales reales. |
| Sync | Añadirlo ahora aunque no se haya avanzado mucho más. | Se describe como producto mobile personal en desarrollo, con código privado y ejemplo visual sintético. No se afirma que coaching/IA futura ya esté implementada y no se publican datos de salud. |
| Proyectos privados restantes | Revisar GitHub para entender el trabajo, sin convertir cada repo en tarjeta. | Heritage espera saneamiento y validación; `bd-peliculas` no enlaza a un repo privado; vault y EGO siguen privados. NixNexo no se añade sin confirmar permiso de publicación. |
| Datos personales | Quitar el teléfono del CV público; no exponer datos personales laborales que no hagan falta. | Se quitó el teléfono y se generalizó la ubicación de Creators Co. a León. No hay datos personales de clientes ni datos operativos en los recursos sintéticos. |
| Alcance de ejecución | Ejecutar el plan aprobado en el repositorio, documentar decisiones, pruebas y límites. | La rama de portfolio puede recibir un commit/push privado autorizado por el usuario; no se publica la web ni se despliega. El TPV queda fuera de los cambios actuales. |

### Plan de ejecución y cierre

1. Actualizar titular, resumen profesional, traducciones, metadatos SEO/OG y jerarquía de proyectos.
2. Incorporar los casos WMS y Sync con cifras prudentes y material sintético; quitar CTA al repo privado y dejar TPV en roadmap.
3. Renovar el CV accesible sin teléfono ni etiqueta pública de beca; contrastar fechas, tecnologías y certificados.
4. Resolver controles de teclado, diálogo modal, salto a contenido, idioma móvil y conservación del formulario.
5. Diferir la escena 3D, evitar su descarga en móvil/reduced-motion y mostrar un fallback si falla.
6. Cerrar dependencias vulnerables, restringir Vite a localhost, preservar preferencias del onboarding y añadir presupuesto, E2E y CI.
7. Verificar build, typecheck, suite, presupuesto, E2E, lint y auditoría de dependencias; documentar limitaciones de Web Vitals y del workflow remoto.
8. Al final, crear el commit solicitado con el mensaje `actualizacion audioria` y hacer push a la rama existente del repositorio privado. No hacer deploy.
