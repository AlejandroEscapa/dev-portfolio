import { LANGS, SITE_ORIGIN, localizePath } from "./locale.ts";
import { getRouteMetadata, knownRoutes } from "./route-metadata.ts";
import type { Lang } from "../i18n/translations.ts";

const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Output file for a route, relative to dist/ ("/es/projects" -> "es/projects.html"). */
export function routeFile(route: string, lang: Lang): string {
  const localized = localizePath(route, lang);
  return localized === "/" ? "index.html" : `${localized.slice(1)}.html`;
}

/** Specializes the built index.html shell for one route and language. */
export function renderRouteHtml(shell: string, route: string, lang: Lang): string {
  const { title, description, canonical, alternates } = getRouteMetadata(localizePath(route, lang), lang);
  let html = shell.replace(/<html lang="[^"]*"/, `<html lang="${lang}"`).replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`);
  for (const [attribute, value] of [["name=\"description\"", description], ["property=\"og:title\"", title], ["property=\"og:description\"", description], ["property=\"og:url\"", canonical], ["name=\"twitter:title\"", title], ["name=\"twitter:description\"", description]]) {
    html = html.replace(new RegExp(`(${attribute} content=")[^"]*`), (_, prefix) => `${prefix}${escape(value)}`);
  }
  html = html.replace(/(rel="canonical" href=")[^"]*/, (_, prefix) => `${prefix}${escape(canonical)}`);
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*"[^>]*>/g, "");
  const extra = [
    `<meta property="og:locale" content="${lang === "es" ? "es_ES" : "en_US"}" />`,
    ...alternates.map(({ hreflang, href }) => `<link rel="alternate" hreflang="${hreflang}" href="${escape(href)}" />`),
  ].map((line) => `    ${line}`).join("\n");
  return html.replace(/\s*<meta property="og:locale"[^>]*>/, "").replace("</head>", `${extra}\n  </head>`);
}

/** Shell served with a real 404 status for any URL that has no static page. */
export function renderNotFoundHtml(shell: string): string {
  const html = renderRouteHtml(shell, "/__not-found__", "en");
  return html.replace(/\s*<link rel="canonical"[^>]*>/, "").replace(/\s*<meta property="og:url"[^>]*>/, "").replace("</head>", '    <meta name="robots" content="noindex" />\n  </head>');
}

export function buildSitemap(): string {
  const entries = knownRoutes().map((route) => {
    const links = [...LANGS.map((lang) => ({ hreflang: lang, href: SITE_ORIGIN + localizePath(route, lang) })), { hreflang: "x-default", href: SITE_ORIGIN + localizePath(route, "en") }];
    return LANGS.map((lang) => `  <url>\n    <loc>${SITE_ORIGIN}${localizePath(route, lang)}</loc>\n${links.map(({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`).join("\n")}\n  </url>`).join("\n");
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
}

export function allRouteFiles(): { route: string; lang: Lang; file: string }[] {
  return knownRoutes().flatMap((route) => LANGS.map((lang) => ({ route, lang, file: routeFile(route, lang) })));
}
