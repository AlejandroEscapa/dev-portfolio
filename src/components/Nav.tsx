import { Link, NavLink } from "@/components/LocaleLink";
import { Cinta } from "@/components/Cinta";
import { useLanguage } from "@/context/LanguageContext";

// Mismo orden que la portada. «Hablemos» va aparte, a la derecha junto al idioma (en el menú móvil, al final).
const links = [
  ["nav.projects", "/projects"],
  ["nav.experience", "/#experience"],
  ["nav.stack", "/#stack"],
  ["nav.ai", "/#ai-workflow"],
] as const;
const contact = ["nav.contact", "/#contact"] as const;

export function Nav() {
  const { lang, toggleLang, t } = useLanguage();
  return (
    <>
    <Cinta words={[t("cinta.software"), t("footer.location"), t("cinta.systems_integration"), t("cinta.ai"), t("cinta.wms"), "Magento", "Odoo", t("cinta.android")]} />
    <header className="site-header">
      <div className="wrap site-header-inner">
      <nav aria-label={t("nav.primary")} className="desktop-nav">
        {links.map(([label, href]) => href.startsWith("/#")
          ? <Link key={href} to={href}>{t(label)}</Link>
          : <NavLink key={href} to={href}>{t(label)}</NavLink>)}
      </nav>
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
          {[...links, contact].map(([label, href]) => <Link key={href} to={href}>{t(label)}</Link>)}
        </nav>
      </details>
      <Link className="wordmark" to="/" aria-label={t("home.identity")}><span aria-hidden="true">Alejandro</span></Link>
      <div className="header-actions">
        <Link className="header-contact" to={contact[1]}>{t(contact[0])}</Link>
        <button className="language-toggle" type="button" onClick={toggleLang} aria-label={t(lang === "en" ? "nav.switch_to_spanish" : "nav.switch_to_english")}>
          <span className={lang === "es" ? "is-current" : undefined}>es</span> / <span className={lang === "en" ? "is-current" : undefined}>en</span>
        </button>
      </div>
      </div>
    </header>
    </>
  );
}
