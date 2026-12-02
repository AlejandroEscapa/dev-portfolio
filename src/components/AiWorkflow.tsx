import { AiMotif } from "@/components/AiMotif";
import { Link } from "@/components/LocaleLink";
import { useLanguage } from "@/context/LanguageContext";
import { caseStudies } from "@/data/case-studies";

const flow = ["plan", "build", "review"] as const;
const methods = ["skills", "mcp", "docs"] as const;
// Texto propio de la sección: el resumen del catálogo se queda corto aquí y se usa también en tarjetas, fichas y metadatos.
const adaptations = ([["copiloto-cerebro", "ai_adapt.copilot.desc"], ["agent-harness", "ai_adapt.harness.desc"]] as const)
  .map(([id, descKey]) => ({ ...caseStudies.find(project => project.id === id)!, descKey }));

/** Sección de IA por capas: flujo de trabajo, método y casos donde se adapta. Sin chatbot ni demo. */
export function AiWorkflow() {
  const { t } = useLanguage();
  return <div className="ai-workflow">
    <h3 id="ai-workflow-title">{t("ai_workflow.title")}</h3>
    <p className="ai-lead">{t("ai_workflow.intro")}</p>
    <section className="ai-section">
      <h4 id="ai-flow-title">{t("ai_rows.flow.label")}</h4>
      <ol className="ai-flow" aria-labelledby="ai-flow-title">
        {flow.map(key => <li key={key}>
          <h5>{t(`ai_flow.${key}.title`)}</h5>
          <p>{t(`ai_flow.${key}.desc`)}</p>
        </li>)}
      </ol>
    </section>
    <section className="ai-section ai-method">
      <h4 id="ai-method-title">{t("ai_rows.method.label")}</h4>
      <ul className="ai-layers" aria-labelledby="ai-method-title">
        {methods.map(key => <li key={key}>
          <div className="ai-layer-title">
            <AiMotif name={key} />
            <h5>{t(`ai_method.${key}.title`)}</h5>
          </div>
          <p>{t(`ai_method.${key}.desc`)}</p>
          <span className="ai-layer-name">{t(`ai_method.${key}.layer`)}</span>
        </li>)}
      </ul>
    </section>
    <section className="ai-section ai-adapt">
      <h4 id="ai-adapt-title">{t("ai_adapt.title")}</h4>
      <ul aria-labelledby="ai-adapt-title">
        {adaptations.map(project => <li key={project.id}>
          <div className="ai-adapt-head">
            <h5><Link to={`/projects/${project.id}`}>{t(project.nameKey)}</Link></h5>
            {project.status === "in-development" && <span className="ai-adapt-status">({t("case.status.development")})</span>}
          </div>
          <p>{t(project.descKey)}</p>
        </li>)}
      </ul>
    </section>
  </div>;
}
