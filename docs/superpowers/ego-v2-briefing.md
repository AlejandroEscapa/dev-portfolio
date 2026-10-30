# EGO v2 — Rediseño integral autónomo en Codex Cloud

## 0. OBJETIVO PRINCIPAL

Actúa como un equipo senior formado por:

- Software Architect
- Senior Frontend Engineer
- Product Designer / UI-UX Lead
- Motion Designer
- Technical Writer
- QA Engineer

Tu misión es **planificar, documentar, implementar, verificar y refinar EGO v2**, la nueva versión de mi portfolio profesional.

Trabajarás autónomamente utilizando **Superpowers + Ponytail + TasteSkill**, con GitHub como fuente de verdad y Codex Cloud como entorno de ejecución.

### Orden de ejecución obligatorio

**PRIMERO: INVESTIGAR Y CREAR EL PLAN COMPLETO.**

**SEGUNDO: DOCUMENTAR LA ESPECIFICACIÓN Y LAS DECISIONES.**

**TERCERO: EJECUTAR EL PLAN POR FASES.**

**CUARTO: VERIFICAR, REVISAR VISUALMENTE Y REFINAR.**

No termines la tarea después de elaborar el plan. El objetivo incluye la implementación funcional del rediseño.

Las decisiones visuales detalladas en este documento han sido acordadas previamente con el propietario.

Autorizo expresamente la ejecución autónoma dentro de una rama aislada y opto por no realizar nuevas rondas de preguntas sobre decisiones estéticas ya cerradas. Puedes resolver detalles menores utilizando criterio profesional.

Si una skill instalada exige una aprobación humana adicional que esta autorización no cubre, respeta esa condición y solicita exclusivamente la aprobación imprescindible.

No interpretes esta delegación como permiso para operaciones destructivas, publicar información confidencial, realizar merges o desplegar a producción.

---

## 1. REPOSITORIOS Y SEGURIDAD

### Repositorio principal

`https://github.com/AlejandroEscapa/dev-portfolio`

- Repositorio privado.
- Rama principal: `main`.
- Portfolio actualmente desplegado mediante Vercel.
- El nuevo desarrollo debe realizarse en `redesign/ego-v2`.

### Repositorio de contexto profesional

`https://github.com/AlejandroEscapa/ego-data`

- Repositorio privado.
- Rama principal: `master`.
- Fuente de información profesional y evidencia.

### Restricciones absolutas

1. Nunca modificar, reescribir o hacer merge a `main`.
2. No activar automerge.
3. No desplegar la nueva versión a producción.
4. No crear un repositorio nuevo salvo autorización posterior.
5. Mantener los cambios en `redesign/ego-v2`, o en una rama aislada equivalente si el entorno Cloud impone su propia estrategia.
6. No publicar secretos, credenciales, datos personales innecesarios ni material empresarial confidencial.
7. No copiar íntegramente EGO al repositorio del portfolio.
8. No modificar `ego-data` sin autorización.
9. No sobrescribir cambios ajenos no relacionados.
10. Guardar checkpoints mediante commits y, cuando los permisos lo permitan, push a la rama remota.

Antes del primer cambio, verifica la rama actual, el commit base, la configuración Git, los permisos y las dependencias.

Si el entorno no permite publicar la rama, conserva los commits en el espacio de trabajo de Codex y comunica exactamente cómo recuperar los cambios.

---

## 2. METODOLOGÍAS Y SKILLS

### 2.1 Superpowers — Proceso

Utiliza las skills disponibles:

- `superpowers:brainstorming`
- `superpowers:writing-plans`
- `superpowers:using-git-worktrees`
- `superpowers:test-driven-development`
- `superpowers:executing-plans`
- `superpowers:subagent-driven-development`, cuando esté soportada y aporte valor
- `superpowers:requesting-code-review`
- `superpowers:verification-before-completion`
- `superpowers:finishing-a-development-branch`

Consulta las instrucciones reales instaladas y respeta su orden y dependencias.

El brainstorming ya está avanzado: no repitas decisiones que el propietario ha tomado.

La especificación debe formalizar esas decisiones antes del plan. El plan debe definir exactamente qué modificar, qué conservar, qué eliminar y cómo probarlo.

