// scripts/bundle-budget.mjs
//
// Política del presupuesto de bundle: pura, sin sistema de ficheros ni
// logging. El CLI (scripts/check-bundle-budget.mjs) lee `dist/assets/*`, lo
// comprime y le pasa las entradas; los tests importan ESTE fichero.
//
// Línea base EGO v2: aproximadamente 63 KiB de JS y 21 KiB de CSS gzip.
// Diciembre de 2026: el bundle principal ronda 82 KiB (hero «Firma», «Cómo uso IA»,
// capítulos de proyectos y traducciones ES/EN en el mismo chunk). El techo de JS
// sube a 88 KiB; el siguiente paso para bajarlo es cargar solo el idioma activo.

/**
 * @typedef {{ pattern: string, maxGzipBytes: number }} Budget
 *   `pattern` se busca con `includes` sobre el nombre del fichero.
 * @typedef {{ path: string, gzipBytes: number }} BundleEntry
 */

/** Presupuestos por artefacto. */
export const BUDGETS = [
  { pattern: ".js", maxGzipBytes: 88 * 1024 },
  { pattern: ".css", maxGzipBytes: 30 * 1024 },
];

/**
 * Aplica los presupuestos a las entradas.
 *
 * @param {BundleEntry[]} entries
 * @param {Budget[]} budgets
 * @returns {{ failures: string[], report: string[] }}
 */
export function evaluateBudget(entries, budgets) {
  const failures = [];
  const report = [];

  for (const entry of entries) {
    const matching = budgets.filter((budget) => entry.path.includes(budget.pattern));
    const kb = (entry.gzipBytes / 1024).toFixed(1);

    if (matching.length === 0) {
      report.push(`${entry.path}: ${kb} KB gzip (sin presupuesto)`);
      continue;
    }

    for (const budget of matching) {
      const excess = entry.gzipBytes - budget.maxGzipBytes;
      if (excess > 0) {
        failures.push(
          `${entry.path} ${entry.gzipBytes}B gzip > ${budget.maxGzipBytes}B (+${excess}B)`,
        );
      }
    }

    const tightest = matching.reduce((a, b) => (a.maxGzipBytes < b.maxGzipBytes ? a : b));
    report.push(
      `${entry.path}: ${kb} KB gzip / ${(tightest.maxGzipBytes / 1024).toFixed(0)} KB ` +
        `(${Math.round((entry.gzipBytes / tightest.maxGzipBytes) * 100)}%)`,
    );
  }

  return { failures, report };
}
