import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const experience = [
  { id: "creators", organization: "Creators Co.", technologies: ["Laravel", "Slim 3", "SQL Server", "Android", "Magento", "Odoo"], software: true },
  { id: "mas", organization: "MAS Ingeniería", technologies: ["Angular", "TypeScript", "RxJS"], software: true },
  { id: "udon", organization: "Udon Asian Food", technologies: [], software: false },
  { id: "pez", organization: "Pez Tomillo SL", technologies: [], software: false },
  { id: "leasba", organization: "Leasba", technologies: ["Business Central", "AL"], software: true },
  { id: "hilton", organization: "Hilton Foods", technologies: [], software: false },
  { id: "alsea", organization: "Alsea", technologies: [], software: false },
];

function ExperienceList({ items, label, compact = false }: { items: typeof experience; label: string; compact?: boolean }) {
  const { t } = useLanguage();
  return <ol className={compact ? "experience-list experience-list--previous" : "experience-list"} aria-label={label}>{items.map(item => <li key={item.id} className={`experience-entry${item.id === "creators" ? " experience-entry--featured" : ""}`}>
    <article><div className="experience-entry-header"><h4>{t(`experience.${item.id}.role`)}</h4><div className="experience-entry-meta"><p className="experience-organization">{item.organization}</p><p className="experience-period">{t(`experience.${item.id}.period`)}</p></div></div>{!compact && <><p>{t(`experience.${item.id}.detail`)}</p>
      {item.technologies.length > 0 && <ul className="technology-list">{item.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>}</>}
    </article>
  </li>)}</ol>;
}

export function Experience() {
  const { t } = useLanguage();
  return <>
    <div className="section-heading experience-heading"><h2>{t("story.heading")}</h2></div>
    <p className="section-intro">{t("experience.intro")}</p>
    <Accordion.Root className="experience-chapters" type="single" collapsible defaultValue="development">
      <Accordion.Item value="development" className="experience-chapter">
        <Accordion.Header asChild><h3><Accordion.Trigger className="experience-chapter-trigger">
          <span className="experience-chapter-copy"><span className="experience-chapter-title">{t("experience.development")}</span><span className="experience-chapter-summary" aria-hidden="true">{t("experience.category.development.summary")}</span><span className="experience-chapter-preview" aria-hidden="true">Creators Co. · MAS Ingeniería · Leasba</span></span><ChevronDown size={22} aria-hidden="true" />
        </Accordion.Trigger></h3></Accordion.Header>
        <Accordion.Content className="experience-chapter-content">
          <ExperienceList items={experience.filter(item => item.software)} label={t("experience.development")} />
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="previous" className="experience-chapter">
        <Accordion.Header asChild><h3><Accordion.Trigger className="experience-chapter-trigger">
          <span className="experience-chapter-copy"><span className="experience-chapter-title">{t("experience.previous")}</span><span className="experience-chapter-summary" aria-hidden="true">{t("experience.category.kitchen")} · {t("experience.category.logistics")}</span><span className="experience-chapter-preview" aria-hidden="true">Udon · Pez Tomillo · Hilton Foods · Alsea</span></span><ChevronDown size={22} aria-hidden="true" />
        </Accordion.Trigger></h3></Accordion.Header>
        <Accordion.Content className="experience-chapter-content experience-chapter-content--previous">
          <p>{t("experience.category.kitchen")}: {t("experience.category.kitchen.summary")}</p>
          <ExperienceList items={experience.filter(item => !item.software)} label={t("experience.previous")} compact />
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  </>;
}
