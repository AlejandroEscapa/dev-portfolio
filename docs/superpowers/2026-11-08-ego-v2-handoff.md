# EGO v2 — continuidad al cambiar de equipo

> **Histórico:** instantánea del 8 de noviembre. El único estado y plan vigente
> está en [docs/CODEBASE-MAP.md](../CODEBASE-MAP.md); no asumir que las cifras,
> autorizaciones o la implementación descritas abajo siguen vigentes.

Fecha: 8 de noviembre de 2026. Rama de trabajo: `redesign/ego-v2` en
`AlejandroEscapa/dev-portfolio`. Antes de continuar, comprobar `git status`, la
rama y los commits locales y remotos; no asumir que dos checkouts son iguales.
Ver `AGENTS.md` para límites de privacidad, contenido y publicación, y
`docs/CODEBASE-MAP.md` para los archivos activos.

## Cambios de esta etapa

- Portada: «Mis proyectos» / «My projects» y enlace con el total calculado del
  catálogo. Se conserva el catálogo de cinco casos y el orden existente.
- Archivo `/projects`: mosaico editorial asimétrico reutilizando `ProjectMedia`,
  con patrón de cinco tarjetas, manejo de filas incompletas y móvil en columna.
- Experiencia: tres filas verticales con acordeón Radix de apertura exclusiva;
  la vista completa de la cronología permanece accesible debajo.
- Formación: carril de certificaciones a todo el ancho, sin flechas, con barra
  de scroll, gesto táctil, arrastre de ratón y navegación de teclado.
- Contacto: composición editorial con invitación bilingüe, correo principal y
  enlaces secundarios. El correo abre el cliente; no existe envío automático.
- Se mantienen las rutas, las traducciones y el regreso al origen del detalle.

## Verificación local

Se ejecutaron compilación con typecheck, 134 pruebas unitarias y 31 pruebas de
navegador. La prueba del mosaico ejercita grupos
de 1 a 10 elementos; la navegación se comprobó en ambos idiomas, a 320px y con
movimiento reducido. Lint terminó sin errores y con 10 avisos existentes de
Fast Refresh. El presupuesto de rendimiento pasó: el JavaScript principal quedó
en 77,7 KB gzip de un límite de 80 KB, con poco margen. Estas cifras describen
la verificación de esta etapa: al cambiar
dependencias o código hay que repetir las comprobaciones pertinentes.

En este equipo se repararon dependencias locales para arrancar Vite; no son
archivos de proyecto. En otro equipo instalar según `package-lock.json` y usar
Node/npm compatibles. Para desarrollo: `npm run dev` (puerto 8080 según Vite),
o `npm run dev -- --port 8081` si el puerto está ocupado.

## Material local y publicación

`.taste-skill/` contiene capturas locales de revisión y se conserva fuera del
commit. Otros archivos sin seguimiento pueden existir solo en el otro checkout;
revisarlos allí sin borrarlos ni incorporarlos automáticamente.

El propietario autorizó el push de esta etapa tras revisar su posible efecto
en la preview. El 8 de noviembre la consulta de `spark-portfolio` mostraba SSO
activo para despliegues fuera de dominios personalizados y ningún dominio
asignado a `redesign/ego-v2`. Esto es una observación puntual, no una garantía
para futuras publicaciones. No se autorizó un merge ni un despliegue de
producción como parte de esa aprobación de preview. Comprobar el resultado real
del push y la configuración antes de cualquier publicación posterior.
