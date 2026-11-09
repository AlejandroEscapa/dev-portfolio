> Histórico: este documento conserva un plan o diseño anterior. El estado y la hoja de ruta vigentes están en [docs/CODEBASE-MAP.md](../../CODEBASE-MAP.md).

# EGO v2: especificación de diseño

**Estado:** dirección visual acordada; el propietario autorizó la implementación autónoma en `redesign/ego-v2` el 4 de noviembre de 2026. No implica autorización para push, PR, merge, preview pública ni despliegue de producción. La publicación de datos exige respetar las fuentes, privacidad y permisos comprobados.
**Base revisada:** `main` en `1d2a38cd56dd8089412b0d0a7e35c3a6859d4ef6` (29 de octubre de 2026).
**Objetivo:** rediseñar el portfolio para que presente con claridad ingeniería de software, IA agéntica aplicada, sistemas e integraciones, con pruebas reales y una experiencia editorial legible.

## Enfoque elegido

Portfolio editorial luminoso, compacto y centrado en evidencia: personalidad visual por composición, tipografía y medios reales, manteniendo una identidad propia. Se elige la dirección **B, hero con mini panel de señales**, y la composición **B1, abstracta y minimalista**. Evoca conexiones entre agentes, herramientas, datos y sistemas; es una metáfora visual, nunca un diagrama de arquitectura real.

La referencia Apple se limita a claridad, jerarquía y atención al detalle. Impeccable guía la evaluación de diseño dentro de la dirección acordada; TasteSkill complementa la auditoría sin imponer reglas genéricas que alteren las decisiones aprobadas. No se replica una web o marca ajena.

## Alternativas consideradas

- **A.** Hero tipográfico sin composición lateral: máxima sobriedad, pero pierde la sensibilidad de composición que el usuario eligió.
- **B1. Elegida.** Titular y CTAs a la izquierda; composición abstracta simple a la derecha; señales profesionales subordinadas. Equilibra personalidad, claridad y rendimiento.
- **C.** Hero 3D cinematográfico: se descarta por peso visual y distancia respecto al minimalismo acordado. No se recuperan propuestas visuales previas completas; esta comparación registra únicamente la decisión que sí está en el historial accesible.

## Objetivos

- Hacer comprensible en el primer viewport móvil quién es el profesional, qué problemas de software aborda y cómo ver pruebas o contactar.
- Dar protagonismo demostrable a ingeniería de software, IA agéntica aplicada y sistemas/integraciones.
- Presentar proyectos elegidos y permitir llegar a un archivo completo con casos individuales.
- Presentar únicamente una mención genérica de experiencia profesional y preservar la confidencialidad.
- Incluir que trabajó tres años en hostelería mientras financiaba su educación, en una frase breve y sin atribuir resultados no comprobados.
- Dar al sistema una base visual accesible, adaptable a móvil y escritorio, y compatible con el stack existente.

## No objetivos

- No construir una identidad de marca independiente ni copiar Apple, TasteSkill, Vercel u otra referencia.
- No publicar EGO, documentos internos, capturas de sistemas ajenos, nombres de clientes, URLs internas, personas, datos operativos ni identificadores.
- No inventar propiedad, autoría, métricas, resultados, diagramas de arquitectura o madurez de producto.
- No añadir dependencias o cambiar arquitectura antes de inspeccionar la implementación y demostrar que hacen falta.
- No desplegar, fusionar a `main`, activar automerge, ni publicar previews sin revisar el efecto real de Vercel.

## Arquitectura de información

Orden propuesto:

1. **Hero:** nombre y rol, mensaje de valor breve, acción primaria «Ver proyectos» y acción secundaria «Contactar». Composición B1 no interactiva o con movimiento mínimo. Señales de capacidades solo si añaden evidencia y no duplican el titular.
2. **Proyectos seleccionados:** mosaico bento editorial con jerarquía asimétrica; casos diversos por tipo de evidencia. Enlace claro «Ver todos mis proyectos».
3. **Archivo de proyectos:** listado completo y filtrable solo si las fuentes y el número de casos justifican filtros; cada proyecto abre detalle accesible con contexto, aportación, evidencia, estado y enlaces.
4. **Stack:** categorías comprensibles, sin barras ni puntuaciones subjetivas. Incluir solo tecnologías defendibles con evidencia actual.
5. **Experiencia:** una mención genérica y breve de experiencia profesional en software, sin empresa, WMS, cifras ni detalles internos.
6. **Sobre mí:** trayectoria y forma de trabajar, sin biografía inflada ni frases genéricas.
7. **Contacto:** canales públicos verificados y alternativa clara.

La navegación, traducciones ES/EN, rutas actuales, SEO y enlaces existentes se auditan antes de decidir qué preservar o modificar.

### Contenido aprobado para la primera versión

- Casos: GameVision y MatchVision (TFM), BD Películas y Casa Húmedo (personales), y Sync App (personal, en desarrollo). Casa Húmedo queda clasificado como proyecto personal por decisión del propietario.
- No incluir WMS, Leasba ni NixNexo como casos. No publicar métricas internas de EGO.
- Mantener una mención breve de experiencia profesional, sin empresa, WMS, cifras ni detalles internos.
- Verificar estado, enlaces y permisos de demos/medios al auditar cada ficha; Sync debe identificarse como trabajo en desarrollo.

