# Ficha 2.0 · estructura, borradores y preguntas · 14 de diciembre de 2026

Borrador interno. Parte de [la auditoría](2026-12-14-auditoria-fichas.md). Los textos marcados como **borrador** necesitan
aprobación del propietario antes de publicarse. Fuentes leídas hoy, solo lectura: los repositorios públicos
`AlejandroEscapa/GameVisionTFM` (último commit del 03-10-2026) y `AlejandroEscapa/MatchVisionTFM` (16-06-2026), con sus
README, CHANGELOG, `docs/` (en GameVision) y una comprobación puntual del código.

## 1. Qué tiene que demostrar una ficha en este portfolio

La portada te presenta como «Software que resuelve»: full-stack, sistemas, integraciones e IA aplicada con método
(especificar, trabajar por fases, revisar a mano y «la evidencia y la decisión final son mías»). Una ficha no es un
folleto de la app; es **evidencia de cómo trabajas**. Quien la lee (una persona técnica que contrata) busca cinco cosas,
por este orden:

1. Qué es, en diez segundos.
2. Qué problema había y por qué merecía resolverse.
3. Qué hiciste tú (alcance real).
4. **Qué decidiste y por qué**: es lo que separa a un desarrollador de alguien que sigue un tutorial.
5. En qué estado está, contado con honestidad.

Las funciones y el stack apoyan, pero no son el mensaje.

## 2. Estructura (fija, reutilizable y con secciones opcionales)

Siempre el mismo orden. Una sección sin contenido real **no aparece**, en vez de rellenarse. Cada sección tiene una forma
visual propia y un **presupuesto de texto**, para que la maquetación aguante en los siete casos.

| # | Sección | Contenido | Presupuesto | Forma |
|---|---|---|---|---|
| — | **Cabecera** | Nº, nombre, resumen, acciones | Resumen ≤ 110 caracteres | Primera pantalla |
| — | **Franja** | Contexto · Mi papel · Estado · Stack | Una línea por casilla | Cuatro casillas |
| 01 | **El reto** | Punto de partida: problema, para quién y por qué | 220–360 caracteres | Entradilla grande |
| 02 | **Qué construí** | 3–4 capacidades; cada una puede señalar su captura | Título ≤ 32 · texto ≤ 120 | Filas que abren su captura en la galería |
| 03 | **Decisiones** | 1–3 decisiones: decisión, por qué y qué se descartó | Título ≤ 60 · por qué ≤ 220 · descarte ≤ 90 | Tarjetas numeradas |
| 04 | **Cómo lo trabajé** | Método, pruebas, fases y uso de IA; opcional | ≤ 3 pasos o hitos | Banda negra |
| 05 | **Estado y siguiente paso** | Qué funciona, qué falta, límites | ≤ 280 caracteres | Cierre con su etiqueta de estado |

Ya no existen:
- La introducción, que repetía el stack.
- «Sobre el proyecto» como bloque, que repetía el resumen.
- «Cómo funciona» como lista de tecnologías.

El stack vive **solo** en la franja.

La franja pasa de «Plataforma · Contexto · Arquitectura · Tecnologías» a **«Contexto · Mi papel · Estado · Stack»**:
- La plataforma se integra en Contexto («App Android · TFM, Tokio School · 2026»).
- La arquitectura se cuenta en Decisiones, que es donde tiene sentido.

Tipos propuestos:

```ts
type CaseStudy = {
  id: string; nameKey: string; summaryKey: string;           // resumen ≤ 110
  platform: "Android" | "iOS" | "Web" | "AI";
  context: { kind: "academic" | "personal" | "professional"; detailKey?: string; year: number };
  roleKey: string;                                             // «Diseño y desarrollo en solitario»
  status: { state: "finished" | "evolving" | "in-development" | "concept"; noteKey: string }; // estado y siguiente paso
  stack: string[];                                             // única lista de tecnologías
  links: { repository?: string; demo?: string };
  gallery: ProjectMedia[];                                     // cada medio puede llevar `capability?: string`
  story: {
    challengeKey?: string;                                     // 01
    capabilities: { key: string }[];                           // 02 · título y texto en traducciones
    decisions?: { key: string }[];                             // 03 · title / why / dropped
    process?: { key: string }[];                               // 04
  };
};
```

El enlace entre una capacidad y su captura va en el medio (`gallery[i].capability`). Al pulsar la capacidad, la galería
salta a esa captura. Así la galería y el texto por fin cuentan lo mismo.

