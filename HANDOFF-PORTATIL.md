# Handoff para continuar el portfolio en el portátil

Actualizado: 15 de noviembre de 2026. Este documento permite retomar el trabajo sin depender del historial del chat. No sustituye el roadmap: resume el estado y señala dónde continuar.

## 1. Repositorio y estado de sincronización

- Repositorio GitHub: `https://github.com/AlejandroEscapa/dev-portfolio`
- Rama vigente: `main`
- Checkout de trabajo de esta sesión: `C:\Users\Usuario\.codex\visualizations\2026\10\29\01a18a04-001a-71e0-bb2f-493fca389576\ego-v2`
- Último commit confirmado en `main` y `origin/main`: `5ef1685` — `feat: complete portfolio redesign and project media`.
- La rama actual está basada en ese commit. **No está limpia:** la consolidación documental posterior tiene cambios locales sin commit ni push. Esos cambios no estarán en el portátil al clonar/pullar hasta integrarlos.
- Hay una etiqueta local `archive/next-level-fase-2` que conserva historia anterior.
- Existe otra carpeta antigua, `C:\Users\Developer\Desktop\Proyectos\Portfolio\main\dev-portfolio`, en estado detached y con cambios locales de la versión anterior. No usarla como fuente vigente ni borrarla/resetearla sin inspeccionar antes sus cambios.

### Cambios documentales pendientes de sincronizar

Se consolidó el contexto y se retiraron documentos históricos redundantes. Entre los archivos nuevos o modificados están:

- `AGENTS.md`, `PRODUCT.md`, `README.md`, `docs/CODEBASE-MAP.md`
- `DESIGN.md`, `docs/content/CONTENT.md`
- `docs/design/2026-11-11-auditoria-anti-slop.md`
- `docs/design/2026-11-11-roadmap-anti-slop.md`
- `docs/superpowers/specs/2026-11-14-experiencia-proximo-nivel.md`
- Este handoff: `HANDOFF-PORTATIL.md`

También hay eliminaciones de planes, handoffs y notas históricas. La intención fue dejar el roadmap como único backlog activo, preservar el mapa de código, la referencia de diseño y la matriz de contenido, y conservar el brainstorm de experiencia porque aún requiere decisión. **Las eliminaciones son locales y forman parte del mismo cambio documental pendiente.** Revisar el diff completo antes de hacer commit; no mezclarlo con cambios de código nuevos sin entenderlos.

## 2. Cómo abrirlo en el portátil

Si todavía no existe una copia local:

```powershell
git clone https://github.com/AlejandroEscapa/dev-portfolio.git
cd dev-portfolio
git switch main
npm install
npm run dev
```

Si ya existe una copia correcta:

```powershell
cd <ruta-de-tu-clon>
git status --short --branch
git switch main
git pull --ff-only origin main
npm install
npm run dev
```

El servidor Vite usa normalmente `http://localhost:8080`; si ese puerto está ocupado, arrancar con `npm run dev -- --port 8081`. La consolidación documental descrita arriba solo llegará al portátil después de guardarla en un commit y subirlo desde el checkout que la contiene; no ejecutar `reset`, `clean` o checkout destructivo para resolver las diferencias.

## 3. Qué versión es la vigente

El rediseño reemplazó la antigua página de escritorio simulado (dock, terminal y ventanas) por un portfolio editorial adaptable. No retomar instrucciones de esa versión ni la carpeta `estructura` antigua como base de implementación. `main` y el commit `5ef1685` son la fuente del código vigente.

Stack principal: Vite 5, React 18, TypeScript, Tailwind v4, React Router, Framer Motion, GSAP/ScrollTrigger y Lenis. La web tiene portada, archivo `/projects`, detalles `/projects/:id` e idioma ES/EN. Los tokens fuente están en `src/styles/tokens/`; los archivos de `src/styles/generated/` se regeneran con `npm run tokens`.

Documentos vigentes y su propósito:

| Documento | Para qué sirve |
| --- | --- |
| `AGENTS.md` | Reglas del proyecto, arquitectura real y convenciones de modificación. |
| `docs/CODEBASE-MAP.md` | Mapa del código y registro del estado del repositorio. |
| `docs/design/2026-11-11-roadmap-anti-slop.md` | Único roadmap de trabajo pendiente; seguir sus dependencias y criterios de cierre. |
| `docs/design/2026-11-11-auditoria-anti-slop.md` | Hallazgos de auditoría que el roadmap integra; referencia/evidencia, no backlog independiente. |
| `docs/superpowers/specs/2026-11-14-experiencia-proximo-nivel.md` | Brainstorm y decisiones abiertas para Experiencia. |
| `DESIGN.md` | Dirección visual y principios que deben conservarse. |
| `docs/content/CONTENT.md` | Fuentes, límites de publicación y afirmaciones por verificar. |
| `PRODUCT.md` | Contexto del producto/proyectos y alcance aprobado. |

## 4. Estado funcional y verificación conocida

