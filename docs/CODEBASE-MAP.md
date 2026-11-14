# Portfolio — estado, mapa y hoja de ruta

**Referencia única de continuidad**, actualizada el 12 de noviembre de 2026 para
el estado local de `redesign/ego-v2`. El código y sus pruebas describen la
implementación; `AGENTS.md` y las instrucciones del propietario establecen las
restricciones. Ante una diferencia, comprobarlos antes de actuar. Los demás
planes, handoffs y auditorías son históricos, no instrucciones vigentes.

## Estado y alcance al 12 de noviembre de 2026

Rama de trabajo: `redesign/ego-v2`. Comprobar siempre `git status` y remoto:
este documento no garantiza que producción ni otro checkout estén sincronizados.
El propietario ha autorizado el 12 de noviembre actualizar la documentación y
hacer commit y push de todos los cambios pendientes, incluido el fondo aurora.
Esta autorización no incluye merge a `main` ni un despliegue manual a producción.

### Cambios incorporados

- Portada con cinco proyectos y bloque Ecosistema IA con otros dos casos.
- GameVision: galería de búsqueda, ficha y noticias, en ese orden.
- MatchVision: galería de inicio, partidos y ajustes. Partidos muestra un estado
  vacío real. Se excluye la captura de perfil con correo personal visible.
- Ambas galerías usan tres WebP proporcionados por el propietario, conservan
  proporciones y tienen textos alternativos ES/EN. Sus tarjetas usan la primera
  captura; bienvenida y logotipo anteriores permanecen como recursos históricos.
- Certificaciones: cuadrícula 2 × 2 desde 640 px, una columna por debajo;
  se retiró la lógica de arrastre. Cada tarjeta incluye descripción breve ES/EN.
  BIG School tiene su marca de agua suavizada al 3,5 %; las demás al 10 %.
- Experiencia: acordeón editorial con separadores, sin cajas ni fotos borrosas;
  título y resumen juntos a la izquierda. Desarrollo empieza abierto y vuelve
  a abrirse al regresar de la cronología completa. Se conservan puestos y fechas.
- Fondo aurora compartido entre rutas, conectado desde App. Dos capas CSS con
  el token `primary` reaccionan al scroll mediante un listener pasivo y rAF;
  movimiento reducido desactiva sus transformaciones. El retrato usa máscara
  radial. Véase [registro de aurora](superpowers/plans/2026-11-12-aurora-redesign.md).
- Se incluyen las capturas auxiliares existentes en `.taste-skill/polish-final/`
  y recursos locales de certificaciones y stack. No todos están referenciados
  por la UI; conservar su distinción respecto a medios activos.

### Fuentes de las certificaciones

- Elev8: credencial enlazada en Education y descripción pública de la formación
  del propietario (Cursor y MCP). No se verificó el programa completo.
