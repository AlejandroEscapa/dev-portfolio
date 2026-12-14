# Auditoría de contenido de las fichas · 14 de diciembre de 2026

Documento interno. Revisa el contenido de las siete fichas antes de decidir el diseño de la parte inferior.
Fuentes: `src/data/case-studies.ts`, `src/i18n/translations.ts`, `src/i18n/case-story-translations.ts`,
[la matriz de evidencia del 13-11](2026-11-13-matriz-evidencia-casos.md) y `docs/content/CONTENT.md`.
No se han consultado repositorios externos en esta revisión ni se ha cambiado copy público.

## Conclusión

1. **El mismo dato se cuenta hasta cuatro veces.** El resumen, la introducción, «Sobre el proyecto», «Qué permite»,
   «Cómo funciona» y la franja de datos se solapan. En GameVision, «recomendaciones explicadas» aparece tres veces y el
   stack, cuatro.
2. **Faltan las preguntas que hacen profesional una ficha**: por qué existe, qué hice yo, qué decidí y por qué, y en qué
   estado está. Solo BD Películas (importación incremental), Copiloto (revisión humana obligatoria), Sync (reglas
   antes que IA) y Agent Harness (datos personales separados) tienen material para una decisión, y está diluido.
3. **«Cómo funciona» está vacío en cinco de siete.** Tiene un solo paso y en cuatro de ellos ese paso es la lista de
   tecnologías repetida. Solo BD Películas tiene un proceso real (tres pasos).
4. **Galería y funciones no se hablan.** Las funciones estrella de GameVision (elegir qué jugar) y MatchVision
   (partidos y clasificaciones) no tienen captura. BD Películas y Sync sí casan una a una.
5. **Incoherencias entre bloques**: hay tecnologías que se explican pero no figuran en la franja, y otras que figuran
   sin explicarse (detalle por caso abajo).
6. **El modelo de datos lo provoca.** `features[]` y `details[]` son listas genéricas de título y texto. Por eso un paso
   puede ser un estado, un concepto o una lista de tecnologías, y `ProjectStory` necesita una excepción para ocultar un
   título que repite «Cómo funciona».

Corrección a lo dicho en conversación: los README de GameVision y MatchVision **sí** se leyeron el 13-11, y se
inspeccionó su código en clones temporales (ver matriz). Lo que no está hecho es usar esa lectura para dar contenido
a las secciones de punto de partida, decisiones y estado. `CONTENT.md` aún lo marca como pendiente.

## Modelo propuesto

Cada dato vive en un solo sitio. Entre paréntesis, de dónde sale hoy.

| Sección | Qué responde | Regla |
|---|---|---|
| Resumen (cabecera) | Qué es, en una frase | Ya existe (`summary`). Sin tecnologías. |
| Punto de partida (cabecera) | Por qué existe y para quién | Sustituye a la introducción, que hoy repite el stack. **Necesita al propietario.** |
| Franja | Plataforma, contexto, estado, arquitectura, tecnologías | Única ubicación del stack. |
| Mi papel | Qué hice yo, solo o en equipo, marco (TFM, personal, empresa) | Una o dos frases. **Necesita al propietario.** |
| Qué permite | 3–4 funciones, cada una enlazada a la captura que la muestra | Fuera las funciones débiles; ordenar por valor. |
| Cómo funciona | Flujo fuente → app → datos y 1–3 decisiones con su porqué | Sin listas de tecnologías. Si no hay decisión real, la sección no aparece. |
| Estado y límites | Qué funciona, qué no, qué falta | Ya hay material en Sync, Harness, Casa y GameVision. |
| Enlaces | Repositorio, demo | Como ahora. |

Propuesta de tipos (para cuando el contenido esté aprobado):

```ts
story: {
  context: string;                    // punto de partida
  role: string;                       // mi papel
  features: { key: string; media?: number }[]; // índice de la captura que la muestra
  flow?: string[];                    // pasos fuente → app → datos
  decisions?: { key: string }[];      // título + porqué
  status?: string;                    // estado y límites
}
```

## Por proyecto

Leyenda: ✓ sirve tal cual · ↺ se repite o va en otro sitio · ✗ falta · ⚠ incoherencia o riesgo.

### Nº 01 · GameVision (TFM, repositorio público)

- ✓ Resumen. ↺ La introducción y «Sobre el proyecto» repiten las funciones y el stack.
- Qué permite, 6 → 4: búsqueda, biblioteca, diario de partidas, elegir qué jugar. Noticias y Social (que el propio texto
  llama «poco madurado») pasan a «Estado y límites».
- ✗ Sin captura de biblioteca, sesiones ni recomendaciones. La función más diferencial no se ve. Las capturas actuales
  (búsqueda, ficha de juego, noticias) casan con búsqueda y noticias.
- ↺ «Cómo funciona» es el stack. Material para una decisión: la recomendación según el tiempo disponible, con
  explicación. Falta el porqué.
- ⚠ Firebase se explica en «Cómo funciona», pero no figura en tecnologías ni en la franja.
- Preguntas: ¿por qué este proyecto? ¿Por qué la recomendación por tiempo disponible y cómo decide? ¿Qué parte es
  requisito del máster y qué parte es tuya? ¿Tienes capturas de biblioteca, diario o recomendaciones que se puedan
  publicar?

