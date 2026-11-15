# Roadmap de cierre del portfolio

Actualizado el 15 de noviembre de 2026. Único backlog activo. Base inspeccionada:
`main`, `e79169c`, con ocho archivos de código modificados antes de esta revisión.
El estado describe el checkout local; no acredita publicación ni aprobación de contenido.

## Implementado y retirado del backlog

- Rediseño editorial integrado en `5ef1685`.
- `e868504`: portada única con filtros de plataforma en URL, acceso directo a fichas,
  archivo comparativo por grupos con dos aspectos y hasta tres tecnologías;
  relato inferior estático, contacto mediante formulario que prepara mailto,
  escala tipográfica semántica y certificaciones 2×2.
- `a6a2dfb`: dos capítulos de experiencia, desarrollo destacado y trayectoria
  anterior compacta; nombres de empresas revisados.
- `e79169c`: ajustes de galerías y copy.
- Checkout local actual: ambos capítulos de experiencia abiertos al entrar y
  plegables de forma independiente; no hay modo de cronología alternativo.
- Stack: dos tecnologías anticipadas por grupo antes de abrirlo. La accesibilidad
  del inventario completo y su comportamiento móvil requieren comprobación final.

Se eliminan el handoff de portátil obsoleto, las dos propuestas de experiencia,
la especificación de flujo de proyectos ya implementada y la auditoría histórica.
Sus decisiones vigentes están en DESIGN.md y CODEBASE-MAP.md; los asuntos no
cerrados se conservan debajo. La historia completa sigue en Git.

## 0 · Evidencia y permisos — pendiente

Usar [CONTENT.md](../content/CONTENT.md) y la
[matriz de evidencia](2026-11-13-matriz-evidencia-casos.md).

- Contrastar funcionalidades de los siete casos sin confundir README, código,
  demo y ejecución real. GameVision/MatchVision no tienen servicios reales
  verificados en esta revisión; BD Películas y Casa requieren revisar sus demos.
- Conservar Casa como concepto, Sync como desarrollo con análisis por reglas y
  coaching futuro, AE Agent Harness como marco documental en desarrollo.
- Documentar fuente y alcance profesional autorizado de Copiloto + Cerebro.
- Resolver procedencia de Hilton Foods antes de ampliar el relato.
- Revisar privacidad y permisos concretos de medios, especialmente perfil de
  MatchVision, datos de salud ficticios y carteles de terceros de BD Películas.
- Verificar repositorios, demos y credenciales; registrar fecha y limitaciones.

Cierre: afirmaciones con fuente, alcance real y permisos documentados. No ampliar
contenido para completar simetrías visuales.

## 1 · Fichas específicas — pendiente

- Implementado el 16-11: ProjectStory usa listas de entradas por caso y omite grupos vacíos; conserva el contenido actual. La ampliación editorial queda pendiente de aportaciones del propietario.
- Completar con evidencia u omitir textos de documentación pendiente.
- Evitar repetición entre resumen, archivo comparativo, tecnologías y relato.
- Cada bloque inferior aporta comportamiento o decisión técnica documentada;
  no fabricar retos, resultados ni secciones vacías. Mantenerlo abierto y estático.
- Revisar títulos específicos y ES/EN; conservar notas de concepto/demo/desarrollo.

Cierre: fichas cortas y largas proporcionales, sin placeholders ni relleno.

## 2 · Copy completo ES/EN — pendiente, después del pulido visual

Revisar hero, introducciones, herramientas, experiencia, formación, siete casos,
contacto y footer sobre la implementación. El hero y contacto ya tienen cambios
parciales; no equivalen a revisión editorial completa. Mantener Ecosistema IA y
nombres oficiales. Revisar la transición profesional sin sugerir que desarrollar
software no implica trabajar con personas. Confirmar preferencia por la firma de
café/cariño. El formulario abre el cliente de correo con un borrador, no envía.

Cierre: hechos equivalentes en ambos idiomas, sin repeticiones ni promesas nuevas;
comprobar longitud, saltos, botones y reflujo después de editar.

## 3–6 · Revisión visual restante — parcial

La jerarquía de experiencia, flujo de proyectos, anticipación del stack y escala
compartida están implementados. No reabrir alternativas antiguas como requisitos.

- Validar ambos capítulos abiertos, comparación de puestos, foco y teclado.
- Comprobar stack a 320 px: acceso táctil/teclado, desplazamiento y paneles.
- Mantener siete casos visibles con filtros; archivo por grupos y orden de
  catálogo/teclado. No introducir destacados sin una decisión nueva.
- Validar geometría compartida de filas en ES/EN y al filtrar, sin recortar textos
  ni imponer altura que impida zoom. Portada descubre; archivo compara; ficha amplía.
- Revisar cada encuadre, logos, controles y galería según contexto. Vídeos TFM
  adicionales son opcionales y requieren revisión; no bloquean cierre.