- IBM: [Artificial Intelligence Fundamentals](https://www.ibm.com/training/badge/artificial-intelligence-fundamentals).
- BIG School: [presentación del curso con agentes](https://es.linkedin.com/posts/big-school_5-razones-para-no-perderte-el-nuevo-curso-activity-7470769315475038208-_VQN).
- Scrum: [temario de IBM en Coursera](https://www.coursera.org/learn/agile-development-and-scrum).

Los enlaces individuales de Credly y Credsverse no fueron accesibles durante
esta consulta. La descripción resume contenidos, no acredita dominio profesional.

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
  ficticios; AE Agent Harness usa ilustraciones conceptuales; GameVision y
  MatchVision usan las galerías de capturas descritas arriba. Estas imágenes se añadieron para revisión local a petición del
  propietario, quien prevé aportar otras. Revisar procedencia y publicación de
  medios antes de cualquier despliegue según `AGENTS.md`.
- `src/components/Nav.tsx` y `src/components/RouteScroll.tsx`: navegación,
  idioma, anclas, foco y restauración. El retorno de cada caso depende de su
  origen; un enlace directo vuelve al archivo.
- `src/lib/route-metadata.ts`, `src/App.tsx`, `index.html` y `vite.config.ts`:
  metadatos y HTML de rutas generado durante la compilación.
- `src/components/Tools.tsx`, `Experience.tsx` y `Education.tsx`: stack,
  acordeón editorial y formación con cuadrícula de certificaciones. `src/pages/Index.tsx` y `src/lib/config.ts` usan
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
2. Preparar vídeos breves coherentes para GameVision y MatchVision a partir
   de los originales. No están incorporados a sus fichas; las referencias
   `/gamevision-demo.mp4` y `/matchvision-demo.mp4` en datos heredados no
   corresponden a archivos presentes. Revisar grabaciones completas antes
   de extraer nuevos medios. Buscar material real para Sync si procede.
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
Películas y Sync con datos sintéticos y los medios iniciales de los dos TFM.
Las galerías actuales de GameVision y MatchVision usan nuevos WebP en
`public/images/projects/`, procedentes de los originales del propietario. Sus versiones optimizadas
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
- Próximo paso: revisar las siete fichas y preparar la edición de los vídeos
  de los TFM. Las capturas de GameVision y MatchVision ya están incorporadas.
  No confundirlas con la captura inicial del emulador y el logotipo anteriores.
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

El 12 de noviembre, antes de documentar y publicar: build y typecheck correctos;
las tres pruebas de certificaciones pasaron. Se comprobó el acordeón de
experiencia a 1440 y 320 px: Desarrollo abierto, apertura de otra categoría y
sin desbordamiento horizontal. Estas comprobaciones no equivalen a una suite
completa. El registro de aurora enlazado arriba documenta sus comprobaciones,
fallos de pruebas por expectativas de contenido antiguas y el presupuesto de
JS excedido; no tratarlos como resueltos por actualizar la documentación.

### Registro del 11 de noviembre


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

## Capturas de GameVision actualizadas — 13/11/2026

Se usan los recortes originales `gameSearch2.png`, `gameDetails2.png`, `main2.png`
y `share2.png` de la carpeta Imagenes GameVision del propietario. Orden: búsqueda
(portada), ficha, noticias y compartir. Versiones WebP en `public/images/projects/`,
con dimensiones 1080×796, 1080×1528, 1080×949 y 1080×706. Sin zoom adicional.
Los originales permanecen intactos. Esta selección sustituye las tres capturas
anteriores descritas en apartados históricos; MatchVision y Sync no cambian.

## MatchVision — selección del 13/11/2026

La selección vigente es logotipo (también portada), ligas (`HomeScreen2.png`),
noticia (`HomeScreene2.png`) y ajustes (`SettingsScreen2.png`). Optimización WebP
con proporciones originales, sin zoom. Se retira la pantalla vacía de partidos
de la galería. `ProfileScreen2.png` se excluye por su correo visible. Esta
selección sustituye el orden y medios de MatchVision descritos anteriormente.

Actualización posterior del 13/11: se vuelven a importar los cuatro archivos
terminados en 2, incluidos perfil y los tamaños actualizados de noticia y ajustes.
La galería vigente tiene cinco medios: logo, ligas, noticia, perfil y ajustes.
El PNG `matchvision-mark-transparent.png` es una versión con alpha generada con
imagegen; no se conecta a la UI porque introduce variaciones de color respecto
al logo original. Se conserva como recurso independiente para revisión.

Último ajuste del 13/11: ambos TFM empiezan con su logo original, centrado
sobre el fondo gris secondary. Se integra su fondo claro mediante mix-blend-mode:
darken; GameVision aplica contrast(1.1) para igualar el fondo casi blanco. El PNG
generado de MatchVision sigue sin utilizarse. GameVision usa logo.png proporcionado
por el propietario, optimizado en gamevision-logo.webp, y conserva después las
cuatro capturas. Ambos casos tienen cinco diapositivas. MatchVision vuelve a
importar todas las versiones 2 con sus nuevos tamaños (noticia 1080×1108 y ajustes
1080×1033). No se han cambiado los originales.

## BD Películas — imágenes del Escritorio (13/11/2026)

La galería vigente sustituye las cinco referencias anteriores por bd1.png a
bd5.png proporcionados en el Escritorio. Orden: catálogo (también portada),
recomendaciones, gustos, comparativa de valoraciones y lista completa. Versiones
WebP en public/images/projects/bd-peliculas-{catalogo,recomendaciones,gustos,
valoraciones,lista}.webp. Se conservan proporciones y contenido completos con
object-fit: contain, centrado y padding interior común de .75rem a 1.25rem.
El espacio libre varía con la relación de aspecto; no se fuerza el relleno ni
se recorta contenido para igualarlo. Alt ES/EN describen las capturas sin
atribuirles datos ficticios. Los originales permanecen intactos en el Escritorio.

### Sync — logo añadido el 13/11/2026

La portada y primera diapositiva usan `public/images/projects/sync-logo.png`,
copia del logo transparente proporcionado por el propietario. La galería
continúa con `sync-panel.webp`, `sync-metricas.webp` y `sync-analisis.webp`.
Las capturas muestran datos ficticios y no se han modificado.

### Sync — nuevas capturas del propietario (13/11/2026)

Galería vigente: logo, panel 1 y 2, métricas 1 y 2, análisis 1 PNG y JPG,
y patrones. Las siete capturas del Escritorio se han convertido a WebP sin
pérdida, con dimensiones y encuadre intactos y margen interior común; se
conservan ambas versiones de análisis 1 a petición del propietario. El contenido
de bienestar es de demostración; la etiqueta «AI Insights» en la imagen no
prueba coaching con IA, que sigue descrito como previsto.

El propietario solicitó retirar la segunda captura de análisis repetida (la
versión JPG). La galería vigente tiene siete medios: logo y seis capturas.

### Casa Húmedo — medios actualizados (13/11/2026)

La galería vigente contiene portada, filosofía,
vídeo de filosofía, vídeo de carta, ubicación, resumen y reserva. Las cinco
capturas están optimizadas como WebP en public/images/projects/casa-*.webp.
Los dos vídeos están en public/videos/casa-*-sin-audio.mp4: copias de las
grabaciones del propietario sin pista de audio, con pósteres extraídos del
vídeo y carga preload=none. La grabación de carta pesa aproximadamente 6,5 MB
y la de filosofía 0,6 MB; solo se solicitan al reproducir según el navegador.
El encuadre de detalle usa contain y margen interior; los controles se adaptan
a siete elementos en móvil. Los textos indican que el restaurante y las
reservas son un concepto ilustrativo. Los originales permanecen en el Escritorio.
