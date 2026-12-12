// Nombre del hero en letras recortadas de revista (opción A de docs/maquetas/2026-12-12-hero-revista-alternativas.html,
// composición «Revista» de la ronda 2, tirada nº 5). Aprobado por el propietario el 12/12/2026. Cada letra es texto real
// en su propia fuente sobre un papel recortado con clip-path: vectorial y nítido a cualquier tamaño. Los colores son de
// esta ilustración, no del sistema: no se reutilizan fuera del nombre.
export type CutoutLetter = {
  ch: string;
  paper: string;
  ink: string;
  font: "alfa" | "archivo" | "bebas" | "rubik" | "anton" | "ultra";
  /** Tamaño de la letra respecto al papel, en em. */
  size: number;
  rotate: number;
  /** Salto vertical, en em. */
  dy: number;
  scale: number;
  /** Puntos del polígono de recorte (clip-path). */
  cut: string;
};

/** Palabras del nombre: «Alejandro» en la primera línea, «Olivares Escapa» en la segunda. */
export const heroNameWords: CutoutLetter[][] = [
  [
    { ch: "A", paper: "#FAF9F5", ink: "#111", font: "archivo", size: 0.82, rotate: 0.0, dy: 0.012, scale: 0.93, cut: "5.8% 4.2%,53.6% 1.8%,98.4% 0.9%,99.3% 45.8%,95.6% 97.6%,49.6% 98%,5.9% 95.7%,5.0% 47%" },
    { ch: "l", paper: "#F2C230", ink: "#111", font: "rubik", size: 0.9, rotate: 3.3, dy: -0.01, scale: 1.02, cut: "2.8% 3.9%,46.8% 2.1%,98.8% 0.8%,97.5% 45.4%,96.2% 97.5%,47.4% 96.7%,1.7% 97.8%,5.0% 52.8%" },
    { ch: "e", paper: "#E8622C", ink: "#111", font: "ultra", size: 0.91, rotate: -3.4, dy: -0.05, scale: 1.02, cut: "1.6% 4.4%,48.4% 2.9%,98% 1.9%,95.2% 46.8%,96.5% 97.9%,52.4% 96%,1.7% 93.3%,0.9% 48.9%" },
    { ch: "j", paper: "#FAF9F5", ink: "#111", font: "bebas", size: 0.94, rotate: 0.9, dy: 0.059, scale: 0.99, cut: "5.0% 5.3%,47.2% 2.4%,99.2% 3.9%,98.7% 46.6%,97.6% 94.3%,50.1% 96.9%,5.5% 99.6%,5.0% 50.4%" },
    { ch: "a", paper: "#2340A0", ink: "#FAF9F5", font: "ultra", size: 0.88, rotate: 3.6, dy: 0.027, scale: 0.93, cut: "0.8% 4.4%,52.4% 1.7%,96.9% 1.1%,96.6% 51.7%,99.6% 95.7%,48.9% 98.4%,2.8% 93.5%,1.2% 49.3%" },
    { ch: "N", paper: "#FAF9F5", ink: "#111", font: "anton", size: 0.74, rotate: -4.8, dy: 0.017, scale: 0.93, cut: "0.6% 2.6%,47% 3.2%,99.2% 3.1%,95.3% 46.9%,94.5% 96.6%,50.2% 98.4%,2.0% 94.3%,4.3% 46.9%" },
    { ch: "d", paper: "#111", ink: "#F2C230", font: "archivo", size: 0.86, rotate: 0.9, dy: -0.051, scale: 1.05, cut: "3.6% 4.7%,50.9% 1.7%,98.7% 4.7%,99.7% 53.4%,100% 99%,52.1% 99%,1.7% 97.1%,3.9% 55%" },
    { ch: "R", paper: "#2F7A55", ink: "#FAF9F5", font: "anton", size: 0.77, rotate: 2.9, dy: -0.012, scale: 0.92, cut: "5.4% 0.9%,52.5% 0.5%,94.7% 2.9%,95.3% 45.3%,98.7% 97.2%,52% 97.4%,2.1% 99.2%,1.3% 50.1%" },
    { ch: "O", paper: "#2340A0", ink: "#FAF9F5", font: "ultra", size: 0.75, rotate: -1.9, dy: 0.004, scale: 0.99, cut: "5.2% 4.1%,53.4% 0.1%,98.1% 7.0%,95.5% 51.3%,95.7% 95.4%,52% 96.8%,3.1% 94%,1.7% 45.7%" },
  ],
  [
    { ch: "O", paper: "#E8622C", ink: "#111", font: "bebas", size: 0.8, rotate: 2.6, dy: 0.013, scale: 1.02, cut: "1.7% 1.4%,53.7% 2.4%,96.9% 6.1%,99.5% 50.5%,94.9% 98.3%,51.6% 98.9%,4.4% 93.1%,3.3% 52.4%" },
    { ch: "L", paper: "#2340A0", ink: "#FAF9F5", font: "archivo", size: 0.78, rotate: -3.4, dy: -0.038, scale: 1.04, cut: "5.6% 5.6%,49.2% 3.4%,96.5% 3.4%,96.6% 53.7%,94.4% 97.4%,50.9% 99.9%,3.6% 100%,1.0% 51.7%" },
    { ch: "i", paper: "#F2C230", ink: "#111", font: "ultra", size: 0.92, rotate: -1.9, dy: -0.036, scale: 0.98, cut: "0.1% 6.2%,53.7% 2.5%,98.8% 1.7%,97.7% 47.1%,95.3% 99.7%,52.4% 97.2%,4.5% 97.8%,0.9% 46.2%" },
    { ch: "V", paper: "#F2A7BD", ink: "#111", font: "alfa", size: 0.84, rotate: -0.3, dy: -0.046, scale: 0.92, cut: "5.3% 2.8%,51.2% 3.8%,94.2% 3.5%,99.8% 54.6%,98% 98.1%,48.2% 99.7%,5.9% 98.6%,4.5% 50.4%" },
    { ch: "a", paper: "#E8622C", ink: "#111", font: "bebas", size: 0.93, rotate: 3.5, dy: -0.045, scale: 0.96, cut: "3.4% 3.8%,51.5% 3.2%,96% 5.7%,97.4% 52%,95.3% 99.8%,46% 99.5%,2.1% 96.6%,4.9% 48.5%" },
    { ch: "r", paper: "#F2C230", ink: "#111", font: "anton", size: 0.84, rotate: -1.0, dy: 0.059, scale: 0.97, cut: "3.9% 2.9%,53% 2.6%,95.1% 0.0%,95.8% 52.7%,99.9% 98.2%,48.1% 96.6%,0.8% 99%,5.0% 47.1%" },
    { ch: "E", paper: "#FAF9F5", ink: "#111", font: "archivo", size: 0.78, rotate: 0.1, dy: 0.007, scale: 0.93, cut: "3.0% 6.5%,46.3% 3.1%,97.5% 6.4%,99.9% 52.3%,98.2% 94.1%,51.3% 96.1%,3.9% 99.4%,1.2% 50.3%" },
    { ch: "s", paper: "#F2A7BD", ink: "#111", font: "ultra", size: 0.86, rotate: 4.4, dy: 0.02, scale: 0.91, cut: "1.1% 5.9%,46.9% 1.3%,94.9% 3.2%,96.1% 50.6%,98.3% 96.3%,47.6% 99.2%,2.9% 99.6%,1.0% 48.6%" },
  ],
  [
    { ch: "E", paper: "#E8622C", ink: "#111", font: "archivo", size: 0.79, rotate: 2.8, dy: -0.028, scale: 0.95, cut: "0.3% 3.9%,49.9% 2.3%,96.2% 1.8%,95.9% 47.4%,94.4% 95.2%,53.3% 96.8%,3.1% 93.1%,0.1% 53.9%" },
    { ch: "s", paper: "#F2C230", ink: "#111", font: "rubik", size: 0.93, rotate: 0.6, dy: -0.058, scale: 0.95, cut: "3.7% 0.2%,53.5% 2.4%,99.1% 6.0%,97.9% 49.5%,99.4% 93.6%,47.8% 99%,2.2% 97.6%,3.9% 54.7%" },
    { ch: "c", paper: "#F2A7BD", ink: "#111", font: "anton", size: 0.88, rotate: 0.2, dy: 0.027, scale: 0.96, cut: "2.2% 2.8%,49.3% 0.8%,99.8% 3.2%,98% 51.2%,98.2% 94.1%,47% 96.7%,1.9% 99.5%,4.2% 47.3%" },
    { ch: "a", paper: "#2F7A55", ink: "#FAF9F5", font: "ultra", size: 0.87, rotate: 1.6, dy: 0.016, scale: 0.94, cut: "3.4% 5.2%,49.9% 1.4%,98.3% 2.9%,96.6% 53.2%,95.9% 98%,51.5% 98.2%,1.6% 95%,2.6% 46.2%" },
    { ch: "p", paper: "#111", ink: "#F2C230", font: "archivo", size: 0.91, rotate: 4.9, dy: -0.015, scale: 1.05, cut: "4.3% 5.6%,51.6% 3.8%,99.4% 0.6%,98.8% 46.7%,97.6% 96.6%,50.1% 99.4%,2.4% 99.2%,4.1% 46.9%" },
    { ch: "a", paper: "#E8622C", ink: "#111", font: "anton", size: 0.89, rotate: -2.0, dy: 0.057, scale: 0.92, cut: "2.5% 3.0%,47% 3.4%,95.5% 3.8%,99.8% 47.9%,94.1% 94.4%,48.1% 99.2%,4.9% 96.1%,1.2% 54.7%" },
  ],
];
