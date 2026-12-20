import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { featuredCaseStudies, homeCaseStudies, isInDevelopment } from "@/data/case-studies";
import { translations } from "@/i18n/translations";
import { ProjectWall } from "./ProjectWall";

const renderWall = (ui: JSX.Element) => render(<MemoryRouter><LanguageProvider>{ui}</LanguageProvider></MemoryRouter>);
const en = translations.en;

describe("ProjectWall", () => {
  it("renders one link per project in the given order with origin state", () => {
    renderWall(<ProjectWall projects={featuredCaseStudies} title="Sheet" origin="archive" filter="all" />);
    const links = screen.getAllByRole("link");
    expect(links.map(link => link.getAttribute("href"))).toEqual(featuredCaseStudies.map(project => `/projects/${project.id}`));
  });

  it("passes projectOrigin, projectFilter and the home it came from as navigation state", async () => {
    let seen: unknown;
    const Probe = () => { seen = useLocation().state; return null; };
    const { container } = render(<MemoryRouter><LanguageProvider><ProjectWall projects={featuredCaseStudies} title="Sheet" origin="home" filter="iOS" /><Probe /></LanguageProvider></MemoryRouter>);
    fireEvent.click(container.querySelector("a") as HTMLAnchorElement);
    await waitFor(() => expect(seen).toEqual({ projectOrigin: "home", projectFilter: "iOS", projectFrom: "/" }));
  });

  it("opens the home sheet with the incident copilot and keeps archived projects for /projects only", () => {
    expect(homeCaseStudies[0].id).toBe("copiloto-cerebro");
    expect(homeCaseStudies.some(project => project.id === "casahumedo" || project.id === "bd-peliculas")).toBe(false);
    expect(featuredCaseStudies.map(project => project.id)).toEqual(expect.arrayContaining(["bd-peliculas", "casahumedo"]));
  });

  it("numbers pieces by catalogue index, not filtered index", () => {
    const filtered = featuredCaseStudies.filter(project => project.platform === "Android");
    renderWall(<ProjectWall projects={filtered} title="Sheet" origin="home" />);
    const numbers = screen.getAllByRole("link").map(link => within(link).getByText(/^Nº \d\d$/).textContent);
    expect(numbers).toEqual(filtered.map(project => `Nº ${String(featuredCaseStudies.indexOf(project) + 1).padStart(2, "0")}`));
    expect(numbers[0]).not.toBe("Nº 01");
  });

  it("renders every piece upright with the same square plate", () => {
    const { container } = renderWall(<ProjectWall projects={featuredCaseStudies} title="Sheet" origin="archive" />);
    const pieces = [...container.querySelectorAll("a.piece")];
    expect(pieces).toHaveLength(featuredCaseStudies.length);
    pieces.forEach((piece, index) => {
      const { platform } = featuredCaseStudies[index];
      expect(piece).not.toHaveAttribute("style");
      expect(piece.querySelectorAll(".piece-plate")).toHaveLength(1);
      expect(piece.querySelector(".piece-top")).toHaveTextContent(platform === "AI" ? en["case.platform.ai"] : platform);
    });
  });

  it("shows the project count in the header", () => {
    renderWall(<ProjectWall projects={featuredCaseStudies} title="Sheet" origin="archive" />);
    expect(screen.getByText(`7 ${en["projects.count_other"]}`)).toBeInTheDocument();
  });

  it("uses the singular count label when there is one project", () => {
    renderWall(<ProjectWall projects={featuredCaseStudies.slice(0, 1)} title="Sheet" origin="archive" />);
    expect(screen.getByText(`1 ${en["projects.count_one"]}`)).toBeInTheDocument();
  });

  it("shows each summary and up to three technologies (two when in development) separated by a middle dot", () => {
    const { container } = renderWall(<ProjectWall projects={featuredCaseStudies} title="Sheet" origin="archive" />);
    const pieces = [...container.querySelectorAll("a.piece")];
    pieces.forEach((piece, index) => {
      const project = featuredCaseStudies[index];
      expect(piece.querySelector(".piece-summary")).toHaveTextContent(en[project.summaryKey]);
      expect(piece.querySelector(".piece-meta")?.textContent).toMatch(new RegExp(`^${project.technologies.slice(0, isInDevelopment(project) ? 2 : 3).join(" · ")}`));
      if (isInDevelopment(project)) expect(piece.querySelector(".piece-tech")?.textContent).toBe(project.technologies.slice(0, 2).join(" · "));
    });
  });

  it("closes the home sheet with an archive cell that counts the projects and fills the last row", () => {
    const { container, unmount } = renderWall(<ProjectWall projects={featuredCaseStudies} title="Sheet" origin="home" filter="all" archive />);
    const cell = screen.getByRole("link", { name: new RegExp(en["projects.archive_title"].replace("{count}", "7")) });
    expect(cell).toHaveAttribute("href", "/projects");
    expect(cell).toHaveStyle({ "--span-3": "2", "--span-2": "1" });
    expect(container.querySelector(".piece-archive-signature")).toHaveAttribute("aria-hidden", "true");
    expect(translations.es["projects.archive_title"]).toContain("{count}");
    unmount();
    // La portada enseña menos piezas que el archivo: la celda cuenta el catálogo entero y cierra la fila.
    renderWall(<ProjectWall projects={featuredCaseStudies.slice(0, 5)} title="Sheet" origin="home" filter="all" archive />);
    expect(screen.getByRole("link", { name: new RegExp(en["projects.archive_title"].replace("{count}", "7")) })).toHaveAttribute("href", "/projects");
    expect(document.querySelector(".piece-archive")).toHaveStyle({ "--span-3": "1", "--span-2": "1" });
  });

  it("omits the wall title when none is given: the home section's h2 already names it", () => {
    const { container } = renderWall(<ProjectWall projects={featuredCaseStudies} origin="home" filter="all" archive />);
    expect(container.querySelector(".wall-title")).toBeNull();
    expect(container.querySelector(".wall-head .label")).toHaveTextContent(`7 ${en["projects.count_other"]}`);
  });

  it("hides the archive cell under a platform filter and outside the home", () => {
    const { container, unmount } = renderWall(<ProjectWall projects={featuredCaseStudies.slice(0, 2)} title="Sheet" origin="home" filter="iOS" archive />);
    expect(container.querySelector(".piece-archive")).toBeNull();
    unmount();
    const again = renderWall(<ProjectWall projects={featuredCaseStudies} title="Sheet" origin="archive" />);
    expect(again.container.querySelector(".piece-archive")).toBeNull();
  });
});
