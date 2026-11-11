import { Plus, Minus } from "lucide-react";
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
      {Array.from({ length: detailCount }, (_, index) => index + 1).map(number => <details key={number}>
        <summary>{t(`${prefix}.detail${number}.title`)}<span aria-hidden="true"><Plus className="case-story-plus" size={20} /><Minus className="case-story-minus" size={20} /></span></summary>
        <p>{t(`${prefix}.detail${number}.body`)}</p>
      </details>)}
      {detailCount < 2 && <details>
        <summary>{t("case.study.more")}<span aria-hidden="true"><Plus className="case-story-plus" size={20} /><Minus className="case-story-minus" size={20} /></span></summary>
        <p>{t("case.study.pending")}</p>
      </details>}
    </div>
  </section>;
}
