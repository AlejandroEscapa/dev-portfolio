import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Experience } from "./Experience";

describe("experience", () => {
  it("starts both chapters open and toggles each independently", () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);
    const development = screen.getByRole("button", { name: "Software development" });
    const previous = screen.getByRole("button", { name: "Before software" });
    expect(development).toHaveAttribute("aria-expanded", "true");
    expect(previous).toHaveAttribute("aria-expanded", "true");
    expect(within(screen.getByRole("list", { name: "Software development" })).getAllByRole("article")).toHaveLength(3);
    expect(within(screen.getByRole("list", { name: "Before software" })).getAllByRole("article")).toHaveLength(4);
    fireEvent.click(previous);
    expect(previous).toHaveAttribute("aria-expanded", "false");
    expect(development).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(previous);
    fireEvent.click(development);
    expect(previous).toHaveAttribute("aria-expanded", "true");
    expect(development).toHaveAttribute("aria-expanded", "false");
  });
  it("shows no skill badges for previous roles", () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);
    for (const article of within(screen.getByRole("list", { name: "Before software" })).getAllByRole("article")) expect(within(article).queryByRole("list")).toBeNull();
  });
  it("moves focus between chapter buttons with arrow keys", () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);
    const development = screen.getByRole("button", { name: "Software development" });
    const previous = screen.getByRole("button", { name: "Before software" });
    development.focus();
    fireEvent.keyDown(development, { key: "ArrowDown" });
    expect(previous).toHaveFocus();
    fireEvent.keyDown(previous, { key: "Home" });
    expect(development).toHaveFocus();
  });
});
