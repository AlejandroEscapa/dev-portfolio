import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Cinta, CintaCruzada } from "./Cinta";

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

  it("prints ticker items as a bold name and its label", () => {
    const { container } = render(<Cinta words={[["Creators Co.", "WMS en producción"]]} className="ticker" />);
    const first = container.querySelector("span")!;
    expect(first.querySelector("b")).toHaveTextContent("Creators Co.");
    expect(first).toHaveTextContent("Creators Co. WMS en producción");
    expect(container.firstElementChild!.className).toContain("ticker");
  });

  it("crosses a gothic cinta and a ticker, hidden from assistive tech", () => {
    const { container } = render(<CintaCruzada words={["Laravel"]} ticker={[["GameVision", "Android"]]} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("cinta-cross");
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root.querySelectorAll(".cinta")).toHaveLength(2);
    expect(root.querySelector(".cinta.ticker")).not.toBeNull();
  });
});
