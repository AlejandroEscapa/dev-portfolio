# dev-portfolio

Portfolio personal de Alejandro Olivares Escapa, en inglés y español.

## Páginas

- `/` — perfil, proyectos destacados, tecnologías, experiencia, formación y contacto.
- `/projects` — archivo completo de proyectos en un mosaico editorial adaptable.
- `/projects/:id` — detalle de un proyecto aprobado.
- Cualquier otra ruta muestra una página 404.

Las anclas antiguas `#hero` y `#trayectoria` apuntan al inicio y a la
experiencia. Las demás anclas de secciones retiradas no tienen equivalente y
no se redirigen a contenido diferente.

El contacto es un enlace `mailto:`. Abre el cliente de correo y
no envía mensajes automáticamente. Los proyectos combinan ilustraciones CSS
con medios existentes; revisar la procedencia y autorización antes de añadir
o publicar capturas, demos u otros recursos.

La experiencia usa un acordeón editorial con Desarrollo abierto al entrar y
una cronología completa alternativa. Las certificaciones forman una cuadrícula
2 × 2 que se apila en móvil e incluye descripciones ES/EN. GameVision y
MatchVision tienen galerías de tres capturas optimizadas. El fondo aurora
compartido reacciona al scroll y respeta movimiento reducido.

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

Consulta [el estado, mapa del código y hoja de ruta vigentes](docs/CODEBASE-MAP.md) antes de continuar en otro equipo. Los demás planes y handoffs son históricos.

## Publicación

El proyecto Vercel es `spark-portfolio`. El dominio canónico actual es
[aoe-dev.vercel.app](https://aoe-dev.vercel.app). El push de la rama de preview
requiere revisar y aprobar primero su audiencia de acceso.
