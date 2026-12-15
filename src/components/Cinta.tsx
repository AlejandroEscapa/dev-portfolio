const MIN_SLOTS = 8;

type Variant = "fast" | "slow-reverse" | "slow";
/** Una pieza del teletipo: nombre (proyecto o empresa) y qué es. */
export type TickerItem = [name: string, label: string];

export function Cinta({ words, variant = "fast", className = "" }: { words: (string | TickerItem)[]; variant?: Variant; className?: string }) {
  // Solo ciclos completos de palabras: así la unión entre las dos copias no corta la secuencia.
  const slots = Math.ceil(MIN_SLOTS / words.length) * words.length;
  const run = Array.from({ length: slots }, (_, i) => words[i % words.length]);
  return (
    <div className={`cinta ${variant} ${className}`.trim()} aria-hidden="true">
      <div className="run">
        {[0, 1].flatMap(copy => run.map((word, i) => <span key={`${copy}-${i}`}>
          {typeof word === "string" ? word : <><b>{word[0]}</b> {word[1]}</>}
        </span>))}
      </div>
    </div>
  );
}

/**
 * La única cinta de la web, antes de Mi stack: dos cintas de papel que se cruzan con una inclinación suave y en
 * sentidos opuestos. Arriba, el stack en gótica; abajo, un teletipo mono con proyectos y experiencia.
 */
export function CintaCruzada({ words, ticker }: { words: string[]; ticker: TickerItem[] }) {
  return (
    <div className="cinta-cross" aria-hidden="true">
      <Cinta words={words} variant="slow" />
      <Cinta words={ticker} variant="slow-reverse" className="ticker" />
    </div>
  );
}
