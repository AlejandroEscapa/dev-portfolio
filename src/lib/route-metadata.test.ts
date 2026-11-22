import { describe, expect, it } from "vitest";
import { getRouteMetadata } from "./route-metadata";
import { translations } from "../i18n/translations";
import { readFileSync } from "node:fs";

describe("route metadata", () => {
  it("keeps the home identity consistent with the selected language", () => {
    for (const lang of ["en", "es"] as const) {
      const role = translations[lang]["home.role"];
      expect(getRouteMetadata("/", lang).title).toBe(`Alejandro Olivares — ${role} · ${translations[lang]["home.specialty"]}`);
      expect(getRouteMetadata("/", lang).description).toBe(translations[lang]["home.lede"]);
    }
  });

  it("keeps initial HTML, social titles and structured identity aligned", () => {
    const html = readFileSync("index.html", "utf8");
    const document = new DOMParser().parseFromString(html, "text/html");
    const { title, description } = getRouteMetadata("/", "en");
    expect(document.title).toBe(title);
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      expect(document.querySelector(selector)?.getAttribute("content")).toBe(title);
    }
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(description);
    const person = JSON.parse(document.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(person.jobTitle).toBe(`${translations.en["home.role"]} · ${translations.en["home.specialty"]}`);
  });
  it("normalizes trailing slashes and localizes known routes", () => {
    expect(getRouteMetadata("/projects/", "en").title).toBe("Projects — Alejandro Olivares");
    expect(getRouteMetadata("/projects/gamevision/", "es")).toMatchObject({
      title: "GameVision — Alejandro Olivares",
      canonical: "https://aoe-dev.vercel.app/projects/gamevision",
    });
    expect(getRouteMetadata("/projects/missing", "en").title).toBe("Page Not Found — Alejandro Olivares");
    expect(getRouteMetadata("/missing", "es").title).toBe("Página no encontrada — Alejandro Olivares");
  });

  it("keeps in-development status in each project preview description", () => {
    for (const lang of ["en", "es"] as const) {
      for (const projectId of ["sync-app", "ae-agent-harness"]) {
        expect(getRouteMetadata(`/projects/${projectId}`, lang).description).toContain(translations[lang]["case.status.development"]);
      }
    }
  });
});
