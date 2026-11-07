import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type Credential = { id: string; issuer: string; url?: string; logo?: string; background?: string };

const credentials: Credential[] = [
  { id: "elev8", issuer: "Elev8 School", logo: "/images/certifications/elev8.jpeg", url: "https://credsverse.com/credentials/e43bf971-c499-4c43-a69a-a546bc3a8be9?preview=1" },
  { id: "ibm", issuer: "IBM SkillsBuild", logo: "/images/certifications/ibm.jpeg", url: "https://www.credly.com/badges/1965d5c5-2593-47ca-bed5-a5190bfa7667" },
  { id: "big", issuer: "BIG School", logo: "/images/certifications/big-school.jpeg" },
  { id: "scrum", issuer: "Coursera · IBM", logo: "/images/certifications/ibm.jpeg", url: "https://www.credly.com/badges/faea52d0-ff95-4dcb-87c6-6aba4e7e51bc" },
];

export function Education() {
  const { t } = useLanguage();
  const railRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; scrollLeft: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });
  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setEdges({ start: rail.scrollLeft <= 1, end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1 });
  }, []);
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    updateEdges();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateEdges);
      return () => window.removeEventListener("resize", updateEdges);
    }
    const observer = new ResizeObserver(updateEdges);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [updateEdges]);
  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    suppressClick.current = false;
    dragRef.current = { x: event.clientX, scrollLeft: event.currentTarget.scrollLeft, moved: false };
  };
  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const delta = event.clientX - drag.x;
    if (!drag.moved && Math.abs(delta) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      suppressClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    event.currentTarget.scrollLeft = drag.scrollLeft - delta;
  };
  const endDrag = () => {
    dragRef.current = null;
    setDragging(false);
  };
  const scroll = (direction: number) => {
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>(".credential-card");
    if (rail && card) rail.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return <>
    <h2>{t("education.heading")}</h2>
    <div className="education-block">{["mobile", "dam"].map(id => <article className="education-card" key={id}>
      <div className="education-card-header"><p className="experience-period">{t(`education.${id}.period`)}</p><img className={`education-logo education-logo--${id}`} src={id === "mobile" ? "/icons/tokio-school.svg" : "/icons/ies-san-andres.png"} alt="" /></div>
      <h3>{t(`education.${id}.title`)}</h3><p className="education-institution">{t(`education.${id}.institution`)}</p>
      <p>{t(`education.${id}.description`)}</p>
    </article>)}</div>
    <div className="certification-header"><h3 id="certifications-heading">{t("education.certifications")}</h3></div>
    <div className="credential-carousel">
      <button className="credential-arrow" type="button" onClick={() => scroll(-1)} disabled={edges.start} aria-label={t("credential.previous")} aria-controls="credential-rail"><ArrowLeft size={19} aria-hidden="true" /></button>
      <div className={`credential-rail${dragging ? " is-dragging" : ""}`} id="credential-rail" ref={railRef} onScroll={updateEdges} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag} onDragStart={event => event.preventDefault()} onClickCapture={event => { if (suppressClick.current && event.detail > 0) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }} role="region" aria-labelledby="certifications-heading" tabIndex={0}>{credentials.map(item => <article className="credential-card" key={item.id}>
      {item.logo && <img className="credential-logo-background" src={item.background ?? item.logo} alt="" />}
      <div className="credential-card-header"><p className="credential-issuer">{item.issuer}</p>{item.logo && <img className="credential-logo" src={item.logo} alt="" />}</div><h4>{t(`credential.${item.id}.title`)}</h4>
      <p className="experience-period">{t(`credential.${item.id}.date`)}</p>
      {item.url ? <a href={item.url} className="credential-link" target="_blank" rel="noreferrer" aria-label={`${t("credential.view")}: ${t(`credential.${item.id}.title`)}`}>
        {t("credential.view")}<ExternalLink size={15} aria-hidden="true" />
      </a> : <span className="credential-link credential-link--disabled" role="note" aria-label={t("credential.unavailable")}>{t("credential.view")}<ExternalLink size={15} aria-hidden="true" /></span>}
    </article>)}</div>
      <button className="credential-arrow" type="button" onClick={() => scroll(1)} disabled={edges.end} aria-label={t("credential.next")} aria-controls="credential-rail"><ArrowRight size={19} aria-hidden="true" /></button>
    </div>
  </>;
}
