# F3 · Idioma y rutas

**Skill:** `/impeccable harden` · **Rama:** `fase/f3-idioma-rutas` · **Depende de:** F2 (el copy final y la meta en EN)

## Objetivo

Que el español sea una versión real e indexable, y que las rutas se comporten bien ante enlaces directos, recargas, historial y URLs que no existen.

## Qué cubre

**Idioma** (`src/context/LanguageContext.tsx:15`)
- Hoy el idioma por defecto es EN y no aparece en la URL. Un reclutador de León entra en inglés, la versión ES no es indexable y no puede llevar `hreflang`.
- `/es` como URL real, con las mismas rutas debajo: `/es`, `/es/projects` y `/es/projects/:id`.
- Si no hay preferencia guardada, el idioma se detecta con `navigator.language`.
- `hreflang` (`en`, `es` y `x-default`) y `<html lang>` correctos en cada ruta.
- Metadatos (`title`, `description`, `og:*`) en el idioma de la ruta.
- El acceso a `localStorage` se envuelve en try/catch, porque falla en navegación privada o con el almacenamiento bloqueado.
- El selector de idioma conserva la ruta actual al cambiar de idioma.

**404** (`src/pages/NotFound.tsx`, `vercel.json`)
- No tiene header ni nav, así que el visitante se queda sin salida.
- "404" aparece dos veces (eyebrow y H1). Debe salir una sola vez.
- Vercel devuelve 200 por el rewrite de `vercel.json` (soft 404). Hay que conseguir un 404 real para rutas y IDs de proyecto desconocidos. Lo más probable es que haga falta listar las rutas válidas en `vercel.json` o generar páginas estáticas de los casos. Decide el enfoque en el brainstorming.
- El copy de la 404 sale de D11 en F2.

**SEO básico**
- `sitemap.xml` con las rutas en EN y ES, y los casos de `case-studies.ts`.
- `robots.txt` apuntando al sitemap.

## Archivos permitidos

`src/context/LanguageContext.tsx`, el router (`src/App.tsx`, `src/main.tsx`), `src/components/RouteScroll*`, `src/pages/NotFound.tsx`, `vercel.json`, `index.html`, `public/robots.txt`, `public/sitemap.xml` (o un script que lo genere), y los tests de estas piezas.

## Fuera de alcance

El aspecto del conmutador `ES · EN`, que es de F5. Aquí solo cambia su comportamiento.

## Riesgos

- No romper la vuelta atrás desde el detalle de un proyecto ni la restauración del scroll en `RouteScroll` (AGENTS.md).
- Las URLs actuales en inglés (`/`, `/projects`…) tienen que seguir funcionando, porque ya están compartidas.

## Hecho cuando

- [ ] Entrar con un navegador en español lleva a `/es`, y la elección manual se respeta al recargar.
- [ ] Enlace directo, recarga y atrás/adelante funcionan en las dos lenguas.
- [ ] `curl -I` contra una ruta inexistente en el preview de Vercel devuelve 404.
- [ ] La 404 tiene nav y "404" sale una sola vez.
- [ ] `sitemap.xml` y `robots.txt` responden en el preview.
- [ ] Tests nuevos para la detección de idioma y el fallo de `localStorage`, y la suite e2e en verde.
