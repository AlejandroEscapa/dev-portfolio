import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import ProjectsArchive from "./pages/ProjectsArchive";
import ProjectCase from "./pages/ProjectCase";
import NotFound from "./pages/NotFound";
import { caseStudies } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";

function RouteMetadata() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  useEffect(() => {
    const project = pathname.startsWith("/projects/")
      ? caseStudies.find(({ id }) => id === pathname.split("/").at(-1))
      : undefined;
    const title = project ? `${t(project.nameKey)} — Alejandro Olivares Escapa`
      : pathname === "/projects" ? `${t("section.projects")} — Alejandro Olivares Escapa`
      : pathname === "/" ? "Alejandro Olivares Escapa — Software Engineer"
      : `404 — Alejandro Olivares Escapa`;
    const description = project ? t(project.summaryKey)
      : pathname === "/projects" ? t("archive.intro")
      : pathname === "/" ? t("home.lede") : t("not_found.message");
    const canonical = `https://aoe-dev.vercel.app${pathname}`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonical);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
  }, [pathname, t]);
  return null;
}

export default function App() {
  return <BrowserRouter><RouteMetadata /><Routes>
    <Route path="/" element={<Index />} />
    <Route path="/projects" element={<ProjectsArchive />} />
    <Route path="/projects/:id" element={<ProjectCase />} />
    <Route path="*" element={<NotFound />} />
  </Routes></BrowserRouter>;
}
