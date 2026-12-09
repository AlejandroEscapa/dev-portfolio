import { useSearchParams } from "react-router-dom";
import { Link } from "@/components/LocaleLink";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/Nav";
import { featuredCaseStudies, projectGroup, projectGroupNoteKey, projectGroupTitleKey } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectWall } from "@/components/ProjectWall";
import { SiteFooter } from "@/components/SiteFooter";

export default function ProjectsArchive() {
  const { t } = useLanguage();
  const [params] = useSearchParams();
  // Same order as the home wall; groups are consecutive runs of that order.
  const groups = (["mobile", "personal", "ai"] as const).map(id => ({ id, title: projectGroupTitleKey[id], note: projectGroupNoteKey[id], projects: featuredCaseStudies.filter(project => projectGroup(project) === id) }));
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a><Nav />
    <main id="main" tabIndex={-1} className="wrap archive-page">
      <Link className="back-link" to={params.get("area") === "ai" ? "/#ai-ecosystem" : "/#projects"}><ArrowLeft size={17} />{t("case.home")}</Link>
      <h1 className="section-title">{t("archive.detail_title")}</h1>
      {groups.map(group => <ProjectWall key={group.id} projects={group.projects} title={t(group.title)} note={group.note && t(group.note)} origin="archive" />)}
    </main>
    <SiteFooter />
  </>;
}
