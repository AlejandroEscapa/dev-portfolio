import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { translations } from "@/i18n/translations";
import { Experience } from "./Experience";

const t = (key: string) => translations.en[key];
const setup = () => render(<LanguageProvider><Experience /></LanguageProvider>);

describe("experience", () => {
  it("shows the heading without an intro", () => {
    setup();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(t("story.heading"));
    expect(screen.queryByText(t("experience.intro"))).toBeNull();
  });
  it("has two column headings in order", () => {
    setup();
    const h3 = screen.getAllByRole("heading", { level: 3 });
    expect(h3.map(h => h.textContent)).toEqual([t("experience.development"), t("experience.previous")]);
  });
  it("splits jobs into two ordered lists", () => {
    const { container } = setup();
    const [dev, prev] = Array.from(container.querySelectorAll("ol"));
    const orgs = (ol: Element) => Array.from(ol.querySelectorAll("h4")).map(h => h.firstChild?.textContent);
    expect(orgs(dev)).toEqual(["Creators Co.", "MAS Ingeniería", "Leasba"]);
    expect(orgs(prev)).toEqual(["Udon Asian Food", "Pez Tomillo SL", "Alsea", "Hilton Foods"]);
  });
  it("marks the current job with a now badge", () => {
    const { container } = setup();
    const h4 = container.querySelector("ol h4") as HTMLElement;
    expect(h4).toHaveTextContent("Creators Co.");
    expect(h4.querySelector(".now")).toHaveTextContent(t("experience.now"));
    expect(container.querySelectorAll(".now")).toHaveLength(1);
  });
  it("has no buttons or hidden content", () => {
    const { container } = setup();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(container.querySelector("[hidden]")).toBeNull();
  });
  it("lists development technologies lowercased and joined", () => {
    const { container } = setup();
    const [dev, prev] = Array.from(container.querySelectorAll("ol"));
    const first = within(dev as HTMLElement).getAllByRole("listitem")[0];
    expect(first).toHaveTextContent("php · laravel · android · sql server · mysql");
    expect(prev.querySelectorAll(".t")).toHaveLength(0);
  });
});
