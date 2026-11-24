import { describe, expect, it } from "vitest";
import { caseStudies, featuredCaseStudies } from "./case-studies";
import { translations } from "../i18n/translations";

describe("public project catalog", () => {
  it("contains the seven approved stable project IDs", () => {
    expect(caseStudies.map(({ id }) => id)).toEqual([
      "gamevision",
      "matchvision",
      "bd-peliculas",
      "casahumedo",
      "sync-app",
      "copiloto-cerebro",
      "ae-agent-harness",
    ]);
  });

  it("has a resolving bilingual title and summary for every case", () => {
    for (const project of caseStudies) {
      for (const locale of ["es", "en"] as const) {
        expect(translations[locale][project.nameKey]).toBeTruthy();
        expect(translations[locale][project.summaryKey]).toBeTruthy();
        expect(translations[locale][`case.overview.${project.id}`]).toBeTruthy();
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
      "casahumedo",
      "sync-app",
      "copiloto-cerebro",
      "ae-agent-harness",
    ]);
  });

  it("orders all projects and retains their platforms", () => {
    expect(featuredCaseStudies.map(project => project.id)).toEqual(["gamevision", "matchvision", "sync-app", "casahumedo", "bd-peliculas", "copiloto-cerebro", "ae-agent-harness"]);
    expect(caseStudies.map(project => project.platform)).toEqual(["Android", "iOS", "Web", "Web", "Android", "AI", "AI"]);
    expect(caseStudies.every(project => project.technologies.length > 0)).toBe(true);
    expect(caseStudies.filter(project => project.media).map(project => project.id)).toEqual(["gamevision", "matchvision", "bd-peliculas", "casahumedo", "sync-app", "ae-agent-harness"]);
  });

  it("includes the review images for Sync and AE Agent Harness", () => {
    for (const id of ["sync-app", "ae-agent-harness"]) {
      const project = caseStudies.find(item => item.id === id)!;
      expect(project.gallery).toHaveLength(id === "sync-app" ? 7 : 3);
      expect(project.media?.src).toEqual(project.gallery?.[0].src);
      for (const media of project.gallery!) for (const lang of ["en", "es"] as const) expect(translations[lang][media.altKey]).toBeTruthy();
    }
  });

  it("does not attach unverified media, grades, or project links", () => {
    for (const project of caseStudies) {
      if (!project.githubUrl) {
        expect(["bd-peliculas", "casahumedo", "sync-app", "copiloto-cerebro", "ae-agent-harness"]).toContain(project.id);
      } else {
        expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/AlejandroEscapa\//);
      }
    }
    const movies = caseStudies.find(({ id }) => id === "bd-peliculas");
    expect(movies?.githubUrl).toBeUndefined();
    expect(movies?.demoUrl).toBe("https://bd-peliculas-weld.vercel.app/demo");
    expect(caseStudies.find(({ id }) => id === "casahumedo")?.demoUrl).toBeUndefined();
  });
});
