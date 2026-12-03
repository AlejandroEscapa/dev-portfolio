import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSignature } from "./HeroSignature";

describe("hero signature", () => {
  it("draws the AOE signature as seven decorative strokes", () => {
    const { container } = render(<HeroSignature />);
    const svg = container.querySelector("svg.hero-signature")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("viewBox", "0 0 112 52");
    const paths = svg.querySelectorAll("path");
    expect(paths).toHaveLength(7);
    paths.forEach(path => expect(path).toHaveAttribute("pathLength", "1"));
    expect((paths[0] as SVGPathElement).style.getPropertyValue("--d")).toBe(".6s");
    expect((paths[6] as SVGPathElement).style.getPropertyValue("--s")).toBe("1.75s");
  });

  it("sits in a decorative layer that carries the portrait cut-out mask", () => {
    const { container } = render(<HeroSignature />);
    const layer = container.firstElementChild!;
    expect(layer).toHaveClass("hero-signature-layer");
    expect(layer).toHaveAttribute("aria-hidden", "true");
    expect(layer.querySelector("svg.hero-signature")).not.toBeNull();
  });
});
