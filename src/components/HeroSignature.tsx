import type { CSSProperties } from "react";

const strokes = [
  [".6s", ".15s", "M3 43C12 39 20 20 28 10c3-4 5-4 5 0 0 7-5 22-4 29 1 5 5 2 10-3"],
  [".2s", ".7s", "M14 31c5-2 12-4 19-3"],
  [".5s", ".8s", "M56 13c-7-5-16 3-19 12-4 9-1 16 5 16 7 0 13-7 16-14 3-8 1-13-3-14-3-1-3 3 0 5 3 2 7 2 12 0"],
  [".4s", "1.2s", "M91 10c-5-3-15-1-21 5-7 7-11 17-9 22 3 7 16 3 27-4"],
  [".18s", "1.55s", "M69 27c4-3 10-5 15-5"],
  [".2s", "1.65s", "M70 15c7-4 16-6 22-4"],
  [".7s", "1.75s", "M11 47c17-4 47-7 78-5 6 0 12-1 17-3"],
] as const;

/**
 * The AOE signature drawn behind the hero; decorative, written stroke by stroke in CSS.
 * Its layer is masked with the portrait's silhouette so the strokes never cross the portrait.
 */
export function HeroSignature() {
  return (
    <div className="hero-signature-layer" aria-hidden="true">
    <svg className="hero-signature" viewBox="0 0 112 52" aria-hidden="true" focusable="false">
      {strokes.map(([duration, delay, d], i) => (
        <path
          key={d}
          className={i === strokes.length - 1 ? "hero-signature-flourish" : undefined}
          pathLength={1}
          style={{ "--d": duration, "--s": delay } as CSSProperties}
          d={d}
        />
      ))}
    </svg>
    </div>
  );
}
