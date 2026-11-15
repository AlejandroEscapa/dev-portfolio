import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Experience } from "./Experience";

describe("experience", () => {
  it("opens development initially and switches to the complete earlier experience", () => {
    render(<LanguageProvider><Experience /></LanguageProvider>);
    const development = screen.getByRole("button", { name: "Software development" });
    const previous = screen.getByRole("button", { name: "Earlier experience" });
    expect(development).toHaveAttribute("aria-expanded", "true");
    expect(within(screen.getByRole("list", { name: "Software development" })).getAllByRole("article")).toHaveLength(3);
    expect(previous).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(previous);
    expect(development).toHaveAttribute("aria-expanded", "false");
    expect(previous).toHaveAttribute("aria-expanded", "true");
    expect(within(screen.getByRole("list", { name: "Earlier experience" })).getAllByRole("article")).toHaveLength(4);
    expect(screen.getByText("Hilton Foods")).toBeVisible();
  });
});
