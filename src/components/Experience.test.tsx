import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Experience } from "./Experience";

describe("experience navigation", () => {
  it("opens one category at a time and shows the warehouse role in logistics", () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);
    const development = screen.getByRole("button", { name: /development/i });
    const logistics = screen.getByRole("button", { name: /logistics/i });
    expect(development).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(development);
    expect(development).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("MAS Ingeniería")).toBeVisible();
    fireEvent.click(logistics);
    expect(development).toHaveAttribute("aria-expanded", "false");
    expect(logistics).toHaveAttribute("aria-expanded", "true");
    expect(screen.queryByText("MAS Ingeniería")).not.toBeInTheDocument();
    expect(screen.getByText("Hilton Foods")).toBeVisible();
    expect(screen.getByRole("heading", { name: "Warehouse worker" })).toBeVisible();
    fireEvent.click(logistics);
    expect(logistics).toHaveAttribute("aria-expanded", "false");
  });

  it("switches to the complete chronological list without duplicate entries and keeps focus", () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);
    const toggle = screen.getByRole("button", { name: "View full experience" });
    toggle.focus();
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Back to categories" })).toHaveFocus();
    const list = screen.getByRole("list", { name: "Full experience" });
    expect(within(list).getAllByRole("article")).toHaveLength(7);
    expect(within(list).getAllByText("Creators Co.")).toHaveLength(1);
    expect(within(list).getByText("Hilton Foods")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Back to categories" }));
    expect(screen.getByRole("button", { name: "View full experience" })).toHaveFocus();
    expect(screen.getByRole("button", { name: /development/i })).toBeVisible();
  });
});
