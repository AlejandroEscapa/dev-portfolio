import { flushSync } from "react-dom";
import { savedScroll } from "@/lib/scroll-memory";

// Movimiento aprobado el 14/12/2026 (ida) y el 15/12/2026 (vuelta): placa ⇄ escenario.
// React Router solo aplica `viewTransition` con un data router y esta web usa BrowserRouter, así que las transiciones se
// lanzan a mano. La placa y el título de la pieza llevan los mismos nombres que el escenario y el h1 de la ficha
// (`case-stage`, `case-title`; los de la ficha están en project-showcase.css) y el navegador interpola posición y tamaño.
// Sin soporte o con movimiento reducido se navega como siempre.
const SHARED = [[".piece-plate", "case-stage"], ["h3", "case-title"]] as const;

export const loadCase = () => import("@/pages/ProjectCase");

const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
export const canAnimateCase = () => !!document.startViewTransition && !reduceMotion();

function until(test: () => boolean, timeout: number) {
  return new Promise<void>(resolve => {
    const start = performance.now();
    const check = () => {
      if (test() || performance.now() - start > timeout) resolve();
      else setTimeout(check, 16);
    };
    check();
  });
}

const imageReady = (root: ParentNode, selector: string) => {
  const img = root.querySelector<HTMLImageElement>(selector);
  return !img || img.complete;
};

function clearShared() {
  document.querySelectorAll<HTMLElement>("[data-vt-shared]").forEach(el => { el.style.viewTransitionName = ""; el.removeAttribute("data-vt-shared"); });
}

function nameShared(piece: Element, only?: string) {
  for (const [selector, name] of SHARED) {
    if (only && name !== only) continue;
    const el = piece.querySelector<HTMLElement>(selector);
    if (el) { el.style.viewTransitionName = name; el.setAttribute("data-vt-shared", ""); }
  }
}

/** Ida: la placa pulsada vuela y crece hasta ser el escenario de la ficha. `go` navega (dentro de flushSync). */
export function openCase(piece: HTMLElement, go: () => void) {
  clearShared();
  nameShared(piece);
  delete document.documentElement.dataset.vt;
  void loadCase().then(() => {
    const transition = document.startViewTransition(async () => {
      flushSync(go);
      // La ficha es perezosa: se espera a que pinte su escenario y su primera imagen (tope de 1,5 s).
      await until(() => !!document.querySelector(".case-gallery") && imageReady(document, ".case-gallery img"), 1500);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
    void transition.finished.finally(clearShared);
  });
}

const isHome = (pathname: string) => /^\/(es\/?)?$/.test(pathname);
let replaying = false;

/**
 * Vuelta: al volver con el historial (o con «Volver», que usa el historial) de una ficha a la portada, el escenario
 * se encoge hasta su placa y se funde con ella; el título no vuela. El navegador ya ha cambiado la URL al disparar `popstate`: este oyente (captura, registrado
 * antes que el del router) detiene el evento, abre la transición y lo vuelve a emitir dentro de ella para que React
 * Router pinte la portada. Antes de la captura deja la portada en su scroll guardado y nombra la placa de destino.
 * Si el navegador ya anima la vuelta (gesto de deslizar en Safari), no se añade otra.
 */
export function installCaseReturn() {
  window.addEventListener("popstate", event => {
    if (replaying) return;
    const caseId = document.querySelector<HTMLElement>("[data-case-id]")?.dataset.caseId;
    const uaTransition = (event as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition;
    if (!caseId || !isHome(window.location.pathname) || uaTransition || !canAnimateCase()) return;
    event.stopImmediatePropagation();
    const state = event.state;
    clearShared();
    document.documentElement.dataset.vt = "back";
    const transition = document.startViewTransition(async () => {
      replaying = true;
      try { window.dispatchEvent(new PopStateEvent("popstate", { state })); } finally { replaying = false; }
      await until(() => !document.querySelector("[data-case-id]") && !!document.querySelector(".pieces"), 800);
      const saved = savedScroll(window.history.state?.key);
      if (saved) window.scrollTo({ left: saved.x, top: saved.y, behavior: "instant" });
      const piece = [...document.querySelectorAll<HTMLAnchorElement>(".pieces .piece")].find(link => link.pathname.endsWith(`/projects/${caseId}`));
      if (piece) {
        // En la vuelta solo vuela el escenario; el título se va con la ficha (más sobrio).
        nameShared(piece, "case-stage");
        await until(() => imageReady(piece, ".piece-plate img"), 600);
      }
    });
    void transition.finished.finally(() => { clearShared(); delete document.documentElement.dataset.vt; });
  }, { capture: true });
}
