import { describe, expect, it } from "vitest";
import colors from "./semantic/colors.json";
import indigo from "./themes/indigo.json";
import typography from "./semantic/typography.json";

type Tok = { $value: string };
const sem = colors as unknown as Record<string, Tok>;
const over = (indigo as unknown as { overrides: Record<string, Tok> }).overrides;
const typ = typography as unknown as Record<string, Tok>;

function hslToHex(triple: string): string {
  const [h, s, l] = triple.split(" ").map((v) => parseFloat(v));
  const sl = s / 100;
  const ll = l / 100;
  const a = sl * Math.min(ll, 1 - ll);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const c = ll - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(255 * c).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

const expected: Record<string, { hsl: string; hex: string }> = {
  background: { hsl: "40 15.25% 88.43%", hex: "#E6E3DD" },
  card: { hsl: "42.86 17.95% 92.35%", hex: "#EFEDE8" },
  foreground: { hsl: "0 0% 6.67%", hex: "#111111" },
  primary: { hsl: "350.22 85.19% 42.35%", hex: "#C8102E" },
  "muted-foreground": { hsl: "38.18 6.21% 34.71%", hex: "#5E5A53" },
};

describe("Hoja 001 tokens", () => {
  for (const [key, { hsl, hex }] of Object.entries(expected)) {
    it(`${key} is ${hex} in semantic and theme`, () => {
      expect(sem[key].$value).toBe(hsl);
      expect(over[key].$value).toBe(hsl);
      expect(hslToHex(hsl)).toBe(hex);
    });
  }

  it("border and input use ink", () => {
    expect(sem.border.$value).toBe(expected.foreground.hsl);
    expect(sem.input.$value).toBe(expected.foreground.hsl);
    expect(over.border.$value).toBe(expected.foreground.hsl);
    expect(over.input.$value).toBe(expected.foreground.hsl);
  });

  it("declares the five font families", () => {
    expect(typ["font-display"].$value.startsWith('"Bricolage Grotesque Variable"')).toBe(true);
    expect(typ["font-gothic"].$value).toContain('"Grenze Gotisch"');
    expect(typ["font-signature"].$value).toContain('"Mrs Saint Delafield"');
    expect(typ["font-sans"].$value.startsWith('"Inter Variable"')).toBe(true);
    expect(typ["font-mono"].$value.startsWith('"JetBrains Mono Variable"')).toBe(true);
  });
});
