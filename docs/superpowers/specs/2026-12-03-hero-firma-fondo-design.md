# Hero «Firma de fondo» (S): diseño

Fecha: 3 de diciembre de 2026. Estado: **aprobado por el dueño**. Sustituye a
[2026-12-03-hero-firma-relevo-design.md](2026-12-03-hero-firma-relevo-design.md) (N3a).

Referencia visual: [2026-12-02-hero-maquetas.html](../../maquetas/2026-12-02-hero-maquetas.html), vista `#v=n4s`
(fila «Ronda 6»). Alternativas y motivo de la elección:
[2026-12-03-hero-firma-ronda6.md](2026-12-03-hero-firma-ronda6.md).

## Decisiones del dueño

- Composición **S · Firma de fondo**: la firma AOE ocupa el hero en trazo petróleo muy suave,
  detrás del retrato y del texto, y se escribe despacio al cargar.
- La cabecera **no cambia**: su firma se ve siempre, sin animación ni relevo.
- Se retira «Sistemas, integraciones e IA aplicada» del hero. La clave `home.role_secondary`
  se conserva porque la usa el título de la página (`src/lib/route-metadata.ts`).
- Se aprueba publicar el retrato recortado con alfa (mismo encuadre que `alejandro-hero-1280.webp`,
  sin el círculo de fondo) en 640, 960 y 1280 px.
- La aurora verde baja al 72 % de opacidad en todas las rutas.
- GitHub y LinkedIn siguen como botones de icono (ya lo son en producción).

## Hero (`/` y `/es`)

Orden en el DOM: firma (decorativa, `aria-hidden`), retrato, `h1` (nombre, `home.identity`),
rol (`home.role`), lede (`home.lede`) y acciones. Sin el subrayado de «full-stack»: el rol va
entero en color primario.

| Elemento | Escritorio y tableta (≥ 761 px) | Móvil (≤ 760 px) |
| --- | --- | --- |
| Hero | Alto `min(100svh − cabecera, 50rem)` (40rem hasta 1024 px); contenido centrado en vertical; línea primaria de 1 px en la base | Columna; padding 1rem / 2.5rem |
| Firma | Absoluta, centro en `left: 62%; top: 50%`, ancho `min(100vw − 2rem, 80rem)`, trazo `hsl(var(--primary) / .115)`, grosor 0,85 (unidades del viewBox) | Absoluta, `top: .5rem; left: −30%`, ancho 170 %, grosor 0,7 |
| Retrato | Absoluto abajo a la derecha: `right: −min(9rem, margen lateral)`, ancho `min(44rem, 46vw, alto del hero)`, marco 1010/810, fundido inferior del 13 % | En flujo antes del `h1`, ancho `100% + 1rem`, marco 1010/750, fundido del 9 %, borde inferior primario |
| `h1` | `var(--text-page-title)`, interlineado .98, ancho máx. `min(36rem, 48%)` | `2.5rem` |
| Rol | Color primario, `clamp(1.15rem, 1.9vw, 1.7rem)`, margen superior 1rem | Igual |
| Lede | 1rem / 1,55, ancho máx. `min(28rem, 42%)` | Sin límite |

Encuadre del retrato dentro de su marco: imagen al 124,16 % del ancho, `left: −9.9%`,
`top: −18.5%` (móvil: `top: −20%`).

## Movimiento

- Firma: 7 trazos (`pathLength="1"`, `stroke-dasharray: 1 1.2`) que se escriben desde
  `stroke-dashoffset: 1.08` con `cubic-bezier(.77,0,.175,1)`. Duración y retardo de cada trazo
  (s): (0,6 · 0,15), (0,2 · 0,7), (0,5 · 0,8), (0,4 · 1,2), (0,18 · 1,55), (0,2 · 1,65),
  (0,7 · 1,75), multiplicados por 1,35, más 0,1 s de retardo. Total ≈ 3,4 s.
- Retrato: sube un 7 % en 0,8 s con `--ease-out-expo`, 0,05 s de retardo. Sustituye a la deriva actual
  ligada al scroll.
- Línea de base: `scaleX` de 0 a 1 en 0,6 s, 1,3 s de retardo.
- `prefers-reduced-motion: reduce`: ninguna animación; la firma se ve completa.

## Restricciones

- Sin JS nuevo: CSS y marcado. El retrato sigue siendo el LCP (`fetchPriority` alta, `srcset`).
- ES y EN sin copy nuevo. Desde 320 px sin desbordamiento horizontal.
- Duración y curva nuevas en `src/styles/tokens/semantic/motion.json`; regenerar con `npm run tokens`.

## Verificación

Unit (Vitest): firma decorativa con 7 trazos; sin rol secundario en el hero; retrato recortado
con `srcset`. E2E (Playwright, ES/EN): composición a 1440 con al menos 64 px entre acciones y retrato;
wordmark de cabecera visible y enfocable con scroll 0; con movimiento reducido, ni la firma ni el retrato se animan;
el test de reflujo existente cubre 320/390/768/1440.
