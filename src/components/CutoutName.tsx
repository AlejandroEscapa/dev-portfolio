import { useEffect, useRef, useState, type CSSProperties } from "react";
import { heroNameWords } from "@/data/hero-name";

// Movimiento aprobado el 14/12/2026 (DESIGN.md, «Movimiento y accesibilidad»):
// 1. «Pegar»: la primera vez en la sesión, cada recorte cae algo grande y girado y se asienta en su sitio, con un
//    escalonado no uniforme. Las letras se ven desde el primer pintado (sin opacidad 0) para no retrasar el LCP.
// 2. «Levantar»: con un puntero fino, los recortes cercanos al cursor se despegan del papel (sombra dura, sin
//    desenfoque), se enderezan y se inclinan hacia el cursor. Sin movimiento reducido ni pantallas táctiles.
// 3. «Papel al aire» (15/12/2026): sin cursor encima, de vez en cuando un recorte se despega un poco y se asienta, como
//    papel movido por una corriente. También en táctil, donde es la única vida del nombre.
// Solo se animan transform y opacity: la sombra es un ::before del envoltorio (index.css), no un filter.
const INTRO_KEY = "hoja.cutout-intro";
const PIECES = heroNameWords.flat().length;
const between = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * «Pegar» informal (15/12/2026): cada visita sortea cómo cae cada recorte. El orden es aproximado (izquierda a derecha
 * con saltos de hasta ±5 posiciones, nunca estricto) y cada uno parte con su tamaño, giro, desplazamiento y duración.
 * Total: unos 1,3–1,5 s.
 */
function pasteOrder() {
  const rank = Array.from({ length: PIECES }, (_, n) => ({ n, key: n + between(-5, 5) }))
    .sort((a, b) => a.key - b.key)
    .reduce<number[]>((ranks, { n }, position) => { ranks[n] = position; return ranks; }, []);
  return rank.map(position => ({
    "--delay": `${Math.round(80 + position * 38 + between(0, 40))}ms`,
    "--dur": `${Math.round(between(440, 660))}ms`,
    "--from": `${(Math.random() < 0.5 ? -1 : 1) * between(3, 13)}deg`,
    "--from-s": between(1.12, 1.5).toFixed(2),
    "--from-x": `${between(-0.09, 0.09).toFixed(3)}em`,
    "--from-y": `${between(-0.32, -0.1).toFixed(3)}em`,
  }) as CSSProperties);
}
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
  const [paste] = useState(() => intro ? pasteOrder() : null);

  useEffect(() => {
    const name = ref.current;
    const area = name?.closest<HTMLElement>(".hero") ?? name;
    if (!name || !area || reduceMotion()) return;
    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;
    const pieces = [...name.querySelectorAll<HTMLElement>(".cutout-piece")];
    let rects: { x: number; y: number }[] | null = null;
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    // «Papel al aire»: recortes despegados ahora mismo, con su inclinación.
    const air = new Map<number, { lift: number; rx: number; ry: number }>();
    const recent: number[] = [];
    let visible = true;
    let quietUntil = 0;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
    };
    // Centros medidos en reposo: se invalidan al hacer scroll, al cambiar el tamaño y al terminar la entrada.
    const measure = () => pieces.map(piece => {
      const r = piece.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    const paint = () => {
      frame = 0;
      if (pointer && !rects) rects = measure();
      const radius = name.getBoundingClientRect().height * 0.62;
      pieces.forEach((piece, i) => {
        let lift = 0, rx = 0, ry = 0;
        if (pointer && rects) {
          const dx = pointer.x - rects[i].x;
          const dy = pointer.y - rects[i].y;
          const near = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
          lift = near * near * (3 - 2 * near); // suavizado
          ry = Math.max(-1, Math.min(1, dx / radius)) * 22 * lift;
          rx = Math.max(-1, Math.min(1, -dy / radius)) * 22 * lift;
        }
        const drift = air.get(i);
        if (drift && drift.lift > lift) ({ lift, rx, ry } = drift);
        piece.style.setProperty("--lift", lift.toFixed(3));
        piece.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        piece.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        // El papel más levantado queda por encima de sus vecinos (y su sombra cae sobre ellos, no debajo).
        piece.style.zIndex = lift > 0.01 ? String(1 + Math.round(lift * 10)) : "";
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };

    // Cada 1–1,6 s se despega un recorte (a veces dos, nunca vecinos ni de los últimos), sube despacio y se asienta.
    // Se calla con el cursor encima (y 1,5 s después), con el hero fuera de pantalla o la pestaña oculta.
    const breathe = () => {
      if (visible && !document.hidden && !pointer && performance.now() >= quietUntil) {
        const count = Math.random() < 0.25 ? 2 : 1;
        const picks: number[] = [];
        for (let tries = 0; picks.length < count && tries < 40; tries++) {
          const i = Math.floor(Math.random() * pieces.length);
          if (recent.includes(i) || air.has(i) || picks.some(p => Math.abs(p - i) < 2)) continue;
          picks.push(i);
        }
        for (const i of picks) {
          const piece = pieces[i];
          piece.dataset.air = "";
          air.set(i, { lift: 0.4, rx: (Math.random() * 2 - 1) * 7, ry: (Math.random() * 2 - 1) * 7 });
          recent.push(i);
          if (recent.length > 4) recent.shift();
          later(() => { air.delete(i); schedule(); }, 520);
          later(() => { delete piece.dataset.air; }, 1100);
        }
        schedule();
      }
      later(breathe, 1000 + Math.random() * 600);
    };
    later(breathe, intro ? 1800 : 1000);
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }) : null;
    observer?.observe(area);

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      // Las coordenadas del puntero y las de getBoundingClientRect comparten espacio también con el zoom CSS del 90 %.
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const leave = () => { pointer = null; quietUntil = performance.now() + 1500; schedule(); };
    const invalidate = () => { rects = null; };
    if (fine) {
      area.addEventListener("pointermove", move);
      area.addEventListener("pointerleave", leave);
      name.addEventListener("animationend", invalidate);
      window.addEventListener("scroll", invalidate, { passive: true });
      window.addEventListener("resize", invalidate);
    }
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(id => window.clearTimeout(id));
      observer?.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      name.removeEventListener("animationend", invalidate);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
    };
  }, [intro]);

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
                  return (
                    // La forma (--cut, --dy, --rotate, --scale) va en el envoltorio: la comparten la letra y su sombra.
                    // Con la entrada, también cómo cae (pasteOrder).
                    <span key={i} className="cutout-piece" data-dark={l.paper === "#111" ? "" : undefined} style={{
                      ...paste?.[n], "--rotate": `${l.rotate}deg`,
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
