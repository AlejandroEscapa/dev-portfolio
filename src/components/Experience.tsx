import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { month, placeSpans, type Span } from "@/lib/period-map";

const START = month(2018, 9);
const END = month(2026, 12);
const PX = 16;

// `points` es el número de logros (`point_1`…) en translations.ts; `figures`, las cifras con su texto (`fig_1`…);
// `mode`, si el periodo tiene modalidad que mostrar.
type Entry = Span & { organization?: string; technologies?: string[]; current?: boolean; points: number; figures?: string[]; mode?: boolean };

// Meses de inicio y fin sacados de los periodos de translations.ts; el texto visible sigue saliendo de allí.
const experience: Entry[] = [
  { id: "creators", lane: "dev", from: month(2026, 7), to: END, organization: "Creators Co.", technologies: ["PHP", "Laravel", "SQL Server", "MySQL", "Android", "Magento", "Odoo", "Claude", "Cursor"], current: true, points: 4, figures: ["44", "12"] },
  { id: "mas", lane: "dev", from: month(2026, 3), to: month(2026, 6), organization: "MAS Ingeniería", technologies: ["Angular", "TypeScript", "RxJS", "Signals", "Stripe", "Docker"], points: 4, mode: true },
  { id: "udon", lane: "before", from: month(2025, 3), to: month(2026, 1), organization: "Udon Asian Food", points: 1, mode: true },
  { id: "pez", lane: "before", from: month(2024, 3), to: month(2024, 8), organization: "Pez Tomillo SL", points: 2, mode: true },
  { id: "leasba", lane: "dev", from: month(2023, 3), to: month(2023, 5), organization: "Leasba", technologies: ["Business Central", "AL", "SQL", "APIs REST", "Java"], points: 3, mode: true },
  { id: "alsea", lane: "before", from: month(2019, 6), to: month(2020, 5), organization: "Alsea", points: 1, mode: true },
  { id: "hilton", lane: "before", from: month(2018, 10), to: month(2019, 1), organization: "Hilton Foods", points: 1, mode: true },
  { id: "mobile", lane: "education", from: month(2024, 1), to: month(2026, 3), points: 2 },
  { id: "dam", lane: "education", from: month(2021, 11), to: month(2023, 5), points: 1 },
];

// El orden DOM (y del tabulador) sigue la fecha de inicio, de la más reciente a la más antigua, mezclando carriles.
const { blocks, height } = placeSpans([...experience].sort((a, b) => b.from - a.from), { end: END, start: START, pxPerMonth: PX, gap: 2 });
const byId = new Map(experience.map(entry => [entry.id, entry]));
// Cada línea marca el comienzo del año: el borde inferior de su enero.
const years = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019];

