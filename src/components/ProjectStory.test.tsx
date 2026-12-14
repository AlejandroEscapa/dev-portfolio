import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStoryTranslations } from "@/i18n/case-story-translations";
import { caseStudies } from "@/data/case-studies";
import { ProjectStory } from "./ProjectStory";

describe("project story", () => {
  it("renders only the entries provided by the project", () => {
    const project = { ...caseStudies[0], story: { features: ["feature2"], details: ["detail1"] } };
    render(<LanguageProvider><ProjectStory project={project} /></LanguageProvider>);
    expect(screen.getByRole("heading", { name: caseStoryTranslations.en["case.study.gamevision.feature2.title"] })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: caseStoryTranslations.en["case.study.gamevision.feature1.title"] })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Data and architecture" })).toBeInTheDocument();
  });

  it("omits empty groups", () => {
    const project = { ...caseStudies[0], story: { features: [], details: ["detail1"] } };
    render(<LanguageProvider><ProjectStory project={project} /></LanguageProvider>);
    expect(screen.queryByRole("heading", { name: "What it does" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "How it works" })).toBeInTheDocument();
  });
});

  it("numbers the steps only when the story is ordered and has several details", () => {
    const base = { ...caseStudies[0], story: { features: [], details: ["detail1", "detail2"] } };
    const { container, rerender } = render(<LanguageProvider><ProjectStory project={base} /></LanguageProvider>);
    expect(container.querySelectorAll(".case-story-step-number")).toHaveLength(0);
    rerender(<LanguageProvider><ProjectStory project={{ ...base, story: { ...base.story, ordered: true } }} /></LanguageProvider>);
    const numbers = container.querySelectorAll(".case-story-step-number");
    expect(Array.from(numbers).map(n => n.textContent)).toEqual(["01", "02"]);
    expect(numbers[0]).toHaveAttribute("aria-hidden", "true");
    rerender(<LanguageProvider><ProjectStory project={{ ...base, story: { features: [], details: ["detail1"], ordered: true } }} /></LanguageProvider>);
    expect(container.querySelectorAll(".case-story-step-number")).toHaveLength(0);
  });

  it("omits a detail title that repeats the group label", () => {
    const project = caseStudies.find(p => p.id === "copiloto-cerebro")!;
    render(<LanguageProvider><ProjectStory project={project} /></LanguageProvider>);
    expect(screen.getAllByRole("heading", { name: "How it works" })).toHaveLength(1);
  });

  it("renders only the groups it has; the facts live in the page strip, not in the story", () => {
    const base = caseStudies[0];
    for (const [story, panels, features] of [[{ features: [], details: ["detail1"] }, 1, 0], [{ features: ["feature1"], details: [] }, 0, 1]] as const) {
      const { container, unmount } = render(<LanguageProvider><ProjectStory project={{ ...base, story: { ...story, features: [...story.features], details: [...story.details] } }} /></LanguageProvider>);
      expect(container.querySelectorAll(".case-story-panel")).toHaveLength(panels);
      expect(container.querySelectorAll(".case-story-features")).toHaveLength(features);
      expect(container.querySelector(".case-story-columns")).toBeNull();
      expect(container.querySelector(".project-metadata")).toBeNull();
      unmount();
    }
    const { container } = render(<LanguageProvider><ProjectStory project={{ ...base, story: { features: [], details: [] } }} /></LanguageProvider>);
    expect(container).toBeEmptyDOMElement();
  });

  it("does not repeat the technologies heading in Casa Húmedo", () => {
    render(<LanguageProvider><ProjectStory project={caseStudies.find(p => p.id === "casahumedo")!} /></LanguageProvider>);
    expect(screen.getAllByRole("heading", { name: "How it works" })).toHaveLength(1);
    expect(screen.queryByRole("heading", { name: "Technologies" })).toBeNull();
  });

  it("has complete story translations for every catalog entry", () => {
    for (const project of caseStudies) {
      for (const entry of [...project.story.features, ...project.story.details]) {
        for (const language of ["en", "es"] as const) {
          expect(caseStoryTranslations[language][`case.study.${project.id}.${entry}.title`]).toBeTruthy();
          expect(caseStoryTranslations[language][`case.study.${project.id}.${entry}.body`]).toBeTruthy();
        }
      }
    }
  });
