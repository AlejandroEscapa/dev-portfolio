import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Tools } from "./Tools";

describe("tools gallery", () => {
  it("starts with all categories closed and opens by click or focus", () => {
    render(<LanguageProvider><Tools /></LanguageProvider>);
    const mobile = screen.getByRole("button", { name: "Mobile" });
    const web = screen.getByRole("button", { name: "Frontend" });
    expect(mobile).toHaveAttribute("aria-expanded", "false");
    expect(web).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(web);
    expect(web).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("React")).toBeVisible();
    fireEvent.focus(screen.getByRole("button", { name: "Applied AI" }));
    expect(screen.getByRole("button", { name: "Applied AI" })).toHaveAttribute("aria-expanded", "true");
    expect(within(screen.getByRole("region", { name: "Applied AI" })).getByText("Claude")).toBeVisible();
  });
  it("does not switch categories when cards move under a stationary pointer", () => {
    render(<LanguageProvider><Tools /></LanguageProvider>);
    const frontend = screen.getByRole("button", { name: "Frontend" });
    const backend = screen.getByRole("button", { name: "Backend" });
    fireEvent.mouseMove(frontend.closest("article")!, { clientX: 300, clientY: 200 });
    fireEvent.mouseMove(backend.closest("article")!, { clientX: 300, clientY: 200 });
    expect(frontend).toHaveAttribute("aria-expanded", "true");
    expect(backend).toHaveAttribute("aria-expanded", "false");
    fireEvent.mouseMove(backend.closest("article")!, { clientX: 301, clientY: 200 });
    expect(backend).toHaveAttribute("aria-expanded", "true");
  });
  it("returns to rest when the mouse leaves the gallery", () => {
    const { container } = render(<LanguageProvider><Tools /></LanguageProvider>);
    const gallery = container.querySelector(".tools-grid")!;
    const card = screen.getByRole("button", { name: "Frontend" }).closest("article")!;
    fireEvent.mouseMove(card);
    expect(screen.getByRole("button", { name: "Frontend" })).toHaveAttribute("aria-expanded", "true");
    fireEvent.mouseLeave(gallery);
    expect(screen.getByRole("button", { name: "Frontend" })).toHaveAttribute("aria-expanded", "false");
  });
});
