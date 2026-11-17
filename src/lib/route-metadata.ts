import { caseStudies } from "../data/case-studies.ts";
import { translations, type Lang } from "../i18n/translations.ts";

export function getRouteMetadata(pathname: string, lang: Lang) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const project = caseStudies.find(({ id }) => path === `/projects/${id}`);
  const t = translations[lang];
  return {
    title: project ? `${t[project.nameKey]} — Alejandro Olivares Escapa`
      : path === "/projects" ? `${t["section.projects"]} — Alejandro Olivares Escapa`
      : path === "/" ? `Alejandro Olivares Escapa — ${t["home.role"].split(" · ")[0]}`
      : "404 — Alejandro Olivares Escapa",
    description: project ? `${t[project.summaryKey]}${project.status === "in-development" ? ` ${t["case.status.development"]}.` : ""}`
      : path === "/projects" ? t["archive.intro"]
      : path === "/" ? t["home.lede"] : t["not_found.message"],
    canonical: `https://aoe-dev.vercel.app${path === "/" ? "/" : path}`,
  };
}
