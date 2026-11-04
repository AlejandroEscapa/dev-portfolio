import { render, screen } from "@testing-library/react";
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
    expect(container.querySelector("#trayectoria")).toBeInTheDocument();
  });

  it("includes the public name and the approved three-year hospitality mention", () => {
    render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    expect(screen.getAllByText(/Alejandro Olivares Escapa/).length).toBeGreaterThan(0);
    expect(screen.getByText(/three years working in hospitality while funding my education/)).toBeInTheDocument();
  });
});