## 3. Borradores con fuentes públicas

### Nº 01 · GameVision

**Lo que dicen las fuentes y la ficha no cuenta:**
- El TFM se entregó en junio de 2026 (v1.0: búsqueda RAWG, noticias, amigos, perfil, biblioteca, Firebase).
- Entre el 27-09 y el 03-10-2026 lo llevaste hacia producto:
  - Una investigación de mercado.
  - Un plan por fases con debate, verificación en emulador y auditoría de cierre.
  - 13 ADR.
  - Actualización completa del toolchain.
  - Pruebas unitarias y pruebas de reglas de Firestore.
  - Un proxy de Steam en Cloudflare Workers.
  - Fases 0–2 cerradas y fase 3 («¿qué juego ahora?» y Rewind) en curso.
- Es tu caso más fuerte y el que mejor encaja con «Cómo uso la IA»: los ADR recogen que el agente hace los spikes y las
  propuestas, y tú decides.

⚠ El README del repositorio sigue describiendo la v1.0 (con tablas de capturas vacías y un enfoque de pruebas
aspiracional). Quien llegue desde la ficha verá algo distinto de lo que contamos. Recomiendo actualizarlo, fuera de este
repositorio.

Borrador:

- **Resumen** (100): «Un tracker de videojuegos para Android que te ayuda a decidir qué jugar y guarda lo que has jugado.»
- **Franja:**
  - Contexto: «App Android · TFM (Tokio School, 2026), continuado como proyecto personal».
  - Mi papel: «Diseño y desarrollo en solitario».
  - Estado: «En evolución».
  - Stack: «Kotlin, Jetpack Compose, Hilt, Room, Firebase, RAWG, Cloudflare Workers».
- **01 · El reto:** «Empezó como mi TFM: buscar juegos, leer noticias y seguir a amigos. Después lo llevé hacia producto.
  Quien sigue sus juegos suele combinar una app social con otra para decidir qué jugar, y deja de registrar al cabo de
  pocas semanas. GameVision intenta resolver las dos cosas en una sola app nativa.»
- **02 · Qué construí:**
  1. Buscar juegos y consultar sus fichas (RAWG) → captura de búsqueda y de ficha.
  2. Biblioteca y diario de partidas → **sin captura**.
  3. «¿Qué juego ahora?»: una recomendación explicada según el tiempo que tienes → **sin captura**.
  4. Amigos y actividad → **sin captura**. Las noticias quedan como dato menor.
- **03 · Decisiones:**
  1. *El catálogo va detrás de una interfaz propia.* RAWG estuvo caído 1 día y 15 horas en agosto de 2026 y daba señales
     de abandono. Cambiar de proveedor es cambiar una línea en la inyección de dependencias. Descarté: llamar a RAWG
     desde los ViewModels.
  2. *Steam pasa por un Cloudflare Worker.* La clave de Steam no puede viajar en la app, y Cloud Functions exige el plan
     de pago de Firebase. El Worker gratuito admite 100.000 peticiones al día, el mismo límite que la API de Steam.
     Descarté: Firebase Cloud Functions.
  3. *Una sola identidad por usuario.* El perfil usaba el email como clave y la biblioteca el uid, y las reglas de
     seguridad tenían que aceptar las dos. Migré todo a uid. Descarté: mantener el email como clave.
- **04 · Cómo lo trabajé:** «Por fases: cada fase se debate y se decide antes de empezar, se verifica en emulador y
  cierra con una auditoría de build, pruebas, arquitectura, documentación y estados de pantalla. Las decisiones quedan en
  ADR. Uso agentes de IA para investigar y proponer; la decisión es mía.»
- **05 · Estado:** «Datos, tracker y social, cerrados. La fase de decidir y celebrar está en curso; quedan el pulido nativo
  y la publicación. La monetización está diseñada, no implementada.»

### Nº 02 · MatchVision

**Fuentes:** el README y el CHANGELOG describen la v1.0 del 08-06-2026; no hay más actividad desde junio.

⚠ El README afirma «CoreData para caché local» y «patrón Repository». En el código, `Persistence.swift` es la plantilla de
Xcode (entidad `Item`), sin uso real, y no hay repositorios ni pruebas. **No hay que publicar esas afirmaciones.** Las
claves de API están vacías en el código, así que no hay ninguna expuesta.

