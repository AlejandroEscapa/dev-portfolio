# Portfolio — estado, mapa y hoja de ruta

**Referencia única de continuidad**, actualizada el 11 de noviembre de 2026 para
el estado local de `redesign/ego-v2`. El código y sus pruebas describen la
implementación; `AGENTS.md` y las instrucciones del propietario establecen las
restricciones. Ante una diferencia, comprobarlos antes de actuar. Los demás
planes, handoffs y auditorías son históricos, no instrucciones vigentes.

## Plan activo — proyectos y Ecosistema IA (11 de noviembre de 2026)

**Ajuste visual:** hero con profesión destacada, subrayado de software, espaciado ajustado y accesos a GitHub y LinkedIn; alturas de imágenes coherentes en las filas del bento y mayor presencia para la tarjeta horizontal; se mantiene la adaptación móvil. Proyectos comparte el espaciado vertical de las demás secciones. Las tarjetas de portada y archivo comparten una superficie gris suave y un borde discreto del tema. Los resúmenes de portada tienen un ancho de lectura uniforme; GameVision, MatchVision y Sync cuentan con textos bilingües ajustados.

- [x] Mostrar cinco proyectos en portada: GameVision, MatchVision, Casa Húmedo, BD Películas y Sync; mantener el bento y el orden de lectura.
- [x] Añadir debajo Ecosistema IA con Copiloto + Cerebro y AE Agent Harness, utilizando el mismo bento y las fichas existentes.
- [x] Incorporar el caso Copiloto + Cerebro con descripción bilingüe revisable, sin medios ni enlaces internos; distinguir ambos entornos y mantener el control humano.
- [x] Ofrecer listas separadas mediante parámetros de la ruta existente `/projects`; sin parámetro conserva el catálogo completo y el mosaico de cinco elementos. Mantener navegación de vuelta, teclado y enlaces directos.
- [x] Verificar compilación, pruebas relevantes, ambos idiomas y la composición en escritorio y móvil, incluido 320 px.
- [ ] Revisar con el propietario la redacción y la autorización de publicación del nuevo caso antes de cualquier publicación.

## Estado y alcance

- El trabajo local contiene cambios sin confirmar, incluidos cambios anteriores
  del propietario y archivos de herramientas. Consultar rama y `git status`
  antes de continuar; no descartar ni sobrescribir trabajo existente. Este mapa
  no garantiza que otro checkout, GitHub o producción tengan el mismo estado.
- El trabajo reciente se ha centrado en **proyectos y el hero**. La revisión
  de datos personales, experiencia, formación y contacto sigue pendiente.
- Se han actualizado textos y tecnologías en ambos idiomas, se ha añadido AE
  Agent Harness y se han ajustado tarjetas, fichas y galerías. Aún falta revisar
  fuentes en profundidad, medios y contenido como se indica en la hoja de ruta.
- El propietario pidió añadir las imágenes disponibles y posteriormente
  sustituirlas por las que facilite. En el siguiente equipo, conservar las
  imágenes actuales hasta recibir y revisar las nuevas.
- El propietario autorizó el 11 de noviembre un push de esta rama para una
  preview protegida. Merge, PR y publicación de producción siguen pendientes
  de la aprobación exigida en `AGENTS.md`.

## Mapa de la aplicación

```text
index.html → src/main.tsx → LanguageProvider → src/App.tsx
  /              → src/pages/Index.tsx
  /projects      → src/pages/ProjectsArchive.tsx
  /projects/:id  → src/pages/ProjectCase.tsx
  resto / ID desconocido → src/pages/NotFound.tsx
```

- `src/data/case-studies.ts`: siete casos. Portada y lista de proyectos: GameVision, MatchVision, Casa Húmedo, BD Películas y Sync. Ecosistema IA: Copiloto + Cerebro y AE Agent Harness. El catálogo completo sigue disponible en `/projects`.
- `src/i18n/translations.ts` y `src/context/LanguageContext.tsx`: textos ES/EN e idioma persistente.
- `src/pages/ProjectsArchive.tsx`: `/projects` muestra el catálogo completo; `?area=projects` y `?area=ai` muestran las listas respectivas. Reutiliza el mosaico editorial de cinco elementos; comprobar grupos incompletos y orden en móvil.
- `src/pages/ProjectCase.tsx`, `src/components/ProjectGallery.tsx` y
  `src/components/ProjectMedia.tsx`: fichas, medios y fallback geométrico.
  Con cero o un recurso no se muestran controles; con varios se recorren los
  disponibles. Sync, Copiloto + Cerebro y AE Agent Harness muestran botón de GitHub desactivado y
  contacto. GameVision y MatchVision tienen enlaces públicos configurados.
