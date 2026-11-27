import { useLanguage } from "@/context/LanguageContext";

type Step = { id: string; titleKey: string; linesKeys: string[] };

const steps: Step[] = [
  { id: "sources", titleKey: "diagram.copilot.sources", linesKeys: ["diagram.copilot.sources_1", "diagram.copilot.sources_2", "diagram.copilot.sources_3"] },
  { id: "copilot", titleKey: "diagram.copilot.copilot", linesKeys: ["diagram.copilot.copilot_1", "diagram.copilot.copilot_2"] },
  { id: "review", titleKey: "diagram.copilot.review", linesKeys: ["diagram.copilot.review_1", "diagram.copilot.review_2"] },
];

/**
 * Accessible flow diagram for cases without public screenshots.
 * Two layouts (horizontal / vertical) switch by container width; only the visible one is exposed.
 */
export function ProjectDiagram({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const description = t("diagram.copilot.description");
  const horizontal = { w: 720, h: 230, boxW: 200, boxH: 150, gap: 50, y: 40 };
  const vertical = { w: 320, h: 470, boxW: 280, boxH: 118, gap: 42, x: 20 };
  const arrow = "hsl(var(--primary))";
  return <div className={`project-diagram${compact ? " project-diagram--compact" : ""}`} data-testid="project-diagram" role="img" aria-label={description}>
    <svg className="project-diagram-wide" viewBox={`0 0 ${horizontal.w} ${horizontal.h}`} aria-hidden="true" focusable="false">
      <defs><marker id="diagram-arrow-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 9 5 1 9" fill="none" stroke={arrow} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></marker></defs>
      {steps.map((step, i) => {
        const x = 10 + i * (horizontal.boxW + horizontal.gap);
        return <g key={step.id}>
          <rect x={x} y={horizontal.y} width={horizontal.boxW} height={horizontal.boxH} rx="12" className={`diagram-box diagram-box--${step.id}`} />
          <text x={x + 16} y={horizontal.y + 32} className="diagram-title">{t(step.titleKey)}</text>
          {step.linesKeys.map((key, line) => <text key={key} x={x + 16} y={horizontal.y + 62 + line * 24} className="diagram-line">{t(key)}</text>)}
          {i < steps.length - 1 && <path d={`M${x + horizontal.boxW + 8} ${horizontal.y + horizontal.boxH / 2} H${x + horizontal.boxW + horizontal.gap - 8}`} className="diagram-arrow" markerEnd="url(#diagram-arrow-h)" />}
        </g>;
      })}
    </svg>
    <svg className="project-diagram-tall" viewBox={`0 0 ${vertical.w} ${vertical.h}`} aria-hidden="true" focusable="false">
      <defs><marker id="diagram-arrow-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 9 5 1 9" fill="none" stroke={arrow} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></marker></defs>
      {steps.map((step, i) => {
        const y = 8 + i * (vertical.boxH + vertical.gap);
        return <g key={step.id}>
          <rect x={vertical.x} y={y} width={vertical.boxW} height={vertical.boxH} rx="12" className={`diagram-box diagram-box--${step.id}`} />
          <text x={vertical.x + 16} y={y + 30} className="diagram-title">{t(step.titleKey)}</text>
          {step.linesKeys.map((key, line) => <text key={key} x={vertical.x + 16} y={y + 58 + line * 24} className="diagram-line">{t(key)}</text>)}
          {i < steps.length - 1 && <path d={`M${vertical.w / 2} ${y + vertical.boxH + 6} V${y + vertical.boxH + vertical.gap - 6}`} className="diagram-arrow" markerEnd="url(#diagram-arrow-v)" />}
        </g>;
      })}
    </svg>
  </div>;
}