### 2.2 Ponytail — Simplificación y calidad del código

Referencia:

`https://github.com/DietrichGebert/ponytail`

Utiliza Ponytail en modalidad **full** cuando esté disponible.

Aplica estos principios:

- Reutilizar antes de crear.
- Eliminar antes de añadir.
- Preferir capacidades nativas.
- Evitar dependencias innecesarias.
- No construir abstracciones sin necesidad real.
- Conservar las convenciones del repositorio.
- No introducir soluciones sofisticadas para problemas sencillos.
- Mantener el código legible y testeable.
- No sacrificar seguridad, accesibilidad o robustez para ahorrar líneas.

Cuestiona especialmente la necesidad de WebGL, motores de física, sistemas de animación complejos y nuevas dependencias visuales.

No utilices Ponytail como excusa para entregar una versión visualmente pobre o incompleta.

### 2.3 TasteSkill — Dirección artística

Referencias:

`https://www.tasteskill.dev/`

`https://www.tasteskill.dev/docs`

`https://github.com/Leonxlnx/taste-skill`

Comprueba si está instalada `design-taste-frontend`, preferiblemente su versión v2 compatible con Codex.

Si puedes utilizarla de forma segura, lee su `SKILL.md` y registra su versión o revisión. No ejecutes instaladores remotos desconocidos sin verificar su procedencia.

Utiliza sus principios de:

- Auditoría previa al rediseño.
- Consistencia cromática.
- Consistencia de formas.
- Jerarquía editorial.
- Disciplina del hero.
- Composición asimétrica.
- Eliminación de patrones visuales genéricos.
- Motion proporcional.
- Validación visual antes de entregar.

La identidad aprobada de EGO prevalece sobre los valores predeterminados de cualquier skill.

---

## 3. CONTEXTO PROFESIONAL

EGO v2 debe representar un perfil real de:

**Software Engineering + IA agéntica aplicada + Sistemas e integraciones.**

El posicionamiento canónico existente en EGO es:

`Software Engineer · Full-Stack PHP/Laravel + Angular · Mobile Nativo · AI-Native`

No es obligatorio mostrar íntegramente ese titular en el hero. Puede redactarse una versión editorial más efectiva, siempre que sea coherente con los hechos documentados.

### IA agéntica

La IA no debe aparecer como un mero interés pasajero.

Mi perfil incorpora formación certificada, creación de skills, MCP, herramientas de agentes, automatización y uso práctico de IA en desarrollo.

Refleja esas competencias de manera profesional y verificable.

Prepara la arquitectura del catálogo para incorporar posteriormente:

- Mi pack de skills.
- Un nuevo proyecto desarrollado con IA.
- Otros proyectos relacionados con agentes y automatización.

No presentes proyectos futuros como productos terminados.

### Experiencia WMS

Es fundamental respetar esta distinción:

**NO SOY EL CREADOR DEL WMS.**

Trabajo sobre un sistema empresarial existente, manteniéndolo, desarrollando mejoras, resolviendo incidencias, creando funcionalidades y trabajando con integraciones.

Las tecnologías relevantes incluyen Laravel, Slim 3, SQL Server, Android industrial, Magento y Odoo.

Las cifras documentadas en EGO son:

- 210 issues creados o asignados.
- 138 cierres formales.
- 44 incidencias operativas con método documentado.
- 12 historias de producto.

No afirmar que resolví 210 incidencias.

El WMS debe mostrarse principalmente como experiencia profesional, con posibles casos de contribución anonimizados, no como producto personal de mi autoría.

Revisa las fuentes originales antes de publicar cada afirmación.

### Otros proyectos

Investiga en EGO:

- NixNexo.
- Leasba y experiencia ERP.
- GameVision.
- MatchVision.
- Sync, identificado como proyecto en desarrollo.
- Proyectos propios y contribuciones adicionales verificables.

Selecciona los proyectos principales por relevancia, evidencia y valor demostrativo, no por cantidad.

---

## 4. VISIÓN DE DISEÑO

### Filosofía

**Demostrar calidad mediante criterio, precisión y ejecución.**

Quiero un portfolio que transmita profesionalidad, inteligencia técnica y buen gusto sin recurrir a una escenografía excesiva.

Referencias de filosofía:

