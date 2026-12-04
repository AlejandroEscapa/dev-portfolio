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
    <Nav />
    <main id="main" tabIndex={-1}>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="label hero-kicker">{t("home.kicker")}</p>
          <h1>
            <span className="hero-first" aria-hidden="true">Alejandro</span>
            <span className="hero-last" aria-hidden="true">Olivares Escapa</span>
            <span className="sr-only">{t("home.identity")}</span>
          </h1>
          <p className="hero-role">{t("home.role_line")}</p>
          <Link className="button button-primary" to="/#projects">{t("home.projects")}<ArrowDownRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="hero-cutout">
          <img className="hero-portrait" src="/images/alejandro-hero-cut-960.webp" srcSet="/images/alejandro-hero-cut-640.webp 640w, /images/alejandro-hero-cut-960.webp 960w, /images/alejandro-hero-cut-1280.webp 1254w" sizes="(max-width: 760px) 100vw, 46vw" width="1254" height="1254" alt={t("home.portrait_alt")} fetchPriority="high" />
          <span className="hero-flash" aria-hidden="true" />
        </div>
      </section>

      <section className="wrap projects-section" id="projects">
        <h2>{t("section.my_projects")}</h2>
        <span id="ai-ecosystem" />
        <ProjectWall signed title={t("projects.sheet")} origin="home" filter={platform} projects={visibleProjects}>
        <div className="archive-filters" role="group" aria-label={t("archive.filter_label")}>
          {filters.map(filter => <button key={filter} type="button" aria-pressed={platform === filter} onClick={() => setPlatform(filter)}>{filter === "all" ? t("archive.filter_all") : filter === "AI" ? t("archive.filter_ai") : filter}</button>)}
        </div>
        </ProjectWall>
      </section>

      <Cinta words={[t("section.stack"), "Laravel", "Kotlin", "Angular", "Claude Code", "SQL Server"]} variant="slow" />
      <section className="wrap como-section" id="stack">
        <h2>{t("section.stack")}</h2>
        <Tools />
      </section>
      <AiWorkflow />

      <section className="section-wrap story-section" id="experience">
        <Experience />
      </section>

      <section className="section-wrap section-block education-section" id="education">
        <Education />
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-copy"><h2>{t("home.contact_heading")}</h2><p>{t("contact.invitation")}</p><div className="contact-actions">
          <a className="button button-quiet contact-social" href={portfolioConfig.github} target="_blank" rel="noreferrer"><Github size={19} aria-hidden="true" />GitHub</a>
          <a className="button button-quiet contact-social" href={portfolioConfig.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} aria-hidden="true" />LinkedIn</a>
        </div></div>
        <form className="contact-form" onSubmit={prepareContact}>
          <label className="contact-form-email"><span className="sr-only">{t("contact.form_email")}</span><input name="email" type="email" autoComplete="email" placeholder={t("contact.form_email")} required /></label>
          <label className="contact-form-message"><span className="sr-only">{t("contact.form_message")}</span><textarea name="message" rows={4} placeholder={t("contact.form_message")} onInput={event => { if (window.matchMedia("(max-width: 760px)").matches) { event.currentTarget.style.height = "auto"; event.currentTarget.style.height = `${event.currentTarget.scrollHeight}px`; } }} required /></label>
          <button className="button button-primary contact-form-button" type="submit" aria-describedby="contact-email-behavior" title={t("contact.form_hint")}><Mail size={18} aria-hidden="true" />{t("contact.form_action")}</button>
          <span className="sr-only" id="contact-email-behavior">{t("contact.form_hint")}</span>
        </form>
      </section>
    </main>
    <SiteFooter />
  </>;
};

export default Index;
