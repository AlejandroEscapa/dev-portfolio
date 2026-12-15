import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { caseStoryTranslations } from "@/i18n/case-story-translations";
import { STACK_PREVIEW, storyKey, type CaseStudy } from "@/data/case-studies";

type Props = { project: CaseStudy; onShowCapability?: (capability: string) => void };

/**
 * Parte inferior de la ficha (Ficha 2.0): El reto · Qué construí · Decisiones · Cómo lo trabajé · Estado · Stack completo
 * (este último solo cuando la franja recorta el stack).
 * Siempre en ese orden; una sección sin contenido no se pinta y la numeración sigue seguida.
 */
export function ProjectStory({ project, onShowCapability }: Props) {
  const { lang, t } = useLanguage();
  const text = (...parts: string[]) => caseStoryTranslations[lang][storyKey(project, ...parts)] ?? storyKey(project, ...parts);
  const { challenge, capabilities, decisions = [], process = [], status } = project.story;
  const media = project.gallery ?? [];

  const sections: { id: string; body: ReactNode; aside?: ReactNode }[] = [];
  if (challenge) sections.push({ id: "challenge", body: <p className="case-challenge">{text("challenge")}</p> });
  const linked = (key: string) => Boolean(onShowCapability) && media.some(item => item.capability === key);
  if (capabilities.length) sections.push({
    id: "capabilities",
    aside: onShowCapability && capabilities.some(linked) && <button type="button" className="case-gallery-link" onClick={() => onShowCapability(capabilities.find(linked)!)}>
      {t("case.capability.show")}<ArrowUpRight size={15} aria-hidden="true" />
    </button>,
    body: <ol className="case-capabilities">
      {capabilities.map((key, index) => {
        const title = text("cap", key, "title");
        return <li key={key}>
          <span className="case-item-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div><h3>{linked(key)
            ? <button type="button" className="case-capability-title" onClick={() => onShowCapability!(key)} aria-label={`${title}: ${t("case.capability.show")}`}>{title}<ArrowUpRight size={15} aria-hidden="true" /></button>
            : title}</h3>
          <p>{text("cap", key, "body")}</p></div>
        </li>;
      })}
    </ol>,
  });
  if (decisions.length) sections.push({
    id: "decisions",
    body: <ol className="case-decisions">
      {decisions.map((key, index) => <li key={key}>
        <span className="case-item-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>{text("decision", key, "title")}</h3>
          <p className="case-decision-why">{text("decision", key, "why")}</p>
          <p className="case-decision-dropped"><span className="case-decision-label">{t("case.decision.dropped")}</span><s>{text("decision", key, "dropped")}</s></p>
        </div>
      </li>)}
    </ol>,
  });
  if (process.length) sections.push({
    id: "process",
    body: <ol className="case-process">
      {process.map(key => <li key={key}><h3>{text("process", key, "title")}</h3><p>{text("process", key, "body")}</p></li>)}
    </ol>,
  });
  if (status) sections.push({
    id: "status",
    // Sin etiqueta de estado: ya está en la franja de la primera pantalla.
    body: <p className="case-status">{text("status")}</p>,
  });
  if (!sections.length) return null;
  // La franja enseña cuatro tecnologías: aquí va la lista entera cuando hay más.
  if (project.technologies.length > STACK_PREVIEW) sections.push({
    id: "stack",
    body: <ul className="case-stack">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>,
  });

  return <div className="case-story" id="case-story">
    {sections.map((section, index) => <section key={section.id} className={`case-section case-section--${section.id}`} aria-labelledby={`case-${section.id}-title`}>
      <header className="case-section-head">
        <span className="case-section-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <h2 id={`case-${section.id}-title`}>{t(`case.section.${section.id}`)}</h2>
        {section.aside}
      </header>
      <div className="case-section-body">{section.body}</div>
    </section>)}
  </div>;
}
