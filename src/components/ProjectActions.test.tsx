import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStudies } from "@/data/case-studies";
import { ProjectActions } from "./ProjectActions";

describe("project actions", () => {
  it("offers both real destinations when a project provides them", () => {
    render(<LanguageProvider><ProjectActions project={{ ...caseStudies[0], demoUrl: "https://example.com/demo" }} /></LanguageProvider>);
    expect(screen.getByRole("link", { name: /View demo/ })).toHaveAttribute("href", "https://example.com/demo");
    expect(screen.getByRole("link", { name: /View repository/ })).toHaveAttribute("href", caseStudies[0].githubUrl);
    expect(screen.getByRole("link", { name: "About the project" })).toHaveAttribute("href", "#case-story-title");
  });

  it("does not advertise a private repository or a missing demo", () => {
    render(<LanguageProvider><ProjectActions project={{ ...caseStudies[0], privateRepository: true }} /></LanguageProvider>);
    expect(screen.queryByRole("link", { name: /repository|demo/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ask about this project" }).getAttribute("href")).toMatch(/^mailto:/);
  });
});
