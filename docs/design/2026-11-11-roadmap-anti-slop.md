# Roadmap de cierre del portfolio

Actualizado el 17 de noviembre de 2026. Único backlog activo. Esta revisión parte
de `main@b9d5858` en la rama local `codex/copy-review-2026-11-17`; contiene copy
aprobado sin commit. El estado describe el checkout local; no acredita publicación.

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
- Hilton: periodo corregido a 10/2018–01/2019 según EGO y export coincidentes; sin ampliación del relato.
- Revisar privacidad y permisos concretos de medios, especialmente perfil de
  MatchVision, datos de salud ficticios y carteles de terceros de BD Películas.
- Verificar repositorios, demos y credenciales; registrar fecha y limitaciones.

Cierre: afirmaciones con fuente, alcance real y permisos documentados. No ampliar
contenido para completar simetrías visuales.

## 1 · Fichas específicas — contenido aplicado, verificación de ejecución pendiente

- ProjectStory usa listas de entradas por caso y omite grupos vacíos. La revisión editorial del 17-11 amplió las fichas con funciones y detalles verificados en las fuentes consultadas y aprobados por el propietario; véase el [registro](../content/2026-11-17-investigacion-copy.md).
- Completar con evidencia u omitir textos de documentación pendiente.
- Evitar repetición entre resumen, archivo comparativo, tecnologías y relato.
- Cada bloque inferior aporta comportamiento o decisión técnica documentada;
  no fabricar retos, resultados ni secciones vacías. Mantenerlo abierto y estático.
- Revisar títulos específicos y ES/EN; conservar notas de concepto/demo/desarrollo.

Cierre: fichas cortas y largas proporcionales, sin placeholders ni relleno.

## 2 · Copy completo ES/EN — aplicado localmente el 17-11

Revisión conjunta completada de presentación, roles, experiencia, stack, formación, certificaciones, siete casos y contacto. Metadatos alineados con Software Developer / Desarrollador de Software. [Decisiones y fuentes](../content/2026-11-17-investigacion-copy.md).

Conservar «Antes del desarrollo», firma café/cariño y formato actual. Creators sin modalidad en salida pública por petición expresa; Java puntual en Leasba; Pez segundo de cocina; Hilton corregido. Casa es concepto con nota visible y sin n8n destacado; Sync mantiene demo/reglas y coaching futuro; Harness muestra VECTOR/ATLAS como conceptos.

Las comprobaciones locales de ajuste y comportamiento no cierran los permisos de medios, destinos de credenciales ni producción. No quedan propuestas alternativas de copy pendientes de elegir.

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

Revisión local del 17-11: 72 combinaciones de las nueve rutas, dos idiomas y
320/390/768/1440 px, con movimiento reducido; sin overflow horizontal ni texto
recortado en las tarjetas abiertas medidas. La hoja de cierre registra capturas y
límites. No reemplaza las comprobaciones de teclado, zoom, lector de pantalla,
contraste, medios o privacidad pendientes en esta sección.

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

La lectura de esta tabla y la lista anterior es histórica (15-11). El cierre del
17-11 resolvió el presupuesto y repitió build, unitarias y E2E; cubrió las nueve
rutas, ambos idiomas y cuatro anchos para geometría. Siguen pendientes partes de
la auditoría integral: teclado/foco más allá de la suite, contraste, zoom, lector
de pantalla, privacidad/procedencia de medios, credenciales, enlaces y producción.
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

### Fichas proporcionales — contenido aplicado el 17 de noviembre

ProjectStory conserva entradas variables por caso, omite secciones vacías y ahora
muestra funciones/detalles ampliados con las fuentes y límites anotados en el
[registro editorial](../content/2026-11-17-investigacion-copy.md). `perf:budget`
carga estos textos con las rutas lazy de archivo y detalle; prueba de idioma
cubre los titulares usados en las siete filas.

## Cierre editorial local · 17 de noviembre de 2026

Plan de cierre: [2026-11-17-copy-closeout.md](2026-11-17-copy-closeout.md). Base b9d5858; rama codex/copy-review-2026-11-17; cambios sin commit ni publicación.

Build/typecheck correctos; 159 unitarias en 41 archivos; 39 E2E Chromium. Lint: 0 errores/20 avisos, 10 en copia auxiliar ci-review. `perf:budget` pasa: JS inicial 77,5 KB gzip / 80 KB y CSS 26,4 KB / 30 KB. Las traducciones largas se comparten entre el archivo y las fichas sin incluirse en el JS inicial.

Geometría medida en 72 combinaciones (9 rutas × 2 idiomas × 4 anchos: 320/390/768/1440), sin overflow horizontal ni recorte de las cuatro tarjetas de stack abiertas. Hojas de capturas revisadas. Cobertura funcional incluye rutas, historial, filtros, foco y movimiento reducido de la suite; no constituye auditoría WCAG o lector de pantalla. Medios, credenciales y despliegue siguen con los límites del registro editorial.
