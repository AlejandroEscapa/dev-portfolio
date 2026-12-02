import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStudies } from "@/data/case-studies";
import { ProjectMetadata } from "./ProjectMetadata";

describe("project metadata", () => {
  it("lists technologies once, without repeating the architecture", () => {
    render(<LanguageProvider><ProjectMetadata project={caseStudies.find(p => p.id === "gamevision")!} /></LanguageProvider>);
    expect(screen.getAllByRole("definition").map(d => d.textContent)).toEqual(["Android app", "Academic project", "MVVM · Clean Architecture", "Kotlin, Jetpack Compose, RAWG API"]);
  });

  it("omits the architecture when it is absent", () => {
    render(<LanguageProvider><ProjectMetadata project={caseStudies.find(p => p.id === "casahumedo")!} /></LanguageProvider>);
    expect(screen.queryByText("Architecture")).not.toBeInTheDocument();
    expect(screen.getAllByRole("definition").map(d => d.textContent)).toEqual(["Web application", "Personal project", "Next.js, TypeScript, Tailwind CSS, Supabase, Framer Motion"]);
  });
});
