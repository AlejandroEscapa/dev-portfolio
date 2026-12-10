import { Cinta } from "@/components/Cinta";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioConfig } from "@/lib/config";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <Cinta words={[t("cinta.wms"), t("cinta.integrations"), t("cinta.ai"), t("cinta.android"), t("cinta.systems"), t("cinta.software"), t("footer.location")]} variant="slow-reverse" />
      <div className="wrap footer-end">
        <span className="footer-name">{portfolioConfig.name}<small className="label">{t("home.role")} · {t("footer.location")}</small></span>
        <span className="footer-signature" aria-hidden="true">Alejandro</span>
        <nav className="footer-links" aria-label={t("footer.links")}>
          <a href={portfolioConfig.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={portfolioConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${portfolioConfig.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
