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

  it("fills a whole number of word cycles, at least 8 slots, rendered twice", () => {
    const texts = (words: string[]) => {
      const { container } = render(<Cinta words={words} />);
      return [...container.querySelectorAll("span")].map(s => s.textContent);
    };
    const three = texts(["a", "b", "c"]);
    expect(three).toHaveLength(18);
    expect(three).toEqual(Array.from({ length: 6 }, () => ["a", "b", "c"]).flat());
    expect(texts(["a", "b", "c", "d", "e", "f", "g", "h"])).toHaveLength(16);
    expect(texts(["a", "b"])).toHaveLength(16);
  });
});
