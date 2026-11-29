import { useLanguage } from "@/context/LanguageContext";

const steps = ["agent", "evidence", "review"] as const;

/** Flujo real de trabajo con IA: agente → evidencia → verificación humana. Sin chatbot ni demo. */
export function AiWorkflow() {
  const { t } = useLanguage();
  return <div className="ai-workflow">
    <h3 id="ai-workflow-title">{t("ai_workflow.title")}</h3>
    <p className="section-intro">{t("ai_workflow.intro")}</p>
    <ol className="ai-workflow-steps" aria-labelledby="ai-workflow-title">
      {steps.map((step, i) => <li key={step}>
        <span className="ai-workflow-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
        <h4>{t(`ai_workflow.${step}`)}</h4>
        <p>{t(`ai_workflow.${step}.desc`)}</p>
      </li>)}
    </ol>
  </div>;
}
