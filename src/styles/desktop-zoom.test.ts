import { readFileSync } from "node:fs";
import path from "node:path";

// Escala de escritorio (decisión del propietario, reiterada el 11/12/2026): desde 1025 px la web se ve como con el zoom
// de Chrome al 90 %. Se consigue con `zoom: .9` en `html` (src/index.css) y, como ese zoom también encoge las unidades
// de pantalla, toda medida en vw/vh/svh se escribe con --vw/--vh/--svh, que lo deshacen. Esta prueba impide que un
// cambio posterior quite el zoom o vuelva a escribir unidades de pantalla en crudo (lo que devolvería partes al 100 %).
const root = path.resolve(__dirname, "..");
const read = (file: string) => readFileSync(path.join(root, file), "utf8");
const handWritten = ["index.css", "styles/project-showcase.css"];

describe("desktop 90 % zoom", () => {
  it("keeps the zoom on html from 1025px", () => {
    const css = read("index.css");
    const block = css.match(/@media \(min-width: 1025px\) \{([\s\S]*?)\n\}/)?.[1] ?? "";
    expect(block).toMatch(/:root \{ --zoom: \.9; \}/);
    expect(block).toMatch(/html \{ zoom: var\(--zoom\);/);
    expect(css).toMatch(/--vw: calc\(1vw \/ var\(--zoom\)\)/);
  });

  it.each(handWritten)("%s writes viewport units only through --vw/--vh/--svh", (file) => {
    const raw = read(file).split("\n")
      .filter((line) => !line.includes("/ var(--zoom)"))
      .filter((line) => /\d(?:vw|vh|svh|dvh|lvh|vmin|vmax)\b/.test(line.replace(/\/\*[\s\S]*?\*\//g, "")));
    expect(raw).toEqual([]);
  });
});
