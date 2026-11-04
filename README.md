# dev-portfolio

Portfolio personal de Alejandro Olivares Escapa, en inglés y español.

## Páginas

- `/` — perfil, proyectos destacados, tecnologías, experiencia y contacto.
- `/projects` — archivo completo de proyectos.
- `/projects/:id` — detalle de un proyecto aprobado.
- Cualquier otra ruta muestra una página 404.

Las anclas antiguas `#hero` y `#trayectoria` apuntan al inicio y a la
experiencia. Las demás anclas de secciones retiradas no tienen equivalente y
no se redirigen a contenido diferente.

El formulario de contacto es un enlace `mailto:`. Abre el cliente de correo y
no envía mensajes automáticamente. Las ilustraciones de proyectos son CSS;
no se muestran capturas o demos sin verificar.

## Desarrollo

Requisitos: Node.js y npm. Versiones de dependencias: `package.json`.

```sh
npm install
npm run dev
npm run build
npm run preview
```

Otros comandos disponibles: `npm run typecheck`, `npm run lint`, `npm test`,
`npm run test:e2e`, `npm run tokens:test` y `npm run perf:budget`.

El contenido de los casos vive en `src/data/case-studies.ts`; el texto está en
`src/i18n/translations.ts`. Mantén ambas traducciones en sincronía. Los tokens
fuente están en `src/styles/tokens/`; `npm run tokens` genera los archivos de
`src/styles/generated/`.

## Publicación

El proyecto Vercel es `spark-portfolio`. El dominio canónico actual es
[aoe-dev.vercel.app](https://aoe-dev.vercel.app). El push de la rama de preview
requiere revisar y aprobar primero su audiencia de acceso.
