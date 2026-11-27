# Pendientes del portfolio

## Fases de la auditoría 2026

La auditoría del 26-11-2026 se trabaja por fases, en serie y cada una en su propia rama. Cada brief se basta solo: para trabajar una fase basta con cargar su brief. El índice, el orden y el método están en [audit/fases/README.md](audit/fases/README.md).

- [F0 · Punto de partida](audit/fases/F0-punto-de-partida.md): integrar la rama actual en `main` y cerrar las decisiones abiertas.
- [F1 · Base limpia](audit/fases/F1-base-limpia.md): quitar el código, las dependencias y los archivos heredados.
- [F2 · Posicionamiento y copy](audit/fases/F2-posicionamiento.md): hero, textos de sección, meta, Open Graph y JSON-LD.
- [F3 · Idioma y rutas](audit/fases/F3-idioma-rutas.md): `/es`, detección de idioma, `hreflang`, un 404 real y el sitemap.
- [F4 · Proyectos](audit/fases/F4-proyectos.md): orden, bento arriba, capturas reales y el diagrama del Copilot.
- [F5 · Resto de la home](audit/fases/F5-home.md): Cómo trabajo, Experiencia, Formación, Contacto, nav y footer.
- [F6 · Rendimiento](audit/fases/F6-rendimiento.md): LCP móvil, `srcset` y fuentes servidas desde el propio sitio.
- [F7 · Diferenciales](audit/fases/F7-diferenciales.md): diagrama de sistemas, caso a fondo, "Cómo uso IA" y `og:image`.
- [Cierre](audit/fases/cierre.md): `polish`, accesibilidad manual y `audit` comparado con la nota de partida (14/20).

## Otros pendientes

- **Demos y privacidad.** Revisar la procedencia del catálogo enlazado de BD Películas y confirmar que Casa Húmedo identifica la reserva como simulación antes de promoverla. Ver [la revisión de contenido](content/CONTENT.md).
- **Enlaces y medios.** Completar la revisión de credenciales, permisos de imágenes y datos visibles en capturas. La [matriz de evidencia](design/2026-11-13-matriz-evidencia-casos.md) conserva la investigación inicial.
- **Accesibilidad.** Completar revisión manual de contraste, zoom, lector de pantalla y teclado más allá de la suite automatizada. Se hace en el [Cierre](audit/fases/cierre.md).
- **Vista previa social.** Seleccionar una imagen aprobada, configurar los metadatos y comprobar la tarjeta de LinkedIn. La imagen se decide en [F0](audit/fases/F0-punto-de-partida.md) y se integra en [F7](audit/fases/F7-diferenciales.md).
- **Ilustraciones de IA.** Concretar la propuesta de una imagen conceptual para Copiloto + Cerebro y otra para AE Agent Harness, generarlas e integrar una sola imagen por caso. Por ahora se conservan los medios actuales. Se valora en [F7](audit/fases/F7-diferenciales.md).
