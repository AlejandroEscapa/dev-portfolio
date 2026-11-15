# Roadmap de cierre del portfolio

**Actualización:** 14 de noviembre de 2026.
**Base:** main, commit 5ef1685, sincronizado con origin/main.
**Estado:** documento consolidado pendiente de ejecución; escribir el plan no implementa sus propuestas.

Este es el único roadmap de ejecución hasta terminar la web. Integra la [auditoría del 11 de noviembre](2026-11-11-auditoria-anti-slop.md), la revisión del 14 y las [alternativas de experiencia](../superpowers/specs/2026-11-14-experiencia-proximo-nivel.md). Conserva su ruta original para no romper enlaces. El [mapa del código](../CODEBASE-MAP.md) registra arquitectura e historia; no mantiene otro backlog.

## Objetivo y criterio de diseño

Portfolio en modo Experience: proyectos y trayectoria llevan el peso; la interfaz permite comprenderlos, recorrerlos y evaluar el trabajo. Mantener la identidad editorial, la paleta, el retrato y el fondo aurora como base. La mejora principal es contenido específico y jerarquía; efectos nuevos requieren una función concreta.

La web estará terminada cuando el contenido esté revisado, los recorridos funcionen, el diseño se haya comprobado en tamaños e idiomas relevantes y se haya identificado el commit realmente publicado. Las mejoras opcionales no deben prolongar indefinidamente el cierre.

## Estado comprobado y límites

- El 14 de noviembre main recibió los 26 commits de redesign y 5ef1685 con 51 archivos: imágenes, vídeos, galerías, tarjetas, textos y documentación pendientes.
- Solo queda main como rama local y remota. La etiqueta local archive/next-level-fase-2 conserva commits de una línea antigua. La carpeta anterior de estructura permanece en HEAD sin rama y con cambios locales: no es la copia vigente.
- En 5ef1685 pasaron build con typecheck y 144 pruebas en 38 archivos. Se actualizó la expectativa antigua de tres imágenes de Sync a siete.
- Eso no certifica accesibilidad, rendimiento, navegación e2e ni publicación. No se ha confirmado que Vercel sirva ese commit.
- La revisión del 14 inspeccionó fuente y contenido accesible de la portada local. No comprobó visualmente cada ruta/tamaño/idioma. La evidencia visual del 11 es histórica y parcial.
- La consola local avisó de fetchPriority en React 18; también existen avisos de configuración de Vite. Investigar su efecto antes de modificar dependencias.
- Galerías activas: GameVision 5, MatchVision 5, BD Películas 5, Casa Húmedo 7 y Sync 7. Casa contiene dos vídeos sin audio.
- Los detalles inferiores de proyecto ya son estáticos y abiertos. El propietario pidió que no pudieran contraerse.
- La portada agrupa móvil, personales y Ecosistema IA. El mosaico antiguo de cinco deja de ser una restricción del nuevo diseño.

## Reconciliación de la auditoría A1–A12

| Hallazgo | Estado actual | Cierre previsto |
| --- | --- | --- |
| A1: tres funciones obligatorias | Pendiente; ProjectStory conserva [1,2,3]. | Fase 1: cantidad según contenido. |
| A2: repetición de resumen/tecnologías | Pendiente en varios casos. | Fase 1: decisiones o comportamientos propios. |
| A3: contenido pendiente público | Parcial: ya no es desplegable, pero persiste el texto de pendiente. | Fase 1: completar u omitir bloque. |
| A4: hero repetitivo | Pendiente de edición. | Fase 2. |
| A5: contacto y firma genéricos | Pendiente de preferencia personal. | Fase 2. |
| A6: relato de trayectoria | Pendiente de voz y jerarquía. | Fases 2 y 3. |
| A7: decoración | Parcial: experiencia ya no tiene fotos borrosas. Revalidar resto. | Fase 5 sobre medios actuales. |
| A8: herramientas ocultas | Pendiente; todos los grupos empiezan cerrados. | Fase 4. |
| A9: jerarquía por posición | Replanteado tras cambiar disposición y medios. | Fase 5; no restaurar el mosaico anterior. |
| A10: aire acumulado | Revalidar: intro e indicador de scroll cambiaron. | Fase 6. |
| A11: títulos y tono | Parcial: Ecosistema IA es preferencia expresa y se conserva. Otros títulos por revisar. | Fases 1 y 2. |
| A12: valores locales | Pendiente de inventario. | Fase 6: consolidar repeticiones reales. |

