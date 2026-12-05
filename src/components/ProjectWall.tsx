import type { ReactNode } from "react";
import { Link } from "@/components/LocaleLink";
import { ProjectMedia } from "@/components/ProjectMedia";
import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy } from "@/data/case-studies";
import { projectNumber } from "@/lib/project-number";

// A contact sheet of project "pieces": equal cells with a gothic number, a square plate and a meta line.
// Numbers follow the catalogue position so a filtered wall keeps each piece's identity.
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
      {projects.map(project => <Link className="piece" key={project.id} to={`/projects/${project.id}`} viewTransition={origin === "home"} state={{ projectOrigin: origin, projectFilter: filter }}>
        <span className="piece-top"><span className="piece-number">{projectNumber(project)}</span><span>{project.platform === "AI" ? t("case.platform.ai") : project.platform}</span></span>
        <div className="piece-plate"><ProjectMedia project={project} preview /></div>
        <h3>{t(project.nameKey)}</h3>
        <span className="piece-meta">{project.technologies.slice(0, 2).join(" · ")}{project.status && ` · ${t("case.status.development")}`}</span>
      </Link>)}
      {signed && filter === "all" && <div className="piece-signed">
        <span className="piece-signed-title">{t("projects.sheet_mark")}</span>
        <p>{t("projects.sheet_note")}</p>
        <span className="piece-signed-signature" aria-hidden="true">Alejandro</span>
      </div>}
    </div>
  </div>;
}
