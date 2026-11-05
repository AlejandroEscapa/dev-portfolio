# Ejecución — plan 2026-11-05-ego-v2-pulido

Spec y plan: `specs/2026-11-05-ego-v2-pulido.md` y `plans/2026-11-05-ego-v2-pulido.md`.
Rama: redesign/ego-v2. Ejecución local autorizada por el propietario.

## Decisiones durante ejecución

- Ruling: continuar en la rama de rediseño existente con cambios locales previos;
  no trasladar ni limpiar herramientas/configuración del propietario.
- Ruling: la aprobación de información publicada sustituye las antiguas exclusiones
  de nombres de empleadores, autoría y detalles de proyectos; no amplía permisos para medios.
- Ruling: experiencia en seis etapas de orden cronológico inverso, destacando desarrollo
  mediante superficies de color; dos entradas de formación aparte. Sin datos privados nuevos.
- Ruling: ilustraciones compartidas en tarjetas y fichas, sin poblar media con recursos
  no entregados. Preparado soporte de imagen/vídeo, recuperación de error y poster en enlaces.
- Ruling: restaurar la posición guardada antes que el hash al volver con el historial;
  un hash nuevo sigue llevando a su sección. Esto conserva el desplazamiento manual posterior al ancla.
- Ruling: la automatización de click en cabecera sticky introducía un scroll de 368px
  antes del click. Las pruebas de conservación de scroll usan clicks de ratón en el centro
  del control visible, reproduciendo la acción real sin scrollIntoView automático.
- Ruling: no añadir halo al retrato: ya incorpora fondo y órbitas. Textura estática
  de unos 4KB; parallax CSS progresivo solo con pointer fino y movimiento permitido.

## Entregas implementadas

1. Catálogo: tres destacados, plataformas, cinco descripciones, tecnologías y autoría;
   demo Casa Húmedo, consulta mailto para destinos no disponibles.
2. ProjectMedia compartido: marco 16:10, imagen con dimensiones, vídeo con controles
   y poster, fallback ante error; miniaturas de vídeo sin controles anidados en enlaces.
3. Hero: nombre, título y copy bilingüe, retrato WebP 640/960/1254px (23/42/59KB), bento responsive.
4. Herramientas: SVG locales a partir de simple-icons instalado, cuatro capacidades;
   cronología y formación; tres botones de contacto alineados.
5. Archivo con cinco proyectos y cabecera alineada; RouteScroll con memoria acotada
   de 100 entradas, foco en nuevas rutas, anclas y restauración POP incluida posición cero.
6. Tokens de espaciado fluidos, textura ligera, parallax limitado y alternativa estática.
7. Verificación funcional, responsive y revisión independiente descritas debajo.

## Evidencia

- ProjectMedia: observado fallo por componente ausente antes de implementar; pruebas verdes después.
- Historial posición cero: reproducción RED (120 en vez de 0), corrección y prueba GREEN.
- Historial después de ancla: añadido caso de scroll manual, con prioridad al contexto guardado.
- Suite unitaria: 128 pruebas / 35 archivos, PASS (incluye fallback de medios y catálogo).
- Typecheck y build: PASS. Lint: 0 errores; 10 avisos preexistentes de Fast Refresh.
- Tokens: 14 pruebas PASS. Presupuesto: JS ~66.7KiB gzip /80; CSS ~21.4KiB /30.
- Revisión independiente de código: un hallazgo P2 sobre restaurar posición cero,
  corregido y cubierto por regresión; sin otros hallazgos funcionales en la revisión.
- Capturas de la portada ES/EN a 320/390/768/1440px en `.taste-skill/polish-final/`.
- E2E: 17 pruebas PASS en Chromium, incluidos idioma/scroll, historial de posición cero,
  regreso a una entrada con ancla y scroll manual, cinco fichas y movimiento reducido.
- Demo de Casa Húmedo: HTTP 200 comprobado. Los demás enlaces se conservan desde el catálogo aprobado.

## Límites de entrega

Sin push, merge, PR ni cambios de producción. Preview local en 127.0.0.1:4173.
Medios de proyectos pendientes por decisión del propietario. No se afirma medición de
Core Web Vitals de campo, ni validación en Safari/Firefox o hardware móvil real.
