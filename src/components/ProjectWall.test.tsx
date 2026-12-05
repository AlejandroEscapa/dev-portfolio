import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { featuredCaseStudies, projectGroup } from "@/data/case-studies";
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

  it("passes projectOrigin and projectFilter as navigation state", async () => {
    let seen: unknown;
    const Probe = () => { seen = useLocation().state; return null; };
    const { container } = render(<MemoryRouter><LanguageProvider><ProjectWall projects={featuredCaseStudies} title="Sheet" origin="home" filter="iOS" /><Probe /></LanguageProvider></MemoryRouter>);
    fireEvent.click(container.querySelector("a") as HTMLAnchorElement);
    await waitFor(() => expect(seen).toEqual({ projectOrigin: "home", projectFilter: "iOS" }));
  });

  it("numbers pieces by catalogue index, not filtered index", () => {
    const filtered = featuredCaseStudies.filter(project => project.platform === "AI");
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

  it("shows the signed cell only without a platform filter, with a translated mark", () => {
    const { unmount } = renderWall(<ProjectWall projects={featuredCaseStudies} title="Sheet" origin="home" filter="all" signed />);
    expect(screen.getByText(en["projects.sheet_mark"])).toBeInTheDocument();
    expect(en["projects.sheet_mark"]).toBe("Sheet 001");
    expect(translations.es["projects.sheet_mark"]).toBe("Hoja 001");
    unmount();
    renderWall(<ProjectWall projects={featuredCaseStudies.slice(0, 2)} title="Sheet" origin="home" filter="iOS" signed />);
    expect(screen.queryByText(en["projects.sheet_note"])).not.toBeInTheDocument();
  });

  it("renders children in the header and the signed cell only when signed", () => {
    const { unmount } = renderWall(<ProjectWall projects={featuredCaseStudies} title="Sheet" origin="home" filter="all" signed><button>filter</button></ProjectWall>);
    expect(screen.getByRole("button", { name: "filter" })).toBeInTheDocument();
    expect(screen.getByText(en["projects.sheet_note"])).toBeInTheDocument();
    unmount();
    renderWall(<ProjectWall projects={featuredCaseStudies} title="Sheet" origin="home" />);
    expect(screen.queryByText(en["projects.sheet_note"])).not.toBeInTheDocument();
  });

  it("keeps the sheet note counts in line with the catalogue groups", () => {
    const size = (group: string) => featuredCaseStudies.filter(project => projectGroup(project) === group).length;
    expect([size("mobile"), size("personal"), size("ai")]).toEqual([2, 3, 2]);
    expect(en["projects.sheet_note"]).toMatch(/^Two master's apps, three personal projects and two AI systems/);
    expect(translations.es["projects.sheet_note"]).toMatch(/^Dos apps del máster, tres proyectos personales y dos sistemas de IA/);
  });
});
