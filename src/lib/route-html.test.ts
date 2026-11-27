import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { caseStudies } from "../data/case-studies";
import { allRouteFiles, buildSitemap, renderNotFoundHtml, renderRouteHtml, routeFile } from "./route-html";

const shell = readFileSync("index.html", "utf8");

describe("static route pages", () => {
  it("emits a page per route and language", () => {
    expect(routeFile("/", "en")).toBe("index.html");
    expect(routeFile("/", "es")).toBe("es.html");
    expect(routeFile("/projects/sync-app", "es")).toBe("es/projects/sync-app.html");
    expect(allRouteFiles()).toHaveLength((2 + caseStudies.length) * 2);
  });

  it("sets lang, title, canonical and hreflang for a Spanish page", () => {
    const html = renderRouteHtml(shell, "/projects", "es");
    expect(html).toContain('<html lang="es"');
    expect(html).toContain("<title>Proyectos - Alejandro Olivares</title>");
    expect(html).toContain('rel="canonical" href="https://aoe-dev.vercel.app/es/projects"');
    expect(html).toContain('hreflang="en" href="https://aoe-dev.vercel.app/projects"');
    expect(html).toContain('hreflang="es" href="https://aoe-dev.vercel.app/es/projects"');
    expect(html).toContain('hreflang="x-default" href="https://aoe-dev.vercel.app/projects"');
    expect(html.match(/hreflang=/g)).toHaveLength(3);
    expect(html).toContain('property="og:locale" content="es_ES"');
  });

  it("marks the 404 shell noindex without canonical or alternates", () => {
    const html = renderNotFoundHtml(shell);
    expect(html).toContain('name="robots" content="noindex"');
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain("hreflang");
  });

  it("lists every route in both languages in the sitemap", () => {
    const xml = buildSitemap();
    expect(xml).toContain("<loc>https://aoe-dev.vercel.app/</loc>");
    expect(xml).toContain("<loc>https://aoe-dev.vercel.app/es</loc>");
    for (const { id } of caseStudies) {
      expect(xml).toContain(`<loc>https://aoe-dev.vercel.app/projects/${id}</loc>`);
      expect(xml).toContain(`<loc>https://aoe-dev.vercel.app/es/projects/${id}</loc>`);
    }
  });

  it("points robots.txt at the sitemap", () => {
    expect(readFileSync("public/robots.txt", "utf8")).toContain("Sitemap: https://aoe-dev.vercel.app/sitemap.xml");
  });

  it("does not use a catch-all rewrite, so unknown URLs get a real 404", () => {
    const config = JSON.parse(readFileSync("vercel.json", "utf8"));
    expect(config.rewrites).toBeUndefined();
  });
});
