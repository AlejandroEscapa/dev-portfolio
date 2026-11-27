# Intención de la auditoría 2026 (contexto humano)

> Escrito el 26-11-2026 para retomar en otro PC. Acompaña al doc de Claude
> «Auditoría portfolio 2026 · retoma» (https://claude.ai/artifact/CrAKzkrEfs5Mf5QDeynyTE),
> que tiene el informe A–H completo y el prompt de retoma.

## Qué quiero, en mis palabras

- **Elevar lo que ya existe, no reinventarlo.** El portfolio tiene personalidad y quiero conservarla: colores, tipografías, recursos gráficos y estilo de componentes actuales se respetan.
- **Que parezca un producto bien diseñado y construido**, no una plantilla. Referencias: la claridad de Apple y Vercel, estética editorial, Bento solo cuando aporte.
- **Demostrar trabajo y criterio, no impresionar con artificios.** Nada de 3D, efectos, gradientes, animaciones de moda, chatbot, terminal falsa ni cursor personalizado por moda. Si algo así se propone, tiene que justificar qué problema resuelve.
- **Posicionamiento:** ingeniería de software con experiencia en desarrollo de aplicaciones, IA agéntica aplicada, sistemas e integraciones. No quiero parecer alguien que acumula tecnologías de moda; quiero transmitir criterio técnico y comprensión del software más allá del frontend.
- **Público:** recruiters técnicos, responsables de ingeniería y desarrolladores. Tiene que entenderse rápido quién soy, qué hago, qué he construido y cuál fue mi contribución, y tiene que ser fácil contactarme.
- **Copy natural y preciso**, con personalidad, ni corporativo ni con pinta de IA. Formato de propuestas: Texto actual → Problema → Propuesta → Por qué funciona mejor.
- **Honestidad absoluta:** no inventar experiencia, resultados, responsabilidades ni cifras. Si falta un dato, se dice en lugar de suponerlo. La fuente es `ego-data`.
- **Rendimiento:** creo que ya está bastante optimizado. No quiero problemas artificiales ni optimizaciones marginales; nada que sacrifique legibilidad del código o UX por unos puntos de Lighthouse. Separar problemas medibles, mejoras recomendables y optimizaciones opcionales.
- **Mantenibilidad:** sin refactors extensos sin justificación clara. La prioridad es mejorar el resultado, no reescribir lo que funciona.
- **Exigencia:** evaluación honesta y crítica, sin elogios genéricos, diferenciando problemas objetivos de preferencias estéticas.

## Objetivo final

Decidir dónde invertir tiempo para que el portfolio sea visualmente excelente, coherente, rápido, accesible, memorable y técnicamente sólido, sin perder su personalidad ni caer en tendencias innecesarias.

## Estado al cerrar (26-11-2026)

- Fase 1 (solo análisis) terminada. **No se modificó código**; nada implementado, commiteado ni subido.
- Rama: `codex/project-detail-showcase` (2 commits por delante de `main`).
- Siguiente fase: decidir las cuestiones abiertas del doc y empezar por un P0 (hero y meta, galería, o idioma `/es`), siguiendo el flujo Superpowers (brainstorming → plan → ejecución) e Impeccable para UI.
- Decisiones pendientes: título del hero (D2), decir o no que busco empleo, aprobar KPIs y og:image, si los proyectos del máster fueron individuales, y por qué P0 empezar.

---

## Anexo: brief original completo

Auditoría integral del portfolio — Developer / 2026
Quiero que realices una auditoría exhaustiva de mi portfolio como desarrollador. El objetivo es evaluar su estado actual desde una perspectiva de diseño, experiencia de usuario, rendimiento, comunicación y calidad técnica, identificando qué mejoraría para llevarlo a un nivel profesional excelente de cara a 2026.
IMPORTANTE: en esta fase quiero un análisis, no una implementación. No modifiques código, archivos, estilos, contenido ni configuración. Primero quiero entender qué funciona, qué falla, qué oportunidades existen y por qué merece la pena actuar sobre ellas.
No busco una reinvención del portfolio ni aplicar tendencias por aplicarlas. Quiero elevar lo que ya existe, manteniendo su personalidad.
1. Criterio general y dirección visual
Utiliza como referencia un portfolio de developer de primer nivel en 2026: cuidado, contemporáneo, profesional, coherente y con una identidad reconocible.
Mi dirección visual busca combinar:

* Minimalismo y precisión visual, tomando como referencias la claridad de Apple y Vercel.
* Una estética editorial, con jerarquía tipográfica y composición bien trabajadas.
* Layouts tipo Bento cuando aporten valor real.
* Una interfaz limpia, sobria y con personalidad.
* Diseño centrado en demostrar trabajo y capacidades, no en impresionar mediante artificios.
* Sensación de producto bien diseñado y construido, no de plantilla genérica.

La identidad visual actual debe respetarse. Mantén como referencia los colores, tipografías, recursos gráficos, estilo de componentes y decisiones de diseño que ya están implementados.
No quiero:

* Convertir la web en una experiencia cinematográfica innecesaria.
* Añadir elementos 3D, efectos, gradientes o animaciones porque estén de moda.
* Sobrecargar la interfaz con decoración.
* Introducir tendencias que no encajen con el lenguaje visual existente.
* Sacrificar claridad, velocidad o usabilidad por estética.

Evalúa si el resultado actual transmite realmente esa dirección.
2. Auditoría visual y de diseño UI
Analiza todas las páginas y secciones de la web, no solamente el hero.
Presta especial atención a:

* Jerarquía visual: qué elementos captan la atención, orden de lectura, importancia de cada bloque y claridad del mensaje.
* Composición: equilibrio entre espacios, elementos, contenido y superficies.
* Espaciados: consistencia de márgenes, paddings, gaps, separación entre secciones y ritmo vertical.
* Tipografía: escala, pesos, interlineados, legibilidad, longitud de línea y combinación entre familias tipográficas.
* Color: contraste, coherencia, uso de acentos, fondos, superficies y estados interactivos.
* Componentes: consistencia de botones, tarjetas, etiquetas, enlaces, iconos y demás elementos.
* Detalles visuales: bordes, radios, sombras, separadores, fondos, microdetalles y alineaciones.
* Densidad de información: detectar zonas demasiado vacías, saturadas o con una distribución poco equilibrada.
* Consistencia: identificar diferencias de criterio entre secciones o componentes que deberían comportarse igual.

No te limites a comprobar que cada elemento se vea bien individualmente. Evalúa cómo funciona el conjunto y si existe una identidad visual cohesionada de principio a fin.
3. Responsive y experiencia multidispositivo
Analiza cómo se adapta la web a diferentes tamaños de pantalla.
Evalúa, como mínimo:

* Desktop amplio.
* Portátiles y resoluciones intermedias.
* Tablets.
* Móviles de tamaño estándar.
* Móviles pequeños.

Revisa:

* Cambios de composición y estructura.
* Márgenes y espaciados por breakpoint.
* Escalado tipográfico.
* Tratamiento de imágenes y recursos visuales.
* Navegación y menús.
* Distribución de tarjetas y grids.
* Elementos que puedan desbordarse, comprimirse o perder legibilidad.
* Tamaños de interacción y accesibilidad táctil.
* Contenido que desaparece o cambia de orden en móvil.

No quiero un responsive que simplemente reduzca el tamaño de la versión desktop. Quiero que valores si cada composición está verdaderamente pensada para su contexto.
Señala cualquier breakpoint mal resuelto o comportamiento que pueda mejorarse.
4. UX, navegación y experiencia del usuario
Evalúa el portfolio como si fueras un recruiter técnico, un responsable de ingeniería o alguien que acaba de descubrir mi perfil.
Pregúntate:

* ¿Se entiende rápidamente quién soy y qué hago?
* ¿Queda claro mi perfil profesional y mi especialización?
* ¿Es fácil encontrar mis proyectos y entender qué he construido?
* ¿Se entiende mi contribución en cada proyecto?
* ¿La información importante está bien priorizada?
* ¿Existe una buena progresión narrativa entre las secciones?
* ¿Hay elementos que distraen, repiten información o no aportan valor?
* ¿Es sencillo contactar conmigo?
* ¿La navegación resulta intuitiva?
* ¿La web transmite confianza y profesionalidad?

Valora especialmente si el portfolio demuestra capacidades reales o si se limita a enumerar tecnologías y utilizar frases genéricas.
Identifica oportunidades para mejorar la presentación de proyectos, la credibilidad profesional y la conversión de visitantes en contactos.
5. Copywriting y contenido
Quiero que revises el copy de toda la web: títulos, subtítulos, descripciones, textos de botones, etiquetas, presentación personal, proyectos y cualquier otro texto visible.
Existe una fuente de información que debes consultar antes de proponer cambios:
`C:\Users\alejandrolivares\Desktop\mis-herramientas\gh\ego-data`
Analiza su contenido para entender el contexto, la información disponible, mi trayectoria, mis proyectos, mis competencias y el posicionamiento profesional que quiero transmitir.
Utiliza esa información como referencia para detectar:

* Textos demasiado genéricos.
* Frases que no transmiten suficiente personalidad.
* Descripciones poco concretas.
* Información repetida.
* Claims que no están suficientemente respaldados.
* Oportunidades para comunicar mejor mi experiencia y capacidades.
* Tecnologías o conocimientos que podrían estar mejor contextualizados.
* Contenido que falta y que ayudaría a entender mejor mi perfil.

Mi posicionamiento debe transmitir un perfil de ingeniería de software con interés y experiencia en desarrollo de aplicaciones, IA agéntica aplicada, sistemas e integraciones.
No quiero parecer un perfil que simplemente acumula tecnologías de moda. Quiero transmitir criterio técnico, capacidad de construir soluciones y comprensión del software más allá del frontend.
Si encuentras un texto mejorable, explica qué problema tiene y propón una alternativa concreta. Siempre que sea posible, compara:
Texto actual → Problema detectado → Propuesta mejorada → Por qué funciona mejor.
No inventes experiencia, resultados, conocimientos, responsabilidades ni cifras. Si falta información para mejorar un texto, indícalo en lugar de asumirla.
Tampoco quiero que todo el copy termine sonando excesivamente corporativo, artificial o generado por IA. Busca naturalidad, precisión y personalidad.
6. Rendimiento y calidad técnica
Tengo la impresión de que el rendimiento ya está bastante optimizado. No quiero que busques problemas artificiales ni propongas optimizaciones marginales sin impacto.
Comprueba el estado real y evalúa:

* Carga inicial y percepción de velocidad.
* Core Web Vitals, cuando sea posible medirlos.
* LCP, INP y CLS.
* Peso de recursos y bundles.
* Carga y optimización de imágenes.
* Fuentes tipográficas y estrategias de carga.
* JavaScript innecesario.
* Renderizado y posibles problemas de hidratación, si aplica.
* Lazy loading y carga diferida.
* Dependencias que puedan resultar prescindibles.
* SEO técnico y metadatos.
* Accesibilidad básica y semántica HTML.

Diferencia claramente entre:

1. Problemas reales y medibles.
2. Mejoras recomendables.
3. Optimizaciones opcionales de impacto reducido.

No sacrifiques legibilidad del código, mantenibilidad o experiencia de usuario por conseguir una puntuación ligeramente superior en Lighthouse.
Si el rendimiento es bueno, dilo claramente y explica si realmente merece la pena seguir optimizándolo.
7. Accesibilidad, SEO y detalles profesionales
Incluye una revisión adicional de aspectos que suelen pasar desapercibidos:

* Contrastes y legibilidad.
* Navegación mediante teclado.
* Estados de focus, hover, active y disabled.
* Etiquetas accesibles y textos alternativos.
* Jerarquía semántica de encabezados.
* Metadatos, Open Graph y previews al compartir.
* Favicon e identidad al compartir enlaces.
* Sitemap, robots y canonical, cuando corresponda.
* Enlaces rotos y rutas inexistentes.
* Estados de carga, error y contenido vacío.
* Feedback de interacciones.
* Compatibilidad con distintos navegadores.
* Respeto por las preferencias de movimiento reducido.
* Experiencia al navegar con conexiones lentas.

Valora también los detalles que hacen que una web parezca un producto terminado y no simplemente una web funcional.
8. Interacciones y motion design
Analiza las animaciones y microinteracciones existentes.
Evalúa si:

* Aportan feedback o contexto.
* Mejoran la percepción de calidad.
* Tienen una duración y aceleración apropiadas.
* Mantienen coherencia entre secciones.
* Resultan fluidas.
* Son discretas y no interrumpen la navegación.

Detecta oportunidades para mejorar interacciones, transiciones, hover states y pequeños detalles de feedback.
No propongas animaciones por decoración. Cada movimiento debe tener una justificación funcional o visual.
9. Oportunidades diferenciales para 2026
Esta parte es especialmente importante.
Piensa qué puede hacer que mi portfolio destaque frente a otros portfolios de desarrolladores sin perder sobriedad.
Investiga y valora oportunidades actuales que tengan sentido para mi estilo y posicionamiento:

* Formas más interesantes de presentar proyectos y explicar decisiones técnicas.
* Demostraciones de trabajo real frente a simples capturas.
* Elementos interactivos que aporten información útil.
* Presentación de arquitectura, stack y contribuciones.
* Detalles que aumenten la credibilidad técnica.
* Experiencias de navegación más refinadas.
* Recursos de diseño editorial y composición.
* Mejoras de accesibilidad y experiencia.
* Integración de IA únicamente cuando aporte una utilidad real.
* Pequeños detalles que eleven la percepción de calidad.

Separa las ideas que realmente aportarían valor de las que serían simple decoración o complejidad innecesaria.
No quiero añadir un chatbot, una terminal falsa, un cursor personalizado o cualquier otra tendencia porque sí. Si propones algo de ese estilo, justifica qué problema resuelve y por qué encaja en este portfolio.
10. Calidad de implementación y mantenibilidad
Además de la apariencia, revisa si la implementación facilita mantener y evolucionar el diseño.
Comprueba, según la tecnología utilizada:

* Organización y reutilización de componentes.
* Consistencia de tokens de diseño.
* Duplicidades de estilos.
* Responsabilidades de los componentes.
* Coherencia de convenciones.
* Complejidad innecesaria.
* Dependencias y librerías.
* Posibles problemas de escalabilidad.

No plantees refactorizaciones extensas si no existe una justificación clara. La prioridad es mejorar el resultado, no reescribir lo que ya funciona.
11. Formato del informe final
Quiero un informe claro, detallado y crítico. No necesito elogios genéricos ni una lista interminable de buenas prácticas.
Organiza el resultado de esta manera:
A. Diagnóstico ejecutivo
Describe el estado general del portfolio.
Valora por separado:

* Diseño visual.
* Cohesión.
* Responsive.
* UX.
* Copywriting.
* Rendimiento.
* Accesibilidad.
* Calidad técnica.
* Diferenciación profesional.

Incluye una valoración del estado actual y explica dónde se encuentra el mayor margen de mejora.
B. Auditoría por secciones
Analiza cada sección de la web individualmente.
Para cada una indica:

* Qué funciona bien.
* Qué problemas has detectado.
* Qué mejoraría.
* Por qué.
* Cómo lo abordarías.
* Prioridad de la mejora.

C. Hallazgos transversales
Recoge problemas que afectan a varias secciones: inconsistencias de espaciado, tipografía, componentes, color, responsive, jerarquía, etc.
D. Revisión del copy
Incluye los textos que cambiarías y propuestas concretas, justificando cada modificación.
E. Rendimiento y calidad técnica
Presenta resultados reales siempre que hayas podido medirlos. No confundas mediciones con estimaciones.
F. Oportunidades diferenciales 2026
Incluye propuestas que puedan elevar significativamente el portfolio y que encajen con mi identidad visual y profesional.
G. Plan de mejoras priorizado
Clasifica las propuestas en tres niveles:
P0 — Imprescindible
Problemas evidentes que afectan a la experiencia, percepción profesional o funcionamiento.
P1 — Alto valor
Mejoras que aportarían una diferencia perceptible en diseño, UX, comunicación o calidad.
P2 — Refinamiento
Pequeños detalles, experimentos y mejoras opcionales.
Para cada mejora indica:

* Impacto esperado.
* Esfuerzo aproximado.
* Motivo.
* Sección o componente afectado.

H. Veredicto final
Responde con criterio:

* ¿Qué tres cosas cambiarías primero?
* ¿Qué partes no tocarías?
* ¿Qué está suficientemente bien y no merece más tiempo?
* ¿Qué le falta para transmitir un nivel de portfolio profesional de primer nivel en 2026?

12. Reglas de trabajo

1. Inspecciona la web completa y, cuando tengas acceso, revisa también el código fuente.
2. No te bases únicamente en el código: observa el resultado visual real en el navegador.
3. Comprueba distintas resoluciones, no presupongas que el responsive funciona.
4. Consulta la carpeta `ego-data` antes de proponer cambios de contenido.
5. Cuando señales un problema visual, identifica la sección, componente o elemento afectado. Aporta capturas o referencias visuales cuando las herramientas lo permitan.
6. Explica siempre el motivo de cada recomendación. Evita frases como "mejoraría el spacing" sin concretar qué, dónde y por qué.
7. Diferencia problemas objetivos de preferencias estéticas.
8. No propongas cambios solo para justificar la auditoría.
9. No inventes datos ni atribuyas capacidades que no estén respaldadas por el proyecto o por `ego-data`.
10. Respeta la identidad visual, las tipografías, los colores y los recursos gráficos actuales.
11. No realices ningún cambio ni implementación durante esta fase.
12. Sé exigente. Evalúa el portfolio como un producto profesional que va a ser visto por recruiters, desarrolladores y responsables técnicos.

Objetivo final: conseguir una evaluación honesta y fundamentada que me permita decidir dónde invertir tiempo para que el portfolio sea visualmente excelente, coherente, rápido, accesible, memorable y técnicamente sólido, sin perder su personalidad ni caer en tendencias innecesarias.
