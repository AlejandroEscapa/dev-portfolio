import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import ProjectsArchive from "./ProjectsArchive";
import ProjectCase from "./ProjectCase";
import NotFound from "./NotFound";

const renderRoute = (path: string) => render(
  <LanguageProvider>
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/projects" element={<ProjectsArchive />} />
        <Route path="/projects/:id" element={<ProjectCase />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MemoryRouter>
  </LanguageProvider>,
);

describe("project routes", () => {
  it("opens a project by stable ID", () => {
    renderRoute("/projects/gamevision");
    expect(screen.getByRole("heading", { name: "GameVision" })).toBeInTheDocument();
    expect(screen.getByText(/public README describes RAWG-powered game search/i)).toBeInTheDocument();
  });

  it("keeps a sparse case sparse when verified detail is unavailable", () => {
    renderRoute("/projects/casahumedo");
    expect(screen.getByRole("heading", { name: "Casa Húmedo (Concept)" })).toBeInTheDocument();
    expect(screen.queryByText(/README/i)).not.toBeInTheDocument();
  });

  it("shows NotFound for an unknown project ID", () => {
    renderRoute("/projects/not-a-project");
    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
  });

  it("lists exactly the approved five projects", () => {
    renderRoute("/projects");
    expect(screen.getAllByRole("link").filter((link) => (link as HTMLAnchorElement).pathname.startsWith("/projects/"))).toHaveLength(5);
  });
});
