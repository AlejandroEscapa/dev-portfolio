import { Link } from "@/components/LocaleLink";
import { Nav } from "@/components/Nav";
import { SiteFooter } from "@/components/SiteFooter";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a><Nav />
    <main id="main" tabIndex={-1} className="section-wrap archive-page"><h1 className="section-title">404</h1><p className="archive-intro">{t("not_found.message")}</p><Link className="button button-primary" to="/">{t("not_found.home")}</Link> <Link className="button button-quiet" to="/projects">{t("not_found.projects")}</Link></main>
    <SiteFooter />
  </>;
}
