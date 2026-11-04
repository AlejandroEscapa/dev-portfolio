import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Nav } from "@/components/Nav";
import { useLanguage } from "@/context/LanguageContext";
import { caseStudies } from "@/data/case-studies";
import { portfolioConfig } from "@/lib/config";

function ProjectGrid() {
  const { t } = useLanguage();
  return <div className="project-grid">
    {caseStudies.map((project, index) => <Link className={`project-card project-card-${index + 1}`} key={project.id} to={`/projects/${project.id}`}>
      <div className="project-art" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><i></i><b></b></div>
      <div className="project-card-copy">
        <p className="eyebrow">{t(project.category === "academic" ? "case.category.academic" : "case.category.personal")}{project.status && <span> · {t("case.status.development")}</span>}</p>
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
          <p className="eyebrow">{t("home.identity")} · {t("home.location")}</p>
          <h1>{t("home.title")}</h1>
          <p className="hero-lede">{t("home.lede")}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">{t("home.projects")}<ArrowDownRight size={17} /></a>
            <a className="button button-quiet" href="#contact">{t("home.contact")}<ArrowRight size={17} /></a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
          <div className="art-core"><span>AO</span><i></i></div>
          <div className="art-node node-one"></div><div className="art-node node-two"></div><div className="art-node node-three"></div>
          <span className="art-line line-one"></span><span className="art-line line-two"></span>
        </div>
      </section>

      <section className="section-wrap section-block" id="projects">
        <div className="section-heading"><div><p className="eyebrow">01 / {t("section.selected")}</p><h2>{t("section.projects")}</h2></div><Link className="text-link" to="/projects">{t("section.all_projects")}<ArrowRight size={17} /></Link></div>
        <ProjectGrid />
      </section>

      <section className="section-wrap split-section" id="stack">
        <div><p className="eyebrow">02 / {t("section.practice")}</p><h2>{t("section.stack")}</h2></div>
        <div className="stack-list"><p>{t("stack.mobile")}</p><p>{t("stack.web")}</p><p>{t("stack.data")}</p><p>{t("stack.ai")}</p></div>
      </section>

      <section className="section-wrap story-section" id="experience">
        <span id="trayectoria" />
        <p className="eyebrow">03 / {t("section.path")}</p>
        <h2>{t("story.heading")}</h2>
        <div className="story-copy"><p>{t("story.software")}</p><p>{t("story.hospitality")}</p></div>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div><p className="eyebrow">04 / {t("section.contact")}</p><h2>{t("home.contact_heading")}</h2><p>{t("contact.note")}</p></div>
        <div className="contact-links">
          <a className="button button-primary" href={`mailto:${portfolioConfig.email}`}><Mail size={17} />{t("contact.email")}</a>
          <a href={portfolioConfig.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>
          <a href={portfolioConfig.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn</a>
        </div>
      </section>
    </main>
    <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} {portfolioConfig.name}</span><a href="#home">{t("footer.top")}</a></footer>
  </>;
};

export default Index;
