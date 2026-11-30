import { useEffect, useState } from "react";
import { Link, NavLink } from "@/components/LocaleLink";
import { useLanguage } from "@/context/LanguageContext";

const links = [
  ["nav.projects", "/projects"],
  ["nav.stack", "/#stack"],
  ["nav.experience", "/#experience"],
  ["nav.contact", "/#contact"],
] as const;

export function Nav() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <Link className="wordmark" to="/" aria-label={t("nav.home")}>
        <svg className="wordmark-signature" viewBox="0 0 112 52" aria-hidden="true" focusable="false">
          <path d="M3 43C12 39 20 20 28 10c3-4 5-4 5 0 0 7-5 22-4 29 1 5 5 2 10-3M14 31c5-2 12-4 19-3" />
          <path d="M56 13c-7-5-16 3-19 12-4 9-1 16 5 16 7 0 13-7 16-14 3-8 1-13-3-14-3-1-3 3 0 5 3 2 7 2 12 0" />
          <path d="M91 10c-5-3-15-1-21 5-7 7-11 17-9 22 3 7 16 3 27-4M69 27c4-3 10-5 15-5M70 15c7-4 16-6 22-4" />
          <path className="wordmark-flourish" d="M11 47c17-4 47-7 78-5 6 0 12-1 17-3" />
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
    </header>
  );
}
