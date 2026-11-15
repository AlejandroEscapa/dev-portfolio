import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import Index from "./pages/Index";
const ProjectsArchive = lazy(() => import("./pages/ProjectsArchive"));
const ProjectCase = lazy(() => import("./pages/ProjectCase"));
import NotFound from "./pages/NotFound";
import { getRouteMetadata } from "@/lib/route-metadata";
import { useLanguage } from "@/context/LanguageContext";
import { RouteScroll } from "@/components/RouteScroll";
import { AuroraBackground } from "@/components/background/AuroraBackground";

function RouteLoading() {
  const { lang } = useLanguage();
  return <p role="status" className="section-wrap">{lang === "es" ? "Cargando página…" : "Loading page…"}</p>;
}

function RouteMetadata() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  useEffect(() => {
    const { title, description, canonical } = getRouteMetadata(pathname, lang);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonical);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
  }, [pathname, lang]);
  return null;
}

export default function App() {
  return <BrowserRouter><AuroraBackground /><RouteScroll /><RouteMetadata /><Suspense fallback={<RouteLoading />}><Routes>
    <Route path="/" element={<Index />} />
    <Route path="/projects" element={<ProjectsArchive />} />
    <Route path="/projects/:id" element={<ProjectCase />} />
    <Route path="*" element={<NotFound />} />
  </Routes></Suspense></BrowserRouter>;
}
