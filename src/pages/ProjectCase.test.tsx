import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { translations } from "@/i18n/translations";
import ProjectCase from "./ProjectCase";

describe("project case context", () => {
  it.each(["en", "es"] as const)("shows the concept reservation note on Casa in %s", lang => {
    localStorage.setItem("portfolio-lang", lang);
    render(<LanguageProvider><MemoryRouter initialEntries={["/projects/casahumedo"]}>
      <Routes><Route path="/projects/:id" element={<ProjectCase />} /></Routes>
    </MemoryRouter></LanguageProvider>);
    for (const note of screen.getAllByText(translations[lang]["case.casahumedo.demo_note"])) expect(note).toBeInTheDocument();
  });
});
