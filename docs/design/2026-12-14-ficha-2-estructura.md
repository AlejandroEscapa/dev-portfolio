# Ficha 2.0 · estructura, contenido y guía · 14 de diciembre de 2026

Parte de [la auditoría](2026-12-14-auditoria-fichas.md). Implementado en la rama `claude/pensive-albattani-miaomg`; los
textos están en `src/i18n/case-story-translations.ts` y **necesitan la revisión del propietario antes de llegar a `main`**.
Fuentes, en solo lectura y con permiso del propietario («tienes permiso para leer lo que quieras»): los repositorios
`GameVisionTFM` (03-10-2026), `MatchVisionTFM` (16-06-2026), `bd-peliculas` (23-10-2026), `sync-app` (10-07-2026),
`ae-agent-harness` (12-11-2026) y `heritage-web-design` (Casa Húmedo; confirmado en su `STATE.md`). Se leyeron README,
documentación y código; cuando el README y el código no coinciden, manda el código.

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
| — | **Cabecera** | Nº, nombre, resumen, acciones | Resumen ≤ 110 caracteres (Copiloto lo supera: su texto no se toca sin revisión) | Primera pantalla |
| — | **Franja** | Contexto · Mi papel · Estado · Stack | Una línea por casilla | Cuatro casillas |
| 01 | **El reto** | Punto de partida: problema, para quién y por qué | 200–360 caracteres | Entradilla grande |
| 02 | **Qué construí** | 3–4 capacidades; cada una puede señalar su captura | Título ≤ 32 · texto ≤ 120 | Filas que abren su captura en la galería |
| 03 | **Decisiones** | 1–3 decisiones: decisión, por qué y qué se descartó | Título ≤ 60 · por qué ≤ 220 · descarte ≤ 90 | Tarjetas numeradas |
| 04 | **Cómo lo trabajé** | Método, pruebas, fases y uso de IA; opcional | ≤ 3 pasos · título ≤ 32 · texto ≤ 200 | Banda negra |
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
// Implementado en src/data/case-studies.ts (resumido)
type CaseStudy = {
  id; nameKey; summaryKey; platform; category;                 // category agrupa las tarjetas de la portada
  contextKey: string;                                          // franja · Contexto (se antepone la plataforma)
  roleKey: string;                                             // franja · Mi papel
  state: "finished" | "evolving" | "in-development" | "prototype" | "concept"; // franja · Estado y etiqueta de 05
  technologies: string[];                                      // franja · Stack (única lista)
  gallery?: ProjectMedia[];                                    // cada medio puede llevar `capability`
  demoUrl?; githubUrl?; privateRepository?; mediaNoteKey?;
  story: { challenge?: boolean; capabilities: string[]; decisions?: string[]; process?: string[]; status?: boolean };
};
```

El enlace entre una capacidad y su captura va en el medio (`gallery[i].capability`). Al pulsar la capacidad, la galería
salta a esa captura. Así la galería y el texto por fin cuentan lo mismo.

## 3. Guía para añadir o cambiar un proyecto

1. **Leer la fuente**, no el README: el código, los ADR, los registros de cambios y las pruebas. Anotar la fecha del último commit.
2. **Rellenar la franja**: contexto (tipo y año), papel, estado honesto y stack real (lo que importa el código).
3. **El reto**: el problema y para quién, en 200–360 caracteres. Si no hay fuente para el porqué, la sección no va.
4. **Qué construí**: 3–4 capacidades visibles para quien usa el producto. Enlazar la captura que lo muestra con `capability`.
5. **Decisiones**: solo las documentadas o evidentes en el código, cada una con por qué y qué se descartó. Ninguna inventada.
6. **Cómo lo trabajé**: proceso verificable (fases, pruebas, auditorías, uso de IA), con cifras solo si salen de la fuente.
7. **Estado**: qué funciona, qué falta y la fecha si puede envejecer.
8. Escribir ES y EN; `npm test` comprueba claves, presupuestos y enlaces de capturas. Revisión del propietario antes de `main`.

Reglas de contenido: nada de clientes, cargos, notas ni métricas no verificadas; en proyectos del trabajo, nada interno ni
de clientes (respuesta G2 del propietario); los datos de negocio de los repositorios (precios, empresa, clientes
potenciales) no se publican sin aprobación expresa.

## 4. Respuestas del propietario (14-12-2026)

- **Generales: «Sí a todo».** GameVision es un TFM continuado como proyecto personal (la parte de septiembre y octubre es
  personal, fuera del máster) y el papel es «Diseño y desarrollo en solitario» en los proyectos personales y de máster.
- **Cifras de proceso: sí**, siempre que no afecten a la protección de datos si el proyecto es del trabajo. Se publican
  las de GameVision (13 ADR, 207 pruebas), BD Películas (140) y Sync (88); ninguna de Copiloto.
- **Capturas nuevas: ahora no.** Se usan las actuales; solo se reordenan (la mejor captura primero y los logos al final).
- **Enlace de la demo de Casa Húmedo: se deja como está.**

## 5. Fuentes y notas por proyecto

| Proyecto | Secciones | Fuente de cada dato | Notas |
|---|---|---|---|
| GameVision | 01–05 | `docs/metodologia/adr/` (ADR 0001, 0008, 0011), auditorías de fase, 207 `@Test`, `firebase-tests` | El README sigue en la v1.0: conviene actualizarlo fuera de este repositorio. Estado fechado en octubre de 2026 (GV2 sin respuesta). |
| MatchVision | 02, 05 | Código Swift (FirebaseAuth/Firestore, API-Football, NewsAPI) | Caso mínimo. No se publican «CoreData» ni «Repository»: el código no los usa. Sin reto ni decisiones documentadas. |
| BD Películas | 01–05 | README («Decisiones de diseño»), `ROADMAP.md`, 140 pruebas, `publicar.py` | La raíz de la demo usa las notas reales; se enlaza solo `/demo`, con notas sintéticas. |
| Casa Húmedo | 01, 02, 03, 05 | `supabase/migrations/001_initial_schema.sql` (`crear_reserva`), `src/lib/menu-data.ts` (copia local) | La función comprueba bloqueos y aforo, pero sin bloqueo de filas: no se presenta como garantía antisobreventa. `STATE.md` contiene planes comerciales que no se publican. |
| Sync | 01–05 | README, `CHANGELOG.md` (auditoría, fases A/B), `VitalsScoreCalculator.kt`, 88 pruebas | Fuera: modelo de negocio, precios y empresa del README. Demo con datos ficticios en variante `showcase`. |
| Copiloto | 02, 04 | Textos ya aprobados | Solo reordenado. Único cambio: el título «Con revisión humana» para el paso 04 (antes «Cómo funciona»); pendiente de visto bueno. |
| Agent Harness | 01, 02, 03, 05 | `SPEC.md` (VAS v1), `decisions.md`, README | El texto anterior hablaba de «evaluaciones iniciales parciales»; el README dice que aún no hay especialistas evaluados, y así queda. VECTOR y ATLAS se mantienen como conceptos, como estaban aprobados. |

## 6. Pendiente

- Revisión del propietario de todos los textos nuevos (ES y EN) antes de llevarlos a `main`.
- Capturas de biblioteca, diario y «¿Qué juego ahora?» (GameVision) y de partidos y clasificaciones (MatchVision), cuando
  el propietario lo decida.
- El porqué de MatchVision (MV1) y sus decisiones (MV2): si aparecen, se añaden 01 y 03 sin tocar el código.
