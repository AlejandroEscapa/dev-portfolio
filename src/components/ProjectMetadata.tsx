import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/case-studies";

export function ProjectMetadata({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const facts = [
    { key: "platform", value: t(`case.platform.${project.platform}`) },
    ...(project.technical?.architecture ? [{ key: "architecture", value: project.technical.architecture }] : []),
    ...(project.technical?.integrations?.length ? [{ key: "integrations", value: project.technical.integrations.join(" · ") }] : []),
    { key: "context", value: t(`case.category.${project.category}`) },
  ];
  return <dl className="project-metadata" aria-label={t("case.metadata")}>
    {facts.map(fact => <div key={fact.key}><dt>{t(`case.metadata.${fact.key}`)}</dt><dd>{fact.value}</dd></div>)}
  </dl>;
}
