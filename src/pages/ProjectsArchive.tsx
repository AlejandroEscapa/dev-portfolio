import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { caseStudies } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectMedia } from "@/components/ProjectMedia";

export default function ProjectsArchive() {
  const { t } = useLanguage();
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a><Nav />
    <main id="main" tabIndex={-1} className="section-wrap archive-page">
      <Link className="back-link" to="/"><ArrowLeft size={17} />{t("case.home")}</Link>
      <h1>{t("section.projects")}</h1>
      <p className="archive-intro">{t("archive.intro")}</p>
      <div className="archive-list">{caseStudies.map(project => <Link className="archive-row" key={project.id} to={`/projects/${project.id}`} state={{ projectOrigin: "archive" }}>
        <ProjectMedia project={project} preview />
        <div className="archive-copy">
          <p className="project-meta">{project.platform} · {t(project.category === "academic" ? "case.category.academic" : "case.category.personal")}{project.status && ` · ${t("case.status.development")}`}</p>
          <h2>{t(project.nameKey)}<ArrowRight className="archive-arrow" size={18} aria-hidden="true" /></h2>
          <p>{t(project.summaryKey)}</p>
        </div>
      </Link>)}</div>
    </main>
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} Alejandro Olivares Escapa</span><Link to="/">{t("case.home")}</Link></footer>
  </>;
}
