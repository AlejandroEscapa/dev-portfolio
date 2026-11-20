import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Experience } from "./Experience";

describe("experience", () => {
  it("starts both chapters open and toggles each independently", () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);
    const development = screen.getByRole("button", { name: "Based in software development" });
    const previous = screen.getByRole("button", { name: "Before software" });
    expect(development).toHaveAttribute("aria-expanded", "true");
    expect(previous).toHaveAttribute("aria-expanded", "true");
    expect(within(screen.getByRole("list", { name: "Based in software development" })).getAllByRole("article")).toHaveLength(3);
    expect(within(screen.getByRole("list", { name: "Before software" })).getAllByRole("article")).toHaveLength(4);
    fireEvent.click(previous);
    expect(previous).toHaveAttribute("aria-expanded", "false");
    expect(development).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(previous);
    fireEvent.click(development);
    expect(previous).toHaveAttribute("aria-expanded", "true");
    expect(development).toHaveAttribute("aria-expanded", "false");
  });
  it.each([["en", "Teamwork", "Warehouse"], ["es", "Trabajo en equipo", "Almacén"]])("shows translated badges for previous roles in %s", (lang, teamwork, warehouse) => {
    localStorage.setItem("portfolio-lang", lang);
    render(<LanguageProvider><Experience /></LanguageProvider>);
    const articles = screen.getAllByRole("article");
    expect(within(articles[3]).getByText(teamwork)).toBeInTheDocument();
    expect(within(articles[6]).getByText(warehouse)).toBeInTheDocument();
    localStorage.removeItem("portfolio-lang");
  });
  it("moves focus between chapter buttons with arrow keys", () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);
    const development = screen.getByRole("button", { name: "Based in software development" });
    const previous = screen.getByRole("button", { name: "Before software" });
    development.focus();
    fireEvent.keyDown(development, { key: "ArrowDown" });
    expect(previous).toHaveFocus();
    fireEvent.keyDown(previous, { key: "Home" });
    expect(development).toHaveFocus();
  });
});