- Los seis casos anteriores muestran imágenes en `public/images/projects/`; Casa Húmedo
  también usa un vídeo en `public/videos/`. Sync muestra capturas con datos
  ficticios; AE Agent Harness usa ilustraciones conceptuales; MatchVision usa
  su logotipo. Estas imágenes se añadieron para revisión local a petición del
  propietario, quien prevé aportar otras. Revisar procedencia y publicación de
  medios antes de cualquier despliegue según `AGENTS.md`.
- `src/components/Nav.tsx` y `src/components/RouteScroll.tsx`: navegación,
  idioma, anclas, foco y restauración. El retorno de cada caso depende de su
  origen; un enlace directo vuelve al archivo.
- `src/lib/route-metadata.ts`, `src/App.tsx`, `index.html` y `vite.config.ts`:
  metadatos y HTML de rutas generado durante la compilación.
- `src/components/Tools.tsx`, `Experience.tsx` y `Education.tsx`: stack,
  experiencia y formación. `src/pages/Index.tsx` y `src/lib/config.ts` usan
  `portfolio.config.json` para contacto `mailto:` y perfiles; no hay backend.
- `src/styles/tokens/*.json` es la fuente de tokens; `npm run tokens` genera
  `src/styles/generated/`. No editar los generados manualmente. Componentes de
  la antigua interfaz pueden seguir en `src/` sin estar montados; verificar
  sus referencias antes de tocarlos.

## Hoja de ruta activa: proyectos

### Completado localmente

- [x] Incorporar AE Agent Harness y un grupo de IA; mantener los seis casos.
- [x] Actualizar descripciones y tecnologías propuestas; aclarar en Sync que
  el coaching con IA se plantea para una fase posterior.
- [x] Distinguir categoría académica/personal y desactivar el botón de GitHub
  para los repositorios privados, manteniendo contacto.
- [x] Eliminar diapositivas vacías y actualizar pruebas de catálogo y galería.

### Pendiente para terminar los proyectos

1. Contrastar README y código relevante de los cuatro repositorios con el
   estado actual; anotar fuentes y separar implementación, planes y dudas. La
   revisión anterior fue principalmente documental, no una comprobación completa
   de funcionalidad. Revisar también descripciones, demos y medios existentes
   de BD Películas y Casa Húmedo antes de dar el contenido por cerrado.
2. Inspeccionar imágenes de las carpetas de planificación de GameVision y
   determinar si son capturas o propuestas; buscar material real para Sync y
   MatchVision. Valorar un diagrama identificado para AE Agent Harness. Usar
   datos ficticios para demostraciones y revisar privacidad, terceros y permisos.
3. Presentar al propietario una selección concreta de medios nuevos o privados
   para revisión y aprobación explícita antes de publicarlos. Optimizar los
   aprobados y proporcionar texto alternativo en ambos idiomas.
4. Revisar el contenido y la composición de las siete fichas y tarjetas con esos
   recursos; conservar una indicación honesta cuando no exista material real.
5. Verificar el mosaico descrito arriba; comprobar siete casos y
   grupos incompletos, teclado, móvil y orden. Mantener el regreso al origen.
6. Verificar de nuevo visibilidad de repositorios, destinos de demos y textos
   personales antes de publicar. Los repositorios Sync y AE Agent Harness se
   observaron privados el 9 de noviembre; su visibilidad puede cambiar.
7. Ejecutar comprobaciones relevantes y presentar una revisión local del
   contenido, imágenes y enlaces que quedarían públicos.

**Material preparado para revisión:** `docs/media-review/` contiene tres
ilustraciones conceptuales de AE Agent Harness, capturas de las demos de BD
Películas y Sync con datos sintéticos, la bienvenida de GameVision capturada en
el emulador y el logotipo original de MatchVision. Sus versiones optimizadas
están conectadas al desarrollo local para revisión.
GameVision se ejecutó con configuración de prueba; su contenido dependiente de
servicios no cargó. MatchVision no se ejecutó en iOS. Sync mezcla idiomas y
etiqueta «AI Insights» una pantalla de demostración; contrastar su significado
con los análisis basados en reglas documentados. Las ilustraciones no son
capturas de una aplicación; revisar permisos de medios y de imágenes de terceros
antes de incorporarlos o publicarlos.

