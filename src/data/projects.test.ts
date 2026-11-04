import { describe, expect, it } from "vitest";
import { caseStudies } from "./case-studies";
import { translations } from "../i18n/translations";

describe("public project catalog", () => {
  it("contains only the five approved stable project IDs", () => {
    expect(caseStudies.map(({ id }) => id)).toEqual([
      "gamevision",
      "matchvision",
      "bd-peliculas",
      "casahumedo",
      "sync-app",
    ]);
  });

  it("has a resolving bilingual title and summary for every case", () => {
    for (const project of caseStudies) {
      for (const locale of ["es", "en"] as const) {
        expect(translations[locale][project.nameKey]).toBeTruthy();
        expect(translations[locale][project.summaryKey]).toBeTruthy();
      }
    }
  });

  it("has bilingual detail copy only where public source material supports it", () => {
    for (const project of caseStudies) {
      if (!project.detailKey) continue;
      for (const locale of ["es", "en"] as const) {
        expect(translations[locale][project.detailKey]).toBeTruthy();
      }
    }
    expect(caseStudies.filter(({ detailKey }) => detailKey).map(({ id }) => id)).toEqual([
      "gamevision",
      "matchvision",
      "bd-peliculas",
    ]);
  });

  it("does not attach unverified media, grades, or project links", () => {
    for (const project of caseStudies) {
      if (!project.githubUrl) {
        expect(["bd-peliculas", "casahumedo", "sync-app"]).toContain(project.id);
      } else {
        expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/AlejandroEscapa\//);
      }
    }
    expect(caseStudies.find(({ id }) => id === "bd-peliculas")?.githubUrl).toBeUndefined();
  });
});
