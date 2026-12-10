import { Link, NavLink } from "@/components/LocaleLink";
import { Cinta } from "@/components/Cinta";
import { useLanguage } from "@/context/LanguageContext";

const links = [
  ["nav.projects", "/projects"],
  ["nav.stack", "/#stack"],
  ["nav.experience", "/#experience"],
  ["nav.contact", "/#contact"],
] as const;

export function Nav() {
  const { lang, toggleLang, t } = useLanguage();
  return (
    <>
    <Cinta words={[t("cinta.software"), t("footer.location"), t("cinta.systems_integration"), t("cinta.integrations"), t("cinta.ai"), t("cinta.wms"), "Magento", "Odoo", t("cinta.android")]} />
    <header className="site-header">
      <div className="wrap site-header-inner">
      <Link className="wordmark" to="/"><b>{t("home.identity")}</b><small>{t("home.role")} · {t("footer.location")}</small></Link>
      <nav aria-label={t("nav.primary")} className="desktop-nav">
        {links.map(([label, href]) => href.startsWith("/#")
          ? <Link key={href} to={href}>{t(label)}</Link>
          : <NavLink key={href} to={href}>{t(label)}</NavLink>)}
      </nav>
      <div className="header-actions">
        <button className="language-toggle" type="button" onClick={toggleLang} aria-label={t(lang === "en" ? "nav.switch_to_spanish" : "nav.switch_to_english")}>
          <span className={lang === "es" ? "is-current" : undefined}>es</span> / <span className={lang === "en" ? "is-current" : undefined}>en</span>
        </button>
        <details className="mobile-nav" onKeyDown={event => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.preventDefault();
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }} onClick={(event) => {
          if ((event.target as HTMLElement).closest("nav a")) event.currentTarget.open = false;
        }}>
          <summary aria-label={t("nav.open_menu")}><span></span><span></span></summary>
          <nav aria-label={t("nav.primary")}>
            {links.map(([label, href]) => href.startsWith("/#")
              ? <Link key={href} to={href}>{t(label)}</Link>
              : <Link key={href} to={href}>{t(label)}</Link>)}
          </nav>
        </details>
      </div>
      </div>
    </header>
    </>
  );
}
