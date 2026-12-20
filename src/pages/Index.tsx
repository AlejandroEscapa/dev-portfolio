import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "@/components/LocaleLink";
import type { CSSProperties, FormEvent } from "react";
import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import { Nav } from "@/components/Nav";
import { useLanguage } from "@/context/LanguageContext";
import { homeCaseStudies } from "@/data/case-studies";
import { ProjectWall } from "@/components/ProjectWall";
import { Experience } from "@/components/Experience";
import { CutoutName } from "@/components/CutoutName";
import { CintaCruzada, type TickerItem } from "@/components/Cinta";
import { Tools } from "@/components/Tools";
import { AiWorkflow } from "@/components/AiWorkflow";
import { SiteFooter } from "@/components/SiteFooter";
import { Education } from "@/components/Education";
import { portfolioConfig } from "@/lib/config";
import { contactMailto } from "@/lib/contact-mailto";

// Tecnologías principales del hero, una por frente: backend, Android, iOS (logo de Swift) e IA. Nombre para lectores
// de pantalla y SVG de /public/icons.
const heroTech = [["PHP", "php"], ["Android", "android"], ["iOS", "swift"], ["Claude", "claude"]] as const;

// Stack de la cinta gótica, antes de «Mi stack».
const cintaStack = ["Laravel", "Kotlin", "Angular", "Claude Code", "SQL Server", "PHP", "MySQL", "TypeScript", "JavaScript", "Java", "Android", "Magento", "Odoo", "Business Central"];

// CV en PDF de cada idioma (public/), aprobado por el propietario el 20/12/2026.
const cvHref = { en: "/CV-Alejandro-Olivares-EN.pdf", es: "/CV-Alejandro-Olivares-ES.pdf" } as const;

const Index = () => {
  const { t, lang } = useLanguage();
  // Teletipo: dónde he trabajado y qué he construido, intercalados; los proyectos salen del catálogo, en su orden.
  const projectTicker: TickerItem[] = homeCaseStudies.map(project => [t(project.nameKey), project.platform === "AI" ? t("case.platform.ai") : project.platform]);
  const workTicker: TickerItem[] = [["Creators Co.", t("cinta.wms")], ["MAS Ingeniería", t("cinta.ticker.frontend")], ["Leasba", t("cinta.ticker.erp")]];
  const ticker = projectTicker.flatMap((item, index) => index % 2 === 0 && workTicker[index / 2] ? [workTicker[index / 2], item] : [item]);
  const location = useLocation();
  const navigate = useNavigate();
  const requestedPlatform = new URLSearchParams(location.search).get("platform");
  // Solo las plataformas con piezas en la portada: lo archivado no deja filtros vacíos.
  const platforms = (["Android", "iOS", "Web", "AI"] as const).filter(item => homeCaseStudies.some(project => project.platform === item));
  const platform = requestedPlatform && (platforms as readonly string[]).includes(requestedPlatform) ? requestedPlatform : "all";
  const setPlatform = (filter: string) => navigate({ pathname: location.pathname, search: filter === "all" ? "" : `?platform=${filter}`, hash: location.hash });
  const filters = ["all", ...platforms] as const;
  const visibleProjects = platform === "all" ? homeCaseStudies : homeCaseStudies.filter(project => project.platform === platform);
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
        <div className="wrap hero-top">
          <CutoutName />
          <div className="hero-line">
            {/* Si no cabe en una línea se parte solo entre bloques, tras un «·». */}
            <p className="hero-role"><span>{t("home.role")} ·</span> <em><span>{t("home.role_ai")} ·</span> <span>{t("home.place")}</span></em></p>
            <ul className="hero-tech" aria-label={t("home.tech_label")}>
              {heroTech.map(([name, icon]) => <li key={name} title={name}>
                <span className="hero-tech-icon" data-icon={icon} style={{ "--icon": `url(/icons/${icon}.svg)` } as CSSProperties} aria-hidden="true" />
                <span className="sr-only">{name}</span>
              </li>)}
            </ul>
          </div>
        </div>
        <div className="wrap">
          <div className="hero-band-inner">
            <div className="hero-note">
              <p className="label hero-now">{t("experience.now")}</p>
              <p><strong>Creators Co.</strong> {t("home.now")}</p>
            </div>
            <div className="hero-note">
              <p className="label">{t("home.path_label")}</p>
              <p>{t("home.path")}</p>
            </div>
            <div className="hero-actions">
              <Link className="button button-primary" to="/#projects">{t("home.projects")}<ArrowDownRight size={17} aria-hidden="true" /></Link>
              <Link className="button button-quiet" to="/#contact">{t("home.write")}</Link>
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

      <section className="wrap story-section section-ruled" id="experience">
        <Experience />
      </section>

      <CintaCruzada words={cintaStack} ticker={ticker} />
      <section className="wrap como-section" id="stack">
        <h2 className="section-title">{t("section.stack")}</h2>
        <Tools />
      </section>
      <AiWorkflow />

      <section className="wrap education-section" id="education">
        <Education />
      </section>

      <section className="contact-section" id="contact">
        <div className="wrap cita">
          <div>
            <h2 className="section-title">{t("home.contact_heading")}</h2>
            <p className="inv">{t("contact.invitation")}</p>
            <p className="label contact-email"><a href={`mailto:${portfolioConfig.email}`}>{portfolioConfig.email}</a></p>
            <p className="label contact-email"><a href={cvHref[lang]} type="application/pdf" download>{t("contact.cv")}</a></p>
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