### Para retomar en casa

- Continuar en `redesign/ego-v2`; comprobar rama, cambios locales y remoto antes
  de traer o modificar nada. No asumir que este checkout es idéntico al otro.
- Instalar dependencias con `npm ci` si hace falta y arrancar `npm run dev`.
  Vite suele elegir el puerto 8080; comprobar la dirección que imprima.
- Próximo paso: recibir del propietario las imágenes que quiere utilizar y
  reemplazar o complementar las actuales; revisar las siete fichas y galerías.
  GameVision solo pudo capturarse en bienvenida con servicios de prueba;
  MatchVision dispone de su logotipo, no de capturas de la app iOS.
- Sync se capturó en modo showcase con datos ficticios; sus imágenes mezclan
  idiomas y muestran una etiqueta de IA que no demuestra coaching con IA.
  AE Agent Harness usa ilustraciones conceptuales. BD Películas incluye
  portadas de terceros: revisar su uso antes de publicarlas.
- Mantener el fallo de la prueba de contacto
  documentados más abajo; no tratarlos como resueltos.
- Los archivos locales de configuración de herramientas y capturas auxiliares
  no incluidos en el commit pueden existir solo en el equipo de origen. No
  sobrescribirlos ni inferir que son necesarios en otro equipo.

## Etapas posteriores, fuera del alcance actual

La auditoría editorial y visual del 11 de noviembre tiene su propio plan de
ejecución por fases en
[docs/design/2026-11-11-roadmap-anti-slop.md](design/2026-11-11-roadmap-anti-slop.md).
Es una guía pendiente: no implica que sus fases estén implementadas ni cambia
las aprobaciones de publicación descritas aquí.

1. Revisar con el propietario perfil, experiencia, formación, certificaciones,
   tecnologías generales y contacto con fuentes verificadas.
2. Refinar interfaz general, experiencia móvil, navegación y página 404;
   preservar accesibilidad y la identidad editorial.
3. Revisar la web completa en idiomas, tamaños, teclado, movimiento reducido,
   enlaces, metadatos y rendimiento; usar lector de pantalla si está disponible.
4. Presentar versión local y contenido exacto para revisión. Acordar audiencia
   y efecto de la preview y obtener las aprobaciones exigidas por `AGENTS.md`
   antes de push, integración o publicación. Verificar la versión publicada.

## Última verificación registrada

El 11 de noviembre: compilación correcta; 139 pruebas unitarias aprobadas;
lint sin errores y con 10 avisos; presupuesto de recursos aprobado con poco
margen (77,3 de 80 KB de JavaScript comprimido). La suite de navegador obtuvo
32/33: sigue fallando la comprobación conocida del texto de contacto «opens
your email app». Las pruebas de proyectos, navegación y móvil pasaron. Revisar
la redacción y autorización del caso de incidencias antes de publicar en
producción.

### Registro anterior

El 9 de noviembre, tras añadir las imágenes: `npm run build` pasó; `npm test`
pasó con 138 pruebas; `npm run lint` terminó sin errores y con 10 avisos de
Fast Refresh; `npm run perf:budget` pasó con poco margen de JavaScript. En la
suite completa de navegador pasaron 32 de 33: falló la prueba de contacto
`home exposes the approved identity, content and contact path` porque no se
mostraba el texto esperado «opens your email app». No se modificó contacto por
estar fuera de alcance. Las pruebas de proyectos y galería pasaron en esa
ejecución. Repetir comprobaciones tras cambios;
estas cifras no verifican versiones posteriores.

`npm run dev`, `npm run build`, `npm run preview`, `npm run typecheck`,
`npm run lint`, `npm test`, `npm run test:e2e`, `npm run tokens:test` y
`npm run perf:budget` están definidos en `package.json`. Playwright usa el
preview configurado en `playwright.config.ts`. CI ejecuta las comprobaciones
en PR y pushes a `main`, no necesariamente en pushes de otras ramas. No ejecutar
`npm run onboard` salvo petición expresa: reescribe `portfolio.config.json`.
