# F6 · Rendimiento

**Skill:** `/impeccable optimize` · **Rama:** `fase/f6-rendimiento` · **Depende de:** F4 y F5 (que las imágenes y el layout ya sean los definitivos)

## Objetivo

Bajar el LCP móvil de la home por debajo de 2,5 s sin tocar el aspecto. No se persiguen mejoras marginales.

## Medición de partida

Una sola pasada de laboratorio con el Playwright del proyecto. El perfil móvil simula CPU 4× más lenta, 1,6 Mbps y 150 ms de latencia. INP no está medido.

| URL | Modo | FCP | LCP | CLS | Peticiones / transferido |
|---|---|---|---|---|---|
| Producción, home | Escritorio | 1,10 s | 1,13 s | 0,005 | 43 / 1,17 MB |
| Producción, home | Móvil | 1,02 s | **3,29 s** | 0 | 18 / 326 KB |
| Local, `/projects/casahumedo` | Móvil | 0,96 s | 2,48 s | 0 | 11 / 199 KB |

Para volver a medir:

```sh
node docs/audit/herramientas/cwv.cjs . <url> [<url>...]
```

El primer argumento es la carpeta que tiene `node_modules/playwright`.

## Qué cubre

**Retrato del hero (la causa del LCP)**
- Es el elemento LCP. En un viewport de 390 px con DPR 3 se sirve `alejandro-hero-1280.webp`.
- Hay que ajustar `sizes` para que el navegador elija una variante más pequeña, y generar esa variante si no existe.
- Revisa también `fetchpriority="high"` y que no lleve `lazy`.

**Imágenes de proyecto** (`src/components/ProjectMedia.tsx` y la galería)
- No tienen `srcset`. Por ejemplo, `bd-peliculas-catalogo.webp` pesa 656 KB y se usa en una tarjeta de 546 px.
- En escritorio se descarga desde la home porque entra en el umbral del `lazy`.
- Se generan variantes de ancho y se añaden `srcset` y `sizes`.

**Fuentes**
- Vienen de Google Fonts y bloquean el render: 3 familias y 11 pesos.
- Se sirven desde el propio sitio con `preload` de las que se ven arriba y `font-display: swap`.
- Revisa si hacen falta los 11 pesos.
- Instalar paquetes de fuentes (`@fontsource/*`) o una herramienta de imágenes requiere **confirmación del dueño**.

**JS.** Está al 99 % del presupuesto (79/80 KB gzip en `npm run perf:budget`). No hay que añadir peso. Si F1 liberó margen, anótalo.

## Archivos permitidos

`index.html`, el componente del hero en `src/pages/Index.tsx`, `src/components/ProjectMedia.tsx`, `src/components/ProjectGallery.tsx`, `public/` (variantes de imagen y fuentes), `src/index.css` (`@font-face`) y la configuración de `perf:budget` si cambia la medición.

## Fuera de alcance

Cambiar qué imágenes se usan, el layout o el copy.

## Hecho cuando

- [ ] LCP móvil de la home por debajo de 2,5 s con `cwv.cjs`, en el preview de Vercel, con la tabla de antes y después en el PR.
- [ ] CLS sigue en 0 o muy cerca.
- [ ] El retrato y las capturas se ven igual de nítidos en DPR 1, 2 y 3.
- [ ] `npm run perf:budget`, `npm run build` y `npm test` pasan.
