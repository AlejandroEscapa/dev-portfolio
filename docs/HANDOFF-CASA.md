# Handoff para retomar en casa (2026-11-27)

Complementa a [HANDOFF-F4.md](HANDOFF-F4.md) (estado técnico de F4). Este archivo es la guía práctica: comandos, qué revisar, intención y el prompt para pegar.

## 1. Comandos (PowerShell, en la carpeta donde clones o ya tengas el repo)
```powershell
git clone https://github.com/AlejandroEscapa/dev-portfolio   # solo si no lo tienes
cd dev-portfolio
git fetch origin
git switch fase/f4-proyectos        # último commit: 0c7d6e2 "WIP F4 ..."
git pull
npm ci
npm run dev                          # abre http://localhost:8080
```
Verificación rápida cuando quieras:
```powershell
npm run typecheck ; npm run lint ; npm test ; npm run build ; npm run test:e2e
```
(Lint: 2 warnings previos, son normales. e2e tarda ~2 min. Si Playwright pide navegadores: `npx playwright install chromium`.)

Fuera del repo y que NO viaja: `.claude/launch.json` (config de la vista previa de la app de escritorio de Claude), la memoria de las sesiones y las notas compartidas. Hace falta tener instalado el plugin de skills (Superpowers, impeccable) para trabajar igual.

## 2. Intención de F4
Que los proyectos se vean bien y uniformes: una sola tarjeta estándar (grupo, título, una línea, tecnologías), rejilla de 2 columnas (1 en móvil, válido a 320 px), mismo orden en home y `/projects`: GameVision, MatchVision, Sync, BD Películas, Casa Húmedo, Copiloto, AE Agent Harness. Los casos sin captura usan `ProjectDiagram`. Ecosistema IA = Copiloto + AE Agent Harness.

## 3. Últimos cambios (los que seguirás revisando)
- Capturas de las apps móviles con `shape: "mobile"`: visor con la imagen entera, escenario de altura fija, controles debajo, borde y sombra suave.
- Visor de webs (BD Películas, Casa Húmedo): ya no recorta por abajo; escenario más alto (`clamp(24rem, 46vw, 36rem)`).
- Logo de GameVision sin el gris (CSS en `src/index.css`).
- Miniaturas: archivo con `contain` para apps móviles; home con `cover`; Sync con `framing.card` `50% 0%`.
- Archivos clave: `src/data/case-studies.ts`, `src/index.css` (final del archivo), `src/styles/project-showcase.css`, `src/pages/Index.tsx`, `src/pages/ProjectsArchive.tsx`, `src/components/ProjectMedia.tsx`, `ProjectGallery.tsx`, `ProjectDiagram.tsx`.

## 4. Qué revisar (feedback pendiente tuyo)
Rutas (en español, `/es` delante): `/#projects`, `/projects`, `/projects/gamevision`, `/projects/matchvision`, `/projects/sync-app`, `/projects/bd-peliculas`, `/projects/casahumedo`.
1. ¿Se ven bien las miniaturas y el visor a 320, 768 y 1440 px?
2. Texto pequeño en las capturas web a 320 px: ¿abrir la captura a pantalla completa?
3. ¿La primera diapositiva de las apps sigue siendo el logo o pasa a ser una captura? (cambiarlo exige tocar los tests de galería).
4. ¿Algún ajuste de `framing.card` (encuadre de la portada) en Sync, GameVision o MatchVision?

## 5. Qué falta para cerrar F4
Tu feedback, e2e completo y build, PR de `fase/f4-proyectos` a `main` (solo cuando lo apruebes; cuerpo con la plantilla `matt:pr`), y marcar F4 como hecha en `docs/audit/fases/README.md`. Luego F5 (`docs/audit/fases/F5-home.md`). No commitear `.claude/launch.json`.

## 6. Prompt para pegar en la primera sesión de Claude en casa
```
Retomo el trabajo de F4 (Proyectos) del portfolio, que dejé a medias en otro equipo.
Rama: fase/f4-proyectos (último commit 0c7d6e2, WIP, sin PR).
Lee primero AGENTS.md, docs/HANDOFF-CASA.md y docs/HANDOFF-F4.md, y el brief docs/audit/fases/F4-proyectos.md.
Contexto: ya está aplicado el rediseño de la galería (tarjeta única, visor móvil entero, visor web sin recorte, logo de GameVision sin gris). Ahora voy a revisarlo en dev y te daré feedback visual.
Reglas: no hagas commit ni PR hasta que yo lo diga; no commitees .claude/launch.json; mantén EN/ES sincronizados; cambios mínimos; verifica con typecheck, lint, tests, build y e2e antes de darme algo por terminado.
Empieza arrancando npm run dev, comprobando que todo pasa y dime el estado.
```
