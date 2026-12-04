import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export function RouteScroll() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, { x: number; y: number }>());
  const previousLocation = useRef(location);

  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => { history.scrollRestoration = previous; };
  }, []);

  useLayoutEffect(() => {
    const previousLocationValue = previousLocation.current;
    previousLocation.current = location;
    const filterChange = previousLocationValue.pathname === location.pathname && previousLocationValue.search !== location.search && previousLocationValue.hash === location.hash;
    const remember = () => {
      // A shorter destination (lazy route fallback) clamps the scroll after the URL changed: that is not this entry's position.
      const entryKey = history.state?.key;
      if (entryKey && entryKey !== location.key) return;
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
      else if (filterChange) { /* Keep the filter and its keyboard focus in place. */ }
      else if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
      else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (navigationType !== "POP" && !location.hash && !filterChange) document.getElementById("main")?.focus({ preventScroll: true });
      remember();
      window.addEventListener("scroll", remember, { passive: true });
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", remember);
    };
  }, [location, navigationType]);
  return null;
}