## Reglas comunes y decisiones ya tomadas

### Orden de ejecución acordado

Primero se implementan los cambios estructurales y de diseño; después se revisan
los textos sobre la web resultante. Se conservan los identificadores de fase
para mantener sus referencias, con este orden de ejecución:
**0 → 1 → 3 → 4 → 5 → 6 → 2 → 7 → 8**.

Durante el diseño se trabaja con contenido real existente y solo se ajustan
los textos imprescindibles para entender controles o nuevos bloques. Los hechos,
permisos y estados dudosos se resuelven cuando afecten a una implementación;
la revisión editorial completa se realiza en la fase 2, al final.

- Comprobar main y cambios locales antes de cada fase; conservar trabajo previo. No volver a usar instrucciones de ramas eliminadas.
- Mantener siete casos aprobados y ES/EN completos. Un proyecto nuevo requiere decisión separada.
- No inventar resultados, métricas, cargos, fechas ni hechos para completar una composición.
- Separar implementado, demo con datos ficticios, concepto, previsto y por comprobar. Leer un repositorio privado no autoriza publicar detalles.
- Mantener navegación contextual, entrada directa, foco, textos alternativos y movimiento reducido.
- Partir de medios y encuadres aprobados; no aplicar zoom global ni recortes automáticos para rellenar todas las cajas.
- Mantener relato inferior estático; no reintroducir acordeones en las fichas.
- Mantener Ecosistema IA salvo nueva decisión. La variante de experiencia sigue pendiente; su acordeón actual no obliga al diseño futuro.
- Editar tokens fuente bajo src/styles/tokens y regenerar artefactos. Reutilizar componentes y evitar dependencias innecesarias.
- La autorización de integración/publicación de 5ef1685 ya se ejecutó; no equivale a permiso indefinido para futuras publicaciones.
- El propietario revisa nuevos hechos personales y decisiones sustanciales de voz/diseño; los detalles menores se resuelven dentro de la dirección aprobada.

## Fase 0 · Evidencia, contexto y publicación

**Prioridad alta. Dependencias:** ninguna. **Estado:** pendiente.
**Entregable:** matriz interna por caso con afirmación, fuente concreta, estado funcional, confianza y condición de publicación.

1. Inventariar README, código relevante, demos y medios de los siete casos. Una captura o un README no acreditan por sí solos un flujo completo.
2. Contrastar GameVision/MatchVision; registrar qué se ha ejecutado realmente y qué se conoce solo por documentación.
3. Revisar BD Películas: importaciones, enriquecimiento, recomendaciones y alcance de su demo.
4. Mantener Casa Húmedo como concepto; diferenciar propuesta de reserva y servicio operativo.
5. Mantener en Sync la diferencia entre análisis por reglas, demo visual y coaching con IA previsto.
6. Precisar lo que hace hoy Copiloto + Cerebro y el alcance profesional publicable.
7. Mantener AE Agent Harness como marco documental en desarrollo; no afirmar portabilidad práctica sin comprobación.
8. PRODUCT.md ya remite a la aprobación pública registrada el 5 de noviembre; la contradicción genérica se corrigió documentalmente. Completar en docs/content/CONTENT.md las dudas específicas, incluida la procedencia de Hilton Foods, antes de ampliar hechos.
9. Revisar datos personales en capturas, incluido el perfil de MatchVision; acordar cualquier sustitución necesaria.
10. Verificar repositorios, demos y credenciales. Registrar destinos inaccesibles sin asumir que son inválidos.

**Archivos:** PRODUCT.md, case-studies.ts, translations.ts, docs/content/CONTENT.md. Esta última referencia consolida las fuentes y restricciones de los borradores anteriores.
**Cierre:** cada afirmación retenida o ampliada tiene fuente y alcance; dudas y permisos concretos documentados; sin rellenar vacíos por inferencia.

## Fase 1 · Fichas específicas de proyecto

**Prioridad alta. Dependencias:** fase 0 para afirmaciones afectadas. **Estado:** pendiente.
**Entregable:** siete fichas con contenido proporcional y sin relleno.

