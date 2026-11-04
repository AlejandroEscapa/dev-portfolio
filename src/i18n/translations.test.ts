import { describe, expect, it } from "vitest";
import { translations } from "./translations";

describe("public portfolio translations", () => {
  it("keeps the English and Spanish catalogs in sync", () => {
    expect(Object.keys(translations.es).sort()).toEqual(Object.keys(translations.en).sort());
  });

  it("contains a useful home page and truthful project copy in both locales", () => {
    for (const locale of ["en", "es"] as const) {
      expect(translations[locale]["home.title"]).toBeTruthy();
      expect(translations[locale]["home.lede"]).toBeTruthy();
      expect(translations[locale]["case.sync.summary"]).toMatch(/development|desarrollo/i);
      expect(translations[locale]["contact.note"]).toMatch(/automatically|automáticamente/i);
    }
  });
});
