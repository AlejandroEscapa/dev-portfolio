import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/case-studies";

// Franja de la primera pantalla: Plataforma · Origen · Año · Mi papel · Estado · Stack, un dato por casilla.
// Sin año verificado (Copiloto) la casilla Año no se pinta. El stack solo vive aquí.
export function ProjectMetadata({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const facts = [
    { label: "case.metadata.platform", value: project.platform === "AI" ? t("case.platform.ai") : project.platform },
    { label: "case.metadata.origin", value: t(project.contextKey) },
    ...(project.year ? [{ label: "case.metadata.year", value: String(project.year) }] : []),
    { label: "case.metadata.role", value: t(project.roleKey) },
    { label: "case.metadata.state", value: t(`case.state.${project.state}`), state: project.state },
    { label: "case.technologies", value: project.technologies.join(", ") },
  ];
  return <dl className="project-metadata" aria-label={t("case.metadata")} data-count={facts.length}>
    {facts.map(fact => <div key={fact.label} data-state={fact.state}><dt>{t(fact.label)}</dt><dd>{fact.value}</dd></div>)}
  </dl>;
}
