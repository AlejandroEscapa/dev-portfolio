import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export function RouteScroll() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, { x: number; y: number }>());

  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => { history.scrollRestoration = previous; };
  }, []);

  useLayoutEffect(() => {
    const remember = () => {
      positions.current.set(location.key, { x: window.scrollX, y: window.scrollY });
      if (positions.current.size > 100) positions.current.delete(positions.current.keys().next().value!);
    };
    const frame = requestAnimationFrame(() => {
      const saved = positions.current.get(location.key);
      let target: HTMLElement | null = null;
      if (location.hash) {
        try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { /* Invalid URL escapes have no anchor target. */ }
      }
      if (navigationType === "POP" && saved) window.scrollTo({ left: saved.x, top: saved.y, behavior: "instant" });
      else if (target) target.scrollIntoView({ behavior: "instant", block: target.id === "projects" ? "center" : "start" });
      else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (navigationType !== "POP" && !location.hash) document.getElementById("main")?.focus({ preventScroll: true });
      remember();
      window.addEventListener("scroll", remember, { passive: true });
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", remember);
    };
  }, [location.key, location.hash, navigationType]);
  return null;
}
