import { useSearchParams } from "react-router-dom";
import { Link } from "@/components/LocaleLink";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { projectCases, aiCases } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectMedia } from "@/components/ProjectMedia";
import { caseStoryTranslations } from "@/i18n/case-story-translations";

export default function ProjectsArchive() {
  const { lang, t } = useLanguage();
  const storyT = (key: string) => caseStoryTranslations[lang][key] ?? key;
  const [params] = useSearchParams();
  const groups = [
    { id: "mobile", title: "projects.group.mobile", projects: projectCases.filter(project => ["gamevision", "matchvision"].includes(project.id)) },
    { id: "personal", title: "projects.group.personal", projects: projectCases.filter(project => !["gamevision", "matchvision"].includes(project.id)) },
    { id: "ai", title: "section.ai_ecosystem", projects: aiCases },
  ];
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a><Nav />
    <main id="main" tabIndex={-1} className="section-wrap archive-page archive-page--detailed">
      <Link className="back-link" to={params.get("area") === "ai" ? "/#ai-ecosystem" : "/#projects"}><ArrowLeft size={17} />{t("case.home")}</Link>
      <h1>{t("archive.detail_title")}</h1>
      {groups.map(group => <section className="archive-project-group" key={group.id}>
        <h2>{t(group.title)}</h2>
        <div className="archive-list">{group.projects.map(project => <Link className="archive-row" key={project.id} to={`/projects/${project.id}`} state={{ projectOrigin: "archive" }}>
          <ProjectMedia project={project} preview />
          <div className="archive-copy">
            <p className="project-meta">{project.platform === "AI" ? t("case.platform.ai") : project.platform} · {t(`case.category.${project.category}`)}{project.status && ` · ${t(`case.status.development`)}`}</p>
            <h3>{t(project.nameKey)}</h3>
            <p>{t(project.detailKey ?? project.summaryKey)}</p>
            <ul className="archive-highlights">{[1, 2].map(number => <li key={number}>{storyT(`case.study.${project.id}.feature${number}.title`)}</li>)}</ul>
            <ul className="technology-list archive-technologies">{project.technologies.slice(0, 3).map(technology => <li key={technology}>{technology}</li>)}</ul>
            <span className="archive-case-action">{t("archive.open_case")}<ArrowRight size={17} aria-hidden="true" /></span>
          </div>
        </Link>)}</div>
      </section>)}
    </main>
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} Alejandro Olivares Escapa</span><Link to="/">{t("case.home")}</Link></footer>
  </>;
}
