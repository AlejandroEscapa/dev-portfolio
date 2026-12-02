import type { ReactNode } from "react";

const motifs = {
  // Procedimientos apilados: se carga el que hace falta.
  skills: <>
    <rect x="30" y="4" width="44" height="54" rx="5" />
    <rect className="ai-motif-solid" x="18" y="14" width="44" height="54" rx="5" />
    <rect className="ai-motif-solid" x="6" y="24" width="44" height="52" rx="5" />
    <path d="M16 39h24M16 51h24M16 63h14" />
  </>,
  // Un centro conectado a herramientas y fuentes.
  mcp: <>
    <path d="M40 40 12 14M40 40 70 18M40 40 16 68M40 40 66 64" />
    <circle className="ai-motif-solid" cx="40" cy="40" r="11" />
    <circle className="ai-motif-solid" cx="12" cy="14" r="6" />
    <circle className="ai-motif-solid" cx="70" cy="18" r="6" />
    <circle className="ai-motif-solid" cx="16" cy="68" r="6" />
    <circle className="ai-motif-solid" cx="66" cy="64" r="6" />
  </>,
  // Pasos encadenados: spec, plan y handoff.
  docs: <>
    <path d="M12 24v16h14M34 49v16h14" />
    <rect x="4" y="6" width="30" height="18" rx="4" />
    <rect x="26" y="31" width="30" height="18" rx="4" />
    <rect x="48" y="56" width="30" height="18" rx="4" />
  </>,
} satisfies Record<string, ReactNode>;

/** Dibujo decorativo tras el título de cada capa de «Mi método». */
export function AiMotif({ name }: { name: keyof typeof motifs }) {
  return <svg className="ai-motif" viewBox="0 0 80 80" aria-hidden="true" focusable="false">{motifs[name]}</svg>;
}
