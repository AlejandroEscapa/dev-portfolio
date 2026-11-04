import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { caseStudies } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";

export default function ProjectsArchive() {
  const { t } = useLanguage();
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a><Nav />
    <main id="main" tabIndex={-1} className="section-wrap archive-page">
      <Link className="back-link" to="/"><ArrowLeft size={17} />{t("case.home")}</Link>
      <p className="eyebrow">{t("section.selected")}</p><h1>{t("section.projects")}</h1>
      <p className="archive-intro">{t("archive.intro")}</p>
      <div className="archive-list">{caseStudies.map((project, index) => <Link className="archive-row" key={project.id} to={`/projects/${project.id}`}>
        <span className="archive-number">{String(index + 1).padStart(2, "0")}</span>
        <span className="archive-copy"><span className="eyebrow">{t(project.category === "academic" ? "case.category.academic" : "case.category.personal")}{project.status && ` · ${t("case.status.development")}`}</span><strong>{t(project.nameKey)}</strong><span>{t(project.summaryKey)}</span></span>
        <ArrowRight className="archive-arrow" size={18} />
      </Link>)}</div>
    </main>
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} Alejandro Olivares Escapa</span><Link to="/">{t("case.home")}</Link></footer>
  </>;
}