- Revisar ritmo, títulos largos, primer viewport de detalle, pantallas bajas,
  formación y credenciales; BIG School no tiene enlace activo.
- Conservar tokens como autoridad y comprobar consumidores antes de retirar
  componentes heredados. No migrar dependencias por avisos sin valorar impacto.

## 7 · Verificación integral — pendiente

Comprobación del checkout local realizada el 15 de noviembre de 2026:

| Comprobación | Resultado |
| --- | --- |
| build y typecheck | Correctos; 99 tokens generados. |
| npm test | 145 pruebas en 39 archivos correctas; incluye pruebas de tokens. |
| lint | Sin errores, 10 avisos de Fast Refresh (uno en plantilla de skill). |
| perf:budget | Falla JS: 88.760 B gzip frente a 81.920 B; CSS 26,0 KiB dentro de 30 KiB. |
| test:e2e | 16-11-2026: Chromium instalado, 34 pruebas aprobadas tras actualizar expectativas del rediseño. |

Los avisos de Vite sobre __dirname/configLoader y recomendación de plugin React
siguen presentes. La prueba del fallback WebGL emite el error simulado esperado.

Para cerrar: resolver el presupuesto y volver a ejecutar las pruebas pertinentes
tras cambios futuros. Revisar rutas, siete casos y 404, filtros,
entrada directa, recarga, historial y retorno contextual; ES/EN y metadatos;
320/390/768/1440 px y escritorio bajo; teclado/foco, contraste, zoom y movimiento
reducido; medios, enlaces, privacidad y lector de pantalla si está disponible.
Registrar las condiciones de rendimiento y separar laboratorio de datos reales.
No dar por verificada toda la matriz porque pasen las pruebas automatizadas.

## 8 · Publicación y entrega — pendiente

Identificar commit acordado, ejecutar CI y comprobar el despliegue realmente
servido y sus rutas/recursos. La autorización histórica de `5ef1685` ya se ejecutó;
esta revisión documental y el mapa no autorizan otra publicación.

Mantener documentación y fuentes al día, y entregar instrucciones de edición.
No confundir commit local, push y despliegue. Las comprobaciones de producción,
permisos de nuevos medios y revisión final de contenido siguen abiertas.

## Auditoría de reanudación · 16 de noviembre de 2026

Consulta de Graphify sobre fichas y evidencia: el grafo es orientativo y mantiene las limitaciones descritas en el mapa. La fuente de verdad sigue siendo el código y la evidencia original. Los repositorios públicos de GameVision y MatchVision siguen accesibles; esto no verifica su ejecución ni autoriza medios nuevos.

Comprobación local: build correcto; 145 pruebas unitarias y 34 E2E Chromium correctas; lint sin errores y con 10 avisos. El presupuesto JS sigue fuera: 88.760 B gzip frente a 81.920 B. CSS: 26,0 KiB frente a 30 KiB. No se ha probado el despliegue.

Inspección visual del build de producción en portada EN a 1440, 768 y 390 px: el inspector señala cinco categorías de fallo y ocho avisos. La aurora y la paleta responden a decisiones explícitas del proyecto, por lo que no se eliminarán mecánicamente para satisfacer reglas genéricas. El aviso de título nominal no reconoce el subtítulo visible «Software Engineer». La inspección no sustituye la matriz visual de rutas, idiomas y accesibilidad del apartado 7.

Lectura de las capturas: la identidad y las acciones se reconocen; el catálogo ocupa una sucesión muy larga de filas en móvil, el stack muestra parcialmente la siguiente tarjeta y requiere comprobar que el desplazamiento sea descubrible y usable, y el texto secundario y las fechas se perciben pequeños en algunas zonas. Revisar estos puntos con interacción y tamaños reales antes de cambiar la composición. El inspector detecta cuatro bloques por debajo de 13 px; identificar cuáles son y medir contraste antes de corregir. No se ha auditado aún cada ficha ni el modo español visualmente.

### Siguiente bloque propuesto: fichas proporcionales

Objetivo: conservar el relato abierto y su diseño actual, pero hacer que cada caso muestre solo los bloques respaldados por contenido, sin una cantidad fija ni condiciones por ID. Omitir secciones vacías y textos de documentación pendiente; mantener equivalencia ES/EN y no ampliar afirmaciones sin fuente.

Alternativas consideradas: mantener cantidades fijas (simple, pero conserva relleno); definir cantidades por ID (mejora puntual, pero mantiene excepciones); modelar entradas por contenido (recomendado: permite longitudes reales y evita secciones vacías). Verificar con pruebas de cantidades distintas y ambos idiomas, además de build y recorridos relevantes. La revisión de fuentes y permisos continúa antes de publicar; no requiere inventar contenido para completar las fichas.
