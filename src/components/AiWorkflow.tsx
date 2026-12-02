import { useLanguage } from "@/context/LanguageContext";

const methods = ["skills", "mcp", "docs"] as const;
const flow = ["plan", "build", "review"] as const;

/** Sección de IA en filas editoriales: forma de trabajar y flujo completo. Sin chatbot ni demo. */
export function AiWorkflow() {
  const { t } = useLanguage();
  return <div className="ai-workflow">
    <h3 id="ai-workflow-title">{t("ai_workflow.title")}</h3>
    <div className="ai-rows">
      <section className="ai-row" aria-labelledby="ai-row-method">
        <h4 className="ai-row-label" id="ai-row-method">{t("ai_rows.method.label")}</h4>
        <div className="ai-row-body">
          <p className="ai-row-lead">{t("ai_workflow.intro")}</p>
          <ul className="ai-blocks ai-blocks--method">
            {methods.map(key => <li key={key}>
              <span className="ai-method-layer">{t(`ai_method.${key}.layer`)}</span>
              <div className="ai-method-text">
                <h5>{t(`ai_method.${key}.title`)}</h5>
                <p>{t(`ai_method.${key}.desc`)}</p>
              </div>
            </li>)}
          </ul>
        </div>
      </section>
      <section className="ai-row" aria-labelledby="ai-row-flow">
        <h4 className="ai-row-label" id="ai-row-flow">{t("ai_rows.flow.label")}</h4>
        <div className="ai-row-body">
          <ol className="ai-blocks ai-blocks--steps">
            {flow.map((key, i) => <li key={key}>
              <span className="ai-flow-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h5>{t(`ai_flow.${key}.title`)}</h5>
              <p>{t(`ai_flow.${key}.desc`)}</p>
            </li>)}
          </ol>
        </div>
      </section>
    </div>
  </div>;
}
