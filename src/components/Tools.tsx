import { useEffect, useRef, useState, type CSSProperties } from "react";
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
    { context: "work", tools: [["Cursor", "cursor"], ["Gemini", "gemini"], ["Grok", "grok"]] },
    { context: "projects", tools: [["Claude Code", "claude-code"], ["ChatGPT", "chatgpt"], ["Ollama", "ollama"]] },
  ] },
];
export function Tools() {
  const { t } = useLanguage();
  const [active, setActive] = useState<string | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState({ position: 0, visible: 1 });
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    let frame = 0;
    const measure = () => {
      const maximum = element.scrollWidth - element.clientWidth;
      const position = maximum > 0 ? Math.max(0, Math.min(1, element.scrollLeft / maximum)) : 0;
      const visible = element.scrollWidth > 0 ? Math.min(1, element.clientWidth / element.scrollWidth) : 1;
      setScroll(previous => previous.position === position && previous.visible === visible ? previous : { position, visible });
      // Phones reserve the height of the tallest open card, so opening one never pushes the page.
      const tallest = Math.max(0, ...[...element.querySelectorAll<HTMLElement>(".tools-panel")].map(panel => panel.offsetHeight));
      element.style.setProperty("--tools-panel-h", `${tallest}px`);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(schedule);
    observer?.observe(element);
    for (const card of element.children) observer?.observe(card);
    for (const panel of element.querySelectorAll(".tools-panel")) observer?.observe(panel);
    element.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();
    return () => {
      observer?.disconnect();
      element.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const pendingScroll = useRef<HTMLElement | null>(null);
  // Brings a card to the start of the gallery by scrolling the gallery only, never the page.
  const reveal = (card: HTMLElement | null) => {
    const element = track.current;
    if (!card || !element) return;
    const offset = card.getBoundingClientRect().left - element.getBoundingClientRect().left - element.clientLeft;
    element.scrollTo?.({ left: element.scrollLeft + offset });
  };
  return <div className="tools-gallery"><div ref={track} id="tools-track" className={`tools-grid${active === null ? " is-idle" : ""}`} onPointerLeave={event => { if (event.pointerType !== "mouse") return; pointer.current = null; if (!event.currentTarget.querySelector(":focus-visible")) setActive(null); }} onBlur={event => { if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) setActive(null); }}>{groups.map(group => {
    const open = active === group.id;
    return <article className={`tools-card tools-card--${group.id}${open ? " is-open" : ""}`} key={group.id} onTransitionEnd={event => { if (event.target === event.currentTarget && event.propertyName === "flex-basis" && pendingScroll.current === event.currentTarget) { pendingScroll.current = null; if (open) reveal(event.currentTarget); } }} onPointerMove={event => { if (event.pointerType !== "mouse") return; const previous = pointer.current; if (previous?.x === event.clientX && previous.y === event.clientY) return; pointer.current = { x: event.clientX, y: event.clientY }; if (!event.currentTarget.parentElement?.querySelector(":focus-visible")) setActive(group.id); }}>
      <h3><button id={`tools-button-${group.id}`} type="button" aria-label={t(`tools.${group.id}`)} aria-expanded={open} aria-controls={`tools-panel-${group.id}`} onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setActive(group.id); }} onClick={event => { const card = event.currentTarget.closest("article"); pointer.current = { x: event.clientX, y: event.clientY }; pendingScroll.current = window.innerWidth <= 760 ? card : null; setActive(group.id); requestAnimationFrame(() => reveal(card)); }}><span className="tools-label-idle" aria-hidden="true"><span>{t(`tools.${group.id}`)}</span><span className="tools-preview">{`${group.sections[0].tools.slice(0, 2).map(([name]) => name).join(" · ")}…`}</span></span><span className="tools-label-active" aria-hidden="true">{t(`tools.${group.id}`)}</span></button></h3>
      <div className="tools-panel" id={`tools-panel-${group.id}`} role="region" aria-labelledby={`tools-button-${group.id}`} aria-hidden={!open}>
        <p>{t(`tools.${group.id}.desc`)}</p>
        {group.sections.map(section => <section className="tools-context" key={section.context} aria-labelledby={`tools-${group.id}-${section.context}`}>
          <h4 id={`tools-${group.id}-${section.context}`}>{t(`tools.context.${section.context}`)}</h4>
          <ul>{section.tools.map(([name, icon]) => <li key={name}><span className="tools-icon" aria-hidden="true" style={{ maskImage: `url(/icons/${icon}.svg)`, WebkitMaskImage: `url(/icons/${icon}.svg)` }} /><span>{name}</span></li>)}</ul>
        </section>)}
      </div>
    </article>;
  })}</div>
    {scroll.visible < 1 && <input className="tools-scrollbar" type="range" min="0" max="100" step="any" value={scroll.position * 100} aria-label={t("tools.scroll_label")} aria-controls="tools-track" style={{ "--scroll-thumb-width": `${scroll.visible * 100}%` } as CSSProperties} onChange={event => {
      const element = track.current;
      if (element) element.scrollLeft = Number(event.currentTarget.value) / 100 * (element.scrollWidth - element.clientWidth);
    }} />}
  </div>;
}
