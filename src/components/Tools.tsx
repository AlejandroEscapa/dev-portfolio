import { useRef, useState } from "react";
import { ArrowRight, Database, Workflow } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const groups = [
  { id: "mobile", tools: [["Kotlin", "kotlin"], ["Jetpack Compose", "android"], ["Android", "android"], ["Swift", "swift"], ["SwiftUI", "swift"]] },
  { id: "web", tools: [["Angular", "angular"], ["TypeScript", "typescript"], ["React", "react"], ["Tailwind CSS", "tailwindcss"]] },
  { id: "data", tools: [["PHP", "php"], ["Laravel", "laravel"], ["SQL Server", ""], ["MySQL", ""], ["Python", "python"], ["SQLite", "sqlite"]] },
  { id: "ai", tools: [["Claude Code", "claude"], ["Cursor", "cursor"], ["MCP", ""], ["Skills", ""]] },
];
export function Tools() {
  const { t } = useLanguage();
  const [active, setActive] = useState<string | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const pendingScroll = useRef<HTMLElement | null>(null);
  return <div className={`tools-grid${active === null ? " is-idle" : ""}`} onPointerLeave={event => { if (event.pointerType !== "mouse") return; pointer.current = null; if (!event.currentTarget.querySelector(":focus-visible")) setActive(null); }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null); }}>{groups.map(group => {
    const open = active === group.id;
    return <article className={`tools-card tools-card--${group.id}${open ? " is-open" : ""}`} key={group.id} onTransitionEnd={event => { if (event.target === event.currentTarget && event.propertyName === "flex-basis" && pendingScroll.current === event.currentTarget) { pendingScroll.current = null; if (open) event.currentTarget.scrollIntoView({ block: "nearest", inline: "start" }); } }} onPointerMove={event => { if (event.pointerType !== "mouse") return; const previous = pointer.current; if (previous?.x === event.clientX && previous.y === event.clientY) return; pointer.current = { x: event.clientX, y: event.clientY }; if (!event.currentTarget.parentElement?.querySelector(":focus-visible")) setActive(group.id); }}>
      <h3><button id={`tools-button-${group.id}`} type="button" aria-label={t(`tools.${group.id}`)} aria-expanded={open} aria-controls={`tools-panel-${group.id}`} onFocus={() => setActive(group.id)} onClick={event => { const card = event.currentTarget.closest("article"); pointer.current = { x: event.clientX, y: event.clientY }; pendingScroll.current = window.innerWidth <= 760 ? card : null; setActive(group.id); requestAnimationFrame(() => card?.scrollIntoView?.({ block: "nearest", inline: "start" })); }}><span className="tools-label-idle" aria-hidden="true"><span>{t(`tools.${group.id}`)}</span><span className="tools-preview">{group.tools.slice(0, 2).map(([name]) => name).join(" · ")}</span></span><span className="tools-label-active" aria-hidden="true">{t(`tools.${group.id}`)}</span>{group.id === "mobile" && <ArrowRight className="tools-scroll-cue" size={18} aria-hidden="true" />}</button></h3>
      <div className="tools-panel" id={`tools-panel-${group.id}`} role="region" aria-labelledby={`tools-button-${group.id}`} hidden={!open}>
        <p>{t(`tools.${group.id}.desc`)}</p><ul>{group.tools.map(([name, icon]) => <li key={name}>{icon ? <img src={`/icons/${icon}.svg`} width="24" height="24" alt="" loading="lazy" /> : name === "SQL Server" ? <Database size={24} aria-hidden="true" /> : <Workflow size={24} aria-hidden="true" />}<span>{name}</span></li>)}</ul>
      </div>
    </article>;
  })}</div>;
}
