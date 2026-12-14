import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type Credential = { id: string; issuer: string; url?: string; logo?: string; background?: string };

const credentials: Credential[] = [
  { id: "elev8", issuer: "Elev8 School", logo: "/images/certifications/elev8.jpeg", url: "https://aula.elev8.school/cert/1940306502CF" },
  { id: "big", issuer: "BIG School", logo: "/images/certifications/big-school.jpeg" },
  { id: "scrum", issuer: "Coursera · IBM", logo: "/images/certifications/ibm.jpeg", url: "https://www.credly.com/badges/faea52d0-ff95-4dcb-87c6-6aba4e7e51bc" },
  { id: "ibm", issuer: "IBM SkillsBuild", logo: "/images/certifications/ibm.jpeg", url: "https://www.credly.com/badges/1965d5c5-2593-47ca-bed5-a5190bfa7667" },
];

export function Education() {
  const { t } = useLanguage();
  return <>
    <h2 className="section-title">{t("education.training")}</h2>
    <div className="edu2">{["mobile", "dam"].map(id => <article className="education-card" key={id}>
      <div className="education-card-header"><span className="lab">{t(`education.${id}.institution`)}<span className="lab-sep"> · </span><span className="lab-period">{t(`education.${id}.period`)}</span></span><img className="education-logo" src={id === "mobile" ? "/icons/tokio-school.svg" : "/icons/ies-san-andres.png"} alt="" /></div>
      <h3>{t(`education.${id}.title`)}</h3>
      <p>{t(`education.${id}.description`)}</p>
    </article>)}</div>
    <h3 className="subsection-title certs-heading" id="certifications-heading">{t("education.certifications")}</h3>
    <div className="stubs" role="region" aria-labelledby="certifications-heading">{credentials.map(item => <article className={`stub credential-card credential-card--${item.id}`} key={item.id}>
      {item.logo && <img src={item.logo} alt="" />}
      <h4>{t(`credential.${item.id}.title`)}</h4>
      <span className="lab">{item.issuer} · <span className="experience-period">{t(`credential.${item.id}.date`)}</span></span>
      <p className="credential-description">{t(`credential.${item.id}.description`)}</p>
      {item.url ? <a href={item.url} className="cred" target="_blank" rel="noreferrer" aria-label={`${t("credential.view")}: ${t(`credential.${item.id}.title`)}`}>
        {t("credential.view")}<ExternalLink size={15} aria-hidden="true" />
      </a> : <span className="cred pending" role="note" aria-label={t("credential.unavailable")}>{t("credential.view")}<ExternalLink size={15} aria-hidden="true" /></span>}
    </article>)}</div>
  </>;
}
