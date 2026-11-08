# Mapa del código — EGO v2

Mapa del checkout `redesign/ego-v2` a 8 de noviembre de 2026. El código, los
tests y `AGENTS.md` son la referencia para cambios futuros. Los handoffs,
auditorías y planes con fecha anterior son registros históricos, no instrucciones
para volver a implementar su estado.

## Entrada y rutas

```text
index.html → src/main.tsx → LanguageProvider → src/App.tsx
  /              → src/pages/Index.tsx
  /projects      → src/pages/ProjectsArchive.tsx
  /projects/:id  → src/pages/ProjectCase.tsx
  resto / id desconocido → src/pages/NotFound.tsx
```

- `src/components/Nav.tsx`: navegación y selector de idioma.
- `src/context/LanguageContext.tsx` y `src/i18n/translations.ts`: locale,
  persistencia en `localStorage`, idioma del documento y textos ES/EN.
- `src/components/RouteScroll.tsx`: restauración por entrada del historial,
  anclas y foco en navegación. Los enlaces de detalle guardan el origen en el
  estado de React Router: desde portada vuelven a ella, desde el archivo al
  archivo y los enlaces directos usan el archivo como alternativa.
- `src/lib/route-metadata.ts`, `src/App.tsx`, `index.html` y `vite.config.ts`:
  metadatos dinámicos y HTML de rutas generado durante la compilación.

## Contenido y secciones

- `src/data/case-studies.ts`: catálogo de cinco casos, orden, plataformas,
  categorías, tecnologías y enlaces; los tres primeros son destacados.
  El enlace de portada calcula el total a partir del catálogo.
- `src/components/ProjectMedia.tsx`: medios opcionales y alternativa gráfica
  geométrica; portada, archivo y detalle comparten el componente.
- `src/pages/ProjectsArchive.tsx` y `src/index.css`: mosaico de cinco posiciones
  repetibles, tratamiento de grupos incompletos y una columna en móvil. No usa
  `grid-auto-flow: dense`, para conservar el orden visual y de teclado.
- `src/components/Tools.tsx`: cuatro categorías expandibles de stack; las
  imágenes están en `public/images/stack/` y los iconos en `public/icons/`.
- `src/components/Experience.tsx`: acordeón Radix de apertura exclusiva y
  vista separada de toda la cronología; se conserva la información existente.
- `src/components/Education.tsx`: formación y certificaciones, con carril
  horizontal enfocable, desplazamiento nativo y arrastre con ratón.
- `src/pages/Index.tsx` y `src/lib/config.ts`: contacto mediante `mailto:` y
  enlaces configurados en `portfolio.config.json`. No hay backend de mensajes.

## Estilos, activos y configuración

- `src/styles/tokens/*.json`: fuente de tokens; `npm run tokens` genera
  `src/styles/generated/`. No editar los generados manualmente.
- `src/index.css`: composición y estados de la aplicación activa. Preservar
  foco visible, navegación por teclado, 320px y movimiento reducido.
- `public/images/experience/`, `public/images/certifications/` y
  `public/icons/`: recursos utilizados por experiencia y formación. El arte
  de proyectos actual es CSS, no capturas de producto.
- `portfolio.config.json`: datos de contacto. `npm run onboard` lo reescribe y
  solo debe ejecutarse si el propietario pide cambiar esa configuración.
- Hay componentes y sistemas antiguos en `src/` que no están montados por las
  rutas activas; comprobar referencias antes de modificarlos o eliminarlos.

## Verificación y publicación

- `npm run build`, `npm test`, `npm run lint` y `npm run test:e2e` verifican
  compilación, unidades, lint y navegador; Playwright necesita Chromium y el
  servidor de preview configurado en `playwright.config.ts`.
- `tests/projects-mosaic.spec.ts` comprueba orden y grupos incompletos de 1 a
  10 elementos; `tests/portfolio.spec.ts` cubre rutas, idiomas y navegación.
  Los otros tests específicos cubren certificaciones y galería de stack.
- `.github/workflows/ci.yml` ejecuta las comprobaciones en PR y en pushes a
  `main`; no asumir que se ejecuta en cualquier push de rama.
- `AGENTS.md` contiene los límites de publicación. La aprobación del push del
  8 de noviembre corresponde a esa acción; no sustituye la aprobación de futuras
  publicaciones o cambios de audiencia.