export function Experience() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState("creators");
  // En móvil la ficha va fija encima del mapa: los logros se pliegan para no taparlo. En escritorio se ven siempre.
  const [expanded, setExpanded] = useState(false);
  // En móvil la ficha va encima del mapa y cambia de alto con cada selección (y `overflow-anchor: none` anula el
  // anclaje del navegador): se guarda la posición del bloque pulsado y se compensa el scroll tras pintar.
  const anchor = useRef<{ button: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => {
    if (!anchor.current) return;
    const { button, top } = anchor.current;
    anchor.current = null;
    const delta = button.getBoundingClientRect().top - top;
    if (Math.abs(delta) >= 1) window.scrollBy({ top: delta, behavior: "instant" });
  }, [selected]);
  // La ficha fija tapa lo que pasa por debajo: su alto alimenta el `scroll-margin-top` de los bloques en móvil.
  const detail = useRef<HTMLElement>(null);
  useEffect(() => {
    const card = detail.current!;
    const sync = () => card.parentElement!.style.setProperty("--rec-detail-h", `${card.offsetHeight}px`);
    sync();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(sync);
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  // Un bloque más alto que el hueco bajo la ficha fija se alinea por abajo al enfocarlo y queda tapado:
  // si el foco cae debajo de la ficha, se alinea por arriba (respeta su `scroll-margin-top`).
  const reveal = (button: HTMLElement) => {
    const card = detail.current!.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    const covered = box.top < card.bottom && box.bottom > card.top && box.left < card.right && box.right > card.left;
    if (covered) button.scrollIntoView({ block: "start", behavior: "instant" });
  };
  const select = (id: string, button: HTMLElement) => {
    anchor.current = { button, top: button.getBoundingClientRect().top };
    setSelected(id);
    setExpanded(false);
  };
  const isEducation = (id: string) => byId.get(id)!.lane === "education";
  const name = (id: string) => isEducation(id) ? t(`education.${id}.title`) : byId.get(id)!.organization!;
  const period = (id: string) => t(`${isEducation(id) ? "education" : "experience"}.${id}.period`);
  const chosen = byId.get(selected)!;
  const prefix = isEducation(selected) ? "education" : "experience";
  // Duración con el último mes incluido; el puesto actual cuenta hasta hoy, no hasta el final del eje.
  const today = new Date();
  const months = Math.min(chosen.to, month(today.getFullYear(), today.getMonth() + 1)) - chosen.from + 1;
  const unit = (n: number, one: string, many: string) => `${n} ${t(`experience.duration.${n === 1 ? one : many}`)}`;
  const duration = [
    months >= 12 && unit(Math.floor(months / 12), "year", "years"),
    months % 12 > 0 && unit(months % 12, "month", "months"),
  ].filter(Boolean).join(t("experience.duration.and"));
  const pointsTitle = isEducation(selected) ? t(selected === "mobile" ? "education.projects" : "education.placement") : t(chosen.lane === "dev" ? "experience.done" : "experience.takeaway");

  return <>
    <h2 className="section-title">{t("story.heading")}</h2>
    <div className="rec-map" style={{ "--rec-h": `${height}px` } as CSSProperties}>
      <h3 className="rec-lane" id="rec-lane-dev" data-lane="dev">{t("experience.development")}</h3>
      <h3 className="rec-lane" id="rec-lane-before" data-lane="before">{t("experience.previous")}</h3>
      <h3 className="rec-lane" id="rec-lane-education" data-lane="education">{t("education.training")}</h3>
      <div className="rec-years" aria-hidden="true">
        {years.map(year => <span key={year} style={{ top: (END - month(year, 1) + 1) * PX }}>{year}</span>)}
      </div>
      {blocks.map(block => <button
        key={block.id}
        type="button"
        className={byId.get(block.id)!.current ? "rec-block is-current" : "rec-block"}
        data-lane={block.lane}
        style={{ top: block.top, height: block.height }}
        aria-pressed={block.id === selected}
        aria-controls="experience-detail"
        aria-describedby={`rec-lane-${block.lane}`}
        onClick={event => select(block.id, event.currentTarget)}
        onFocus={event => reveal(event.currentTarget)}
      >
        <span className="rec-name">{name(block.id)}</span>
        <time className="rec-when">{period(block.id)}</time>
      </button>)}
      <aside ref={detail} className="rec-detail" id="experience-detail" aria-live="polite" aria-atomic="true">
        <time>{period(selected)} · {duration}</time>
        <h3>{name(selected)}{chosen.current && <span className="now">{t("experience.now")}</span>}</h3>
        {!isEducation(selected) && <span className="role">{t(`experience.${selected}.role`)}</span>}
        <p className="rec-meta">
          {isEducation(selected)
            ? <><span>{t(`education.${selected}.institution`)}</span><span>{t(`education.${selected}.hours`)}</span></>
            : <><span>{t(`experience.${selected}.place`)}</span>{chosen.mode && <span>{t(`experience.${selected}.mode`)}</span>}</>}
        </p>
        <p>{t(isEducation(selected) ? `education.${selected}.summary` : `experience.${selected}.detail`)}</p>
        <button type="button" className="rec-toggle" aria-expanded={expanded} aria-controls="experience-more" onClick={() => setExpanded(open => !open)}>
          {t(expanded ? "experience.show_less" : "experience.show_more")}
        </button>
        <div className="rec-more" id="experience-more" data-open={expanded}>
          <h4>{pointsTitle}</h4>
          <ul>{Array.from({ length: chosen.points }, (_, index) => <li key={index}>{t(`${prefix}.${selected}.point_${index + 1}`)}</li>)}</ul>
          {chosen.figures && <>
            <h4>{t("experience.figures")}</h4>
            <dl className="rec-figures">{chosen.figures.map((value, index) => <div key={value}>
              <dt>{value}</dt><dd>{t(`experience.${selected}.fig_${index + 1}`)}</dd>
            </div>)}</dl>
          </>}
          {chosen.technologies && <div className="t">{chosen.technologies.join(" · ").toLowerCase()}</div>}
        </div>
      </aside>
    </div>
  </>;
}
