import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return <main id="main" tabIndex={-1} className="section-wrap archive-page"><p className="eyebrow">404</p><h1>404</h1><p className="archive-intro">{t("not_found.message")}</p><Link className="button button-primary" to="/">{t("not_found.home")}</Link> <Link className="button button-quiet" to="/projects">{t("not_found.projects")}</Link></main>;
}
