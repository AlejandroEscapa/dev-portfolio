import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { caseStudies } from "@/data/case-studies";

describe("variantes de imagen de tarjeta", () => {
  it("cada imagen principal ancha en webp tiene su variante -720", () => {
    for (const project of caseStudies) {
      const media = project.media;
      if (media?.type !== "image" || media.width <= 720 || !media.src.endsWith(".webp")) continue;
      expect(existsSync(`public${media.src.replace(".webp", "-720.webp")}`), project.id).toBe(true);
    }
  });
});
