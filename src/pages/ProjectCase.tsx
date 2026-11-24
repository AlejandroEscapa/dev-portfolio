import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import type { MouseEvent } from "react";
import { ArrowDown, ArrowLeft, ExternalLink } from "lucide-react";
import { Nav } from "@/components/Nav";
import { caseStudies } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";
import NotFound from "./NotFound";
import { portfolioConfig } from "@/lib/config";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectStory } from "@/components/ProjectStory";

export default function ProjectCase() {
  const { id } = useParams();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const origin = location.state?.projectOrigin;
  const homeFilter = ["Android", "iOS", "Web", "AI"].includes(location.state?.projectFilter) ? `?platform=${location.state.projectFilter}` : "";
  const backTo = origin === "home" ? `/${homeFilter}#projects` : origin === "home-ai" ? "/#ai-ecosystem" : "/projects";
  const backLabel = t(origin === "home" || origin === "home-ai" ? "case.home" : "case.back");
  const goBack = (event: MouseEvent<HTMLAnchorElement>) => {
    if ((origin === "home" || origin === "home-ai" || origin === "archive") && window.history.state?.idx > 0 && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      if (origin === "home" || origin === "home-ai") navigate(backTo, { state: { projectFilter: location.state?.projectFilter } });
      else navigate(-1);
    }
  };
  const project = caseStudies.find((item) => item.id === id);
  if (!project) return <NotFound />;
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a><Nav />
    <main id="main" tabIndex={-1} className="section-wrap case-page">
      <div className="case-intro">
      <Link className="back-link" to={backTo} onClick={goBack}><ArrowLeft size={17} />{backLabel}</Link>
      <div className="case-intro-main">
      <h1>{t(project.nameKey)}</h1>
      <p className="case-summary">{t(project.summaryKey)}</p>
      {project.detailKey && <p className="case-detail case-detail--tablet">{t(project.detailKey)}</p>}
      <div className="case-content">
        <ProjectGallery key={project.id} project={project} />
        <div className="case-info">
          {project.detailKey && <p className="case-detail case-detail--standard">{t(project.detailKey)}</p>}
          {project.id === "sync-app" && <p className="case-detail">{t("case.sync.demo_note")}</p>}
          {project.id === "casahumedo" && <p className="case-detail">{t("case.casahumedo.demo_note")}</p>}
          <p className="case-detail">{t("case.type")}: {t(`case.category.${project.category}`)}</p>
          {project.technologies.length > 0 && <><h2>{t("case.technologies")}</h2><ul className="technology-list">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></>}
          {project.privateRepository ? <><button className="button button-primary" type="button" disabled>{t("case.repository_unavailable")}</button> <a className="button button-quiet" href={`mailto:${portfolioConfig.email}?subject=${encodeURIComponent(t(project.nameKey))}`}>{t("case.ask")}</a></> : project.githubUrl || project.demoUrl ? <a className="button button-primary" href={project.githubUrl || project.demoUrl} target="_blank" rel="noreferrer">{t(project.githubUrl ? "case.repository" : "case.demo")}<ExternalLink size={16} /></a> : <a className="button button-primary" href={`mailto:${portfolioConfig.email}?subject=${encodeURIComponent(t(project.nameKey))}`}>{t("case.ask")}</a>}
        </div>
      </div>
      </div>
      {(project.story.features.length > 0 || project.story.details.length > 0) && <a className="case-scroll-cue" href="#case-story-title">{t("case.study.title")}<ArrowDown size={18} aria-hidden="true" /></a>}
      </div>
      <ProjectStory key={project.id} project={project} />
    </main>
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} Alejandro Olivares Escapa</span><Link to={backTo} onClick={goBack}>{backLabel}</Link></footer>
  </>;
}
