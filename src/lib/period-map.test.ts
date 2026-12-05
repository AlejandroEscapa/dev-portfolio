import { describe, expect, it } from "vitest";

import { month, placeSpans, type Span } from "./period-map";

const o = { end: month(2026, 12), start: month(2018, 9), pxPerMonth: 9, minHeight: 64, gap: 6 };

const creators: Span = { id: "creators", lane: "dev", from: month(2026, 7), to: o.end };
const mas: Span = { id: "mas", lane: "dev", from: month(2026, 3), to: month(2026, 6) };

describe("placeSpans", () => {
  it("scales by duration above the floor", () => {
    const { blocks } = placeSpans([{ id: "long", lane: "dev", from: month(2024, 1), to: month(2026, 3) }], o);

    expect(blocks[0]).toMatchObject({ top: 81, height: 234 });
  });

  it("lifts short spans to the minimum height", () => {
    const { blocks } = placeSpans([{ id: "leasba", lane: "dev", from: month(2023, 3), to: month(2023, 5) }], o);

    expect(blocks[0]).toMatchObject({ top: 387, height: 64 });
  });

  it("pushes an overlapped span down within its lane only", () => {
    expect(placeSpans([creators, mas], o).blocks[1].top).toBe(70);
    expect(placeSpans([creators, { ...mas, lane: "other" }], o).blocks[1].top).toBe(54);
  });

  it("keeps input order and reports the taller of axis and blocks", () => {
    const hilton: Span = { id: "hilton", lane: "before", from: month(2018, 10), to: month(2019, 1) };
    const { blocks, height } = placeSpans([hilton, mas, creators], o);

    expect(blocks.map(block => block.id)).toEqual(["hilton", "mas", "creators"]);
    expect(height).toBe(919);
  });
});
