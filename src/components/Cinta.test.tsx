import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Cinta } from "./Cinta";

describe("Cinta", () => {
  it("is hidden from assistive tech and carries its variant", () => {
    const { container } = render(<Cinta words={["a", "b"]} variant="slow-reverse" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root.className).toContain("slow-reverse");
  });

  it("cycles words across 8 slots, rendered twice", () => {
    const words = ["a", "b", "c"];
    const { container } = render(<Cinta words={words} />);
    const spans = [...container.querySelectorAll("span")];
    expect(spans).toHaveLength(16);
    words.forEach((w, k) => {
      const slots = [0, 1, 2, 3, 4, 5, 6, 7].filter(i => i % words.length === k).length;
      expect(spans.filter(s => s.textContent === w)).toHaveLength(2 * slots);
    });
  });
});
