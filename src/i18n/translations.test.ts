import { describe, expect, it } from "vitest";
import { translations } from "./translations";
import { caseStoryTranslations } from "./case-story-translations";
import { caseStudies } from "@/data/case-studies";

describe("public portfolio translations", () => {
  it("keeps the English and Spanish catalogs in sync", () => {
    expect(Object.keys(translations.es).sort()).toEqual(Object.keys(translations.en).sort());
  });

  it("contains a useful home page and truthful project copy in both locales", () => {
    for (const locale of ["en", "es"] as const) {
      expect(translations[locale]["home.title"]).toBeTruthy();
      expect(translations[locale]["home.lede"]).toBeTruthy();
      expect(translations[locale]["case.sync.detail"]).toMatch(/development|desarrollo/i);
      expect(translations[locale]["contact.note"]).toMatch(/automatically|automáticamente/i);
    }
  });

  it("presents the agreed full-stack positioning", () => {
    expect(translations.es["home.role"]).toBe("Desarrollador full-stack · Web y móvil");
    expect(translations.en["home.role"]).toBe("Full-Stack Developer · Web & Mobile");
    expect(translations.es["home.lede"]).toContain("sistema de gestión de almacén en producción");
    expect(translations.en["home.lede"]).toContain("warehouse management system in production");
  });

  it("keeps long project stories out of the initial catalog while preserving both locales", () => {
    for (const locale of ["en", "es"] as const) {
      for (const project of caseStudies) {
        for (const entry of [...project.story.features, ...project.story.details]) {
          for (const field of ["title", "body"] as const) {
            const key = `case.study.${project.id}.${entry}.${field}`;
            expect(translations[locale][key]).toBeUndefined();
            expect(caseStoryTranslations[locale][key]).toBeTruthy();
          }
        }
      }
    }
  });
});
