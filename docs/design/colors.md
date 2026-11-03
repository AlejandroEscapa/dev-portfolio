# Color EGO v2

## Paleta acordada

| Rol provisional | Color |
|---|---|
| Fondo porcelana | `#FAF9F6` |
| Superficie secundaria | `#F0F2EF` |
| Superficie salvia | `#DCE3DD` |
| Texto secundario / borde oscuro | `#57625E` |
| Texto principal petróleo | `#162522` |
| Acento petróleo | `#0E766E` |

Los roles se terminan al crear tokens; la paleta no se aplica sobre tokens existentes hasta revisar su pipeline. No escribir valores sueltos en componentes.

## Contraste calculado

Ratios calculados con luminancia relativa WCAG:

- `#162522` sobre `#FAF9F6`: **15,09:1**.
- `#57625E` sobre `#FAF9F6`: **6,02:1**.
- `#0E766E` sobre `#FAF9F6`: **5,20:1**.
- `#0E766E` sobre `#F0F2EF`: **4,86:1**.
- `#0E766E` sobre `#DCE3DD`: **4,19:1**, no alcanza 4,5:1 para texto normal. Evitar texto pequeño/de interfaz en esa combinación; usarlo solo para elementos grandes tras revisar.
- `#162522` sobre `#0E766E`: **2,90:1**, insuficiente para texto normal y texto grande. No usar como combinación de botón con texto oscuro.

La combinación final de texto, fondo, estado hover, borde e indicador de foco debe comprobarse en contexto. Un borde decorativo no sustituye al contraste de controles y foco.

El cálculo adicional `#57625E` sobre `#DCE3DD` da **4,85:1**; `#FAF9F6` sobre `#0E766E`, **5,20:1**. Las superficies `#DCE3DD` y `#F0F2EF` sobre `#FAF9F6` dan **1,24:1** y **1,07:1**: no bastan por sí solas como límite de controles necesarios. `#07635C` es una alternativa a evaluar, no un cambio aprobado: da **5,45:1** sobre `#DCE3DD` y **7,12:1** con texto blanco.

## Reglas

- Un solo acento dominante; no añadir el morado típico de IA ni múltiples temas cromáticos.
- En CTA de fondo petróleo o acento, usar texto claro y medirlo.
- Mantener separación visible entre superficies adyacentes, sin depender solo del color.
- Adaptar valores a los tokens fuente existentes y ejecutar las verificaciones de contraste ya presentes durante la implementación.
