import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { translations } from "@/i18n/translations";
import { Experience } from "./Experience";

const t = (key: string) => translations.en[key];
const setup = () => render(<LanguageProvider><Experience /></LanguageProvider>);
const blocks = (container: HTMLElement) => Array.from(container.querySelectorAll<HTMLButtonElement>(".rec-map button"));
const block = (container: HTMLElement, name: string) => blocks(container).find(b => b.querySelector(".rec-name")?.textContent === name)!;
const detail = (container: HTMLElement) => container.querySelector("#experience-detail") as HTMLElement;

function Toggle() {
  const { toggleLang } = useLanguage();
  return <button type="button" onClick={toggleLang}>toggle</button>;
}

describe("experience", () => {
  // El cambio de idioma se guarda en localStorage; se limpia para que no arrastre a otros tests.
  afterEach(() => localStorage.clear());
  it("shows the heading without an intro", () => {
    setup();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(t("story.heading"));
    expect(screen.queryByText(t("experience.intro"))).toBeNull();
  });
  it("labels three lanes in order", () => {
    const { container } = setup();
    const lanes = Array.from(container.querySelectorAll("h3.rec-lane"));
    expect(lanes.map(h => h.textContent)).toEqual([t("experience.development"), t("experience.previous"), t("education.training")]);
  });
  it("tabs through every block from the most recent start", () => {
    const { container } = setup();
    expect(blocks(container).map(b => b.querySelector(".rec-name")?.textContent)).toEqual([
      "Creators Co.", "MAS Ingeniería", "Udon Asian Food", "Pez Tomillo SL", t("education.mobile.title"),
      "Leasba", t("education.dam.title"), "Alsea", "Hilton Foods",
    ]);
  });
  it("selects Creators by default and marks it now", () => {
    const { container } = setup();
    const pressed = blocks(container).filter(b => b.getAttribute("aria-pressed") === "true");
    expect(pressed).toEqual([block(container, "Creators Co.")]);
    const panel = detail(container);
    expect(panel).toHaveAttribute("aria-live", "polite");
    expect(panel).toHaveAttribute("aria-atomic", "true");
    expect(panel).toHaveTextContent(t("experience.creators.role"));
    expect(panel.querySelector(".now")).toHaveTextContent(t("experience.now"));
    expect(container.querySelectorAll(".now")).toHaveLength(1);
  });
  it("shows the chosen job in the detail panel", () => {
    const { container } = setup();
    fireEvent.click(block(container, "Alsea"));
    expect(block(container, "Alsea")).toHaveAttribute("aria-pressed", "true");
    expect(block(container, "Creators Co.")).toHaveAttribute("aria-pressed", "false");
    expect(detail(container)).toHaveTextContent(t("experience.alsea.period"));
    expect(detail(container)).toHaveTextContent(t("experience.alsea.role"));
  });
  it("shows title, institution and period for education without empty slots", () => {
    const { container } = setup();
    fireEvent.click(block(container, t("education.dam.title")));
    const panel = detail(container);
    expect(panel).toHaveTextContent(t("education.dam.institution"));
    expect(panel).toHaveTextContent(t("education.dam.period"));
    expect(panel.querySelector(".role")).toBeNull();
    expect(panel.querySelector(".t")).toBeNull();
  });
  it("lists development technologies lowercased and joined", () => {
    const { container } = setup();
    expect(detail(container)).toHaveTextContent("php · laravel · android · sql server · mysql");
  });
  it("keeps the selection across a language switch", () => {
    const { container } = render(<LanguageProvider><Experience /><Toggle /></LanguageProvider>);
    const initial = document.documentElement.lang === "es" ? "es" : "en";
    fireEvent.click(block(container, "Alsea"));
    fireEvent.click(screen.getByRole("button", { name: "toggle" }));
    const other = initial === "es" ? translations.en : translations.es;
    expect(detail(container)).toHaveTextContent(other["experience.alsea.role"]);
  });
  it("describes every block with its lane heading", () => {
    const { container } = setup();
    const lanes: Record<string, string> = { dev: t("experience.development"), before: t("experience.previous"), education: t("education.training") };
    for (const b of blocks(container)) {
      const heading = container.querySelector(`#${b.getAttribute("aria-describedby")}`);
      expect(heading?.tagName).toBe("H3");
      expect(heading).toHaveTextContent(lanes[b.dataset.lane!]);
    }
  });
  it("every block controls the detail panel and measures its months on the axis", () => {
    const { container } = setup();
    const all = blocks(container);
    expect(all).toHaveLength(9);
    for (const b of all) expect(b).toHaveAttribute("aria-controls", "experience-detail");
    // Leasba (03–05/2023): tres meses a 16 px menos los 2 px de separación, sin mínimo que lo estire.
    expect(all.find(b => b.textContent?.includes("Leasba"))!.style.height).toBe("46px");
  });
});
