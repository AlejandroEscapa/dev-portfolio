import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CaseStudy, ProjectMedia as Media } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectMedia } from "@/components/ProjectMedia";

export function ProjectGallery({ project }: { project: CaseStudy }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const media: Media[] = project.gallery ?? (project.media ? [project.media] : []);
  const total = media.length;
  const current = media[index];
  if (total <= 1) return <section className={`case-gallery case-gallery--${project.id}`} aria-label={t("gallery.label")}><ProjectMedia project={{ ...project, media: current }} /></section>;
  return <section className={`case-gallery case-gallery--${project.id}`} aria-label={t("gallery.label")} aria-roledescription="carousel" onKeyDown={event => {
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === "ArrowRight") { event.preventDefault(); setIndex(value => Math.min(total - 1, value + 1)); }
    if (event.key === "ArrowLeft") { event.preventDefault(); setIndex(value => Math.max(0, value - 1)); }
  }}>
    <div className="gallery-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} / ${total}`}>
      <ProjectMedia key={index} project={{ ...project, media: current }} />
    </div>
    <div className="gallery-controls">
      <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0} aria-label={t("gallery.previous")}><ArrowLeft size={18} aria-hidden="true" /></button>
      <div className="gallery-dots">{Array.from({ length: total }, (_, i) => <button type="button" key={i} className={i === index ? "is-active" : ""} aria-label={`${t("gallery.go_to")} ${i + 1}`} aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)}><span /></button>)}</div>
      <button type="button" onClick={() => setIndex(index + 1)} disabled={index === total - 1} aria-label={t("gallery.next")}><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  </section>;
}