- Apple: limpieza, proporciones, atención al detalle.
- Vercel: estética de ingeniería y producto premium.
- Diseño editorial contemporáneo: tipografía protagonista, composición y ritmo.

No crear un clon de esas marcas.

### Dirección elegida

**Bento Editorial + Creative Engineering discreto.**

El diseño será:

- Luminoso.
- Minimalista, pero no vacío.
- Sofisticado.
- Técnico.
- Elegante.
- Expresivo en sus detalles.
- Rápido de comprender.
- Responsive y accesible.

Evitar el aspecto genérico de una landing generada automáticamente.

---

## 5. SISTEMA CROMÁTICO APROBADO

Paleta: **Porcelana / Petróleo**.

| Token conceptual | Color |
|---|---|
| Fondo principal | `#FAF9F6` |
| Superficie secundaria | `#F0F2EF` |
| Bordes y separadores | `#DCE3DD` |
| Texto secundario | `#57625E` |
| Texto principal | `#162522` |
| Acento petróleo | `#0E766E` |

Usar el petróleo selectivamente en acciones, enlaces, indicadores e interacciones.

No introducir colores de acento adicionales sin una justificación funcional.

Verificar contrastes WCAG AA y ajustar variantes semánticas si es necesario.

Integrar la paleta en el pipeline existente de design tokens JSON → CSS/TypeScript. No dispersar colores hardcodeados por componentes.

El modo claro es la prioridad. No es obligatorio crear modo oscuro.

---

## 6. SISTEMA TIPOGRÁFICO APROBADO

### Familias propuestas

- **Space Grotesk:** grandes titulares y elementos de identidad.
- **Geist Sans:** textos, navegación, botones y componentes.
- **Geist Mono:** metadatos técnicos, código y detalles puntuales.

Priorizar personalidad en los titulares y legibilidad en la interfaz.

### Proporción áurea

Utilizar φ ≈ 1,618 como referencia de jerarquía.

Escala de partida:

`16 → 26 → 42 → 68 px`

No imponerla rígidamente.

Adaptar las dimensiones con `clamp()`, breakpoints razonables, interlineados y anchuras de lectura.

### Requisitos

- Hero contundente y legible.
- Excelente composición de titulares.
- Jerarquía inequívoca.
- Tracking controlado.
- Interlineado proporcionado.
- Tipografía estable durante la carga.
- Sin textos funcionales diminutos.
- Sin animaciones que oculten el mensaje.

Documentar tamaños, pesos, espaciados, tokens, responsive y procedimiento para cambiar las fuentes.

---

## 7. ARQUITECTURA DE LA WEB

La arquitectura base elegida es:

### 7.1 Hero

Presentación profesional breve, titular memorable, propuesta de valor y dos acciones principales:

- Ver proyectos.
- Contactar.

Debe ser legible inmediatamente, especialmente en móvil.

### 7.2 Proyectos destacados

Bento editorial asimétrico.

Mostrar una selección reducida de proyectos de mayor valor profesional.

Cada tarjeta debe permitir acceder a información adicional cuando exista evidencia suficiente.

Incluir obligatoriamente:

**Ver todos mis proyectos**

Ese enlace debe conducir a un archivo completo de proyectos.

### 7.3 Stack tecnológico

Mostrar tecnologías utilizadas realmente.

Agrupar por áreas:

- Backend.
- Frontend.
- Mobile.
- Datos.
- IA agéntica y automatización.
- Herramientas e infraestructura.

No incluir barras subjetivas de habilidad.

Evitar convertir esta sección en una nube interminable de logotipos.

### 7.4 Experiencia profesional

Presentación compacta de puestos, responsabilidades y contribuciones.

Priorizar el trabajo demostrable sobre largas cronologías biográficas.

### 7.5 Sobre mí y contacto

Breve introducción personal, filosofía de trabajo, CV y enlaces profesionales.

Evitar repetir datos de otras secciones.

### 7.6 Archivo completo de proyectos

Ruta independiente, coherente con la navegación existente o su rediseño.

Permitir distinguir proyectos personales, profesionales, académicos y en desarrollo.

No crear filtros complicados si el catálogo puede explorarse adecuadamente sin ellos.

### 7.7 Casos de estudio

