import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const credentials = [
  { id: "elev8", issuer: "Elev8 School", url: "https://credsverse.com/credentials/e43bf971-c499-4c43-a69a-a546bc3a8be9?preview=1" },
  { id: "scrum", issuer: "Coursera · IBM", url: "https://www.credly.com/badges/faea52d0-ff95-4dcb-87c6-6aba4e7e51bc" },
  { id: "ibm", issuer: "IBM SkillsBuild", url: "https://www.credly.com/badges/1965d5c5-2593-47ca-bed5-a5190bfa7667" },
  { id: "big", issuer: "BIG School" },
];

export function Education() {
  const { t } = useLanguage();
  return <>
    <h2>{t("education.heading")}</h2>
    <div className="education-block">{["mobile", "dam"].map(id => <article className="education-card" key={id}>
      <p className="experience-period">{t(`education.${id}.period`)}</p>
      <h3>{t(`education.${id}.title`)}</h3><p className="education-institution">{t(`education.${id}.institution`)}</p>
      <p>{t(`education.${id}.description`)}</p>
    </article>)}<article className="education-card education-card--secondary">
      <p className="experience-period">2017–2019</p>
      <h3>{t("education.bachillerato.title")}</h3>
      <p className="education-institution">IES Juan de la Enzina</p>
    </article></div>
    <div className="certification-header"><h3>{t("education.certifications")}</h3></div>
    <div className="credential-grid">{credentials.map(item => <article className="credential-card" key={item.id}>
      <p className="credential-issuer">{item.issuer}</p><h4>{t(`credential.${item.id}.title`)}</h4>
      <p className="experience-period">{t(`credential.${item.id}.date`)}</p>
      {item.url && <a href={item.url} className="credential-link" target="_blank" rel="noreferrer" aria-label={`${t("credential.view")}: ${t(`credential.${item.id}.title`)}`}>
        {t("credential.view")}<ExternalLink size={15} aria-hidden="true" />
      </a>}
    </article>)}</div>
  </>;
}
