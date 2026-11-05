import { Database, Workflow } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const groups = [
  { id: "mobile", tools: [["Kotlin", "kotlin"], ["Swift", "swift"], ["Android", "android"]] },
  { id: "web", tools: [["React", "react"], ["TypeScript", "typescript"], ["Angular", "angular"], ["Vite", "vite"], ["Tailwind CSS", "tailwindcss"]] },
  { id: "data", tools: [["PHP", "php"], ["Laravel", "laravel"], ["SQL Server", ""], ["Python", "python"], ["SQLite", "sqlite"]] },
  { id: "ai", tools: [["Claude", "claude"], ["Cursor", "cursor"], ["MCP", ""], ["Skills", ""], ["Git", "git"]] },
];
export function Tools() {
  const { t } = useLanguage();
  return <div className="tools-grid">{groups.map(group => <article key={group.id}>
    <h3>{t(`tools.${group.id}`)}</h3>
    <ul>{group.tools.map(([name, icon]) => <li key={name}>{icon ? <img src={`/icons/${icon}.svg`} width="24" height="24" alt="" loading="lazy" /> : name === "SQL Server" ? <Database size={24} aria-hidden="true" /> : <Workflow size={24} aria-hidden="true" />}<span>{name}</span></li>)}</ul>
  </article>)}</div>;
}
