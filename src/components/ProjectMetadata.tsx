import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/case-studies";

export function ProjectMetadata({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const architecture = project.technical?.architecture;
  const technologies = project.technologies.filter(technology => !architecture?.split(" · ").includes(technology));
  const facts = [
    { label: "case.metadata.platform", value: t(`case.platform.${project.platform}`) },
    { label: "case.metadata.context", value: `${t(`case.category.${project.category}`)}${project.status === "in-development" ? ` · ${t("case.status.development")}` : ""}` },
    ...(architecture ? [{ label: "case.metadata.architecture", value: architecture }] : []),
    ...(technologies.length ? [{ label: "case.technologies", value: technologies.join(", ") }] : []),
  ];
  // Franja de cuatro casillas: si falta un dato, la última ocupa lo que sobra para que ninguna quede vacía.
  return <dl className="project-metadata" aria-label={t("case.metadata")} data-count={facts.length}>
    {facts.map(fact => <div key={fact.label}><dt>{t(fact.label)}</dt><dd>{fact.value}</dd></div>)}
  </dl>;
}
