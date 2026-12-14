import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Link } from "@/components/LocaleLink";
import type { MouseEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/Nav";
import { SiteFooter } from "@/components/SiteFooter";
import { projectNumber } from "@/lib/project-number";
import { caseStudies, featuredCaseStudies } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";
import NotFound from "./NotFound";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectStory } from "@/components/ProjectStory";
import { ProjectActions } from "@/components/ProjectActions";
import { ProjectMetadata } from "@/components/ProjectMetadata";
import "@/styles/project-showcase.css";

export default function ProjectCase() {
  const { id } = useParams();
  const { t, path } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const origin = location.state?.projectOrigin;
  const homeFilter = ["Android", "iOS", "Web", "AI"].includes(location.state?.projectFilter) ? `?platform=${location.state.projectFilter}` : "";
  const backTo = origin === "home" ? `/${homeFilter}#projects` : origin === "home-ai" ? "/#ai-ecosystem" : "/projects";
  const backLabel = t(origin === "home" || origin === "home-ai" ? "case.home" : "case.back");
  const goBack = (event: MouseEvent<HTMLAnchorElement>) => {
    if ((origin === "home" || origin === "home-ai" || origin === "archive") && window.history.state?.idx > 0 && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      if (origin === "home" || origin === "home-ai") navigate(path(backTo), { state: { projectFilter: location.state?.projectFilter } });
      else navigate(-1);
    }
  };
  const project = caseStudies.find((item) => item.id === id);
  if (!project) return <NotFound />;
  const position = featuredCaseStudies.findIndex((item) => item.id === project.id);
  const next = featuredCaseStudies[(position + 1) % featuredCaseStudies.length];
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a><Nav />
    <main id="main" tabIndex={-1} className="case-page project-showcase">
      {/* Primera pantalla: cabecera y galería llenan el alto disponible y la franja de datos cierra en el pliegue. */}
      <div className="case-first">
        <div className="case-top">
          <header className="project-header">
            <Link className="back-link" to={backTo} onClick={goBack}><ArrowLeft size={17} />{backLabel}</Link>
            <span className="project-number">{projectNumber(project)}</span>
            <h1>{t(project.nameKey)}</h1>
            <p className="project-value">{t(project.summaryKey)}</p>
            <p className="project-introduction">{t(`case.intro.${project.id}`)}</p>
            <ProjectActions project={project} />
            {project.mediaNoteKey && <p className="project-media-note">{t(project.mediaNoteKey)}</p>}
          </header>
          <div className="project-visual">
            <ProjectGallery key={project.id} project={project} />
          </div>
        </div>
        <ProjectMetadata project={project} />
      </div>
      <div className="wrap case-rest">
        <ProjectStory key={project.id} project={project} />
        <Link className="project-next" to={`/projects/${next.id}`}><span className="label">{t("case.next")} · {projectNumber(next)}</span><b>{t(next.nameKey)}</b></Link>
      </div>
    </main>
    <SiteFooter />
  </>;
}
