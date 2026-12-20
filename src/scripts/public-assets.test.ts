// Guard only the static files the editorial site still serves.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { caseStudies } from "../data/case-studies";

const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), "../../public");
// Las rutas públicas se escriben con "/" inicial; en disco no.
const toPublicPath = (src: string) => join(PUBLIC_DIR, src.replace(/^\//, ""));

const FIXED = [
  "/CV-Alejandro-Olivares-EN.pdf",
  "/CV-Alejandro-Olivares-ES.pdf",
  "/apple-touch-icon.png",
  "/favicon.png",
  "/favicon.svg",
  "/robots.txt",
];

describe("guardia de assets públicos", () => {
  it("todo asset referenciado existe en public/", () => {
    const missing = FIXED.filter((src) => !existsSync(toPublicPath(src)));
    expect(missing).toEqual([]);
  });

  it("todos los medios y pósteres del catálogo existen", () => {
    const paths = caseStudies.flatMap(({ media, gallery }) => [media, ...(gallery ?? [])])
      .filter((item) => item != null)
      .flatMap((item) => item.type === "video" ? [item.src, item.poster] : [item.src]);
    expect(paths.filter((src) => !existsSync(toPublicPath(src)))).toEqual([]);
  });
});
