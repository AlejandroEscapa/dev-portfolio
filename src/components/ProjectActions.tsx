import { ArrowDown, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/case-studies";
import { portfolioConfig } from "@/lib/config";

export function ProjectActions({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const repository = !project.privateRepository && project.githubUrl;
  const hasStory = project.story.features.length > 0 || project.story.details.length > 0;

  return <div className="project-actions">
    {project.demoUrl && <a className="button button-primary" href={project.demoUrl} target="_blank" rel="noreferrer">{t("case.demo")}<ExternalLink size={16} aria-hidden="true" /></a>}
    {repository && <a className={`button ${project.demoUrl ? "button-quiet" : "button-primary"}`} href={repository} target="_blank" rel="noreferrer">{t("case.repository")}<ExternalLink size={16} aria-hidden="true" /></a>}
    {!repository && !project.demoUrl && <a className="button button-primary" href={`mailto:${portfolioConfig.email}?subject=${encodeURIComponent(t(project.nameKey))}`}>{t("case.ask")}</a>}
    {hasStory && <a className="button button-quiet" href="#case-story-title">{t("case.study.title")}<ArrowDown size={16} aria-hidden="true" /></a>}
  </div>;
}
