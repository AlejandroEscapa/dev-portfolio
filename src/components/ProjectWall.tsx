import type { CSSProperties, ReactNode } from "react";
import { Link } from "@/components/LocaleLink";
import { ProjectMedia } from "@/components/ProjectMedia";
import { useLanguage } from "@/context/LanguageContext";
import { featuredCaseStudies, type CaseStudy } from "@/data/case-studies";

const ROTATIONS = [-1.2, 0.8, -0.6, 1.3, -0.9, 0.5, -0.4];
const ASPECTS = ["4/5", "1/1", "4/5", "1/1", "4/3", "4/5", "1/1"];

const number = (project: CaseStudy) => `Nº ${String(featuredCaseStudies.findIndex(item => item.id === project.id) + 1).padStart(2, "0")}`;

// A sheet of project "pieces": a framed picture with a gothic number and a meta line.
// Numbers and tilt follow the catalogue position so a filtered wall keeps each piece's identity.
export function ProjectWall({ projects, title, origin, filter, signed = false, children }: {
  projects: CaseStudy[];
  title: string;
  origin: "home" | "archive";
  filter?: string;
  signed?: boolean;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  const Title = origin === "archive" ? "h2" : "p";
  return <div className="wall">
    <div className="wall-head">
      <Title className="wall-title">{title}</Title>
      <span className="label">{projects.length} {t(projects.length === 1 ? "projects.count_one" : "projects.count_other")}</span>
      {children}
    </div>
    <div className="pieces">
      {projects.map(project => {
        const index = Math.max(0, featuredCaseStudies.findIndex(item => item.id === project.id));
        const media = project.media;
        const contain = !media || media.type !== "image" || media.shape === "mobile" || media.src.endsWith(".svg");
        const style = { "--rot": `${ROTATIONS[index % 7]}deg`, "--ar": ASPECTS[index % 7] } as CSSProperties;
        return <Link className="piece" key={project.id} to={`/projects/${project.id}`} viewTransition={origin === "home"} state={{ projectOrigin: origin, projectFilter: filter }} style={style}>
          <span className="piece-frame"><span className={contain ? "piece-image contain" : "piece-image"}><ProjectMedia project={project} preview /></span></span>
          <span className="piece-caption"><h3>{t(project.nameKey)}</h3><span className="piece-number">{number(project)}</span></span>
          <span className="piece-meta">{project.platform === "AI" ? t("case.platform.ai") : project.platform} · {project.technologies.slice(0, 2).join(", ")}{project.status && ` · ${t("case.status.development")}`}</span>
        </Link>;
      })}
      {signed && filter === "all" && <div className="piece-signed">
        <span className="piece-signed-title">{t("projects.sheet_mark")}</span>
        <p>{t("projects.sheet_note")}</p>
        <span className="piece-signed-signature" aria-hidden="true">Alejandro</span>
      </div>}
    </div>
  </div>;
}
