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
      <div className="archive-groups">{[
        { key: "masters", projects: caseStudies.filter(project => project.category === "academic") },
        { key: "web", projects: caseStudies.filter(project => project.category === "personal" && project.platform === "Web") },
        { key: "android", projects: caseStudies.filter(project => project.category === "personal" && project.platform === "Android") },
        { key: "ai", projects: caseStudies.filter(project => project.category === "personal" && project.platform === "AI") },
      ].map(group => <section className={`archive-group archive-group--${group.key}`} key={group.key} aria-labelledby={`archive-${group.key}`}>
        <h2 id={`archive-${group.key}`}>{t(`archive.group.${group.key}`)}</h2>
        <div className="archive-list">{group.projects.map(project => <Link className="archive-row" key={project.id} to={`/projects/${project.id}`} state={{ projectOrigin: "archive" }}>
        <ProjectMedia project={project} preview />
        <div className="archive-copy">
          <p className="project-meta">{project.platform === "AI" ? t("case.platform.ai") : project.platform} · {t(project.category === "academic" ? "case.category.academic" : "case.category.personal")}{project.status && ` · ${t("case.status.development")}`}</p>
          <h3>{t(project.nameKey)}<ArrowRight className="archive-arrow" size={18} aria-hidden="true" /></h3>
          <p>{t(project.summaryKey)}</p>
        </div>
      </Link>)}</div></section>)}</div>
    </main>
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} Alejandro Olivares Escapa</span><Link to="/">{t("case.home")}</Link></footer>
  </>;
}
