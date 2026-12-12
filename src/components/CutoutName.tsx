import type { CSSProperties } from "react";
import { heroNameWords } from "@/data/hero-name";

/** Nombre del hero en letras de recorte. Los lectores de pantalla oyen el nombre; las letras sueltas van ocultas. */
export function CutoutName() {
  const lines = [heroNameWords.slice(0, 1), heroNameWords.slice(1)];
  return (
    <h1 className="hero-name">
      <span className="sr-only">Alejandro Olivares Escapa</span>
      <span className="cutout" aria-hidden="true">
        {lines.map((words, li) => (
          <span className="cutout-line" key={li}>
            {words.map((word, wi) => (
              <span className="cutout-word" key={wi}>
                {word.map((l, i) => (
                  <span key={i} className="cutout-letter" data-font={l.font} style={{
                    "--paper": l.paper, "--ink": l.ink, "--size": `${l.size}em`, "--rotate": `${l.rotate}deg`,
                    "--dy": `${l.dy}em`, "--scale": l.scale, "--cut": `polygon(${l.cut})`,
                  } as CSSProperties}><i>{l.ch}</i></span>
                ))}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
