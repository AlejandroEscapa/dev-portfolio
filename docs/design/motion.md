# Movimiento EGO v2

## Intención

Movimiento discreto para respuesta e identidad, no para espectáculo. Los casos de proyecto pueden usar previews auténticas y microinteracciones cuando ayuden a entender una interfaz o un gesto.

## Reglas

- Respetar `prefers-reduced-motion`: reemplazar animación con estado final inmediato y no ocultar contenido.
- No retrasar titulares, CTA o lectura tras una secuencia de entrada.
- Nada se reproduce en bucle o con sonido.
- Hover y foco pueden reforzar el mismo feedback; ninguna información esencial depende de hover.
- No secuestrar scroll ni mantener al usuario en carruseles obligatorios.
- Mantener el movimiento fuera de render loops de React y utilizar patrones o APIs ya presentes en el proyecto.
- Revisar rendimiento y batería en móvil antes de activar previews.
