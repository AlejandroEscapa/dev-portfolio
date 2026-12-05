const MIN_SLOTS = 8;

export function Cinta({ words, variant = "fast" }: { words: string[]; variant?: "fast" | "slow-reverse" | "slow" }) {
  // Solo ciclos completos de palabras: así la unión entre las dos copias no corta la secuencia.
  const slots = Math.ceil(MIN_SLOTS / words.length) * words.length;
  const run = Array.from({ length: slots }, (_, i) => words[i % words.length]);
  return (
    <div className={`cinta ${variant}`} aria-hidden="true">
      <div className="run">
        {[0, 1].flatMap(copy => run.map((word, i) => <span key={`${copy}-${i}`}>{word}</span>))}
      </div>
    </div>
  );
}
