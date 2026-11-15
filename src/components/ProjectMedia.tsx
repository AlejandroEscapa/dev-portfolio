import { useState } from "react";
import type { CaseStudy } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";

export function ProjectMedia({ project, preview = false }: { project: CaseStudy; preview?: boolean }) {
  const { t } = useLanguage();
  const [failedSrc, setFailedSrc] = useState<string>();
  const media = project.media;
  const framing = media?.type === "image" ? media.framing?.[preview ? "card" : "detail"] : undefined;
  return <div className={`project-media project-media--${project.id}`}>
    {media && failedSrc !== media.src ? media.type === "image" || preview
      ? <img style={framing ? { objectFit: framing.fit, objectPosition: framing.position, transform: `scale(${framing.zoom})`, transformOrigin: framing.position } : undefined} src={media.type === "video" ? media.poster : media.src} alt={t(media.altKey)} width={media.width} height={media.height} loading="lazy" onError={() => setFailedSrc(media.src)} />
      : <video src={media.src} poster={media.poster} width={media.width} height={media.height} aria-label={t(media.altKey)} controls preload="none" playsInline onError={() => setFailedSrc(media.src)} />
      : <div className="project-illustration" data-testid="project-illustration" aria-hidden="true"><span>{t(project.nameKey).slice(0, 1)}</span><i /><b /></div>}
  </div>;
}