## Dirección visual

- Paleta «Porcelana / Petróleo»: `#FAF9F6`, `#F0F2EF`, `#DCE3DD`, `#57625E`, `#162522`, acento `#0E766E`. Las combinaciones y roles están en [colors.md](../../design/colors.md).
- Headlines: Space Grotesk. Cuerpo: Geist Sans. Datos técnicos: Geist Mono.
- Escala de referencia inspirada en φ: 16 → 26 → 42 → 68 px. Valores fluidos con `clamp()`; son puntos de diseño iniciales, sujetos a pruebas en el sitio.
- Tarjetas limpias y editoriales. Preferir capturas auténticas de proyectos propios o demos que el usuario autorice. Usar fotografía profesional solo como fallback cuando sea mejor que una tarjeta vacía. No fabricar capturas de sistemas de terceros.
- Sombras suaves y formas contenidas. Un solo color de énfasis, un sistema consistente de radios y tema luminoso continuo.

## Hero y responsive

- En escritorio: composición dividida, titular a la izquierda y arte B1 a la derecha. H1 preferiblemente breve; las dos líneas son una guía flexible, subordinada a la legibilidad, traducción y zoom. Navegación en una línea si existe.
- En móvil: H1, propuesta y CTA aparecen primero; arte debajo o en columna secundaria. Procurar que el contenido esencial y la acción principal aparezcan en el primer viewport de referencia, sin comprometer legibilidad, traducción, reflow ni zoom.
- Texto del hero breve: objetivo de hasta 20 palabras y no más de cuatro líneas para el subtítulo.
- No añadir flecha o texto «scroll», folios decorativos, tiras técnicas, estados falsos ni etiquetas sobre imágenes.
- No reutilizar directamente el hero 3D existente; inspeccionar dependencias y rutas antes de retirarlo o conservar alternativas.

## Contenido y veracidad

La fuente EGO es privada: `AlejandroEscapa/ego-data`, rama predeterminada `master`. Fuentes consultadas: `data/proyectos.md`, `evidencia/kpis.md`, `data/verificaciones.md`, `docs/PROTOCOLO.md`, `data/skills.md`, `estrategia/posicionamiento.md`. La fuente define filtros PRIV-1..7. Este documento no sustituye el purge humano descrito por EGO.

Los datos agregados de trabajo registrados en EGO no forman parte del contenido público aprobado para esta versión. No trasladar métricas ni historias internas al portfolio.

El contenido aprobado para casos figura arriba: GameVision y MatchVision (TFM), BD Películas y Casa Húmedo (personales), y Sync App (personal, en desarrollo). La selección está cerrada; enlaces, disponibilidad de demos, derechos de medios y copy final se comprueban antes de publicar. No presentar Sync App como lanzada.

La documentación interna de EGO registra IBM AI Fundamentals y Elev8 School como verificados, y un enlace del certificado de BIG School roto. No usar el enlace roto como prueba pública hasta corregirlo. Validar la disponibilidad de cada credencial en el momento de publicarla.

## Criterios de aceptación para la futura implementación

- En móvil, priorizar H1, descripción y CTA principal en el primer viewport de referencia cuando sea compatible con contraste, legibilidad, traducción y zoom; no recortar ni reducir el contenido para forzarlo.
- No hay desbordamiento horizontal ni destinos rotos; el archivo permite alcanzar todos los casos aprobados.
- Teclado, foco visible, estructura semántica, nombres accesibles, contraste WCAG AA para texto normal (4,5:1) y movimiento reducido funcionan en el recorrido completo.
- Cada afirmación pública tiene fuente y aprobación de privacidad; rol, fechas, estado y contribución son exactos.
- No se presentan diagramas conceptuales como arquitectura real ni UI inventada como captura de producto.
- Se revisan idiomas existentes en igualdad de calidad y se conserva el SEO que siga siendo válido.
- Antes de dar por terminado: verificaciones técnicas según scripts existentes, revisión de rutas y metadatos, capturas de escritorio/tablet/móvil (incluidos 320 px), idiomas, teclado y movimiento reducido. Registrar toda comprobación no ejecutada como pendiente; no confundir fallo de entorno con fallo funcional.

## Riesgos y decisiones pendientes

- Revalidar el diagnóstico de overflow, alto del hero, texto pequeño y destinos del informe de auditoría del 28-10-2026 contra el código de la base elegida; no asumir que esas medidas siguen vigentes.
- Confirmar en la implementación los enlaces, disponibilidad de demos, derechos sobre imágenes/capturas, correo y perfiles sociales; omitir activos o copy factual que no se puedan verificar.
- Antes del primer push, volver a comprobar configuración de Vercel y audiencia efectiva de previews; el propietario debe autorizar expresamente ese efecto si sigue existiendo.
- Resolver coherencia entre AGENTS/README y package.json antes de tocar código; el package actual declara React 18.3, Vite 8.3, Tailwind 4.3 y React Router DOM 7.18, mientras algunas guías antiguas nombran versiones anteriores.
- El plan se documenta antes de implementar; la revisión del plan sigue la puerta explícita de writing-plans.