En `5ef1685` se integraron 26 commits de redesign y cambios de código, medios y documentación. En esa revisión pasaron `npm run build` (incluye typecheck) y 144 pruebas en 38 archivos. No usar ese resultado como prueba de cambios posteriores: las modificaciones documentales actuales aún no se han sincronizado y no se ha vuelto a ejecutar el build.

Límites de la evidencia anterior:

- No se confirmó que Vercel publique exactamente `5ef1685`.
- No se hizo una auditoría integral de accesibilidad, rendimiento, navegación E2E o todas las rutas, resoluciones e idiomas.
- La inspección visual de navegador fue parcial; no equivale a revisar cada pantalla.
- Se observó un aviso de React sobre `fetchPriority` y avisos de configuración de Vite. El roadmap pide evaluar su impacto antes de cambiar dependencias.
- El servidor local que se arrancó durante la sesión no debe darse por activo tras cambiar de equipo.

## 5. Decisiones y preferencias ya acordadas

- Primero se implementan estructura y diseño; la revisión integral del copy ES/EN queda al final, después de las fases visuales 1, 3, 4, 5 y 6.
- Mantener los siete casos actuales, las traducciones ES/EN y la sección «Ecosistema IA».
- No inventar cargos, resultados, métricas, fechas ni capacidades. Separar producto funcional, demo con datos ficticios, concepto, previsto y no verificado.
- No atribuir al usuario creación/propiedad del WMS ajeno; no añadir WMS como proyecto.
- Mantener galerías actuales y medios/encuadres aprobados; evitar zoom global o recortes automáticos indiscriminados.
- El detalle de proyecto tiene su contenido inferior abierto y estático; no reintroducir acordeones contra la petición del usuario.
- Las certificaciones usan un bento 2×2; el fondo aurora y la identidad editorial actual son la base.
- La autorización anterior para reemplazar y subir `main` ya se ejecutó. No implica permiso automático para futuras publicaciones.

## 6. Próximo trabajo: experiencia

El usuario acaba de pedir un brainstorm con Impeccable/Taste para replantear la sección de experiencia: quiere cuestionar la composición, no dar por hecho cards o timeline, mantener cards de experiencia breves si encajan, y priorizar visualmente el desarrollo frente a cocina/logística.

El documento de alternativas recomienda como punto de partida dos capítulos: las tres experiencias de software visibles en una timeline editorial vertical y, debajo, experiencia anterior compacta con empresas y fechas. Sigue siendo **propuesta, no decisión aprobada ni implementación**. El usuario aún debe decidir aspectos sustanciales recogidos en la especificación:

1. Si contamos explícitamente la transición desde hostelería a software.
2. Si Creators Co. recibe más espacio que MAS Ingeniería y Leasba.
3. Si UDON, PEZ TOMILLO, Alsea y Hilton Foods quedan en filas separadas o agrupadas.
4. Si los periodos actuales están confirmados para publicación.
5. Si hay motivo para conservar el modo «Ver experiencia completa».

Antes del siguiente rediseño, revisar `src/components/Experience.tsx`, los datos ES/EN en `src/i18n/translations.ts`, estilos asociados y el contexto en `docs/superpowers/specs/2026-11-14-experiencia-proximo-nivel.md`. Presentar las alternativas contra la página real y conectar la recomendación con el lenguaje visual del sitio. No cambiar todavía la UI hasta cerrar la dirección con el usuario.

## 7. Roadmap de cierre

La ruta consolidada mantiene IDs de fase para preservar referencias, pero el orden acordado es:

**0 → 1 → 3 → 4 → 5 → 6 → 2 → 7 → 8**

En términos prácticos:

1. **Fase 0:** verificar fuentes, funcionamiento real, privacidad de capturas y alcance publicable de los siete proyectos.
2. **Fase 1:** hacer que las fichas de proyecto sean específicas, proporcionales y sin placeholders/repeticiones.
3. **Fase 3:** decidir e implementar la jerarquía de Experiencia.
4. **Fase 4:** hacer el stack esencial legible sin depender de interacción.
5. **Fase 5:** revisar jerarquía del archivo, medios, portadas y encuadres proyecto por proyecto.
6. **Fase 6:** corregir ritmo y formación, después revisar visualmente y consolidar detalles.
7. **Fase 2:** pasada integral de copy, voz y traducciones cuando estructura/medios estén estables.
8. **Fases 7–8:** verificación integral, documentación final y cierre/publicación según el roadmap.

Consultar el roadmap para dependencias, archivos, criterios de aceptación y tareas completas. No mantener una checklist paralela aquí.

## 8. Precauciones al continuar

- Primero inspeccionar `git status --short --branch`, `git log -1` y el diff. Hay cambios locales documentales que se deben conservar.
- No asumir que el escritorio de Usuario y el checkout del portátil son el mismo árbol sincronizado.
- No borrar la carpeta antigua de Developer ni sus cambios sin inventariarlos.
- No publicar contenido nuevo derivado de repositorios privados, capturas personales o documentación auxiliar sin revisar las restricciones de `CONTENT.md` y del roadmap.
- Tras sincronizar el cambio documental, empezar por la decisión de Experiencia y luego seguir el orden acordado; no saltar directamente al copy general.

