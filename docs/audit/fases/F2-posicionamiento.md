# F2 · Posicionamiento y copy

**Skill:** `/impeccable clarify` · **Rama:** `fase/f2-posicionamiento` · **Depende de:** las decisiones D2, D7 y KPI de [F0](F0-punto-de-partida.md)

## Objetivo

Que en los primeros segundos un reclutador o un líder técnico lea el perfil real: **ingeniería de software, sistemas e integraciones, e IA aplicada**. Hoy se lee como un portfolio junior correcto (diferenciación 4,5/10, copy 5,5/10).

## Fuentes

Todo el copy sale de ego-data: `perfil-profesional.md`, `skills.md`, `HANDOFF-WEB-FULLSTACK.md` (19-11), `voz.md` y `kpis.md`. **No se inventa nada.** El tono es natural, concreto y sin adjetivos ("brillantez silenciosa" de `voz.md`).

## Qué cubre

**D1. Texto de entrada del hero** (`Index.tsx:48`)
- Actual: «Trabajo como desarrollador full-stack en un sistema de gestión de almacenes en producción. Con PHP, Laravel, SQL y Android, desarrollo funcionalidades, resuelvo incidencias y mejoro los procesos del almacén.»
- Problemas: repite el rol, no menciona ni las integraciones ni la IA, y no es el texto aprobado en el handoff del 19-11.
- Propuesta ES: «Desarrollo y mantengo un sistema de gestión de almacén en producción: lógica de negocio con Laravel y SQL Server, integraciones con Magento y Odoo y apps Android para terminales industriales. Uso agentes de IA para investigar incidencias, siempre con revisión humana antes de actuar.»
- Propuesta EN: "I build and maintain a warehouse management system in production: business logic in Laravel and SQL Server, integrations with Magento and Odoo, and Android apps for industrial handhelds. I use AI agents to investigate incidents, always with a human review before acting."

**D2. Rol y línea secundaria.** Según la decisión de F0. Propuesta: «Desarrollador full-stack» como título y «Sistemas, integraciones e IA aplicada» / "Systems, integrations & applied AI" como línea secundaria.

**D3. Encabezados de proyectos.** «Galería de proyectos» + «Explorar proyectos en detalle» pasan a «Proyectos» + «Ver todos los casos →» / "Projects" + "All case studies →". Un solo nombre que coincide con la nav y con la ruta.

**D5. Entrada de Experiencia**
- Actual: «Mi trayectoria, paso a paso.» + «Trabajé en cocina mientras estudiaba.»
- Propuesta ES: «Trayectoria» + «Tres etapas en desarrollo: ERP con Business Central, frontend con Angular y un sistema de almacén en producción. Antes, tres años en hostelería mientras financiaba mi formación.»
- Propuesta EN: "Experience" + "Three stages in software: ERP with Business Central, Angular frontend and a warehouse system in production. Before that, three years in hospitality while funding my education."

**D6. Título de capítulo.** «Based in software development» / «Trayectoria en desarrollo de software» pasa a «Software development» / «Desarrollo de software».

**D7. Contacto.** «Contáctame» / "Get in touch." pasa a «Hablemos» / "Let's talk" + «Si tu equipo trabaja en producto web, integraciones o apps Android, escríbeme y cuéntame el contexto.» Si D7 es "sí", se añade que buscas empleo. Nunca se insinúa que el formulario envía solo.

**D8. Footer.** «Hecho con ☕ y ❤» pasa a «© 2026 Alejandro Olivares Escapa · León». Los enlaces (GitHub, LinkedIn, email) se maquetan en F5.

**D9.** «Casa Húmedo (Concept)» en ES pasa a «Casa Húmedo (concepto)».

**D10.** «No public preview is available for this project.» pasa a «Herramienta interna: no hay capturas públicas. Así funciona:». El diagrama que lo acompaña llega en F4.

**D11. 404.** «This page could not be found.» + «Home» pasa a «Esta página no existe.» + «Volver al inicio» + «Ver proyectos». El cambio de estructura de la 404 es de F3.

**Nav.** «About» / «Sobre mí» lleva a una sección titulada «Cómo trabajo». Las etiquetas de la nav tienen que coincidir con los H2.

**KPIs.** Solo si F0 los aprobó, y con la redacción exacta de `kpis.md`.

**Meta, Open Graph y JSON-LD** (`index.html`)
- `title`, `description` y `og:*` alineados con D1 y D2.
- JSON-LD `Person` con `knowsAbout` (Laravel, SQL Server, Android, integraciones, IA aplicada) y `sameAs` (GitHub y LinkedIn verificados).
- Los metadatos estáticos solo están en inglés. Su versión ES se resuelve en F3, junto con `/es`.

## Archivos permitidos

`src/i18n/translations.ts`, `index.html`, `src/pages/Index.tsx` (solo para el texto) y `src/data/case-studies.ts` (solo nombres, D9).

## Fuera de alcance

Layout, orden de secciones y componentes nuevos. Los cambios estructurales van en F4 y F5.

## Hecho cuando

- [ ] Cada texto cambiado tiene su fuente en ego-data, anotada en el PR.
- [ ] Las claves EN y ES están en paralelo.
- [ ] Ningún texto se desborda de 320 a 1440 px.
- [ ] `npm run build` y `npm test` pasan.
