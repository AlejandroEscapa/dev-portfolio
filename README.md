# dev-portfolio

Portfolio personal de Alejandro Olivares Escapa, en inglés y español.

## Páginas

- `/` — perfil, proyectos destacados, tecnologías, experiencia, formación y contacto.
- `/projects` — archivo completo de proyectos en filas editoriales adaptables.
- `/projects/:id` — detalle de un proyecto aprobado.
- Cualquier otra ruta muestra una página 404.

Las anclas antiguas `#hero` y `#trayectoria` apuntan al inicio y a la
experiencia. Las demás anclas de secciones retiradas no tienen equivalente y
no se redirigen a contenido diferente.

El formulario de contacto prepara un borrador mediante `mailto:`. Abre el cliente de correo y
no envía mensajes automáticamente. Los proyectos combinan ilustraciones CSS
con medios existentes; revisar la procedencia y autorización antes de añadir
o publicar capturas, demos u otros recursos.

La experiencia usa dos capítulos plegables independientes, ambos abiertos al
entrar: desarrollo destacado y experiencia anterior compacta. Las certificaciones
forman una cuadrícula 2 × 2 que se apila en móvil. La portada filtra los siete
casos por plataforma; el archivo añade contexto comparativo. Las galerías y el
fondo aurora compartido respetan movimiento reducido.

## Desarrollo

Requisitos: Node.js y npm. Versiones de dependencias: `package.json`.

```sh
npm install
npm run dev
npm run dev -- --port 8081 # puerto alternativo
npm run build
npm run preview
```

Otros comandos disponibles: `npm run typecheck`, `npm run lint`, `npm test`,
`npm run test:e2e`, `npm run tokens:test` y `npm run perf:budget`.

El contenido de los casos vive en `src/data/case-studies.ts`; el texto está en
`src/i18n/translations.ts`. Mantén ambas traducciones en sincronía. Los tokens
fuente están en `src/styles/tokens/`; `npm run tokens` genera los archivos de
`src/styles/generated/`.

Consulta [el estado y mapa del código](docs/CODEBASE-MAP.md) y el
[roadmap consolidado de cierre](docs/design/2026-11-11-roadmap-anti-slop.md).
El roadmap conserva solo el trabajo no cerrado; las propuestas ya implementadas
se consolidaron en las guías vigentes.

La dirección visual está en [DESIGN.md](DESIGN.md) y la procedencia de contenido
en [CONTENT.md](docs/content/CONTENT.md). Consultarlos según la fase que se trabaje.

## Publicación

La rama vigente es `main`; la base inspeccionada es `e79169c`, con cambios
locales posteriores conservados. El proyecto Vercel es `spark-portfolio`. El dominio canónico actual es
[aoe-dev.vercel.app](https://aoe-dev.vercel.app). Una nueva publicación requiere autorización dentro de su alcance; la revisión
documental no acredita el commit servido.

## Mapa del proyecto

Graphify genera `graphify-out/graph.html` (interactivo), `GRAPH_REPORT.md`
(informe) y `graph.json` (datos). El mapa incluye código y documentación del
portfolio, excluyendo skills y tooling local. No sustituye la verificación de
fuentes. En una sesión con la skill: `$graphify . --update` actualiza los cambios;
`$graphify query "¿Cómo se conserva el filtro al volver de una ficha?"` lo consulta.

Los artefactos se generan localmente y no se despliegan con la web. Ver
[CODEBASE-MAP.md](docs/CODEBASE-MAP.md) para estado, edición y límites de cobertura.
