# Copy aprobado y evidencia de la revisión

Fecha: 17 de noviembre de 2026. Base: main@b9d5858. Trabajo local en `codex/copy-review-2026-11-17`, sin commit ni publicación.

Este registro sustituye las propuestas iniciales de la investigación. La conversación del propietario decide el alcance. El copy general y los resúmenes ES/EN viven en `src/i18n/translations.ts`; el relato extenso de fichas, en `src/i18n/case-story-translations.ts`, cargado con archivo/detalle. Tecnologías y bloques de proyectos están en `src/data/case-studies.ts`. No mantener aquí una segunda versión completa del diccionario.

## Decisiones aprobadas y aplicadas

| Área | Decisión |
|---|---|
| Presentación | Desarrollador de Software / Software Developer; segunda línea Full-stack · Desarrollo móvil |
| Introducción | Desarrollo de aplicaciones web/móviles desde interfaz hasta datos e integraciones; entender necesidades y facilitar el trabajo del usuario |
| Creators | PHP/Laravel, PDAs Android, lógica de negocio SQL Server, bases SQL Server/MySQL e integraciones Magento/Odoo; Slim de uso puntual, sin destacar |
| Modalidad Creators | Omitir beca en portfolio por petición expresa; no cambiar modalidad interna de EGO |
| MAS | Desarrollador frontend · Prácticas; Angular para kiosco, colaboración en contratos API y flujos con producto |
| Leasba | Desarrollador backend · Prácticas; Business Central/AL e integraciones puntuales Java confirmadas directamente |
| Hilton | 10/2018–01/2019, según persona y export de LinkedIn coincidentes |
| Pez Tomillo | Segundo de cocina / Sous chef, aprobado en cierre |
| Experiencia anterior | Mantener Antes del desarrollo; introducción Trabajé en cocina mientras estudiaba |
| Stack | Cuatro grupos; Compose/SwiftUI visibles, backend con MySQL y SQL Server; Git deja de figurar en Frontend; Claude Code, Cursor, MCP y Skills |
| Formación | Nombres de títulos completos; dos proyectos finales del máster; prácticas DAM con Business Central/AL y Java puntual |
| Certificaciones | Nombre de Elev8 según documentación; descripciones breves de contenido; cuatro credenciales; BIG sin nuevo enlace |
| Contacto | Invitación a comentar proyecto/oportunidad y botón Preparar correo / Prepare email; conservar explicación mailto y firma café/cariño |
| Metadatos | Rol coherente con hero en título localizado, HTML inicial, OG/Twitter y JSON-LD inicial en inglés |

Las cuatro tarjetas conservan descripciones cortas. En móvil su altura se adapta al contenido. Los dos puestos en prácticas tienen un espacio mayor alrededor del punto separador.

## Casos aprobados

| Caso | Contenido y límites |
|---|---|
| GameVision | Catálogo, biblioteca, diario/sesiones, estadísticas, recomendaciones explicadas, noticias y apartado social poco madurado. Origen TFM; no se atribuye una fecha de evolución no confirmada ni servicios activos verificados |
| MatchVision | Partidos por fecha, clasificaciones, equipos/jugadores, noticias, favorito y apariencia; SwiftUI/MVVM, URLSession, API-Football/NewsAPI y Firebase. Sin promesa de actualización continua |
| Sync | Métricas, tendencias, puntuación propia, reglas y resumen semanal. En desarrollo; datos demo y posibles ejemplos de fallback identificados; coaching IA futuro |
| BD Películas | Catálogo, gustos, comparativa de notas y recomendaciones; importación incremental, enriquecimiento selectivo y panel HTML estático generado con Python/SQLite. Importación fuera del navegador |
| Casa Húmedo | Concepto con propuesta gastronómica, carta, ubicación y reserva de demostración. Servicio contempla Supabase y fallback en memoria. Nota ilustrativa visible. Next.js sin versión; n8n retirado de tecnologías destacadas |
| Copiloto Incidencias | Contexto, métodos frente a pistas, comprobaciones y notas reutilizables. Cursor/Markdown; Redmine solo lectura y acciones humanas. No divulgar nuevos detalles internos |
| AE Agent Harness | Marco documental en desarrollo; VECTOR y ATLAS presentados como conceptos. Instrucciones, skills, contexto/memoria, versiones y evaluaciones iniciales parciales. Sin afirmar compatibilidad general ni exponer otros perfiles |

