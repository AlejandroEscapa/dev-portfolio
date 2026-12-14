import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import ProjectsArchive from "./ProjectsArchive";
import { caseStudies } from "@/data/case-studies";
import ProjectCase from "./ProjectCase";
import NotFound from "./NotFound";

const renderRoute = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <LanguageProvider>
      <Routes>
        <Route path="/projects" element={<ProjectsArchive />} />
        <Route path="/projects/:id" element={<ProjectCase />} />
        <Route path="/es/projects" element={<ProjectsArchive />} />
        <Route path="/es/projects/:id" element={<ProjectCase />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </LanguageProvider>
  </MemoryRouter>,
);

describe("project routes", () => {
  it("opens a project by stable ID", () => {
    renderRoute("/projects/gamevision");
    expect(screen.getByRole("heading", { name: "GameVision" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View repository/i })).toHaveAttribute("href", "https://github.com/AlejandroEscapa/GameVisionTFM");
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/projects/gamevision-search.webp");
  });

  it("keeps a sparse case sparse when verified detail is unavailable", () => {
    renderRoute("/projects/casahumedo");
    expect(screen.getByRole("heading", { name: "Casa Húmedo" })).toBeInTheDocument();
    expect(screen.queryByText(/README/i)).not.toBeInTheDocument();
  });

  it("shows NotFound for an unknown project ID", () => {
    renderRoute("/projects/not-a-project");
    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
  });

  it("includes the agent harness in the archive", () => {
    renderRoute("/projects");
    expect(screen.getByRole("link", { name: /Agent Harness/i })).toHaveAttribute("href", "/projects/agent-harness");
  });

  it("offers contact without a filler repository button for private projects", () => {
    renderRoute("/projects/sync-app");
    expect(screen.queryByRole("button", { name: /repository unavailable/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ask about this project" }).getAttribute("href")).toMatch(/^mailto:/);
  });

  it("navigates GameVision from its best capture to the logo, which closes the gallery", () => {
    renderRoute("/projects/gamevision");
    const previous = screen.getByRole("button", { name: "Previous image or video" });
    const next = screen.getByRole("button", { name: "Next image or video" });
    expect(screen.getAllByRole("button", { name: /Go to slide/i })).toHaveLength(4);
    expect(previous).toBeDisabled();
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/projects/gamevision-search.webp");
    for (const name of ["detail", "news", "logo"]) {
      fireEvent.click(next);
      expect(screen.getByRole("img")).toHaveAttribute("src", `/images/projects/gamevision-${name}.webp`);
      expect(previous).toBeEnabled();
    }
    expect(next).toBeDisabled();
    fireEvent.click(previous);
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/projects/gamevision-news.webp");
  });

  it("jumps the gallery to the capture of a capability in «What I built»", () => {
    renderRoute("/projects/gamevision");
    fireEvent.click(screen.getByRole("button", { name: /^See it in the gallery: Friends and news/ }));
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/projects/gamevision-news.webp");
    expect(screen.getByRole("button", { name: "Go to slide 3" })).toHaveAttribute("aria-current", "true");
  });

  it("starts MatchVision with a screen and leaves its logo for the end", () => {
    renderRoute("/projects/matchvision");
    expect(screen.getAllByRole("button", { name: /Go to slide/i })).toHaveLength(5);
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/projects/matchvision-home.webp");
    const next = screen.getByRole("button", { name: "Next image or video" });
    for (const name of ["news", "profile", "settings", "logo"]) {
      fireEvent.click(next);
      expect(screen.getByRole("img")).toHaveAttribute("src", `/images/projects/matchvision-${name}.webp`);
    }
    expect(next).toBeDisabled();
  });

  it("shows the six Sync demo captures and then its logo", () => {
    renderRoute("/projects/sync-app");
    expect(screen.getAllByRole("button", { name: /Go to slide/i })).toHaveLength(7);
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/projects/sync-panel1.webp");
    const next = screen.getByRole("button", { name: "Next image or video" });
    for (const name of ["panel2.webp", "metricas1.webp", "metricas2.webp", "analisis1-png.webp", "patrones.webp", "logo.png"]) {
      fireEvent.click(next);
      expect(screen.getByRole("img")).toHaveAttribute("src", `/images/projects/sync-${name}`);
    }
    expect(next).toBeDisabled();
  });

  it("lists all seven projects", () => {
    renderRoute("/projects");
    expect(screen.getAllByRole("link").filter((link) => (link as HTMLAnchorElement).pathname.startsWith("/projects/"))).toHaveLength(7);
  });
  it("groups all projects by their original categories", () => {
    renderRoute("/projects");
    expect(screen.getByRole("heading", { name: /Mobile development/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Personal projects/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /AI ecosystem/ })).toBeInTheDocument();
    expect(screen.getAllByRole("link").filter(link => (link as HTMLAnchorElement).pathname.startsWith("/projects/"))).toHaveLength(7);
  });

  it("lists the masters first, then Sync, web, and AI, and never previews a logo", () => {
    renderRoute("/projects");
    const ids = screen.getAllByRole("link").map(link => (link as HTMLAnchorElement).pathname.replace("/projects/", "")).filter(id => caseStudies.some(project => project.id === id));
    expect(ids).toEqual(["gamevision", "matchvision", "sync-app", "bd-peliculas", "casahumedo", "copiloto-cerebro", "agent-harness"]);
    expect(caseStudies.every(project => project.media?.type !== "image" || project.media.role !== "logo")).toBe(true);
  });

  it("shows the conceptual flow illustration on the Copilot detail", () => {
    renderRoute("/projects/copiloto-cerebro");
    expect(screen.getByRole("img")).toHaveAttribute("src", "/images/projects/copiloto-flujo.svg");
    expect(screen.queryByText(/No public preview/i)).not.toBeInTheDocument();
  });
});
