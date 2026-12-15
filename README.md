# dev-portfolio

Portfolio personal de Alejandro Olivares Escapa, en inglés y español.

## Páginas

- `/` — perfil, proyectos destacados, tecnologías, experiencia, formación y contacto.
- `/projects` — archivo completo de proyectos, una hoja por grupo.
- `/projects/:id` — detalle de un proyecto aprobado.
- Las mismas tres rutas en español bajo `/es`.
- Cualquier otra ruta muestra una página 404.

Las anclas antiguas `#hero` y `#trayectoria` apuntan al inicio y a la
experiencia. Las demás anclas de secciones retiradas no tienen equivalente y
no se redirigen a contenido diferente.

El formulario de contacto prepara un borrador mediante `mailto:`. Abre el cliente de correo y
no envía mensajes automáticamente. Los proyectos combinan ilustraciones CSS
con medios existentes; revisar la procedencia y autorización antes de añadir
o publicar capturas, demos u otros recursos.

La experiencia es un mapa de periodos con una ficha de detalle. La portada
muestra los siete casos en una hoja de contactos filtrable por plataforma; el
archivo los agrupa por tipo. Las cintas, las galerías, el nombre animado del hero y la transición placa ⇄ ficha respetan movimiento reducido.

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
[roadmap consolidado de cierre](docs/ROADMAP.md).
El roadmap conserva solo el trabajo no cerrado; las propuestas ya implementadas
se consolidaron en las guías vigentes.

La dirección visual está en [DESIGN.md](DESIGN.md) y la procedencia de contenido
en [CONTENT.md](docs/content/CONTENT.md). Consultarlos según la fase que se trabaje.

## Publicación

Vercel despliega desde la rama `main` del proyecto `dev-portfolio` al dominio
[aoe-dev.vercel.app](https://aoe-dev.vercel.app).
