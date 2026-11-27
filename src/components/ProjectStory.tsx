import { useLanguage } from "@/context/LanguageContext";
import { caseStoryTranslations } from "@/i18n/case-story-translations";
import type { CaseStudy } from "@/data/case-studies";

export function ProjectStory({ project }: { project: CaseStudy }) {
  const { lang, t } = useLanguage();
  const storyText = (key: string) => caseStoryTranslations[lang][key] ?? key;
  const prefix = `case.study.${project.id}`;
  const { features, details } = project.story;
  if (!features.length && !details.length) return null;

  return <section className="case-story" aria-labelledby="case-story-title">
    <h2 id="case-story-title">{t("case.study.title")}</h2>
    {project.detailKey && <p className="case-story-intro">{t(project.detailKey)}</p>}
    {project.story.noteKey && <p className="case-story-note">{t(project.story.noteKey)}</p>}
    {features.length > 0 && <section className="case-story-group" aria-labelledby="case-features-title">
      <h3 id="case-features-title" className="case-story-heading">{t("case.study.features")}</h3>
      <div className="case-story-features">
        {features.map(key => <div className="case-story-feature" key={key}>
          <h4>{storyText(`${prefix}.${key}.title`)}</h4>
          <p>{storyText(`${prefix}.${key}.body`)}</p>
        </div>)}
      </div>
    </section>}
    {details.length > 0 && <section className="case-story-group" aria-labelledby="case-implementation-title">
      <h3 id="case-implementation-title" className="case-story-heading">{t("case.study.details")}</h3>
      <div className="case-story-disclosures">
        {details.map(key => <div key={key}>
          <h4>{storyText(`${prefix}.${key}.title`)}</h4>
          <p>{storyText(`${prefix}.${key}.body`)}</p>
        </div>)}
      </div>
    </section>}
    {project.technologies.length > 0 && <section className="case-story-group" aria-labelledby="case-stack-title">
      <h3 id="case-stack-title" className="case-story-heading">{t("case.technologies")}</h3>
      <ul className="technology-list">{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>
    </section>}
  </section>;
}
