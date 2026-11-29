import { useLanguage } from "@/context/LanguageContext";

const groups = [
  { id: "mobile", sections: [
    { context: "work", tools: [["Kotlin", "kotlin"], ["Android", "android"]] },
    { context: "projects", tools: [["Jetpack Compose", "jetpack-compose"], ["Swift / Swift UI", "swift"]] },
  ] },
  { id: "web", sections: [
    { context: "work", tools: [["Angular", "angular"], ["TypeScript", "typescript"], ["JavaScript", "javascript"]] },
    { context: "projects", tools: [["React", "react"], ["Tailwind CSS", "tailwindcss"]] },
  ] },
  { id: "data", sections: [
    { context: "work", tools: [["PHP", "php"], ["Laravel", "laravel"], ["SQL Server", "sql-server"], ["MySQL", "mysql"], ["Java", "java"]] },
    { context: "projects", tools: [["Python", "python"], ["SQLite", "sqlite"]] },
  ] },
  { id: "ai", sections: [
    { context: "shared", tools: [["Claude Code", "claude-code"], ["Cursor", "cursor"], ["Codex", "codex"], ["MCP", "mcp"], ["Skills", "skills"]] },
  ] },
];
export function Tools() {
  const { t } = useLanguage();
  return <div className="tools-grid">{groups.map(group => <article className="tools-card" key={group.id} aria-labelledby={`tools-${group.id}`}>
    <h3 id={`tools-${group.id}`}>{t(`tools.${group.id}`)}</h3>
    <p>{t(`tools.${group.id}.desc`)}</p>
    {group.sections.map(section => <section className="tools-context" key={section.context} aria-labelledby={`tools-${group.id}-${section.context}`}>
      <h4 id={`tools-${group.id}-${section.context}`}>{t(`tools.context.${section.context}`)}</h4>
      <ul>{section.tools.map(([name, icon]) => <li key={name}><span className="tools-icon" aria-hidden="true" style={{ maskImage: `url(/icons/${icon}.svg)`, WebkitMaskImage: `url(/icons/${icon}.svg)` }} /><span>{name}</span></li>)}</ul>
    </section>)}
  </article>)}</div>;
}
