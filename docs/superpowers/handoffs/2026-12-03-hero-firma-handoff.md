# Handoff: hero «Firma» con relevo (N3a)

Fecha: 3 de diciembre de 2026. Rama: `feat/ia-ficha-escala` (el hero debería ir a una rama propia, p. ej. `feat/hero-firma`).

## Estado

- Elegido: composición **L · Firma** + relevo **N3a · Dos estados**.
- Design doc (pendiente de aprobación): [../specs/2026-12-03-hero-firma-relevo-design.md](../specs/2026-12-03-hero-firma-relevo-design.md).
- Maqueta interactiva: [../../maquetas/2026-12-02-hero-maquetas.html](../../maquetas/2026-12-02-hero-maquetas.html), vista `#v=n3a&w=d` (`&w=m` para móvil 390).
- Código del producto: **sin tocar**.

## Bloqueantes antes del plan

1. Rol secundario («Sistemas, integraciones e IA aplicada»): ¿se mantiene o se retira? La maqueta no lo muestra.
2. Aprobación del retrato recortado con alfa (derivado de `public/images/alejandro-hero-1280.webp`, 640/960/1280) como archivo nuevo en `public/images/`.
3. Aprobar el design doc → `superpowers:writing-plans`.

## Por pulir y revisar (en maqueta interactiva antes de implementar)

**Hero**
- Retrato en escritorio: en 1881 px la muñeca queda a ~30 px de «LinkedIn»; revisar aire y si conviene limitar el desplazamiento a la izquierda en anchos grandes.
- Retrato en móvil (390/320): no se ajustó en la ronda 5; el pelo roza la firma y la mano se corta por la izquierda.
- «Recortar menos» tiene un límite: el retrato fuente termina en un círculo con un arco blanco (filas > ~900). Hoy lo tapa el fundido inferior del 13 %. Bajar más exige re-exportar el original sin fondo.
- Jerarquía: firma grande vs. `h1` vs. rol; revisar ritmo vertical y que el CTA quede en el primer pantallazo en 390 × 844.
- Probar la versión EN de la maqueta (no se ha comprobado).

**Firma**
- Ritmo de escritura (~1,85 s total, ease-in-out fuerte): valorar a 2–5× y fotograma a fotograma; ¿demasiado larga para cada visita?
- Grosor y tinta negra frente a la tipografía del `h1`.
- Borrado del último trazo al primero: revisar que no tiemble al hacer scroll lento ni al invertir.
- Firma pequeña de la cabecera: partición de trazos y escalonado (≤ 0,5 s).
- Caso límite de la maqueta: `sigReset` a mitad de página con la cabecera en transición mide mal (solo N3b; no afecta a N3a).

**Cabecera**
- Estado flotante sin fondo: legibilidad del menú sobre la aurora y sobre el retrato en anchos medios.
- Umbral de anclado (p ≥ 0,8): confirmar sensación.

## Cómo trabajarlo

- Iterar en la maqueta interactiva (fuentes en el scratchpad de la sesión anterior; si no existen, editar el HTML directamente o regenerar variantes nuevas en un archivo aparte).
- Skills de diseño: `core:impeccable` (polish / critique / animate sobre el hero) y `web:animate` para la firma. La skill «taste» no aparece instalada; confirmar su nombre o instalarla antes.
- Verificar a 320, 390, 1280, 1440 y 1881, con movimiento reducido, sin desbordamiento horizontal.

## Aviso no relacionado

- Warning de React por `fetchPriority` en `src/pages/Index.tsx` (consola). Sin tocar.
