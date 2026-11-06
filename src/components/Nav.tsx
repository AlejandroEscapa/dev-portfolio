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
      <Link className="wordmark" to="/" aria-label={t("nav.home")}>
        <svg className="wordmark-signature" viewBox="0 0 112 52" aria-hidden="true" focusable="false">
          <path d="M4 42C11 39 17 26 23 16c3-5 7-10 9-9 3 1-2 18-3 26-1 6 0 9 3 8 4-1 8-7 11-10M16 31c5-3 10-5 16-5" />
          <path d="M55 13c-7-3-15 5-18 13-3 8-1 15 5 16 6 1 13-6 16-14 3-7 2-13-3-15Zm0 0c4 3 9 4 14 1" />
          <path d="M75 10c-5 5-10 14-12 21-2 6 0 10 4 10 7 0 16-5 22-9M68 26c5-3 10-5 15-5M74 12c6-3 13-4 18-3 4 1 4 3 1 4" />
          <path className="wordmark-flourish" d="M14 47c21-5 48-5 73-4 8 0 15-1 20-3" />
        </svg>
      </Link>
      <nav aria-label={t("nav.primary")} className="desktop-nav">
        {links.map(([label, href]) => href.startsWith("/#")
          ? <Link key={href} to={href}>{t(label)}</Link>
          : <NavLink key={href} to={href}>{t(label)}</NavLink>)}
      </nav>
      <div className="header-actions">
        <button className="language-toggle" type="button" onClick={toggleLang} aria-label={t(lang === "en" ? "nav.switch_to_spanish" : "nav.switch_to_english")}>
          <img src={lang === "en" ? "/icons/flags/es.svg" : "/icons/flags/gb.svg"} alt="" width="30" height="30" />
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
