import { caseStudies } from "../data/case-studies.ts";
import { translations, type Lang } from "../i18n/translations.ts";

export function getRouteMetadata(pathname: string, lang: Lang) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const project = caseStudies.find(({ id }) => path === `/projects/${id}`);
  const t = translations[lang];
  return {
    title: project ? `${t[project.nameKey]} — Alejandro Olivares Escapa`
      : path === "/projects" ? `${t["section.projects"]} — Alejandro Olivares Escapa`
      : path === "/" ? "Alejandro Olivares Escapa — Software Engineer"
      : "404 — Alejandro Olivares Escapa",
    description: project ? t[project.summaryKey]
      : path === "/projects" ? t["archive.intro"]
      : path === "/" ? t["home.lede"] : t["not_found.message"],
    canonical: `https://aoe-dev.vercel.app${path === "/" ? "/" : path}`,
  };
}
