/** Índice de mes contado desde enero de 2018 (`m` va de 1 a 12). */
export const month = (year: number, m: number) => (year - 2018) * 12 + (m - 1);

export type Span = { id: string; lane: string; from: number; to: number };
export type Placed = Span & { top: number; height: number };

/**
 * Coloca los periodos sobre un eje vertical con lo más reciente arriba. Los tramos cortos suben hasta `minHeight`
 * y, dentro de un mismo carril, el que pisaría al anterior baja hasta dejar `gap` de separación.
 */
export function placeSpans(spans: Span[], o: { end: number; start: number; pxPerMonth: number; minHeight: number; gap: number }): { blocks: Placed[]; height: number } {
  const blocks: Placed[] = spans.map(span => ({
    ...span,
    top: (o.end - span.to) * o.pxPerMonth,
    height: Math.max(o.minHeight, (span.to - span.from) * o.pxPerMonth),
  }));

  // Recorrido de arriba abajo sobre una copia ordenada: `blocks` conserva el orden de entrada.
  const laneBottoms = new Map<string, number>();
  for (const block of [...blocks].sort((a, b) => a.top - b.top)) {
    const previousBottom = laneBottoms.get(block.lane);
    if (previousBottom !== undefined) block.top = Math.max(block.top, previousBottom + o.gap);
    laneBottoms.set(block.lane, block.top + block.height);
  }

  // El mapa mide lo que el eje, salvo que algún bloque empujado o estirado sobresalga por debajo.
  const height = Math.max((o.end - o.start) * o.pxPerMonth, ...blocks.map(block => block.top + block.height));

  return { blocks, height };
}
