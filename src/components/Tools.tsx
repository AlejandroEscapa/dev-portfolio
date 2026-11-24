import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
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
  const [active, setActive] = useState<string | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const pendingScroll = useRef<HTMLElement | null>(null);
  return <div className={`tools-grid${active === null ? " is-idle" : ""}`} onPointerLeave={event => { if (event.pointerType !== "mouse") return; pointer.current = null; if (!event.currentTarget.querySelector(":focus-visible")) setActive(null); }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null); }}>{groups.map(group => {
    const open = active === group.id;
    return <article className={`tools-card tools-card--${group.id}${open ? " is-open" : ""}`} key={group.id} onTransitionEnd={event => { if (event.target === event.currentTarget && event.propertyName === "flex-basis" && pendingScroll.current === event.currentTarget) { pendingScroll.current = null; if (open) event.currentTarget.scrollIntoView({ block: "nearest", inline: "start" }); } }} onPointerMove={event => { if (event.pointerType !== "mouse") return; const previous = pointer.current; if (previous?.x === event.clientX && previous.y === event.clientY) return; pointer.current = { x: event.clientX, y: event.clientY }; if (!event.currentTarget.parentElement?.querySelector(":focus-visible")) setActive(group.id); }}>
      <h3><button id={`tools-button-${group.id}`} type="button" aria-label={t(`tools.${group.id}`)} aria-expanded={open} aria-controls={`tools-panel-${group.id}`} onFocus={() => setActive(group.id)} onClick={event => { const card = event.currentTarget.closest("article"); pointer.current = { x: event.clientX, y: event.clientY }; pendingScroll.current = window.innerWidth <= 760 ? card : null; setActive(group.id); requestAnimationFrame(() => card?.scrollIntoView?.({ block: "nearest", inline: "start" })); }}><span className="tools-label-idle" aria-hidden="true"><span>{t(`tools.${group.id}`)}</span><span className="tools-preview">{group.sections[0].tools.slice(0, 2).map(([name]) => name).join(" · ")}</span></span><span className="tools-label-active" aria-hidden="true">{t(`tools.${group.id}`)}</span>{group.id === "mobile" && <ArrowRight className="tools-scroll-cue" size={18} aria-hidden="true" />}</button></h3>
      <div className="tools-panel" id={`tools-panel-${group.id}`} role="region" aria-labelledby={`tools-button-${group.id}`} aria-hidden={!open}>
        <p>{t(`tools.${group.id}.desc`)}</p>
        {group.sections.map(section => <section className="tools-context" key={section.context} aria-labelledby={`tools-${group.id}-${section.context}`}>
          <h4 id={`tools-${group.id}-${section.context}`}>{t(`tools.context.${section.context}`)}</h4>
          <ul>{section.tools.map(([name, icon]) => <li key={name}><span className="tools-icon" aria-hidden="true" style={{ maskImage: `url(/icons/${icon}.svg)`, WebkitMaskImage: `url(/icons/${icon}.svg)` }} /><span>{name}</span></li>)}</ul>
        </section>)}
      </div>
    </article>;
  })}</div>;
}