Se conserva catálogo, orden, diseño de fichas y galerías. Cada caso tiene una cantidad de bloques proporcional al contenido aprobado. No se añaden medios ni enlaces privados.

## Fuentes consultadas

Raíz EGO: `C:/Users/aleja/Desktop/Proyectos/ego-data/`.

- `data/persona.md`, `data/skills.md`, `data/proyectos.md`: hechos declarados y contexto técnico.
- `data/hechos.linkedin.yaml`: export del 20–21 de octubre de 2026, no consulta del perfil actual.
- `core/voz.md`, `core/narrativa.md`: voz y contexto; narrativa contiene borradores y contradicciones, no tiene prioridad sobre corrección directa.
- `data/verificaciones.md`: verificaciones históricas de credenciales, no comprobaciones nuevas de enlaces.
- Confirmaciones directas del propietario en esta conversación: uso limitado de Slim, SQL Server/MySQL, PDAs Android, Java puntual en Leasba y apartados sociales de GameVision, además de todas las aprobaciones editoriales.

### Código y documentación de proyectos

| Proyecto | Referencia consultada | Archivos relevantes |
|---|---|---|
| GameVisionTFM | master@f31771f | README, LibraryRepository.kt, RecommendationEngine.kt, ui/navigation/NavHost.kt y árbol |
| MatchVisionTFM | main@be2e451 | README, API/FootballAPI.swift, ViewModels/ProfileViewModel.swift, NewsViewModel.swift |
| sync-app | main@4cf0ace | README, data/repository/InsightRepository.kt y árbol |
| bd-peliculas | README remoto y clon local db-peliculas | src/motor.py leído; importación/proveedores descritos en README, no auditoría completa de esos módulos |
| heritage-web-design | main@7039547 | package.json, STATE.md, src/lib/reservation-service.ts |
| ae-agent-harness | Vector@93b956c y atlas@98ac4d7 | AGENT.md y evaluations.md de cada rama, árbol de skills; revisión de ramas remotas |
| Copiloto | EGO data/proyectos.md y data/skills.md | Contexto documentado y alcance público aprobado; no auditoría completa de implementación actual |

VECTOR tiene cinco skills; ATLAS cuatro. ATLAS registra pruebas iniciales con entradas ficticias; VECTOR mantiene conducta pendiente. El propietario eligió mostrar ambos como conceptos, sin cuantificar agentes operativos.

## EGO actualizado

Se modificaron localmente `data/persona.md`, `data/skills.md` y `data/proyectos.md` con alcance de Creators; persona y skills incorporan Java puntual de Leasba. Se preservaron cambios anteriores. No se editó el espejo generado de LinkedIn ni se publicaron cambios remotos.

## Límites y pendientes reales

- Esta revisión leyó documentación y código seleccionado. No ejecutó los proyectos externos ni acreditó servicios activos, diagnósticos, resultados comerciales o compatibilidad universal.
- Las fechas y títulos de credenciales proceden de material anterior; sigue pendiente comprobar sus destinos actuales y disponer de enlace válido de BIG.
- Los medios activos no se ampliaron. Sigue pendiente la revisión integral de procedencia/privacidad y de datos visibles antes de publicar.
- Las comprobaciones de UI del portfolio no sustituyen revisión con lector de pantalla ni pruebas completas de accesibilidad.
- No se ha autorizado ni realizado push, merge o despliegue. Las comprobaciones de producción siguen pendientes.

## Verificación del cierre

Verificación final: build/typecheck, 159 pruebas unitarias, 39 E2E Chromium y `perf:budget` correctos; lint 0 errores y 20 avisos de Fast Refresh, de los cuales 10 aparecen también en la copia auxiliar `.taste-skill/ci-review/`. JavaScript inicial 77,5 KB gzip (80 KB de límite), CSS 26,4 KB (30 KB). La geometría de 72 combinaciones se registra en `docs/CODEBASE-MAP.md`; no equivale a auditoría accesible completa. Plan: `docs/design/2026-11-17-copy-closeout.md`.
