# F7 · Diferenciales

**Skill:** `superpowers:brainstorming` primero, y después `/impeccable` para construir · **Rama:** `fase/f7-diferenciales` · **Depende de:** F2–F6, y de la aprobación del dueño para contenido y medios

## Objetivo

Lo que separa este portfolio de uno junior correcto: demostrar con hechos el perfil de sistemas, integraciones e IA aplicada. Todo de forma sobria, sin tendencias que no aporten.

## Qué cubre

Son candidatos, no un encargo cerrado. El brainstorming decide cuáles entran y en qué orden. Cada uno puede acabar en un PR propio.

1. **Diagrama de sistemas en SVG:** WMS ↔ Magento/Odoo ↔ terminales Android ↔ SQL Server. Es el diferencial más honesto para "sistemas e integraciones" y no necesita capturas privadas. Puede reutilizar el componente de diagrama de F4.
2. **Un caso profesional a fondo**, con contexto, decisión, trade-off y resultado. `kpis.md` sugiere candidatos: audit trail, enrutado de lecturas a una réplica y el copiloto. **Requiere aprobación del dueño** del caso y de cada dato.
3. **Una sección "Cómo uso IA"** con el flujo real: agente → evidencia → verificación humana. Sin chatbot.
4. **`og:image`.** Hoy no existe, y `twitter:card` es `summary`. La imagen sale de la decisión OG de F0. Después se comprueba la tarjeta en LinkedIn. Este punto cubre "Vista previa social" del ROADMAP.
5. **View Transitions** entre la tarjeta y el detalle, sutiles y desactivadas con `prefers-reduced-motion`.
6. **Ilustraciones conceptuales** para Copiloto + Cerebro y AE Agent Harness: una sola imagen por caso. Es un pendiente del ROADMAP. **Requiere aprobación** de la propuesta y de la imagen final.

## Límites

- Nada de 3D, chatbot, terminal falsa ni cursor personalizado.
- Ni CV descargable ni demos nuevas sin aprobación explícita.
- Sin capturas privadas ni material de clientes.
- KPIs solo si F0 los aprobó, con la redacción exacta de `kpis.md`.

## Archivos permitidos

Los decide el plan de cada diferencial. Como referencia: componentes nuevos en `src/components/`, `src/pages/Index.tsx`, `src/pages/ProjectCase.tsx`, `src/data/case-studies.ts`, `src/i18n/translations.ts`, `index.html` y `public/`.

## Hecho cuando

- [ ] Cada diferencial que entre tiene su aprobación de contenido anotada en el PR.
- [ ] El JS sigue dentro del presupuesto (`npm run perf:budget`) y el LCP no empeora.
- [ ] Revisado de 320 a 1440 px en ES y EN, con teclado y con `prefers-reduced-motion`.
- [ ] La tarjeta social se ve bien en LinkedIn (si entra `og:image`).
