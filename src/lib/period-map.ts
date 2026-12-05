/** Índice de mes contado desde enero de 2018 (`m` va de 1 a 12). */
export const month = (year: number, m: number) => (year - 2018) * 12 + (m - 1);

export type Span = { id: string; lane: string; from: number; to: number };
export type Placed = Span & { top: number; height: number };

/**
 * Coloca los periodos sobre un eje vertical con lo más reciente arriba. Cada mes ocupa `pxPerMonth` (el último
 * incluido) y cada bloque cede `gap` repartido arriba y abajo para que dos periodos seguidos se lean separados.
 * El eje manda: ningún bloque se estira ni se desplaza fuera de sus meses.
 */
export function placeSpans(spans: Span[], o: { end: number; start: number; pxPerMonth: number; gap: number }): { blocks: Placed[]; height: number } {
  const blocks = spans.map(span => ({
    ...span,
    top: (o.end - span.to) * o.pxPerMonth + o.gap / 2,
    height: (span.to - span.from + 1) * o.pxPerMonth - o.gap,
  }));
  return { blocks, height: (o.end - o.start + 1) * o.pxPerMonth };
}