Crear fichas de profundidad variable para los proyectos que lo justifiquen.

Estructura orientativa:

Contexto → Problema → Mi aportación → Decisiones técnicas → Tecnologías → Resultados → Evidencias.

No generar casos extensos con contenido de relleno.

---

## 8. HERO VISUAL — DECISIÓN B1

**Esta decisión está aprobada.**

Tipo de hero: presentación editorial con mini panel de señales y composición visual abstracta minimalista.

### Estructura

Zona izquierda:

- Propuesta profesional.
- Titular de gran impacto.
- Descripción breve.
- CTAs claros.

Zona derecha:

- Composición abstracta sofisticada.
- Formas geométricas contenidas.
- Conexiones que evoquen software, agentes, herramientas, datos e integraciones.
- Profundidad y sombras moderadas.
- Acentos petróleo.
- Distribución equilibrada, sin sobrecargar.

Zona inferior o integrada:

Pequeños paneles informativos que comuniquen las principales áreas profesionales.

### Reglas visuales

La composición debe parecer diseñada por un especialista en producto digital, no una escena 3D de demostración.

No usar un personaje 3D, partículas excesivas, cristales holográficos ni cinemáticas largas.

No crear diagramas ficticios que parezcan describir una arquitectura real.

Utilizar técnicas ligeras de composición, CSS y SVG cuando aporten valor. Evitar WebGL salvo justificación excepcional.

### Responsive

El texto y la primera acción deben ser visibles desde el primer viewport móvil.

La composición abstracta se simplificará, reordenará o reducirá en móvil.

No permitir que el recurso visual retrase la aparición del titular.

---

## 9. TARJETAS DE PROYECTO Y MOTION

### Estilo principal

**Minimalista.**

Utilizar capturas reales, vistas de aplicaciones y composiciones de producto limpias.

Priorizar:

- Contenido auténtico.
- Composición.
- Jerarquía visual.
- Coherencia.
- Legibilidad.

### Fallback

**Fotográfico profesional.**

Permitirlo cuando una representación minimalista no transmita suficientemente bien el contexto o resulte poco convincente.

El tratamiento fotográfico deberá mantener la misma paleta, proporciones, sombras y lenguaje visual.

No generar interfaces falsas de sistemas empresariales y presentarlas como capturas auténticas.

### Movimiento

El motion protagonista estará en los proyectos, no en un espectáculo inicial.

Probar interacciones como:

- Hover elegante.
- Desplazamientos pequeños.
- Zoom sutil de capturas.
- Cambios de énfasis.
- Previsualizaciones breves y contextualizadas.

Utilizar librerías ya instaladas si son apropiadas.

Respetar `prefers-reduced-motion`.

No introducir scroll-jacking ni animaciones permanentes costosas.

---

## 10. AUDITORÍA OBLIGATORIA DEL PORTFOLIO ACTUAL

Antes de modificar código, estudiar:

- Arquitectura y componentes existentes.
- Design tokens.
- Routing.
- i18n español/inglés.
- Animaciones.
- Dependencias.
- Assets.
- SEO.
- Tests existentes.
- Configuración de despliegue.

El portfolio actual utiliza una metáfora de escritorio con elementos como dock, terminal, personaje 3D, CRT y ventanas.

Cuestionar qué debe mantenerse y qué debe desaparecer.

Una auditoría previa detectó:

- Aproximadamente 16,5 pantallas de alto en escritorio.
- Aproximadamente 18,5 pantallas en móvil.
- H1 comenzando alrededor de los 1.014 px en móvil.
- Desbordamiento horizontal de 244 px en escritorio.
- Un tramo de 1.464 px sin contenido visible.
- Numerosos textos inferiores a 13 px.

Tomar esos datos como diagnóstico previo, no como mediciones actuales.

Repetir las comprobaciones y establecer la línea base.

No preservar efectos antiguos únicamente por haber requerido esfuerzo implementarlos.

---

## 11. IMPLEMENTACIÓN TÉCNICA

Respetar el stack existente siempre que sea razonable.

En las comprobaciones previas, `package.json` declaraba React 18, Vite 8, TypeScript, Tailwind CSS 4, React Router 7 y Vitest 5.

