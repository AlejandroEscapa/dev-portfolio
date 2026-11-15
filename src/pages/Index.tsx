import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight, Coffee, Heart, Github, Linkedin, Mail } from "lucide-react";
import { Nav } from "@/components/Nav";
import { useLanguage } from "@/context/LanguageContext";
import { projectCases, aiCases, type CaseStudy } from "@/data/case-studies";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Experience } from "@/components/Experience";
import { Tools } from "@/components/Tools";
import { Education } from "@/components/Education";
import { portfolioConfig } from "@/lib/config";

function ProjectGrid({ projects, origin }: { projects: CaseStudy[]; origin: "home" | "home-ai" }) {
  const { t } = useLanguage();
  return <div className="project-grid editorial-projects">
    {projects.map((project, index) => <Link className={`project-card project-card-${index + 1}`} key={project.id} to={`/projects/${project.id}`} state={{ projectOrigin: origin }}>
      <ProjectMedia project={project} preview />
      <div className="project-card-copy">
        <p className="project-meta">{project.platform === "AI" ? t("case.platform.ai") : project.platform} · {t(`case.category.${project.category}`)}{project.status && <span> · {t("case.status.development")}</span>}</p>
        <h3>{t(project.nameKey)}<ArrowUpRight /></h3>
        <p>{t(project.summaryKey)}</p>
      </div>
    </Link>)}
  </div>;
}

function ArrowUpRight() { return <ArrowRight aria-hidden="true" className="card-arrow" size={18} />; }

const Index = () => {
  const { t } = useLanguage();
  return <>
    <a className="skip-link" href="#main">{t("aria.skip_to_main")}</a>
    <Nav />
    <main id="main" tabIndex={-1}>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy" id="hero">
          <h1>{t("home.identity")}</h1>
          <p className="hero-role">{t("home.role").split(" · ").map((part, index) => <span key={part}>{index > 0 && " "}{index === 0 ? part.split(/(software)/i).map((word, i) => i === 1 ? <span className="hero-role-accent" key={i}>{word}</span> : word) : part}</span>)}</p>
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
        <img className="hero-portrait" src="/images/alejandro-hero-960.webp" srcSet="/images/alejandro-hero-640.webp 640w, /images/alejandro-hero-960.webp 960w, /images/alejandro-hero-1280.webp 1254w" sizes="(max-width: 760px) 90vw, 45vw" width="1254" height="1254" alt={t("home.portrait_alt")} fetchPriority="high" />
      </section>

      <section className="section-wrap section-block projects-section" id="projects">
        <div className="section-heading"><h2>{t("section.my_projects")}</h2><Link className="text-link" to="/projects?area=projects">{t("section.view_projects")}<ArrowRight size={17} /></Link></div>
        <div className="project-group">
          <h3>{t("projects.group.mobile")}</h3>
          <ProjectGrid projects={projectCases.filter(project => ["gamevision", "matchvision"].includes(project.id))} origin="home" />
        </div>
        <div className="project-group">
          <h3>{t("projects.group.personal")}</h3>
          <ProjectGrid projects={projectCases.filter(project => !["gamevision", "matchvision"].includes(project.id))} origin="home" />
        </div>
        <div className="project-group" id="ai-ecosystem">
          <h3>{t("section.ai_ecosystem")}</h3>
          <ProjectGrid projects={aiCases} origin="home-ai" />
        </div>
      </section>

      <section className="section-wrap split-section" id="stack">
        <h2>{t("section.stack")}</h2>
        <Tools />
      </section>

      <section className="section-wrap story-section" id="experience">
        <span id="trayectoria" />
        <Experience />
      </section>

      <section className="section-wrap section-block education-section" id="education">
        <Education />
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-copy"><h2>{t("home.contact_heading")}</h2><p>{t("contact.invitation")}</p><div className="contact-actions">
          <a className="button button-quiet" href={`mailto:${portfolioConfig.email}`}><Mail size={18} aria-hidden="true" />{t("contact.email")}</a>
          <a className="button button-quiet contact-social" href={portfolioConfig.github} target="_blank" rel="noreferrer"><Github size={19} aria-hidden="true" />GitHub</a>
          <a className="button button-quiet contact-social" href={portfolioConfig.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} aria-hidden="true" />LinkedIn</a>
        </div></div>
        <img className="contact-signature" src="/images/aoe-signature.png" alt="" width="2172" height="724" />
      </section>
    </main>
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} {portfolioConfig.name}</span><span className="footer-made" role="img" aria-label={t("footer.made")}><span aria-hidden="true">{t("footer.made_prefix")}</span><Coffee size={16} aria-hidden="true" /><span aria-hidden="true">{t("footer.and")}</span><Heart size={16} aria-hidden="true" /></span></footer>
  </>;
};

export default Index;
