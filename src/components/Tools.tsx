import { useLanguage } from "@/context/LanguageContext";

const NUMERALS = ["I", "II", "III", "IV"];
const cells = [
  { id: "mobile", work: ["Kotlin", "Android", "Jetpack Compose"], projects: ["Swift", "SwiftUI", "Firebase"] },
  { id: "web", work: ["Angular", "TypeScript", "RxJS"], projects: ["React", "Next.js", "Tailwind CSS"] },
  { id: "data", work: ["PHP", "Laravel", "SQL Server"], projects: ["Python", "SQLite", "Supabase"] },
  { id: "ai", work: ["Cursor", "Gemini", "MCP"], projects: ["Claude Code", "Ollama", "CodeGraph"] },
];

export function Tools() {
  const { t } = useLanguage();
  return <div className="cells">{cells.map((cell, index) => <article className="cell" key={cell.id}>
    <h3>{t(`tools.${cell.id}`)}<span className="cell-numeral" aria-hidden="true">{NUMERALS[index]}</span></h3>
    <p>{t(`tools.${cell.id}.desc`)}</p>
    <div className="cell-tools">{(["work", "projects"] as const).map(context => <div key={context}>
      <span className="label" id={`tools-${cell.id}-${context}`}>{t(`tools.context.${context}`)}</span>
      <ul aria-labelledby={`tools-${cell.id}-${context}`}>{cell[context].map(name => <li key={name}>{name}</li>)}</ul>
    </div>)}</div>
  </article>)}</div>;
}
