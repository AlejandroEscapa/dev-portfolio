import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Nav } from "@/components/Nav";
import { caseStudies } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";
import NotFound from "./NotFound";

export default function ProjectCase() {
  const { id } = useParams();
  const { t } = useLanguage();
  const project = caseStudies.find((item) => item.id === id);
  if (!project) return <NotFound />;
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a><Nav />
    <main id="main" tabIndex={-1} className="section-wrap case-page">
      <Link className="back-link" to="/projects"><ArrowLeft size={17} />{t("case.back")}</Link>
      <p className="eyebrow">{t(project.category === "academic" ? "case.category.academic" : "case.category.personal")}{project.status && ` · ${t("case.status.development")}`}</p>
      <h1>{t(project.nameKey)}</h1>
      <p className="case-summary">{t(project.summaryKey)}</p>
      <div className="case-content">
        <div className="case-art" aria-hidden="true"><span>{project.id.split("-").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</span><i></i><b></b></div>
        <div className="case-info">
          {project.detailKey && <p className="case-detail">{t(project.detailKey)}</p>}
          {project.technologies.length > 0 && <><h2>{t("case.technologies")}</h2><ul className="technology-list">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></>}
          {project.githubUrl && <a className="button button-primary" href={project.githubUrl} target="_blank" rel="noreferrer">{t("case.repository")}<ExternalLink size={16} /></a>}
        </div>
      </div>
    </main>
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} Alejandro Olivares Escapa</span><Link to="/projects">{t("case.back")}</Link></footer>
  </>;
}