Borrador:

- **Resumen:** se mantiene.
- **Franja:**
  - Contexto: «App iOS · TFM (Tokio School, 2026)».
  - Mi papel: «Diseño y desarrollo en solitario» (por confirmar).
  - Estado: «Terminado».
  - Stack: «Swift, SwiftUI, Firebase Auth y Firestore, API-Football, NewsAPI».
- **01 · El reto:** **pendiente**, necesita tu porqué.
- **02 · Qué construí:**
  1. Partidos por fecha, agrupados por liga.
  2. Clasificaciones de las cinco grandes ligas.
  3. Plantillas y fichas de jugadores.
  4. Equipo favorito sincronizado con tu cuenta.

  Las noticias y la apariencia quedan fuera de la lista. Faltan capturas de partidos y clasificaciones.
- **03 · Decisiones:** no hay ninguna documentada. Si no recuerdas una real, la sección no aparece.
- **05 · Estado:** «Terminado como TFM en junio de 2026. Las claves de las APIs se configuran en local.»

## 4. Preguntas para el propietario

Respuestas cortas y en bruto; yo redacto en ES/EN con los presupuestos de la tabla.

**Generales**
- G1. GameVision: ¿lo presentamos como «TFM continuado como producto personal»? ¿Es correcto que la parte de producto
  (septiembre y octubre) es trabajo personal, fuera del máster?
- G2. ¿Se pueden publicar cifras de proceso (13 ADR, número de pruebas) o lo contamos sin números?
- G3. ¿«Mi papel» es «en solitario» en todos los proyectos personales y de máster?

**GameVision**
- GV1. ¿Tienes capturas actuales (biblioteca, diario, «¿qué juego ahora?», social)? Las de la galería, ¿son de la v1.0 o
  de la versión nueva?
- GV2. ¿Sigue en curso o está en pausa desde octubre?

**MatchVision**
- MV1. ¿Por qué fútbol e iOS? ¿Había algún requisito del máster (dos plataformas, por ejemplo)?
- MV2. ¿Hay alguna decisión de la que estés orgulloso (cómo gestionaste los límites de API-Football, el diseño, la cuenta)?
- MV3. ¿Tienes capturas de partidos y clasificaciones?

**Sync** (código privado)
- S1. ¿Qué te llevó a hacerla? ¿Es para ti?
- S2. ¿Por qué empezaste con reglas locales y dejaste la IA para después (privacidad, coste, poder verificar…)?
- S3. ¿Cómo se calcula la puntuación de bienestar, en una frase y sin cifras privadas?
- S4. ¿En qué punto está y cuál es el siguiente paso?
- S5. ¿Siguen las capturas con la etiqueta «AI Insights»?

**BD Películas**
- B1. ¿El porqué? ¿Te faltaba algo en IMDb o en Letterboxd?
- B2. ¿Por qué un panel estático generado con Python y no una app con servidor?
- B3. ¿Qué cubren las pruebas con unittest?
- B4. La raíz de la demo muestra datos distintos de `/demo`: ¿de dónde salen? ¿Enlazamos solo `/demo`?

**Casa Húmedo**
- C1. ¿El porqué: un ejercicio, una idea para un local real, practicar Next.js?
- C2. ¿La reserva guarda datos (Supabase, n8n) o es solo interfaz?
- C3. La demo pide nombre y teléfono sin aviso: ¿añades un aviso de simulación en la demo o quitamos el enlace?

**Copiloto Incidencias** (sin reescribir hasta tu revisión)
- P1. ¿Autorizas reordenarlo en la nueva estructura sin añadir datos?
- P2. ¿Se puede decir algo del resultado («lo uso a diario», «redujo búsquedas») o mejor nada?

**Agent Harness**
- H1. ¿En qué entornos lo cargas (Claude Code, Cursor…)? Sustituiría a «AI agents» en el stack.
- H2. ¿VECTOR y ATLAS se presentan como ejemplos de uso?
- H3. ¿Cuál es el siguiente paso?

## 5. Después

1. Con las respuestas: copy ES/EN y cambio de tipos y datos.
2. Maqueta de la nueva parte inferior con el contenido real (GameVision como caso completo y MatchVision como caso
   mínimo, para demostrar que la estructura aguanta con secciones ausentes).
3. Corrección de la primera pantalla: una sola caja de 5/12 y 7/12, sin el hueco y con la mejor captura primero.
