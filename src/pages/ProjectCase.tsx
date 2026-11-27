import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Link } from "@/components/LocaleLink";
import type { MouseEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/Nav";
import { caseStudies } from "@/data/case-studies";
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
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a><Nav />
    <main id="main" tabIndex={-1} className="section-wrap case-page project-showcase">
      <Link className="back-link" to={backTo} onClick={goBack}><ArrowLeft size={17} />{backLabel}</Link>
      <header className="project-header">
        <p className="project-kicker">{t(`case.platform.${project.platform}`)} · {t(`case.category.${project.category}`)}{project.status === "in-development" && <> · {t("case.status.development")}</>}</p>
        <h1>{t(project.nameKey)}</h1>
        <p className="project-value">{t(project.summaryKey)}</p>
        <p className="project-introduction">{t(`case.intro.${project.id}`)}</p>
        <ProjectActions project={project} />
      </header>
      <div className="project-visual">
        <ProjectGallery key={project.id} project={project} />
        {project.mediaNoteKey && <p className="project-media-note">{t(project.mediaNoteKey)}</p>}
      </div>
      <ProjectMetadata project={project} />
      <ProjectStory key={project.id} project={project} />
    </main>
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} Alejandro Olivares Escapa</span><Link to={backTo} onClick={goBack}>{backLabel}</Link></footer>
  </>;
}
