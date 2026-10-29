import { describe, it, expect } from "vitest";
import { projects, projectCategories, type Project, type ProjectCategoryId } from "./projects";
import { translations } from "../i18n/translations";

describe("projects data", () => {
  it("exports a non-empty list of projects", () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it("every project has a unique id", () => {
    const ids = projects.map((p) => p.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(ids.length);
  });

  it("includes the professional WMS case and the private Sync product without exposing private repositories", () => {
    const wms = projects.find((project) => project.id === "warehouse-system");
    const sync = projects.find((project) => project.id === "sync-app");
    const movieCatalog = projects.find((project) => project.id === "bd-peliculas");

    expect(wms).toBeTruthy();
    expect(sync).toBeTruthy();
    expect(wms?.githubUrl).toBeUndefined();
    expect(sync?.githubUrl).toBeUndefined();
    expect(sync?.liveUrl).toBeUndefined();
    expect(movieCatalog?.githubUrl).toBeUndefined();
    expect(projects.slice(0, 2).map((project) => project.id)).toEqual([
      "warehouse-system",
      "sync-app",
    ]);
  });

  it("every project has at least one category", () => {
    for (const p of projects) {
      expect(p.categories.length).toBeGreaterThan(0);
    }
  });

  it("every project has at least one tech tag", () => {
    for (const p of projects) {
      expect(p.techTags.length).toBeGreaterThan(0);
    }
  });

  it("every category in projects is a known category", () => {
    const known = new Set<ProjectCategoryId>(projectCategories.map((c) => c.id));
    for (const p of projects) {
      for (const cat of p.categories) {
        expect(known.has(cat)).toBe(true);
      }
    }
  });

  it("every project with a liveUrl uses https", () => {
    for (const p of projects) {
      if (p.liveUrl) expect(p.liveUrl.startsWith("https://")).toBe(true);
    }
  });

  it("every public githubUrl points to github.com", () => {
    for (const p of projects) {
      if (p.githubUrl) expect(p.githubUrl.startsWith("https://github.com/")).toBe(true);
    }
  });

  it("does not expose the account homepage as a project repository", () => {
    expect(projects.find((project) => project.id === "casahumedo")?.githubUrl).toBeUndefined();
  });

  it("image media has a non-empty alt", () => {
    for (const p of projects) {
      if (p.media.type === "image") {
        expect(p.media.alt.length).toBeGreaterThan(0);
      }
    }
  });

  it("video media has a non-empty src", () => {
    for (const p of projects) {
      if (p.media.type === "video") {
        expect(p.media.src.length).toBeGreaterThan(0);
      }
    }
  });

  it("filtering by a known category returns only matching projects", () => {
    const mobileProjects = projects.filter((p: Project) => p.categories.includes("mobile"));
    for (const p of mobileProjects) {
      expect(p.categories).toContain("mobile");
    }
  });

  it("every project has a threadKey that resolves in both es and en", () => {
    for (const p of projects) {
      expect(p.threadKey).toBeTruthy();
      for (const lang of ["es", "en"] as const) {
        expect(translations[lang][p.threadKey]).toBeTruthy();
      }
    }
  });
});
