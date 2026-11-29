import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import type { CaseStudy } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectDiagram } from "@/components/ProjectDiagram";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ProjectMedia({ project, preview = false, showcase = false }: { project: CaseStudy; preview?: boolean; showcase?: boolean }) {
  const { t } = useLanguage();
  const [failedSrc, setFailedSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => { setPlaying(false); }, [reducedMotion]);
  const media = project.media;
  const framing = media?.type === "image" ? media.framing?.[preview ? "card" : "detail"] : undefined;
  const imageStyle = showcase && media ? { "--media-width": `${media.width}px`, "--media-height": `${media.height}px` } as CSSProperties
    : framing ? { objectFit: framing.fit, objectPosition: framing.position, transform: `scale(${framing.zoom})`, transformOrigin: framing.position } : undefined;
  // Las tarjetas usan una variante de 720 px (`-720.webp`) cuando existe; el detalle conserva el original.
  const cardSrcSet = !showcase && media?.type === "image" && media.width > 720 && media.src.endsWith(".webp") ? `${media.src.replace(".webp", "-720.webp")} 720w, ${media.src} ${media.width}w` : undefined;
  const shape = media?.type === "image" ? media.shape : undefined;
  return <div className={`project-media project-media--${project.id}`} data-shape={shape}>
    {media && failedSrc !== media.src ? media.type === "image" || preview
      ? <img style={imageStyle} src={media.type === "video" ? media.poster : media.src} srcSet={cardSrcSet} sizes={cardSrcSet ? "(max-width: 760px) 100vw, 50vw" : undefined} alt={t(media.altKey)} width={media.width} height={media.height} loading={showcase ? "eager" : "lazy"} fetchPriority={showcase ? "high" : undefined} onError={() => setFailedSrc(media.src)} />
      : media.autoPlay && !showcase ? <button type="button" className="project-video-toggle" aria-label={t(playing ? "gallery.pause_video" : "gallery.play_video")} onClick={() => { const video = videoRef.current; if (video) { if (video.paused) void video.play().catch(() => {}); else video.pause(); } }}>
        <video ref={videoRef} key={String(reducedMotion)} src={media.src} poster={media.poster} width={media.width} height={media.height} aria-label={t(media.altKey)} autoPlay={!reducedMotion} muted loop preload="none" playsInline onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailedSrc(media.src)} />
        <span className="project-video-indicator" aria-hidden="true">{playing ? <Pause size={20} /> : <Play size={20} />}</span>
      </button> : <video src={media.src} poster={media.poster} width={media.width} height={media.height} aria-label={t(media.altKey)} controls preload="none" playsInline onError={() => setFailedSrc(media.src)} />
      : !media ? <>{showcase && <p className="project-media-empty">{t("gallery.empty")}</p>}<ProjectDiagram compact={!showcase} /></>
      : showcase ? <p className="project-media-empty">{t("gallery.empty")}</p> : <div className="project-illustration" data-testid="project-illustration" aria-hidden="true"><span>{t(project.nameKey).slice(0, 1)}</span><i /><b /></div>}
  </div>;
}
