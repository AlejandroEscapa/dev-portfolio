import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/case-studies";

export function ProjectMetadata({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const architecture = project.technical?.architecture;
  const technologies = project.technologies.filter(technology => !architecture?.split(" · ").includes(technology));
  const facts = [
    { label: "case.metadata.platform", value: t(`case.platform.${project.platform}`) },
    { label: "case.metadata.context", value: t(`case.category.${project.category}`) },
    ...(architecture ? [{ label: "case.metadata.architecture", value: architecture }] : []),
    ...(technologies.length ? [{ label: "case.technologies", value: technologies.join(", ") }] : []),
  ];
  return <dl className="project-metadata" aria-label={t("case.metadata")}>
    {facts.map(fact => <div key={fact.label}><dt>{t(fact.label)}</dt><dd>{fact.value}</dd></div>)}
  </dl>;
}
