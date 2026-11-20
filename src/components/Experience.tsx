import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const experience = [
  { id: "creators", organization: "Creators Co.", technologies: ["PHP", "Laravel", "Android", "SQL Server", "MySQL"], software: true },
  { id: "mas", organization: "MAS Ingeniería", technologies: ["Angular", "TypeScript", "RxJS"], software: true },
  { id: "udon", organization: "Udon Asian Food", technologies: ["teamwork", "discipline", "pressure"], software: false },
  { id: "pez", organization: "Pez Tomillo SL", technologies: ["teamwork", "pressure"], software: false },
  { id: "leasba", organization: "Leasba", technologies: ["Business Central", "AL", "Java"], software: true },
  { id: "alsea", organization: "Alsea", technologies: ["teamwork", "discipline"], software: false },
  { id: "hilton", organization: "Hilton Foods", technologies: ["warehouse", "logistics"], software: false },
];

function ExperienceList({ items, label, compact = false }: { items: typeof experience; label: string; compact?: boolean }) {
  const { t } = useLanguage();
  return <ol className={compact ? "experience-list experience-list--previous" : "experience-list"} aria-label={label}>{items.map(item => <li key={item.id} className={`experience-entry${item.id === "creators" ? " experience-entry--featured" : ""}`}>
    <article><div className="experience-entry-header"><h4>{t(`experience.${item.id}.role`)}</h4><div className="experience-entry-meta"><p className="experience-organization">{item.organization}</p><p className="experience-period">{t(`experience.${item.id}.period`)}</p></div></div><p>{t(`experience.${item.id}.detail`)}</p>
      {item.technologies.length > 0 && <ul className="technology-list">{item.technologies.map(technology => <li key={technology}>{item.software ? technology : t(`experience.skill.${technology}`)}</li>)}</ul>}
    </article>
  </li>)}</ol>;
}

export function Experience() {
  const { t } = useLanguage();
  const [developmentOpen, setDevelopmentOpen] = useState(true);
  const [previousOpen, setPreviousOpen] = useState(true);
  return <>
    <div className="section-heading experience-heading"><h2>{t("story.heading")}</h2></div>
    <p className="section-intro">{t("experience.intro")}</p>
    <div className="experience-chapters" onKeyDown={event => {
      if (!(event.target instanceof HTMLButtonElement) || !event.target.classList.contains("experience-chapter-trigger")) return;
      const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>(".experience-chapter-trigger"));
      const index = buttons.indexOf(event.target);
      const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : event.key === "ArrowDown" ? (index + 1) % buttons.length : event.key === "ArrowUp" ? (index + buttons.length - 1) % buttons.length : -1;
      if (next >= 0) { event.preventDefault(); buttons[next].focus(); }
    }}>
      <div className="experience-chapter">
        <h3><button type="button" className="experience-chapter-trigger" aria-expanded={developmentOpen} aria-controls="experience-development" data-state={developmentOpen ? "open" : "closed"} onClick={() => setDevelopmentOpen(open => !open)}>
          <span className="experience-chapter-copy"><span className="experience-chapter-title">{t("experience.development")}</span><span className="experience-chapter-summary" aria-hidden="true">{t("experience.category.development.summary")}</span><span className="experience-chapter-preview" aria-hidden="true">Creators Co. · MAS Ingeniería · Leasba</span></span><ChevronDown size={22} aria-hidden="true" />
        </button></h3>
        <div id="experience-development" className="experience-chapter-content" data-state={developmentOpen ? "open" : "closed"} hidden={!developmentOpen}>
          <ExperienceList items={experience.filter(item => item.software)} label={t("experience.development")} />
        </div>
      </div>
      <div className="experience-chapter">
        <h3><button type="button" className="experience-chapter-trigger" aria-expanded={previousOpen} aria-controls="experience-previous" data-state={previousOpen ? "open" : "closed"} onClick={() => setPreviousOpen(open => !open)}>
          <span className="experience-chapter-copy"><span className="experience-chapter-title">{t("experience.previous")}</span><span className="experience-chapter-summary" aria-hidden="true">{t("experience.category.kitchen")} · {t("experience.category.logistics")}</span><span className="experience-chapter-preview" aria-hidden="true">Udon · Pez Tomillo · Alsea · Hilton Foods</span></span><ChevronDown size={22} aria-hidden="true" />
        </button></h3>
        <div id="experience-previous" className="experience-chapter-content experience-chapter-content--previous" data-state={previousOpen ? "open" : "closed"} hidden={!previousOpen}>
          <ExperienceList items={experience.filter(item => !item.software)} label={t("experience.previous")} compact />
        </div>
      </div>
    </div>
  </>;
}
