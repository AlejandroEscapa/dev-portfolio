import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/case-studies";

export function ProjectStory({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const prefix = `case.study.${project.id}`;
  const detailCount = project.id === "bd-peliculas" ? 2 : 1;
  return <section className="case-story" aria-labelledby="case-story-title">
    <h2 id="case-story-title">{t("case.study.title")}</h2>
    <h3 className="case-story-heading">{t("case.study.features")}</h3>
    <div className="case-story-features">
      {[1, 2, 3].map(number => <div className="case-story-feature" key={number}>
        <h4>{t(`${prefix}.feature${number}.title`)}</h4>
        <p>{t(`${prefix}.feature${number}.body`)}</p>
      </div>)}
    </div>
    <h3 className="case-story-heading">{t("case.study.details")}</h3>
    <div className="case-story-disclosures">
      {Array.from({ length: detailCount }, (_, index) => index + 1).map(number => <div key={number}>
        <h4>{t(`${prefix}.detail${number}.title`)}</h4>
        <p>{t(`${prefix}.detail${number}.body`)}</p>
      </div>)}
      {detailCount < 2 && <div>
        <h4>{t("case.study.more")}</h4>
        <p>{t("case.study.pending")}</p>
      </div>}
    </div>
  </section>;
}
