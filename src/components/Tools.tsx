import type { CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";

type Context = "production" | "internship" | "projects";
type Row = { id: string; items: [name: string, icon: string, context: Context][] };

// «Mi stack»: una fila por área, primero lo usado en el trabajo (producción y prácticas, en tinta) y después lo de
// proyectos (en gris). Cinco columnas como máximo; el resto de la fila queda como un único hueco sin filetes.
export const STACK_COLUMNS = 5;
const rows: Row[] = [
  { id: "backend", items: [["PHP", "php", "production"], ["Laravel", "laravel", "production"], ["Python", "python", "projects"]] },
  { id: "data", items: [["SQL Server", "database", "production"], ["MySQL", "mysql", "production"]] },
  { id: "frontend", items: [["Angular", "angular", "internship"], ["TypeScript", "typescript", "internship"], ["Tailwind CSS", "tailwindcss", "projects"]] },
  { id: "mobile", items: [["Android", "android", "production"], ["Kotlin", "kotlin", "production"], ["Java", "java", "production"], ["Jetpack Compose", "jetpack-compose", "projects"], ["Swift · SwiftUI", "swift", "projects"]] },
  { id: "tools", items: [["Claude Code", "claude-code", "production"], ["Cursor", "cursor", "production"], ["MCP", "mcp", "production"], ["Git", "git", "production"], ["GitHub", "github", "projects"]] },
];

export function Tools() {
  const { t } = useLanguage();
  return <>
    <div className="stack">{rows.map(row => <div className="stack-row" key={row.id}>
      <h3 id={`stack-${row.id}`}>{t(`stack.${row.id}`)}</h3>
      <ul aria-labelledby={`stack-${row.id}`}>{row.items.map(([name, icon, context]) =>
        <li key={name} data-context={context}>
          <span className="stack-icon" style={{ "--icon": `url(/icons/${icon}.svg)` } as CSSProperties} aria-hidden="true" />
          <b>{name}</b>
          <small>{t(`stack.context.${context}`)}</small>
        </li>)}
      </ul>
    </div>)}</div>
    <p className="stack-key"><span>{t("stack.key.work")}</span><span>{t("stack.key.projects")}</span></p>
  </>;
}
