import { useLanguage } from "@/context/LanguageContext";

const flow = ["plan", "build", "review"] as const;
const methods = ["skills", "mcp", "docs"] as const;
// Paso del flujo en cifras de dos dígitos y en mono, como las etiquetas del método: la gótica queda para Nº, años y cinta.
const STEP = ["01", "02", "03"];

/** Bloque oscuro de normas: flujo de trabajo, método y firma. Sin chatbot ni demo. */
export function AiWorkflow() {
  const { t } = useLanguage();
  return <section className="rules" id="ai-workflow">
    <div className="wrap">
      <h2 className="section-title">{t("ai_workflow.title")}</h2>
      <ol className="rules-flow">
        {flow.map((key, index) => <li key={key}>
          <span className="numeral" aria-hidden="true">{STEP[index]}</span>
          <h3>{t(`ai_flow.${key}.title`)}</h3>
          <p>{t(`ai_flow.${key}.desc`)}</p>
        </li>)}
      </ol>
      <div className="rules-method">
        {methods.map(key => <div key={key}>
          <span className="lab">{t(`ai_method.${key}.layer`)}</span>
          <b>{t(`ai_method.${key}.title`)}</b>
          <p>{t(`ai_method.${key}.desc`)}</p>
        </div>)}
      </div>
      <p className="rules-quote">{t("ai_workflow.signature")}</p>
    </div>
  </section>;
}