### Nº 02 · MatchVision (TFM, repositorio público)

- ✓ Resumen. ↺ «Sobre el proyecto» repite resumen y stack.
- Qué permite, 6 → 4: partidos, clasificaciones, equipos y jugadores, equipo favorito. «Ajustar la apariencia» es menor;
  noticias puede quedar como quinta.
- ✗ No hay captura de partidos ni de clasificaciones. Hoy: inicio con ligas, noticia, perfil y ajustes.
- ↺ «Cómo funciona» es el stack.
- ⚠ NewsAPI, URLSession y Firestore se citan en el texto, pero la franja dice «Swift, SwiftUI, Firebase, API-Football».
- Preguntas: ¿por qué fútbol e iOS? ¿Alguna decisión técnica (caché, límites de la API, modelo de datos)? ¿Qué es tuyo y
  qué es plantilla del máster? ¿Hay capturas de partidos y clasificaciones?

### Nº 03 · Sync (personal, en desarrollo, código privado)

- ✓ La galería casa con las funciones (panel, métricas, análisis, patrones). ✓ El estado es claro: reglas ahora, IA
  después.
- ↺ «Tecnología y estado» mezcla stack y estado: el stack va a la franja y el estado a su sección.
- Decisión con material: un motor local de reglas antes que IA. Falta el porqué (¿privacidad, coste, poder verificar?).
- ⚠ La matriz anotó idiomas mezclados y la etiqueta «AI Insights» en las pantallas. Contradice «sin IA todavía».
- Preguntas: ¿por qué empezaste por reglas? ¿Qué entra en la puntuación de bienestar (sin cifras que no puedas
  enseñar)? ¿Siguen las capturas con «AI Insights»?

### Nº 04 · BD Películas (personal, demo pública)

- ✓ La ficha mejor resuelta: cuatro funciones, cada una con su captura, y un proceso real de tres pasos.
- ↺ La introducción repite el flujo de «Sobre el proyecto».
- ✓ Decisión documentada: la importación incremental no borra datos enriquecidos cuando el CSV trae campos vacíos.
  Ahora es un paso, y debería ser una decisión con su porqué.
- ⚠ «unittest» figura en tecnologías sin contexto. Un apartado de pruebas sería una buena señal si se explica.
- ⚠ Pendiente desde el 19-11: la raíz de la demo muestra datos distintos de `/demo`. Hay que confirmar la procedencia
  antes de enlazar.
- Preguntas: ¿por qué un panel estático y no una app con servidor? ¿Qué cubren las pruebas?

### Nº 05 · Casa Húmedo (concepto personal, demo pública)

- ✓ Galería y funciones casan (portada, filosofía, carta, ubicación, reserva).
- ✗ «Cómo funciona» es solo la lista de tecnologías.
- ⚠ Supabase figura en la franja, pero el texto no lo explica. La matriz cita también n8n. No está comprobado si la
  reserva guarda datos.
- ⚠ **Riesgo abierto desde el 19-11**: la demo enlazada pide nombre y teléfono sin avisar de que es una simulación.
  Antes de rediseñar la ficha, conviene decidir si se mantiene ese enlace.
- Preguntas: ¿la reserva funciona de extremo a extremo o es solo interfaz? ¿Para qué se usa Supabase? ¿Añadimos el
  aviso de simulación en la demo o quitamos el enlace?

### Nº 06 · Copiloto Incidencias (profesional, privado)

- ✓ Resumen claro y bien acotado. ✓ Decisión fuerte ya escrita: acceso a Redmine de solo lectura y una persona revisa y
  ejecuta.
- ↺ La introducción repite el stack. El paso único «Cómo funciona» repite el título de la sección: es el caso que obliga
  a la excepción del código.
- ⚠ La matriz lo excluye de reescrituras hasta que lo revises tú. No se propone copy nuevo; solo reordenar lo aprobado.
- Pregunta: ¿autorizas reordenar el texto aprobado en el nuevo modelo (funciones, decisión, estado) sin añadir datos?

### Nº 07 · Agent Harness (personal, en desarrollo, privado)

- ✓ Tiene ya «Estado del proyecto». ✓ Decisión con material: los datos personales viven aparte del marco y el entorno
  decide los permisos.
- ↺ «Cómo funciona» mezcla aplicaciones (VECTOR, ATLAS), funcionamiento y estado: son tres secciones distintas.
- ⚠ «AI agents» no es una tecnología. Conviene nombrar los entornos donde se carga o quitarlo.
- Preguntas: ¿en qué entornos lo usas? ¿VECTOR y ATLAS se presentan como ejemplos de uso?

## Siguientes pasos

1. El propietario responde las preguntas, o autoriza leer de nuevo los README públicos de GameVision y MatchVision para
   proponer borradores de «punto de partida», «mi papel» y «decisiones».
2. Con el contenido aprobado: cambio de tipos y traducciones (EN/ES), y un único diseño de la parte inferior a partir de
   las secciones reales.
3. Decidir antes el enlace de la demo de Casa Húmedo.
