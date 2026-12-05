import { describe, expect, it } from "vitest";

import { month, placeSpans, type Span } from "./period-map";

const o = { end: month(2026, 12), start: month(2018, 9), pxPerMonth: 16, gap: 2 };

const creators: Span = { id: "creators", lane: "dev", from: month(2026, 7), to: o.end };
const mas: Span = { id: "mas", lane: "dev", from: month(2026, 3), to: month(2026, 6) };

describe("placeSpans", () => {
  it("measures each span by its months, counting the last one", () => {
    const { blocks } = placeSpans([{ id: "leasba", lane: "dev", from: month(2023, 3), to: month(2023, 5) }], o);

    // 03–05/2023 son tres meses: 48 px menos el hueco, repartido arriba y abajo.
    expect(blocks[0]).toMatchObject({ top: 43 * 16 + 1, height: 46 });
  });

  it("keeps contiguous spans apart by the gap and never moves them off their months", () => {
    const [a, b] = placeSpans([creators, mas], o).blocks;

    expect(a).toMatchObject({ top: 1, height: 94 });
    expect(b.top - (a.top + a.height)).toBe(2);
    expect(b.top).toBe(6 * 16 + 1);
  });

  it("keeps input order and reports the axis height", () => {
    const hilton: Span = { id: "hilton", lane: "before", from: month(2018, 10), to: month(2019, 1) };
    const { blocks, height } = placeSpans([hilton, mas, creators], o);

    expect(blocks.map(block => block.id)).toEqual(["hilton", "mas", "creators"]);
    expect(height).toBe(100 * 16);
  });
});
