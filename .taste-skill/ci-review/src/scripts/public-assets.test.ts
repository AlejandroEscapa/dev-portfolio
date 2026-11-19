// Guard only the static files the editorial site still serves.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), "../../public");
// Las rutas públicas se escriben con "/" inicial; en disco no.
const toPublicPath = (src: string) => join(PUBLIC_DIR, src.replace(/^\//, ""));

const FIXED = [
  "/favicon.svg",
  "/robots.txt",
];

describe("guardia de assets públicos", () => {
  it("todo asset referenciado existe en public/", () => {
    const missing = FIXED.filter((src) => !existsSync(toPublicPath(src)));
    expect(missing).toEqual([]);
  });
});
