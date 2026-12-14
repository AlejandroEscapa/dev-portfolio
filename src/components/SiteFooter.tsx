import { useLanguage } from "@/context/LanguageContext";
import { portfolioConfig } from "@/lib/config";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="wrap footer-end">
        <span className="footer-name">{portfolioConfig.name}<small className="label">· {t("home.role")} · {t("footer.location")}</small></span>
        <nav className="footer-links" aria-label={t("footer.links")}>
          <a href={portfolioConfig.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={portfolioConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${portfolioConfig.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
