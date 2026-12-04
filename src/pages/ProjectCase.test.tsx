import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { translations } from "@/i18n/translations";
import { featuredCaseStudies } from "@/data/case-studies";
import ProjectCase from "./ProjectCase";

const renderCase = (id: string, lang: "en" | "es" = "en") => {
  localStorage.setItem("portfolio-lang", lang);
  return render(<LanguageProvider><MemoryRouter initialEntries={[`/projects/${id}`]}>
    <Routes><Route path="/projects/:id" element={<ProjectCase />} /></Routes>
  </MemoryRouter></LanguageProvider>);
};

describe("project case context", () => {
  it.each(["en", "es"] as const)("shows the concept reservation note on Casa in %s", lang => {
    localStorage.setItem("portfolio-lang", lang);
    render(<LanguageProvider><MemoryRouter initialEntries={["/projects/casahumedo"]}>
      <Routes><Route path="/projects/:id" element={<ProjectCase />} /></Routes>
    </MemoryRouter></LanguageProvider>);
    for (const note of screen.getAllByText(translations[lang]["case.casahumedo.demo_note"])) expect(note).toBeInTheDocument();
  });

  it("shows the catalogue number of the project", () => {
    renderCase(featuredCaseStudies[1].id);
    expect(screen.getByText("Nº 02")).toBeInTheDocument();
  });

  it("links to the next project in catalogue order", () => {
    renderCase(featuredCaseStudies[0].id);
    const link = screen.getByRole("link", { name: new RegExp(translations.en["case.next"]) });
    expect(link).toHaveAttribute("href", `/projects/${featuredCaseStudies[1].id}`);
  });

  it("wraps the next link from the last project to the first", () => {
    renderCase(featuredCaseStudies[featuredCaseStudies.length - 1].id, "es");
    const link = screen.getByRole("link", { name: new RegExp(translations.es["case.next"]) });
    expect(link.getAttribute("href")).toMatch(new RegExp(`/projects/${featuredCaseStudies[0].id}$`));
  });

  it("renders the site footer instead of the old case footer", () => {
    renderCase(featuredCaseStudies[0].id);
    expect(screen.getByRole("navigation", { name: translations.en["footer.links"] })).toBeInTheDocument();
  });
});
