import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStudies } from "@/data/case-studies";
import { ProjectMetadata } from "./ProjectMetadata";

describe("project metadata strip", () => {
  it("shows context, role, status and stack, in that order", () => {
    render(<LanguageProvider><ProjectMetadata project={caseStudies.find(p => p.id === "gamevision")!} /></LanguageProvider>);
    expect(screen.getAllByRole("term").map(d => d.textContent)).toEqual(["Context", "My role", "Status", "Stack"]);
    expect(screen.getAllByRole("definition").map(d => d.textContent)).toEqual([
      "Android app · Master’s project (2026), now a personal project",
      "Solo design and development",
      "Evolving",
      "Kotlin, Jetpack Compose, RAWG, Firebase, Room, Hilt, Cloudflare Workers",
    ]);
  });

  it("always has four cells", () => {
    for (const project of caseStudies) {
      const { container, unmount } = render(<LanguageProvider><ProjectMetadata project={project} /></LanguageProvider>);
      expect(container.querySelector(".project-metadata")).toHaveAttribute("data-count", "4");
      unmount();
    }
  });
});
