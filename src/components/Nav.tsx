import { Link, NavLink } from "react-router-dom";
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
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label={t("nav.home")}>AO<span>.</span></Link>
      <nav aria-label={t("nav.primary")} className="desktop-nav">
        {links.map(([label, href]) => href.startsWith("/#")
          ? <Link key={href} to={href}>{t(label)}</Link>
          : <NavLink key={href} to={href}>{t(label)}</NavLink>)}
      </nav>
      <div className="header-actions">
        <button className="language-toggle" type="button" onClick={toggleLang} aria-label={t("nav.switch_language")}>
          {lang === "en" ? "ES" : "EN"}
        </button>
        <details className="mobile-nav" onClick={(event) => {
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
    </header>
  );
}
