import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/case-studies";

// Franja de la primera pantalla: Contexto · Mi papel · Estado · Stack. El stack solo vive aquí.
export function ProjectMetadata({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const facts = [
    { label: "case.metadata.context", value: `${project.platform === "AI" ? t("case.platform.ai") : project.platform} · ${t(project.contextKey)}` },
    { label: "case.metadata.role", value: t(project.roleKey) },
    { label: "case.metadata.state", value: t(`case.state.${project.state}`), state: project.state },
    { label: "case.technologies", value: project.technologies.join(", ") },
  ];
  return <dl className="project-metadata" aria-label={t("case.metadata")} data-count={facts.length}>
    {facts.map(fact => <div key={fact.label} data-state={fact.state}><dt>{t(fact.label)}</dt><dd>{fact.value}</dd></div>)}
  </dl>;
}
