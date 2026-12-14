import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CaseStudy, ProjectMedia as Media } from "@/data/case-studies";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectMedia } from "@/components/ProjectMedia";

type Props = { project: CaseStudy; index?: number; onIndexChange?: (index: number) => void };

// La página puede controlar la diapositiva (las capacidades de «Qué construí» saltan a su captura); si no, la lleva ella.
export function ProjectGallery({ project, index: controlled, onIndexChange }: Props) {
  const { t } = useLanguage();
  const [own, setOwn] = useState(0);
  const galleryRef = useRef<HTMLElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  // Se guarda la imagen precargada: si el recolector la libera, el navegador puede volver a pedirla al mostrarla.
  const preloaded = useRef<HTMLImageElement | null>(null);
  const media: Media[] = project.gallery ?? (project.media ? [project.media] : []);
  const total = media.length;
  const index = Math.max(0, Math.min(total - 1, controlled ?? own));
  const setIndex = (value: number) => {
    const clamped = Math.max(0, Math.min(total - 1, value));
    if (onIndexChange) onIndexChange(clamped); else setOwn(clamped);
  };
  const current = media[index];
  const next = media[index + 1];
  const nextImage = next?.type === "video" ? next.poster : next?.src;
  useEffect(() => {
    if (!nextImage) return;
    const currentImage = galleryRef.current?.querySelector<HTMLImageElement>(".gallery-slide img");
    const preload = () => {
      const image = new Image();
      image.fetchPriority = "low";
      image.src = nextImage;
      preloaded.current = image;
    };
    if (!currentImage || currentImage.complete) preload();
    else {
      currentImage.addEventListener("load", preload, { once: true });
      currentImage.addEventListener("error", preload, { once: true });
      return () => {
        currentImage.removeEventListener("load", preload);
        currentImage.removeEventListener("error", preload);
      };
    }
  }, [index, nextImage]);
  const shape = media.some(item => item.type === "image" && item.shape === "mobile") ? "mobile" : undefined;
  const kind = current?.type === "image" && current.role === "logo" ? "logo" : "media";
  if (total <= 1) return <section className={`case-gallery case-gallery--${project.id}`} data-media-count={total} data-media-kind={kind} data-shape={shape} aria-label={t("gallery.label")}><ProjectMedia showcase project={{ ...project, media: current }} /></section>;
  return <section ref={galleryRef} id="case-gallery" className={`case-gallery case-gallery--${project.id}`} data-media-count={total} data-media-kind={kind} data-shape={shape} tabIndex={0} aria-label={t("gallery.label")} aria-roledescription="carousel" onPointerDown={event => {
    if (event.pointerType === "mouse" || (event.target as HTMLElement).closest("button, video, input, a")) return;
    pointer.current = { x: event.clientX, y: event.clientY };
  }} onPointerCancel={() => { pointer.current = null; }} onPointerUp={event => {
    const start = pointer.current;
    pointer.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) setIndex(index + (dx < 0 ? 1 : -1));
  }} onKeyDown={event => {
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === "ArrowRight") { event.preventDefault(); setIndex(index + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); setIndex(index - 1); }
  }}>
    <div className="gallery-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} / ${total}`}>
      <ProjectMedia key={index} showcase project={{ ...project, media: current }} />
    </div>
    <div className="gallery-controls">
      <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0} aria-label={t("gallery.previous")}><ArrowLeft size={18} aria-hidden="true" /></button>
      <div className="gallery-dots">{Array.from({ length: total }, (_, i) => <button type="button" key={i} className={i === index ? "is-active" : ""} aria-label={`${t("gallery.go_to")} ${i + 1}`} aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)}><span /></button>)}</div>
      <span className="gallery-position" aria-live="polite" aria-atomic="true">{index + 1} / {total}</span>
      <button type="button" onClick={() => setIndex(index + 1)} disabled={index === total - 1} aria-label={t("gallery.next")}><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  </section>;
}
