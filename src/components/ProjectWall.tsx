import type { CSSProperties, ReactNode } from "react";
import { Link } from "@/components/LocaleLink";
import { ProjectMedia } from "@/components/ProjectMedia";
import { useLanguage } from "@/context/LanguageContext";
import { isInDevelopment, type CaseStudy } from "@/data/case-studies";
import { projectNumber } from "@/lib/project-number";

// A contact sheet of project "pieces": equal cells with a gothic number, a plate, a summary and a meta line.
// Numbers follow the catalogue position so a filtered wall keeps each piece's identity.
// Tecnologías en el orden del catálogo (de más a menos representativa): tres, o dos si el estado «en desarrollo» ocupa sitio.
// Columnas que ocupa la celda de archivo para cerrar la última fila: toda la fila si la hoja ya está completa.
const span = (count: number, columns: number) => count % columns === 0 ? columns : columns - (count % columns);

export function ProjectWall({ projects, title, note, origin, filter, archive = false, children }: {
  projects: CaseStudy[];
  title?: string;
  note?: string;
  origin: "home" | "archive";
  filter?: string;
  archive?: boolean;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  const Title = origin === "archive" ? "h2" : "p";
  return <div className="wall">
    <div className="wall-head">
      {title && <Title className="wall-title">{title}</Title>}
      <span className="label">{note && `${note} · `}{projects.length} {t(projects.length === 1 ? "projects.count_one" : "projects.count_other")}</span>
      {children}
    </div>
    <div className="pieces">
      {projects.map(project => <Link className="piece" key={project.id} to={`/projects/${project.id}`} viewTransition={origin === "home"} state={{ projectOrigin: origin, projectFilter: filter }}>
        <span className="piece-top"><span className="piece-number">{projectNumber(project)}</span><span>{project.platform === "AI" ? t("case.platform.ai") : project.platform}</span></span>
        <div className="piece-plate"><ProjectMedia project={project} preview /></div>
        <h3>{t(project.nameKey)}</h3>
        <p className="piece-summary">{t(project.summaryKey)}</p>
        <span className="piece-meta"><span className="piece-tech">{project.technologies.slice(0, isInDevelopment(project) ? 2 : 3).join(" · ")}</span>{isInDevelopment(project) && <span className="piece-status">&nbsp;· {t("case.status.development")}</span>}</span>
      </Link>)}
      {archive && filter === "all" && <Link className="piece-archive" to="/projects" style={{ "--span-3": span(projects.length, 3), "--span-2": span(projects.length, 2) } as CSSProperties}>
        <span className="label">{t("projects.archive_label")}</span>
        <span className="piece-archive-title">{t("projects.archive_title").replace("{count}", String(projects.length))}</span>
        <span className="piece-archive-foot"><span className="piece-archive-go">{t("projects.archive_cta")}</span><span className="piece-archive-signature" aria-hidden="true">Alejandro</span></span>
      </Link>}
    </div>
  </div>;
}
