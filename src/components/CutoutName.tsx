import { useEffect, useRef, useState, type CSSProperties } from "react";
import { heroNameWords } from "@/data/hero-name";

// Movimiento aprobado el 14/12/2026 (DESIGN.md, «Movimiento y accesibilidad»):
// 1. «Pegar»: la primera vez en la sesión, cada recorte cae algo grande y girado y se asienta en su sitio, con un
//    escalonado no uniforme. Las letras se ven desde el primer pintado (sin opacidad 0) para no retrasar el LCP.
// 2. «Levantar»: con un puntero fino, los recortes cercanos al cursor se despegan del papel (sombra dura, sin
//    desenfoque), se enderezan y se inclinan hacia el cursor. Sin movimiento reducido ni pantallas táctiles.
// Solo se animan transform y opacity: la sombra es un ::before del envoltorio (index.css), no un filter.
const INTRO_KEY = "hoja.cutout-intro";
const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/** Nombre del hero en letras de recorte. Los lectores de pantalla oyen el nombre; las letras sueltas van ocultas. */
export function CutoutName() {
  const lines = [heroNameWords.slice(0, 1), heroNameWords.slice(1)];
  const ref = useRef<HTMLHeadingElement>(null);
  const [intro] = useState(() => {
    try {
      if (reduceMotion() || sessionStorage.getItem(INTRO_KEY)) return false;
      sessionStorage.setItem(INTRO_KEY, "1");
      return true;
    } catch { return false; }
  });

  useEffect(() => {
    const name = ref.current;
    const area = name?.closest<HTMLElement>(".hero") ?? name;
    if (!name || !area || reduceMotion() || !window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;
    const pieces = [...name.querySelectorAll<HTMLElement>(".cutout-piece")];
    let rects: { x: number; y: number }[] | null = null;
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    // Centros medidos en reposo: se invalidan al hacer scroll, al cambiar el tamaño y al terminar la entrada.
    const measure = () => pieces.map(piece => {
      const r = piece.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    const paint = () => {
      frame = 0;
      if (!rects) rects = measure();
      const radius = name.getBoundingClientRect().height * 0.62;
      pieces.forEach((piece, i) => {
        const c = rects![i];
        const dx = pointer ? pointer.x - c.x : 0;
        const dy = pointer ? pointer.y - c.y : 0;
        const near = pointer ? Math.max(0, 1 - Math.hypot(dx, dy) / radius) : 0;
        const lift = near * near * (3 - 2 * near); // suavizado
        piece.style.setProperty("--lift", lift.toFixed(3));
        piece.style.setProperty("--ry", `${(Math.max(-1, Math.min(1, dx / radius)) * 22 * lift).toFixed(2)}deg`);
        piece.style.setProperty("--rx", `${(Math.max(-1, Math.min(1, -dy / radius)) * 22 * lift).toFixed(2)}deg`);
        // El papel más levantado queda por encima de sus vecinos (y su sombra cae sobre ellos, no debajo).
        piece.style.zIndex = lift > 0.01 ? String(1 + Math.round(lift * 10)) : "";
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      // Las coordenadas del puntero y las de getBoundingClientRect comparten espacio también con el zoom CSS del 90 %.
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const leave = () => { pointer = null; schedule(); };
    const invalidate = () => { rects = null; };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    name.addEventListener("animationend", invalidate);
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      name.removeEventListener("animationend", invalidate);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
    };
  }, []);

  let index = 0;
  return (
    <h1 className="hero-name" ref={ref} data-intro={intro ? "" : undefined}>
      <span className="sr-only">Alejandro Olivares Escapa</span>
      <span className="cutout" aria-hidden="true">
        {lines.map((words, li) => (
          <span className="cutout-line" key={li}>
            {words.map((word, wi) => (
              <span className="cutout-word" key={wi}>
                {word.map((l, i) => {
                  const n = index++;
                  // Escalonado no uniforme y giro de partida alterno: parece pegado a mano, no una cuenta atrás.
                  const delay = 120 + n * 34 + ((n * 37) % 5) * 14;
                  const from = (n % 2 ? 1 : -1) * (5 + ((n * 13) % 5));
                  return (
                    // La forma (--cut, --dy, --rotate, --scale) va en el envoltorio: la comparten la letra y su sombra.
                    <span key={i} className="cutout-piece" data-dark={l.paper === "#111" ? "" : undefined} style={{
                      "--delay": `${delay}ms`, "--from": `${from}deg`, "--rotate": `${l.rotate}deg`,
                      "--dy": `${l.dy}em`, "--scale": l.scale, "--cut": `polygon(${l.cut})`,
                    } as CSSProperties}>
                      <span className="cutout-letter" data-font={l.font} style={{ "--paper": l.paper, "--ink": l.ink, "--size": `${l.size}em` } as CSSProperties}><i>{l.ch}</i></span>
                    </span>
                  );
                })}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
