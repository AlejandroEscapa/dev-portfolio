import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/case-studies";

export function ProjectStory({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const prefix = `case.study.${project.id}`;
  const { features, details } = project.story;
  if (!features.length && !details.length) return null;

  return <section className="case-story" aria-labelledby="case-story-title">
    <h2 id="case-story-title">{t("case.study.title")}</h2>
    {project.id === "ae-agent-harness" && <p className="case-story-note">{t("case.harness.art_note")}</p>}
    {features.length > 0 && <>
      <h3 className="case-story-heading">{t("case.study.features")}</h3>
      <div className="case-story-features">
        {features.map(key => <div className="case-story-feature" key={key}>
          <h4>{t(`${prefix}.${key}.title`)}</h4>
          <p>{t(`${prefix}.${key}.body`)}</p>
        </div>)}
      </div>
    </>}
    {details.length > 0 && <>
      <h3 className="case-story-heading">{t("case.study.details")}</h3>
      <div className="case-story-disclosures">
        {details.map(key => <div key={key}>
          <h4>{t(`${prefix}.${key}.title`)}</h4>
          <p>{t(`${prefix}.${key}.body`)}</p>
        </div>)}
      </div>
    </>}
  </section>;
}