1. Permitir listas variables de funcionalidades y detalles en el modelo mínimo del catálogo.
2. Retirar la excepción por ID que decide cuántos detalles mostrar. El contenido define la cantidad.
3. Completar con evidencia u omitir el bloque público de documentación pendiente.
4. Mantener todos los detalles visibles y estáticos.
5. Separar resumen, funcionalidades y explicación técnica. El bloque inferior debe aportar algo nuevo.
6. Proponer una o dos decisiones documentadas cuando existan. BD Películas puede explicar cómo conserva enriquecimiento al importar; no extrapolar decisiones ficticias a otros casos.
7. Sustituir títulos vagos por el tema real. Evitar repetir Tecnologías y la nota de estado arriba y abajo.
8. No dejar encabezados o huecos sin contenido en fichas breves. Mantener notas honestas de demo/concepto/desarrollo.
9. Revisar el texto completo ES/EN antes de publicar afirmaciones nuevas.

**Archivos:** ProjectStory.tsx, case-studies.ts, translations.ts, index.css y comprobaciones existentes.
**Verificación:** ficha corta/larga, bloques variables, traducciones, encabezados y lectura móvil.
**Cierre:** cada apartado aporta información propia verificable; no quedan placeholders públicos ni cantidad forzada.

## Fase 2 · Relato profesional y copy ES/EN

**Prioridad alta. Dependencias:** fases estructurales y visuales 1, 3, 4, 5 y 6 terminadas; fuentes necesarias de fase 0 disponibles. Ejecutar después de fase 6 y antes de fase 7. **Estado:** pendiente.
**Entregable:** propuesta completa de textos de portada, experiencia y cierre.

1. Revisar hero como unidad: rol, áreas, párrafo y CTA. Reducir la enumeración duplicada.
2. Conectar móvil, web, sistemas e integraciones con ejemplos visibles. Decidir si ese equilibrio sigue siendo el posicionamiento profesional buscado.
3. Revisar la transición De trabajar con personas a construir software; no implicar que el software no requiere trabajar con personas.
4. Mantener Ecosistema IA. Revisar Herramientas en las que trabajo y títulos de fichas poco específicos.
5. Revisar contacto y firma café/cariño con el propietario; conservarla si es una elección personal deliberada.
6. Explicar correctamente mailto; resolver la discrepancia histórica de su prueba según comportamiento y texto aprobados.
7. Redactar EN de forma natural y equivalente en hechos, no como traducción mecánica.
8. Hacer la revisión completa sobre la web implementada: hero, títulos de sección,
   experiencia, stack, tarjetas, siete fichas, notas de estado, contacto y footer.
   Quitar repeticiones, textos provisionales y fórmulas genéricas; mantener nombres
   oficiales y las preferencias expresas del propietario.
9. Comprobar que los textos finales encajan en ambas versiones: saltos de línea,
   longitud de botones, alturas, márgenes y lectura móvil. Ajustar el reflujo local
   que produzca el copy sin reabrir el diseño completo.

**Archivos:** translations.ts, Index.tsx, experiencia y footer según su ubicación.
**Cierre:** texto revisado, sin promesas nuevas ni repeticiones; CTA coherentes con la acción real.

## Fase 3 · Trayectoria con jerarquía

**Prioridad alta. Dependencias:** fase 0 para los hechos necesarios. Usar el contenido real actual; la edición definitiva del relato se hace después en fase 2. **Estado:** decisión pendiente.
**Entregable:** propuesta de escritorio y móvil integrada en la portada y posterior implementación de la elegida.

Se conservan cuatro alternativas en el [brainstorm de experiencia](../superpowers/specs/2026-11-14-experiencia-proximo-nivel.md): dos capítulos, cronología única ponderada, lista de desarrollo más nota previa y acordeón jerarquizado.

**Recomendación:** tres puestos de software visibles, fechas en eje estrecho y contenido amplio; experiencia previa compacta después. Creators Co. puede recibir más espacio si aporta información adicional real.

**Decidir:** peso de Creators; transición explícita o implícita; una fila por empleador previo o agrupación; vigencia de fechas; utilidad real de Ver experiencia completa; orden cronológico. La experiencia previa contiene cuatro empleadores: UDON, PEZ TOMILLO SL, Alsea e Hilton Foods.

**Trabajo:** conservar la brevedad de las entradas, evitar duplicación con Formación/Proyectos, retirar modos redundantes si muestran el mismo contenido y usar eje/filetes solo cuando ayuden a leer. No crear una página adicional para siete entradas sin necesidad.

**Archivos:** Experience.tsx, index.css, translations.ts y pruebas de experiencia.
**Verificación:** comparación de puestos sin abrir controles, lectura móvil, fechas, idiomas y teclado si queda interacción.
**Cierre:** desarrollo se reconoce primero; experiencia anterior sigue identificable con menor peso visual.

