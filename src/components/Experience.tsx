import { useLanguage } from "@/context/LanguageContext";

const experience = [
  { id: "creators", organization: "Creators Co.", technologies: ["PHP", "Laravel", "Android", "SQL Server", "MySQL"], software: true, current: true },
  { id: "mas", organization: "MAS Ingeniería", technologies: ["Angular", "TypeScript", "RxJS"], software: true, current: false },
  { id: "udon", organization: "Udon Asian Food", technologies: [], software: false, current: false },
  { id: "pez", organization: "Pez Tomillo SL", technologies: [], software: false, current: false },
  { id: "leasba", organization: "Leasba", technologies: ["Business Central", "AL", "Java"], software: true, current: false },
  { id: "alsea", organization: "Alsea", technologies: [], software: false, current: false },
  { id: "hilton", organization: "Hilton Foods", technologies: [], software: false, current: false },
];

function Column({ title, items }: { title: string; items: typeof experience }) {
  const { t } = useLanguage();
  return <div>
    <h3>{title}</h3>
    <ol aria-label={title}>{items.map(item => <li key={item.id}>
      <time>{t(`experience.${item.id}.period`)}</time>
      <h4>{item.organization}{item.current && <span className="now">{t("experience.now")}</span>}</h4>
      <span className="role">{t(`experience.${item.id}.role`)}</span>
      <p>{t(`experience.${item.id}.detail`)}</p>
      {item.software && <div className="t">{item.technologies.join(" · ").toLowerCase()}</div>}
    </li>)}</ol>
  </div>;
}

export function Experience() {
  const { t } = useLanguage();
  return <>
    <h2 className="section-title">{t("story.heading")}</h2>
    <div className="rec">
      <Column title={t("experience.development")} items={experience.filter(item => item.software)} />
      <Column title={t("experience.previous")} items={experience.filter(item => !item.software)} />
    </div>
  </>;
}
