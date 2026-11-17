# Plan de cierre del copy aprobado

## Spec y límites

La conversación y las decisiones del propietario son la especificación. El análisis en `docs/content/2026-11-17-investigacion-copy.md` aporta procedencia, pero las propuestas sustituidas no prevalecen sobre lo acordado. Rama base: main@b9d5858; incluye el diff local aprobado durante la sesión. No publicar, hacer push ni incorporar material privado nuevo.

## Task 1: Cerrar contenido y metadatos

- Corregir Pez Tomillo a Segundo de cocina / Sous chef.
- Alinear título de inicio ES/EN, HTML inicial, OG/Twitter y JSON-LD con Software Developer / Desarrollador de Software.
- Mantener «en desarrollo» en las descripciones de metadata para Sync y Harness.
- Hacer que los relatos largos de los siete casos se carguen con las fichas y no aumenten el JS inicial.
- Nombrar VECTOR y ATLAS como conceptos tanto en la introducción como en las fichas.
- Mostrar la nota existente de concepto y reservas ilustrativas de Casa.
- Añadir regresión significativa para nota visible y coherencia de metadatos; observar fallo antes del cambio.
- Interfaces: traducciones alimentan metadatos, archivo y fichas; mantener paridad ES/EN.
- Verificación: pruebas unitarias dirigidas, después suite completa. Expected: pasan sin referencias antiguas en expectativas de copy.

## Task 2: Revisar el conjunto y su ajuste

- Construir y revisar portada, archivo y siete casos en ES/EN, a 320/390/768/1440.
- Revisar las cuatro tarjetas abiertas: texto y tecnologías sin recorte; títulos largos de formación y nuevos bloques de fichas.
- Corregir problemas reproducibles causados por esta sesión conservando composición, orden y accesibilidad.
- Verificación: build, lint, E2E y presupuesto; documentar límites preexistentes por separado. Expected: build/typecheck y pruebas correctas, lint sin errores, presupuesto aprobado e informar avisos.
- Interfaces: Task 1 produce copy final para revisión de Task 2.

## Task 3: Consolidar evidencia y revisar

- Convertir el análisis en registro del resultado aprobado y pendientes reales; actualizar mapa, fuentes y roadmap sin duplicar versiones de copy.
- Revisión independiente de todo el diff sin modificar archivos por el revisor; corregir los hallazgos importantes y menores documentales.
- Registrar correcciones y resultados; dejar el trabajo local revisable sin commit/push/publicación.
- Review Focus: coherencia entre idiomas y metadatos; afirmaciones aprobadas; Casa demo visible; notas de Sync; VECTOR/ATLAS como conceptos; ningún Psicólogo/Fantasy público; overflow y teclado; conservación de cambios locales anteriores.
