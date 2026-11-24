import { useLanguage } from "@/context/LanguageContext";
import { caseStoryTranslations } from "@/i18n/case-story-translations";
import type { CaseStudy } from "@/data/case-studies";
import { ExternalLink } from "lucide-react";
import { portfolioConfig } from "@/lib/config";

export function ProjectStory({ project }: { project: CaseStudy }) {
  const { lang, t } = useLanguage();
  const storyText = (key: string) => caseStoryTranslations[lang][key] ?? key;
  const prefix = `case.study.${project.id}`;
  const { features, details } = project.story;
  if (!features.length && !details.length) return null;

  return <section className="case-story" aria-labelledby="case-story-title">
    <h2 id="case-story-title">{t("case.study.title")}</h2>
    {project.id === "ae-agent-harness" && <p className="case-story-note">{t("case.harness.art_note")}</p>}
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
    <section className="case-story-group" aria-labelledby="case-links-title">
      <h3 id="case-links-title" className="case-story-heading">{t("case.links")}</h3>
      <div className="case-actions">
        {project.privateRepository ? <><button className="button button-primary" type="button" disabled>{t("case.repository_unavailable")}</button><a className="button button-quiet" href={`mailto:${portfolioConfig.email}?subject=${encodeURIComponent(t(project.nameKey))}`}>{t("case.ask")}</a></> : project.githubUrl || project.demoUrl ? <a className="button button-primary" href={project.githubUrl || project.demoUrl} target="_blank" rel="noreferrer">{t(project.githubUrl ? "case.repository" : "case.demo")}<ExternalLink size={16} /></a> : <a className="button button-primary" href={`mailto:${portfolioConfig.email}?subject=${encodeURIComponent(t(project.nameKey))}`}>{t("case.ask")}</a>}
      </div>
    </section>
  </section>;
}
