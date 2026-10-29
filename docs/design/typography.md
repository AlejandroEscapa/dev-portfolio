# Tipografía EGO v2

## Familias elegidas

- **Space Grotesk:** titulares y encabezados con personalidad geométrica.
- **Geist Sans:** párrafos, navegación, botones y datos de interfaz.
- **Geist Mono:** fragmentos de stack, etiquetas técnicas puntuales y datos tabulares.

No usar mono como cuerpo general ni saturar la interfaz de mayúsculas técnicas.

## Escala de referencia

Puntos elegidos como guía: 16, 26, 42 y 68 px, proporciones inspiradas en φ (1,618). Adaptar con `clamp()`, longitudes de línea y jerarquía real; no forzar una razón matemática cuando perjudique legibilidad o responsive.

Propuesta inicial para validar: cuerpo de 16–18 px; encabezado de sección 26–42 px; display de 42–68 px. Definir line-height y pesos en prototipo tras inspeccionar fuentes disponibles y viewport.

## Reglas de lectura

- Titular del hero breve, con máximo dos líneas en escritorio como referencia.
- Párrafos de ancho moderado y frases concretas.
- Evitar texto funcional por debajo de 14 px; privilegiar 16 px en móvil.
- No depender solo del peso tipográfico para distinguir jerarquía.
- Verificar carga, fallback local y cambios de layout si las fuentes externas fallan.
- Mantener contenido y componentes traducidos ES/EN con densidad comparable.
