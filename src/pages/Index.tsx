import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "@/components/LocaleLink";
import type { FormEvent } from "react";
import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import { Nav } from "@/components/Nav";
import { useLanguage } from "@/context/LanguageContext";
import { featuredCaseStudies } from "@/data/case-studies";
import { ProjectWall } from "@/components/ProjectWall";
import { Experience } from "@/components/Experience";
import { Cinta } from "@/components/Cinta";
import { Tools } from "@/components/Tools";
import { AiWorkflow } from "@/components/AiWorkflow";
import { SiteFooter } from "@/components/SiteFooter";
import { Education } from "@/components/Education";
import { portfolioConfig } from "@/lib/config";
import { contactMailto } from "@/lib/contact-mailto";

const Index = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const requestedPlatform = new URLSearchParams(location.search).get("platform");
  const platform = requestedPlatform && ["Android", "iOS", "Web", "AI"].includes(requestedPlatform) ? requestedPlatform : "all";
  const setPlatform = (filter: string) => navigate({ pathname: location.pathname, search: filter === "all" ? "" : `?platform=${filter}`, hash: location.hash });
  const filters = ["all", "Android", "iOS", "Web", "AI"] as const;
  const visibleProjects = platform === "all" ? featuredCaseStudies : featuredCaseStudies.filter(project => project.platform === platform);
  const prepareContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    window.location.href = contactMailto(portfolioConfig.email, t("contact.form_subject"), t("contact.form_email"), values);
  };
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a>
    <Nav revealBrandAfter="hero-brand" />
    <main id="main" tabIndex={-1}>
      <section className="hero" id="home">
        <div className="wrap hero-top">
          <div className="hero-brand" id="hero-brand">
            <span className="hero-sign" aria-hidden="true">Alejandro</span>
            <div className="hero-name">
              <h1>{t("home.identity")}</h1>
              <p className="label">{t("home.role")} · {t("footer.location")}</p>
            </div>
          </div>
          <p className="hero-statement">{t("home.statement")} <em>{t("home.statement_em")}</em></p>
        </div>
        <div className="hero-band">
          <div className="wrap hero-band-inner">
            <div>
              <p className="label"><span className="hero-now">{t("experience.now")}</span></p>
              <p><strong>Creators Co.</strong> · {t("home.now")}</p>
            </div>
            <div>
              <p className="label">{t("home.path_label")}</p>
              <p>{t("home.path")}</p>
            </div>
            <div className="hero-actions">
              <Link className="button button-primary" to="/#projects">{t("home.projects")}<ArrowDownRight size={17} aria-hidden="true" /></Link>
              <Link className="hero-write" to="/#contact">{t("home.write")}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap projects-section" id="projects">
        <h2 className="section-title">{t("section.my_projects")}</h2>
        <span id="ai-ecosystem" />
        <ProjectWall archive origin="home" filter={platform} projects={visibleProjects}>
        <div className="archive-filters" role="group" aria-label={t("archive.filter_label")}>
          {filters.map(filter => <button key={filter} type="button" aria-pressed={platform === filter} onClick={() => setPlatform(filter)}>{filter === "all" ? t("archive.filter_all") : filter === "AI" ? t("archive.filter_ai") : filter}</button>)}
        </div>
        </ProjectWall>
      </section>

      <Cinta words={["Laravel", "Kotlin", "Angular", "Claude Code", "SQL Server", "PHP", "MySQL", "TypeScript", "JavaScript", "Java", "Android", "Magento", "Odoo", "Business Central"]} variant="slow" />
      <section className="wrap como-section" id="stack">
        <h2 className="section-title">{t("section.stack")}</h2>
        <Tools />
      </section>
      <AiWorkflow />

      <section className="wrap story-section" id="experience">
        <Experience />
      </section>

      <section className="wrap education-section" id="education">
        <Education />
      </section>

      <section className="contact-section" id="contact">
        <div className="wrap cita">
          <div>
            <h2>{t("home.contact_heading")}</h2>
            <p className="inv">{t("contact.invitation")}</p>
            <p className="label contact-email"><a href={`mailto:${portfolioConfig.email}`}>{portfolioConfig.email}</a></p>
            <div className="contact-icons">
              <a href={portfolioConfig.github} target="_blank" rel="noreferrer" aria-label={t("contact.icon_github")}><Github size={18} strokeWidth={1.5} aria-hidden="true" /></a>
              <a href={portfolioConfig.linkedin} target="_blank" rel="noreferrer" aria-label={t("contact.icon_linkedin")}><Linkedin size={18} strokeWidth={1.5} aria-hidden="true" /></a>
              <a href={`mailto:${portfolioConfig.email}`} aria-label={t("contact.icon_email")}><Mail size={18} strokeWidth={1.5} aria-hidden="true" /></a>
            </div>
          </div>
          <form onSubmit={prepareContact}>
            <label>{t("contact.form_email")}<input name="email" type="email" autoComplete="email" required /></label>
            <label>{t("contact.form_message")}<textarea name="message" rows={2} required /></label>
            <button className="button button-primary" type="submit" aria-describedby="contact-email-behavior"><Mail size={18} aria-hidden="true" />{t("contact.form_action")}</button>
            <span className="label" id="contact-email-behavior">{t("contact.note")}</span>
          </form>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
};

export default Index;
