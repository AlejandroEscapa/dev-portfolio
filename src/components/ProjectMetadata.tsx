import { useLanguage } from "@/context/LanguageContext";
import { STACK_PREVIEW, type CaseStudy } from "@/data/case-studies";

// Franja de la primera pantalla, de lo más corto a lo más largo: Plataforma · Año · Estado · Origen · Mi papel · Stack.
// Sin año verificado (Copiloto) la casilla Año no se pinta. El stack muestra las cuatro primeras tecnologías y
// «y N más»; la lista completa sigue en la sección «Stack completo» de la historia.
export function ProjectMetadata({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const extra = project.technologies.length - STACK_PREVIEW;
  const stack = project.technologies.slice(0, STACK_PREVIEW).join(", ") + (extra > 0 ? ` ${t("case.technologies.more").replace("{count}", String(extra))}` : "");
  const facts = [
    { label: "case.metadata.platform", value: project.platform === "AI" ? t("case.platform.ai") : project.platform },
    ...(project.year ? [{ label: "case.metadata.year", value: String(project.year) }] : []),
    { label: "case.metadata.state", value: t(`case.state.${project.state}`), state: project.state },
    { label: "case.metadata.origin", value: t(project.contextKey) },
    { label: "case.metadata.role", value: t(project.roleKey) },
    { label: "case.technologies", value: stack },
  ];
  return <dl className="project-metadata" aria-label={t("case.metadata")} data-count={facts.length}>
    {facts.map(fact => <div key={fact.label} data-state={fact.state}><dt>{t(fact.label)}</dt><dd>{fact.value}</dd></div>)}
  </dl>;
}