## Fase 4 · Stack esencial visible

**Prioridad media. Dependencias:** inventario de tecnologías existente y verificado. La revisión definitiva de títulos y descripciones se hace después en fase 2. **Estado:** pendiente.
**Entregable:** herramientas comprensibles antes de interactuar.

- Comparar selección siempre visible frente a tarjetas que anticipen tecnologías, dentro de la composición real.
- Mantener inventario verificado; no añadir porcentajes de dominio.
- Revisar ratón, tacto, teclado, apertura, foco y desplazamiento automático.
- Revisar paneles estrechos y categorías fuera del viewport a 320 px.
- Mantener aria-expanded/controls y movimiento reducido cuando haya expansión. Si una presentación estática basta, retirar complejidad.

**Archivos:** Tools.tsx, index.css, translations.ts y comprobaciones existentes.
**Cierre:** stack principal reconocible sin exploración obligatoria; inventario completo accesible.

## Fase 5 · Selección de proyectos, medios e identidad

**Prioridad media. Dependencias:** fases 0–1 y decisión sobre destacados. **Estado:** pendiente.
**Entregable:** portada con intención editorial y galerías legibles.

1. Decidir si los siete casos mantienen peso equivalente o se destacan dos/tres. GameVision, BD Películas y un caso de sistemas/integraciones son candidatos según evidencia publicable, no selección aprobada.
2. Mantener grupos actuales salvo nueva decisión. Conservar orden lógico de lectura y teclado al cambiar pesos.
3. Revisar portada, archivo, detalles y grupos incompletos. No recuperar automáticamente el mosaico antiguo.
4. Evaluar retrato, aurora, ilustraciones y medios reales por función; proponer simplificación donde compitan con contenido.
5. Conservar logos completos cuando sean portadas elegidas. Evaluar capturas complementarias sin sustituir medios automáticamente.
6. Ajustar por imagen y contexto con el mecanismo selectivo existente. Evitar zoom general y relleno obligatorio.
7. Considerar pies de galería solo si explican el contenido.
8. Vídeos de TFM opcionales: revisar originales completos, seleccionar fragmentos, póster y coste de carga. No bloquean cierre si las capturas bastan.
9. Verificar controles, foco, vídeo sin audio, duplicados y datos sensibles.

**Archivos:** Index.tsx, ProjectsArchive.tsx, ProjectMedia.tsx, ProjectGallery.tsx, catálogo, CSS y medios autorizados.
**Cierre:** cada medio tiene propósito/encuadre legible; jerarquía justificada por contenido; navegación preservada.

## Fase 6 · Ritmo, formación y calidad visual

**Prioridad media. Dependencias:** estructura, medios y composición estables. Usar textos reales; comprobar de nuevo su reflujo al terminar la fase 2. **Estado:** pendiente.
**Entregable:** recorrido coherente entre portada, archivo y detalle.

1. Medir propietarios de márgenes/padding antes de corregir acumulaciones.
2. Conservar la intención de primer viewport de detalle con indicador visible. En pantallas bajas o contenido largo, permitir crecimiento sin recortar controles.
3. Revisar títulos largos, idiomas, longitud de línea, galerías y footer.
4. Revisar Formación y bento 2×2: contraste, logos, descripciones, fechas y enlaces.
5. Definir presentación de BIG School sin credencial enlazada para no sugerir una acción operativa.
6. Consolidar escalas repetidas en tokens; mantener valores singulares cuando tienen una razón real.
7. Revisar fetchPriority y avisos de Vite según impacto; no iniciar migraciones por rutina.
8. Revisar recursos/componentes heredados sin consumidores comprobando referencias dinámicas, scripts y pruebas antes de eliminar.

**Archivos:** index.css, Education.tsx, ProjectCase.tsx, tokens y documentación visual.
**Cierre:** reglas compartidas claras, sin recortes ni saltos; estados y enlaces comprensibles.

## Fase 7 · Verificación integral

**Obligatoria para cerrar. Dependencias:** fases anteriores ejecutadas o descartadas con motivo. **Estado:** pendiente.

