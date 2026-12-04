const SLOTS = 8;

export function Cinta({ words, variant = "fast" }: { words: string[]; variant?: "fast" | "slow-reverse" | "slow" }) {
  const run = Array.from({ length: SLOTS }, (_, i) => words[i % words.length]);
  return (
    <div className={`cinta ${variant}`} aria-hidden="true">
      <div className="run">
        {[0, 1].flatMap(copy => run.map((word, i) => <span key={`${copy}-${i}`}>{word}</span>))}
      </div>
    </div>
  );
}
