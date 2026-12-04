import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "@/components/LocaleLink";
import type { FormEvent } from "react";
import { ArrowDownRight, ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Nav } from "@/components/Nav";
import { useLanguage } from "@/context/LanguageContext";
import { featuredCaseStudies, projectGroup, projectGroupTitleKey, type CaseStudy, type ProjectGroup } from "@/data/case-studies";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Experience } from "@/components/Experience";
import { Tools } from "@/components/Tools";
import { AiWorkflow } from "@/components/AiWorkflow";
import { HeroSignature } from "@/components/HeroSignature";
import { Education } from "@/components/Education";
import { portfolioConfig } from "@/lib/config";
import { contactMailto } from "@/lib/contact-mailto";

const chapterOrder: ProjectGroup[] = ["mobile", "personal", "ai"];

// Home catalogue: one chapter per context (same groups as the archive), each with
// a fixed number and a sticky label beside compact horizontal rows.
function ProjectChapters({ projects, origin, filter }: { projects: CaseStudy[]; origin: "home" | "home-ai"; filter: string }) {
  const { t } = useLanguage();
  const chapters = chapterOrder.map(group => ({ group, items: projects.filter(project => projectGroup(project) === group) })).filter(chapter => chapter.items.length > 0);
  return <div className="project-chapters editorial-projects">
    {chapters.map(({ group, items }) => <section className="project-chapter" key={group} aria-labelledby={`project-chapter-${group}`}>
      <header className="project-chapter-label">
        <span className="project-chapter-number" aria-hidden="true">{String(chapterOrder.indexOf(group) + 1).padStart(2, "0")}</span>
        <h3 id={`project-chapter-${group}`}>{t(projectGroupTitleKey[group])}</h3>
        <p>{items.length} {t(items.length === 1 ? "projects.count_one" : "projects.count_other")}</p>
      </header>
      <div className="project-chapter-rows">
        {items.map(project => <Link className="project-card project-row" key={project.id} viewTransition to={`/projects/${project.id}`} state={{ projectOrigin: origin, projectFilter: filter }}>
          <ProjectMedia project={project} preview />
          <div className="project-card-copy">
            <p className="project-meta">{project.platform === "AI" ? t("case.platform.ai") : project.platform} · {t(`case.category.${project.category}`)}{project.status && <span> · {t("case.status.development")}</span>}</p>
            <h4>{t(project.nameKey)}<ArrowRight aria-hidden="true" className="card-arrow" size={18} /></h4>
            <p className="project-card-line">{t(project.summaryKey)}</p>
            <ul className="project-card-tech" aria-label={t("case.technologies")}>{project.technologies.slice(0, 3).map(technology => <li key={technology}>{technology}</li>)}</ul>
          </div>
        </Link>)}
      </div>
    </section>)}
  </div>;
}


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
        <HeroSignature />
        <div className="hero-cutout">
          <img className="hero-portrait" src="/images/alejandro-hero-cut-960.webp" srcSet="/images/alejandro-hero-cut-640.webp 640w, /images/alejandro-hero-cut-960.webp 960w, /images/alejandro-hero-cut-1280.webp 1254w" sizes="(max-width: 760px) 100vw, 46vw" width="1254" height="1254" alt={t("home.portrait_alt")} fetchPriority="high" />
        </div>
        <div className="hero-copy" id="hero">
          <h1>{t("home.identity")}</h1>
          <p className="hero-role">{t("home.role")}</p>
          <p className="hero-lede">{t("home.lede")}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/#projects">{t("home.projects")}<ArrowDownRight size={17} /></Link>
            <Link className="button button-quiet" to="/#contact">{t("home.contact")}<ArrowRight size={17} /></Link>
            <div className="hero-socials">
              <a className="button button-quiet contact-social" href={portfolioConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} aria-hidden="true" /></a>
              <a className="button button-quiet contact-social" href={portfolioConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <span className="hero-baseline" aria-hidden="true" />
      </section>

      <section className="section-wrap section-block projects-section" id="projects">
        <div className="section-heading"><h2>{t("section.my_projects")}</h2><Link className="text-link" to="/projects">{t("section.view_projects")}<ArrowRight size={17} /></Link></div>
        <div className="archive-filters" role="group" aria-label={t("archive.filter_label")}>
          {filters.map(filter => <button key={filter} type="button" aria-pressed={platform === filter} onClick={() => setPlatform(filter)}>{filter === "all" ? t("archive.filter_all") : filter === "AI" ? t("archive.filter_ai") : filter}</button>)}
        </div>
        <span id="ai-ecosystem" />
        <ProjectChapters projects={visibleProjects} origin="home" filter={platform} />
      </section>

      <section className="section-wrap split-section" id="stack">
        <h2>{t("section.stack")}</h2>
        <p className="section-intro">{t("stack.intro")}</p>
        <Tools />
        <AiWorkflow />
      </section>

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
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} {portfolioConfig.name} · {t("footer.location")}</span><div className="footer-links"><a className="text-link" href={portfolioConfig.github} target="_blank" rel="noreferrer">GitHub</a><a className="text-link" href={portfolioConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a className="text-link" href={`mailto:${portfolioConfig.email}`}>Email</a></div></footer>
  </>;
};

export default Index;