| Área | Evidencia requerida |
| --- | --- |
| Rutas | Portada, archivo y filtros, siete casos y 404; entrada directa y retorno desde cada origen. |
| Idiomas | ES/EN, persistencia, lang, metadatos y ausencia de claves sin traducir. |
| Responsive | 320, 390, 768, 1440 y ancho grande; escritorio de poca altura; títulos largos, controles, galerías y footer. |
| Accesibilidad | Teclado, foco, orden, skip link, nombres de controles, contraste, zoom de texto y movimiento reducido; lector de pantalla si disponible. |
| Medios | Dimensiones, encuadres, carga, pósteres, vídeo silencioso, controles, fallbacks y alt. |
| Contenido | Fuentes, estados honestos, datos personales revisados y ausencia de relleno pendiente. |
| Enlaces | Repositorios, demos, credenciales, mailto y redes; registrar fecha/destinos inaccesibles. |
| Rendimiento | Presupuesto y medición sobre build con condiciones registradas; separar laboratorio y datos reales. |
| SEO | Título, descripción, canonical, OG, JSON-LD y HTML por ruta coherentes con lo servido. |
| Publicación | CI, commit desplegado, rutas directas y recursos en dominio público. |

**Comandos:** build/typecheck, pruebas relevantes, lint, tokens:test, test:e2e, perf:budget y diff --check según package.json. Repetir cuando cambios o fallos lo justifiquen. No añadir pruebas que solo repitan la implementación.

Revalidar el fallo histórico e2e del contacto y el presupuesto JS: las 144 pruebas unitarias no los cierran. El build de 5ef1685 informó 84,77 kB gzip de JS; contrastar con límite/método del script antes de afirmar cumplimiento.

**Cierre:** resultados por commit y evidencia visual actual; defectos restantes descritos; ningún fallo crítico abierto de navegación, lectura, privacidad o accesibilidad. Los límites de medición permanecen explícitos.

## Fase 8 · Publicación y entrega

**Dependencias:** fase 7 y decisiones cerradas. **Estado:** pendiente.

- Presentar versión final y alcance de publicación; respetar autorizaciones existentes y pedir las necesarias solo para acciones nuevas.
- Publicar commit acordado y verificar despliegue servido, no únicamente push.
- Actualizar README, PRODUCT, mapa y documentación de diseño con decisiones implementadas.
- Entregar inventario de medios activos/fuentes y guía breve para editar casos, galerías, credenciales y textos.
- Archivar documentos sustituidos con enlaces al vigente; evitar backlogs incompatibles.
- Separar mantenimiento futuro de requisitos de cierre.

**Cierre global:** commit publicado identificado, contenido revisado, matriz completada y documentación suficiente para continuar sin depender del chat.

## Decisiones del propietario y momento límite

| Decisión | Antes de | Propuesta inicial |
| --- | --- | --- |
| Foco profesional y voz | Fase 2 | Software con ejemplos de móvil, web e integraciones. |
| Alcance profesional publicable/datos de capturas | Ampliar contenido | Solo información verificable y permitida. |
| Variante de experiencia | Implementar fase 3 | Dos capítulos; desarrollo visible y trayectoria previa compacta. |
| Peso de Creators y transición | Cerrar prototipo | Espacio adicional solo si aporta contenido. |
| Destacados | Cambiar pesos en fase 5 | Madurez y evidencia; archivo completo accesible. |
| Firma y contacto | Aprobar copy | Preferencia personal explícita. |
| Vídeos TFM | Fase 5 | Opcionales, no bloqueo del cierre. |

## Seguimiento

| Fase | Estado | Evidencia de cierre |
| --- | --- | --- |
| Integración y medios pendientes | Completada | 5ef1685; build y 144 pruebas. Despliegue servido sin confirmar. |
| 0 · Evidencia/contexto | Pendiente | — |
| 1 · Fichas | Pendiente | — |
| 2 · Relato/copy | Pendiente; ejecutar después de fase 6 | Revisión editorial completa al final de la implementación. |
| 3 · Experiencia | Decisión pendiente | Alternativas documentadas. |
| 4 · Herramientas | Pendiente | — |
| 5 · Proyectos/medios | Pendiente | Ajustes actuales son base, no revisión integral. |
| 6 · Coherencia visual | Pendiente | — |
| 7 · Verificación | Pendiente | — |
| 8 · Publicación/entrega | Pendiente | — |

Al ejecutar cada fase, registrar fecha, commit, decisión y evidencia. Registrar también tareas descartadas y motivo; no mantenerlas como pendientes perpetuos.

La [matriz de evidencia local](2026-11-13-matriz-evidencia-casos.md) del 13 de noviembre documenta la fase 0 y mantiene pendientes las dudas sobre Copiloto + Cerebro y la aprobación de medios. Contrastar con los cambios posteriores antes de darla por cerrada.
