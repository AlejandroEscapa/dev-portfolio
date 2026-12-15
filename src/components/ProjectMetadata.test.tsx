import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStudies } from "@/data/case-studies";
import { ProjectMetadata } from "./ProjectMetadata";

describe("project metadata strip", () => {
  it("orders the facts from shortest to longest and trims the stack to four", () => {
    render(<LanguageProvider><ProjectMetadata project={caseStudies.find(p => p.id === "gamevision")!} /></LanguageProvider>);
    expect(screen.getAllByRole("term").map(d => d.textContent)).toEqual(["Platform", "Year", "Status", "Origin", "My role", "Stack"]);
    expect(screen.getAllByRole("definition").map(d => d.textContent)).toEqual([
      "Android",
      "2026",
      "Evolving",
      "Thesis, now personal",
      "Solo design and development",
      "Kotlin, Jetpack Compose, RAWG, Firebase and 3 more",
    ]);
  });

  it("has six cells, or five when the year is not verified", () => {
    for (const project of caseStudies) {
      const { container, unmount } = render(<LanguageProvider><ProjectMetadata project={project} /></LanguageProvider>);
      expect(container.querySelector(".project-metadata")).toHaveAttribute("data-count", project.year ? "6" : "5");
      unmount();
    }
  });

  it("keeps the year out of the origin", () => {
    render(<LanguageProvider><ProjectMetadata project={caseStudies.find(p => p.id === "copiloto-cerebro")!} /></LanguageProvider>);
    expect(screen.queryByText("Year")).toBeNull();
    expect(screen.getByText("Professional")).toBeInTheDocument();
  });
});
