import { caseStudies } from "../data/case-studies.ts";
import { translations, type Lang } from "../i18n/translations.ts";
import { LANGS, SITE_ORIGIN, localizePath, stripLangPrefix } from "./locale.ts";

export function getRouteMetadata(pathname: string, lang: Lang) {
  const path = stripLangPrefix(pathname.replace(/\/+$/, "") || "/");
  const project = caseStudies.find(({ id }) => path === `/projects/${id}`);
  const known = Boolean(project) || path === "/projects" || path === "/";
  const t = translations[lang];
  const url = (target: Lang) => `${SITE_ORIGIN}${localizePath(path, target)}`;
  return {
    title: project ? `${t[project.nameKey]} - Alejandro Olivares`
      : path === "/projects" ? `${t["section.projects"]} - Alejandro Olivares`
      : path === "/" ? `Alejandro Olivares - ${t["home.role"]} · ${t["home.role_secondary"]}`
      : `${lang === "es" ? "Página no encontrada" : "Page Not Found"} - Alejandro Olivares`,
    description: project ? `${t[project.summaryKey]}${project.status === "in-development" ? ` ${t["case.status.development"]}.` : ""}`
      : path === "/projects" ? t["archive.intro"]
      : path === "/" ? t["home.lede"] : t["not_found.message"],
    canonical: url(lang),
    /** hreflang alternates; empty for pages that don't exist. */
    alternates: known ? [...LANGS.map((code) => ({ hreflang: code, href: url(code) })), { hreflang: "x-default", href: url("en") }] : [],
  };
}

export function knownRoutes(): string[] {
  return ["/", "/projects", ...caseStudies.map(({ id }) => `/projects/${id}`)];
}
