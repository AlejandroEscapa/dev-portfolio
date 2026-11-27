# F5 · Resto de la home

**Skill:** `/impeccable layout` + `/impeccable harden` · **Rama:** `fase/f5-home` · **Depende de:** F2 (copy) y F4 (que la galería ya esté resuelta)

## Objetivo

Subir la home al nivel de las páginas de detalle. Hoy el detalle se siente como "producto" y la home como "plantilla cuidada".

## Qué cubre

**Cómo trabajo** (`src/components/Tools.tsx`)
- Hoy todos los paneles empiezan cerrados, así que el stack queda oculto tras clics.
- Las etiquetas giradas sobre fotos desenfocadas tienen poco contraste.
- [Pref] Las fotos (móvil, portátil, servidor) parecen de banco de imágenes.
- Propuesta: cuatro columnas estáticas (**Móvil, Frontend, Backend y datos, IA aplicada**) que distingan "en producción" de "en formación", que es lo que ya separa `skills.md`. Sin fotos y sin acordeón.

**Experiencia** (`src/components/Experience.tsx`)
- El copy de entrada y el título de capítulo vienen de D5 y D6 en F2.
- Hostelería en una línea por puesto, sin las etiquetas de soft skills ("Disciplina", "Trabajo bajo presión").
- [Pref] La columna mide unos 380 px en 1440. Revisa el ancho.
- Se mantienen los dos capítulos de acordeón independientes, abiertos al cargar (AGENTS.md).

**Formación y certificaciones** (`src/components/Education.tsx`)
- Los logos desenfocados del fondo se renderizan dos veces y solo meten ruido. Se deja solo el logo pequeño.
- Se mantiene la rejilla de dos columnas, que se apila en pantallas estrechas.

**Contacto** (`src/pages/Index.tsx:89`, `src/lib/contact-mailto.ts`)
- En el DOM el orden es email → mensaje → botón, pero visualmente el botón aparece junto al email, antes del mensaje. El orden visual tiene que seguir al del DOM (WCAG 1.3.2).
- El mensaje es un `textarea` de una sola fila. Debe ser multilínea.
- No hay un email visible en texto como alternativa. Se añade.
- El título se unifica con D7 de F2.
- El borde de los inputs queda por debajo de 3:1 frente al fondo (WCAG 1.4.11). Sube a 3:1 o más.
- El placeholder usa el color de texto al 50 % de opacidad. Debe cumplir contraste.
- Sigue quedando claro que se abre el cliente de correo del visitante.

**Nav y footer** (`src/components/Nav.tsx`, footer en `Index.tsx:102`)
- Las etiquetas de la nav coinciden con los H2 (el copy viene de F2).
- El idioma se cambia con una bandera de España. Pasa a un conmutador de texto `ES · EN` (el comportamiento lo resuelve F3).
- Footer con D8 más enlaces a GitHub, LinkedIn y el email.

**Movimiento.** El `translateY` del hover en las tarjetas no se desactiva con `prefers-reduced-motion`. Hay que protegerlo.

## Archivos permitidos

`src/components/Tools.tsx`, `src/components/Experience.tsx`, `src/components/Education.tsx`, `src/components/Nav.tsx`, `src/pages/Index.tsx`, `src/index.css`, `src/styles/tokens/*` (regenerando con `npm run tokens`), `src/i18n/translations.ts` (solo claves de esta fase) y sus tests.

## Fuera de alcance

La galería de proyectos (F4) y el rendimiento de imágenes y fuentes (F6).

## Hecho cuando

- [ ] El stack se ve completo sin hacer clic.
- [ ] En contacto, el orden de tabulación coincide con el visual, y el email se ve en texto.
- [ ] Bordes de input de 3:1 o más, medidos y anotados en el PR.
- [ ] Con `prefers-reduced-motion` no hay `translateY` en hover.
- [ ] Revisado de 320 a 1440 px en ES y EN, y con teclado.
- [ ] `npm run build`, `npm test`, `npm run lint` y `npm run test:e2e` pasan.
