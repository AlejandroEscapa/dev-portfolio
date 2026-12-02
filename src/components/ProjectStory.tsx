import { ProjectMetadata } from "@/components/ProjectMetadata";
import { useLanguage } from "@/context/LanguageContext";
import { caseStoryTranslations } from "@/i18n/case-story-translations";
import type { CaseStudy } from "@/data/case-studies";

export function ProjectStory({ project }: { project: CaseStudy }) {
  const { lang, t } = useLanguage();
  const storyText = (key: string) => caseStoryTranslations[lang][key] ?? key;
  const prefix = `case.study.${project.id}`;
  const { features, details, ordered } = project.story;
  const numbered = Boolean(ordered) && details.length > 1;
  if (!features.length && !details.length) return <ProjectMetadata project={project} />;

  const featureGroup = features.length > 0 && <section aria-labelledby="case-features-title">
    <h3 id="case-features-title" className="case-story-heading">{t("case.study.features")}</h3>
    <div className="case-story-features">
      {features.map(key => <div className="case-story-feature" key={key}>
        <h4>{storyText(`${prefix}.${key}.title`)}</h4>
        <p>{storyText(`${prefix}.${key}.body`)}</p>
      </div>)}
    </div>
  </section>;
  const panel = <section className="case-story-panel" aria-labelledby={details.length > 0 ? "case-implementation-title" : undefined}>
    {details.length > 0 && <h3 id="case-implementation-title" className="case-story-heading">{t("case.study.details")}</h3>}
    {details.map((key, index) => {
      const title = storyText(`${prefix}.${key}.title`);
      return <div className="case-story-step" key={key}>
        {title !== t("case.study.details") && <h4>
          {numbered && <span className="case-story-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
          {title}
        </h4>}
        <p>{storyText(`${prefix}.${key}.body`)}</p>
      </div>;
    })}
    <ProjectMetadata project={project} />
  </section>;

  return <section className="case-story" aria-labelledby="case-story-title">
    <h2 id="case-story-title">{t("case.study.title")}</h2>
    {project.detailKey && <p className="case-story-intro">{t(project.detailKey)}</p>}
    {project.story.noteKey && <p className="case-story-note">{t(project.story.noteKey)}</p>}
    {features.length > 0 && details.length > 0
      ? <div className="case-story-columns">{featureGroup}{panel}</div>
      : <>{featureGroup}{panel}</>}
  </section>;
}