Verificar el manifiesto y el lockfile actuales.

No migrar automáticamente a Next.js, Astro u otro framework.

No reescribir todos los componentes si pueden evolucionarse con menos complejidad.

Mantener el comportamiento de i18n y verificar la navegación en español e inglés.

Revisar los efectos de eliminar el sistema OS sobre imports, proveedores, estilos, rutas, dependencias y pruebas.

Eliminar código obsoleto solo después de comprobar que no tiene consumidores.

---

## 12. DOCUMENTACIÓN VERSIONABLE

Guardar en la rama de trabajo una documentación suficiente para que otro agente pueda continuar sin acceder a esta conversación.

Estructura propuesta:

```text
docs/
├── design/
│   ├── visual-direction.md
│   ├── typography.md
│   ├── colors.md
│   ├── hero.md
│   ├── project-cards.md
│   ├── motion.md
│   └── design-system.md
├── content/
│   └── professional-profile.md
└── superpowers/
    ├── specs/
    │   └── 2026-10-30-ego-v2-design.md
    └── plans/
        └── 2026-10-30-ego-v2-implementation.md
```

Actualizar `AGENTS.md` de forma conservadora, manteniendo las instrucciones técnicas que sigan siendo válidas.

Cada guía visual debe explicar:

- Decisión adoptada.
- Razón.
- Alternativas descartadas.
- Valores y tokens.
- Aplicación en componentes.
- Excepciones.
- Cómo modificarla.
- Criterios de verificación.

Mantener una separación explícita entre datos profesionales verificados y contenido editorial.

---

## 13. PRIMERA FASE DE EJECUCIÓN: PLAN COMPLETO

Tu primera tarea sustancial será producir la especificación consolidada y el plan de implementación.

Inspecciona el repositorio y determina la estrategia de modificación más eficiente.

El plan debe incluir:

1. Inventario de archivos afectados.
2. Componentes que se conservarán.
3. Componentes que se eliminarán.
4. Componentes nuevos imprescindibles.
5. Cambios en rutas y navegación.
6. Cambios de tokens y estilos.
7. Arquitectura de datos para proyectos.
8. Estrategia responsive.
9. Estrategia de accesibilidad.
10. Estrategia de pruebas.
11. Documentación.
12. Orden de integración.
13. Riesgos y dependencias.
14. Criterios de aceptación por fase.

Divide el trabajo en tareas verificables, con rutas reales y pruebas concretas.

No elabores un plan genérico que simplemente diga "mejorar el hero" o "hacer responsive".

Cada tarea debe indicar qué se modifica, por qué y cómo se comprobará.

Guarda el plan en GitHub antes de iniciar los cambios importantes de implementación.

---

## 14. SEGUNDA FASE: EJECUCIÓN AUTÓNOMA

Una vez completada la preparación y cumplidas las condiciones de Superpowers, ejecuta el plan.

Trabaja por bloques funcionales y verificables.

Orden recomendado:

1. Fundamentos del nuevo design system.
2. Layout global, navegación y hero.
3. Proyectos destacados y sus tarjetas.
4. Archivo completo y detalles de proyecto.
5. Stack.
6. Experiencia profesional.
7. Sobre mí y contacto.
8. Motion y refinamiento.
9. Responsive, accesibilidad y rendimiento.
10. Pruebas finales, documentación y limpieza.

El orden puede cambiar si el análisis técnico demuestra que otra secuencia es mejor.

Utiliza Ponytail para eliminar complejidad innecesaria y TasteSkill para mantener la coherencia visual durante todas las etapas.

No te detengas después de una fase satisfactoria si quedan tareas del objetivo pendientes.

---

## 15. PRUEBAS Y VALIDACIÓN

Ejecutar los comandos existentes que correspondan, verificando primero que están definidos correctamente:

```bash
npm ci
npm run tokens:test
npm run typecheck
npm run lint
npm test
npm run build
npm run perf:budget
npm run test:e2e
```

Configurar el navegador de pruebas cuando sea necesario y el entorno lo permita.

Realizar comprobaciones visuales en, como mínimo:

- Móvil: 390 × 844.
- Tablet: 768 × 1024.
- Escritorio: 1440 × 900.
- Escritorio amplio: 1920 × 1080.

