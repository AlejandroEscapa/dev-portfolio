import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Education } from "./Education";

const urls: Record<string, string> = {
  elev8: "https://aula.elev8.school/cert/1940306502CF",
  scrum: "https://www.credly.com/badges/faea52d0-ff95-4dcb-87c6-6aba4e7e51bc",
  ibm: "https://www.credly.com/badges/1965d5c5-2593-47ca-bed5-a5190bfa7667",
};

describe("education and certifications", () => {
  it("keeps one h2 for Education with Certifications as an h3 block and h4 credentials", () => {
    render(<LanguageProvider><Education /></LanguageProvider>);
    expect(screen.getAllByRole("heading", { level: 2 }).map(h => h.textContent)).toEqual(["Education"]);
    expect(screen.getByRole("heading", { level: 3, name: "Certifications" })).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 4 })).toHaveLength(4);
  });

  it("lists Tokio School before IES San Andrés", () => {
    const { container } = render(<LanguageProvider><Education /></LanguageProvider>);
    const degrees = [...container.querySelectorAll(".education-card")].map(c => c.textContent ?? "");
    expect(degrees).toHaveLength(2);
    expect(degrees[0]).toMatch(/Tokio School/);
    expect(degrees[1]).toMatch(/IES San Andrés/);
    expect(screen.queryByText(/IES Juan de la Enzina/)).not.toBeInTheDocument();
  });

  it("orders credentials elev8, big, scrum, ibm with dates and real links only", () => {
    const { container } = render(<LanguageProvider><Education /></LanguageProvider>);
    const cards = [...container.querySelectorAll(".credential-card")];
    expect(cards.map(c => c.className.match(/credential-card--(\w+)/)![1])).toEqual(["elev8", "big", "scrum", "ibm"]);
    for (const [id, href] of Object.entries(urls)) {
      const card = container.querySelector(`.credential-card--${id}`) as HTMLElement;
      const link = within(card).getByRole("link", { name: /View credential/ });
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("target", "_blank");
    }
    const dates = cards.map(c => c.querySelector(".experience-period")?.textContent);
    expect(dates).toEqual(["09/2026", "06/2026", "03/2026", "02/2026"]);
    const big = container.querySelector(".credential-card--big") as HTMLElement;
    expect(within(big).queryByRole("link")).not.toBeInTheDocument();
    expect(within(big).queryByRole("note")).toBeNull();
    expect(within(big).queryByText("View credential")).toBeNull();
  });
});
