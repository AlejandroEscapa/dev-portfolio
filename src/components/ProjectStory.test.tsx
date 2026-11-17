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
