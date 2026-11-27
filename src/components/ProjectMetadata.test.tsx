import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStudies } from "@/data/case-studies";
import { ProjectMetadata } from "./ProjectMetadata";

describe("project metadata", () => {
  it("omits architecture and integrations when facts are absent", () => {
    render(<LanguageProvider><ProjectMetadata project={{ ...caseStudies[0], technical: undefined }} /></LanguageProvider>);
    expect(screen.getByText("Platform")).toBeInTheDocument();
    expect(screen.getByText("Academic project")).toBeInTheDocument();
    expect(screen.queryByText("Architecture")).not.toBeInTheDocument();
    expect(screen.queryByText("Integrations")).not.toBeInTheDocument();
    expect(screen.getAllByRole("definition")).toHaveLength(2);
  });
});
