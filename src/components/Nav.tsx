import { useEffect, useState } from "react";
import { Link, NavLink } from "@/components/LocaleLink";
import { Cinta } from "@/components/Cinta";
import { useLanguage } from "@/context/LanguageContext";

const links = [
  ["nav.projects", "/projects"],
  ["nav.stack", "/#stack"],
  ["nav.experience", "/#experience"],
  ["nav.contact", "/#contact"],
] as const;

// `revealBrandAfter`: id del bloque que ya muestra la firma (el hero). Mientras se ve, la del header se oculta
// para que no haya dos firmas a la vez; aparece cuando el bloque queda por encima del header.
export function Nav({ revealBrandAfter }: { revealBrandAfter?: string }) {
  const { lang, toggleLang, t } = useLanguage();
  const [brandHidden, setBrandHidden] = useState(Boolean(revealBrandAfter));
  useEffect(() => {
    const target = revealBrandAfter ? document.getElementById(revealBrandAfter) : null;
    if (!target || typeof IntersectionObserver === "undefined") return setBrandHidden(false);
    const header = document.querySelector(".site-header")!.getBoundingClientRect().bottom;
    const observer = new IntersectionObserver(([entry]) => setBrandHidden(entry.isIntersecting), { rootMargin: `-${Math.round(header)}px 0px 0px 0px` });
    observer.observe(target);
    return () => observer.disconnect();
  }, [revealBrandAfter]);
  return (
    <>
    <Cinta words={[t("cinta.software"), t("footer.location"), t("cinta.systems"), t("cinta.integrations"), t("cinta.ai"), t("cinta.wms"), "Magento", "Odoo", t("cinta.android")]} />
    <header className="site-header">
      <div className="wrap site-header-inner">
      <Link className={brandHidden ? "wordmark is-tucked" : "wordmark"} to="/" aria-label={t("nav.home")}><span aria-hidden="true">Alejandro</span></Link>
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
