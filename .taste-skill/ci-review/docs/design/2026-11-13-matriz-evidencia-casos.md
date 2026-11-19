# Matriz de evidencia de casos · 13 de noviembre de 2026

Documento interno para continuar la fase 0 del roadmap anti-slop. Contrasta el
copy actual con el catálogo, las traducciones, las fuentes públicas accesibles y
la documentación local aprobada. Que una fuente publique una afirmación permite
atribuirla a esa fuente; no demuestra por sí sola que cada función se haya
probado ni concede permiso para reutilizar sus medios.

## Estado por caso

| Caso | Copy y afirmaciones actuales | Fuente disponible y alcance | Estado/visibilidad y dudas |
|---|---|---|---|
| GameVision | App Android académica; búsqueda y fichas con datos RAWG, biblioteca personal, perfiles y acceso invitado; detalle sobre Kotlin, Compose, MVVM, Clean Architecture y RAWG. | [README público](https://github.com/AlejandroEscapa/GameVisionTFM/blob/master/README.md), revisado el 13-11-2026. También se inspeccionó el código público clonado en un directorio temporal: `SearchViewModel.kt`, `UserViewModel.kt`, `LibraryViewModel.kt`, `data/catalog/rawg/RawgGameCatalog` y `di/AppModule.kt` contienen esas rutas/servicios. El README y el código presentan una arquitectura y funciones; no se ejecutó la app. Las capturas del README son marcadores de posición. | El repositorio sigue público y el enlace está configurado. El propio README limita uso del material a evaluación/cita y declara “All Rights Reserved”. El código también incorpora Firebase/Firestore, Room y Hilt, tecnologías que hoy no aparecen en el catálogo público; no son necesarias para la redacción actual, pero conviene decidir si el listado quiere ser selectivo o representativo. Las capturas actuales se prepararon localmente desde una ejecución de prueba sin servicios; falta aprobación específica para publicar esos medios. La galería observada no valida servicios reales. |
| MatchVision | App iOS académica; partidos, clasificaciones, equipos/jugadores y datos/autenticación vía API-Football y Firebase; tecnologías visibles: Swift, SwiftUI, Firebase, API-Football y MVVM. | [README público](https://github.com/AlejandroEscapa/MatchVisionTFM/blob/main/README.md), revisado el 13-11-2026. Se inspeccionó el código público clonado temporalmente: `ViewModels/MatchsViewModel.swift`, `LeagueStandingsViewModel.swift`, `NewsViewModel.swift`, `Views/Menus/Team/TeamDetailView.swift` y `Views/UserRelated/RegisterView.swift` implementan/organizan esas áreas. El README además menciona NewsAPI, favoritos y estadísticas. No se ejecutó la app. | El repositorio sigue público y el README declara “All Rights Reserved”. La galería local proviene de una ejecución del propietario; no se verificó la app en iOS ni permiso específico para publicar esas capturas. El estado vacío de Partidos es transparente. El código y el README muestran NewsAPI y favoritos, omitidos del copy actual; no hace falta agregarlos por simetría. |
| BD Películas | Catálogo personal en SQLite; importación CSV incremental; enriquecimiento TMDB/OMDb; panel generado con búsqueda, valoraciones, seguimiento, estadísticas y recomendaciones explicadas. El relato inferior también explica que campos CSV vacíos conservan información existente. | Copy y traducción actuales en `src/i18n/translations.ts`; documentación local de la demo en `docs/media-review/README.md`. La ruta `/demo` se inspeccionó previamente para preparar capturas sintéticas. El repositorio/README citados en octubre devolvieron 404 sin autenticar; causa no verificada. La consulta web del 13-11 no pudo abrir la demo. | No hay enlace a repo en la ficha. La demo actual no se pudo verificar en esta consulta. Las capturas nuevas muestran datos sintéticos, pero incluyen carteles/títulos de terceros; requieren revisión de derechos y aprobación explícita antes de publicar. Evitar presentar el contenido visual como prueba hasta esa revisión. |
| Casa Húmedo | Concepto personal de web de restaurante para León, con carta por secciones y propuesta de reserva directa; la descripción aclara que es una demo/idea y no atribuye cliente ni lanzamiento. Stack: Next.js, TypeScript, Tailwind, Supabase, n8n y Framer Motion. | Aprobación de copy y demo como concepto registrada en el registro del 5-11-2026 consolidado en `docs/content/CONTENT.md`; traducciones actuales en `src/i18n/translations.ts`. La demo candidata no se pudo abrir en la consulta web del 13-11. | Se puede conservar la clasificación de concepto personal y el enlace actual como demo, sin afirmar operación comercial. La captura y el vídeo locales requieren revisión/aprobación específica antes de publicación; el código y la URL de demo no sustituyen revisión de afirmaciones ni medios. |
| Sync App | App Android personal en desarrollo; explora datos Health Connect, paneles y análisis basados en reglas. Coaching con IA expresamente previsto para una fase posterior; stack Kotlin, Compose, Health Connect, Hilt y MVVM. | Copy actual ES/EN en `src/i18n/translations.ts`; `docs/media-review/README.md` describe la variante showcase y los datos ficticios. La revisión del 9-11-2026 anotó mezcla de idiomas y etiqueta “AI Insights” en las pantallas. | Código privado y sin enlace público; no se inspeccionó el repo en esta fase. Mantener la limitación entre análisis por reglas y coaching futuro. Capturas sintéticas locales requieren revisión y aprobación antes de publicarse; confirmar que no incluyen datos reales de salud ni contenido identificable. |
| Copiloto + Cerebro | Contexto profesional: consulta de casos documentados e historial para apoyar investigación de incidencias; espacio personal separado para conservar aprendizajes; una persona revisa y ejecuta acciones. Tecnologías mostradas: Cursor, Markdown y Redmine. | Solo copy actual ES/EN en `src/i18n/translations.ts` y catálogo. No se consultó el repositorio ni hay fuente pública aprobada en la documentación vigente. | `category: professional`, repositorio privado y sin medios. El roadmap exige revisión del propietario sobre redacción y autorización de publicación. Hasta entonces, no ampliar claims ni publicar detalles internos, arquitectura, procesos o información de trabajo. |
| AE Agent Harness | Biblioteca personal/marco documental en desarrollo para definir y evaluar especialistas de IA; compatibilidad práctica entre plataformas pendiente de comprobar. Tecnologías indicadas: Markdown y AI agents. | Copy actual ES/EN, catálogo y nota de medios en `src/i18n/translations.ts` y `docs/media-review/README.md`. Las tres imágenes son explícitamente ilustraciones conceptuales, no capturas. | Repositorio privado y sin enlace público. No se inspeccionó el repo en esta fase. Mantener estado y compatibilidad como pendiente de verificación. Las ilustraciones actuales están identificadas como conceptuales; cualquier nueva imagen/afirmación requiere revisión. |

## Decisiones para la fase siguiente

- La repetición estructural A1–A3 sigue reproducible en `src/components/ProjectStory.tsx`: se fuerzan tres funcionalidades y bloques estáticos con texto pendiente. El contenido detallado por caso se decide a partir de esta matriz; no se rellenan huecos para completar el diseño.
- BD Películas es el ejemplo más concreto para explicar una decisión técnica respaldada: una importación incremental no borra datos enriquecidos cuando el CSV trae campos vacíos. Su segunda etiqueta actual, “Una decisión del proyecto”, se puede nombrar por el comportamiento que explica.
- MatchVision y GameVision tienen README público suficientemente específico para que la fase editorial explore una cantidad menor de bloques. No afirmar que esas funciones se han probado en servicios reales basándose solo en README o capturas de prueba.
- Casa Húmedo se mantiene como concepto. El texto no debe describir reservas como servicio operativo.
- Sync debe conservar separados análisis por reglas, datos ficticios de la demo y coaching futuro.
- Copiloto + Cerebro queda excluido de reescrituras o ampliaciones de copy hasta la revisión del propietario indicada en el roadmap. La ausencia de acceso público no se suple con detalles de contexto profesional.
- No se encontró aprobación específica para publicar los medios incorporados localmente a GameVision, MatchVision, BD Películas, Casa Húmedo o Sync. La revisión de esos recursos y la decisión de publicación siguen pendientes, de acuerdo con `AGENTS.md`.

## Alcance de esta comprobación

El 13-11-2026 se confirmó desde GitHub que GameVision y MatchVision siguen
públicos, se leyeron sus README actuales y se inspeccionaron archivos relevantes
de código en clones temporales de solo lectura. Las demos de BD Películas y Casa
Húmedo no fueron accesibles desde la consulta web. No se ejecutaron proyectos
externos ni se inspeccionaron repositorios privados; tampoco se revisaron
derechos de imágenes de terceros ni se validó cada función dentro de las apps.
La matriz sirve para editar copy con cautela; no es aprobación de publicación ni
una verificación de funcionamiento integral.

## Nota de mantenimiento · 15 de noviembre de 2026

Evidencia histórica de consulta del 13, conservada por sus fuentes y límites.
No representa un nuevo examen de las apps o sus servicios. El catálogo actual
contiene las galerías integradas; los detalles inferiores son estáticos. La
integración posterior de medios no cierra por sí sola los permisos específicos
ni la revisión de datos personales. Pendientes vigentes solo en el roadmap.