Verificar especialmente:

- Ausencia de scroll horizontal accidental.
- Hero visible y comprensible en móvil.
- Contrastes suficientes.
- Navegación mediante teclado.
- Enlaces funcionales.
- Estados hover, focus y reduced-motion.
- Espaciados consistentes.
- Correcta carga de fuentes.
- Ausencia de espacios vacíos injustificados.
- Ausencia de información ficticia.

Comparar screenshots y corregir los defectos observados.

No declarar pruebas superadas sin resultados verificables.

No declarar rendimiento mejorado sin mediciones comparables.

---

## 16. AUTONOMÍA Y CONTINUIDAD EN CLOUD

Este trabajo debe poder realizarse sin que mi ordenador personal permanezca encendido.

No depender de:

- Archivos locales `C:\Users\...`.
- Procesos en mi ordenador.
- Servidores localhost de mi equipo.
- Sesiones locales de navegador.
- Credenciales almacenadas exclusivamente en Windows.

Utilizar GitHub, documentación versionada y las herramientas disponibles dentro del entorno Cloud.

### Checkpoints

Realiza commits coherentes después de cada bloque funcional verificado.

Mantén un registro de continuidad en:

`docs/superpowers/progress/ego-v2-status.md`

Debe incluir:

- Última fase completada.
- Tarea actual.
- Próxima tarea.
- Commits relevantes.
- Verificaciones ejecutadas.
- Problemas pendientes.
- Decisiones provisionales justificadas.

Este registro debe permitir retomar el trabajo después de una interrupción o compactación de contexto.

### Política de autonomía

No necesitas preguntarme por decisiones técnicas menores, ajustes de composición, reutilización de componentes o refactorizaciones locales coherentes con la especificación.

Elige la opción más sencilla que cumpla los requisitos.

Detente únicamente si existe una operación irreversible, un riesgo de seguridad, necesidad de autorización obligatoria, imposibilidad técnica que afecte al objetivo central o conflicto sustancial con las decisiones aprobadas.

No ocultes bloqueos.

No confundas haber emitido un mensaje de progreso con haber completado una fase.

---

## 17. DEFINICIÓN DE FINALIZACIÓN

El objetivo solo se considerará alcanzado cuando:

- EGO v2 esté implementado en la rama de desarrollo.
- El diseño responda a la dirección acordada.
- El hero B1 esté construido.
- Existan proyectos destacados y acceso al archivo completo.
- Stack, experiencia, presentación y contacto estén correctamente integrados.
- La información profesional sea verificable y segura para publicación.
- La documentación esté completa.
- Las pruebas aplicables estén ejecutadas y sus resultados registrados.
- Se hayan revisado escritorio y móvil.
- Los cambios estén guardados en commits recuperables.
- `main` permanezca intacta.
- No se haya desplegado la nueva versión a producción.

Si algunos criterios no pueden verificarse, identifícalos expresamente y no afirmes que el trabajo está completo.

---

## 18. INFORME FINAL

Al finalizar, responde con:

**Resumen ejecutivo:** qué se ha conseguido.

**Arquitectura final:** qué se ha conservado, sustituido y eliminado.

**Diseño:** principales decisiones visuales y cambios respecto al portfolio anterior.

**Git:** rama, commit inicial, commits realizados y estado de publicación remota.

**Calidad:** pruebas ejecutadas, resultados y limitaciones.

**Pendientes:** tareas no finalizadas y riesgos reales.

**Revisión humana:** qué debo examinar antes de considerar un merge.

No abras ni fusiones un pull request sin autorización expresa.

---

## INSTRUCCIÓN FINAL

Tu prioridad es entregar un portfolio profesional de gran calidad, no generar la mayor cantidad posible de código.

**Planifica con Superpowers. Diseña con TasteSkill. Simplifica con Ponytail. Verifica con pruebas y revisión visual.**

Tienes autorización para avanzar autónomamente sobre la rama aislada conforme a las condiciones anteriores.

**Empieza inspeccionando el repositorio y produciendo la especificación y el plan de ejecución. Después implementa, comprueba y refina hasta alcanzar la definición de finalización o encontrar un bloqueo real.**

No detengas el trabajo únicamente porque hayas terminado el documento de planificación.