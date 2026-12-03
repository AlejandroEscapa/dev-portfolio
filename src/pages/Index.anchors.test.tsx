import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import Index from "./Index";

describe("home page navigation", () => {
  it("provides a keyboard skip link to the focusable main region", () => {
    const { container } = render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Skip to main content" })).toHaveAttribute("href", "#main");
    expect(container.querySelector("main#main")).toHaveAttribute("tabindex", "-1");
  });

  it("links each navigation item to a visible section or stable project route", () => {
    const { container } = render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    expect(container.querySelector("#projects")).toBeInTheDocument();
    expect(container.querySelector("#stack")).toBeInTheDocument();
    expect(container.querySelector("#experience")).toBeInTheDocument();
    expect(container.querySelector("#contact")).toBeInTheDocument();
    expect(container.querySelector('a[href="/projects"]')).toBeInTheDocument();
    expect(container.querySelector("#hero")).toBeInTheDocument();
  });

  it("filters homepage projects by platform", () => {
    render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Android" }));
    expect(screen.getByRole("button", { name: "Android" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: /GameVision/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Sync/i })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /MatchVision/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByRole("link", { name: /MatchVision/i })).toBeInTheDocument();
  });

  it("renders the signature hero without the secondary role", () => {
    const { container } = render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    const hero = container.querySelector("section.hero")!;
    expect(hero.querySelector("svg.hero-signature")).toBeInTheDocument();
    expect(hero.querySelector(".hero-role-secondary")).toBeNull();
    expect(hero).not.toHaveTextContent("Systems, integrations & applied AI");
    const portrait = hero.querySelector("img.hero-portrait")!;
    expect(portrait.getAttribute("srcset")).toContain("/images/alejandro-hero-cut-1280.webp 1254w");
    expect(portrait.closest(".hero-cutout")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 1, name: "Alejandro Olivares Escapa" })).toBeInTheDocument();
  });

  it("includes the public name and previous experience", () => {
    render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    expect(screen.getAllByText(/Alejandro Olivares Escapa/).length).toBeGreaterThan(0);
    expect(screen.getByRole("list", { name: "Before software" })).toBeInTheDocument();
  });
});
