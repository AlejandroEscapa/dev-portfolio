import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowRight, ChevronDown } from "lucide-react";

const experience = [
  { id: "creators", organization: "Creators Co.", technologies: ["Laravel", "Slim 3", "SQL Server", "Android", "Magento", "Odoo"], software: true },
  { id: "mas", organization: "MAS Ingeniería", technologies: ["Angular", "TypeScript", "RxJS"], software: true },
  { id: "udon", organization: "UDON Asian Food", technologies: [], software: false },
  { id: "pez", organization: "PEZ TOMILLO SL", technologies: [], software: false },
  { id: "leasba", organization: "Leasba", technologies: ["Business Central", "AL"], software: true },
  { id: "hilton", organization: "Hilton Foods", technologies: [], software: false },
  { id: "alsea", organization: "Alsea", technologies: [], software: false },
];

const categories = [
  { id: "development", items: ["creators", "mas", "leasba"] },
  { id: "kitchen", items: ["udon", "pez", "alsea"] },
  { id: "logistics", items: ["hilton"] },
] as const;

function ExperienceList({ items, label }: { items: typeof experience; label: string }) {
  const { t } = useLanguage();
  return <ol className="experience-list" aria-label={label}>{items.map(item => <li key={item.id} className={item.software ? "experience-entry experience-entry--software" : "experience-entry"}>
    <p className="experience-period">{t(`experience.${item.id}.period`)}</p>
    <article><h3>{t(`experience.${item.id}.role`)}</h3><p className="experience-organization">{item.organization}</p><p>{t(`experience.${item.id}.detail`)}</p>
      {item.technologies.length > 0 && <ul className="technology-list">{item.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>}
    </article>
  </li>)}</ol>;
}

export function Experience() {
  const { t } = useLanguage();
  const [openCategory, setOpenCategory] = useState("development");
  const [showAll, setShowAll] = useState(false);
  return <>
    <div className="section-heading experience-heading"><h2>{t("story.heading")}</h2>
      <button type="button" className="experience-view-toggle text-link" aria-expanded={showAll} aria-controls="experience-full" onClick={() => { setShowAll(current => !current); setOpenCategory("development"); }}>
        {t(showAll ? "experience.categories" : "experience.full")}<ArrowRight aria-hidden="true" size={17} />
      </button>
    </div>
    <p className="section-intro">{t("experience.intro")}</p>
    {!showAll && <Accordion.Root type="single" collapsible value={openCategory} onValueChange={setOpenCategory} className="experience-categories">{categories.map(category => <Accordion.Item value={category.id} key={category.id} className="experience-category-item"><Accordion.Header><Accordion.Trigger className={`experience-category experience-category--${category.id}`}>
      <ChevronDown className="experience-category-icon" aria-hidden="true" size={22} />
      <span className="experience-category-title">{t(`experience.category.${category.id}`)}<span className="experience-category-summary"><span className="experience-category-separator" aria-hidden="true">—</span>{t(`experience.category.${category.id}.summary`)}</span></span>
    </Accordion.Trigger></Accordion.Header><Accordion.Content className="experience-category-panel" id={`experience-${category.id}`}>
      <ExperienceList items={experience.filter(item => (category.items as readonly string[]).includes(item.id))} label={t(`experience.category.${category.id}`)} />
    </Accordion.Content></Accordion.Item>)}</Accordion.Root>}
    <div id="experience-full" hidden={!showAll}>{showAll && <ExperienceList items={experience} label={t("experience.full_label")} />}</div>
  </>;
}
