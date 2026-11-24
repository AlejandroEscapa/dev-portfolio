import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Tools } from "./Tools";

function mousePointer(target: Element, type: "pointermove" | "pointerout", x = 0, y = 0) {
  const event = new MouseEvent(type, { bubbles: true, clientX: x, clientY: y, relatedTarget: type === "pointerout" ? document.body : null });
  Object.defineProperty(event, "pointerType", { value: "mouse" });
  fireEvent(target, event);
}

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
    act(() => screen.getByRole("button", { name: "Applied AI" }).focus());
    expect(screen.getByRole("button", { name: "Applied AI" })).toHaveAttribute("aria-expanded", "true");
    expect(within(screen.getByRole("region", { name: "Applied AI" })).getByText("Claude Code")).toBeVisible();
  });
  it("does not switch categories when cards move under a stationary pointer", () => {
    render(<LanguageProvider><Tools /></LanguageProvider>);
    const frontend = screen.getByRole("button", { name: "Frontend" });
    const backend = screen.getByRole("button", { name: "Backend & data" });
    mousePointer(frontend.closest("article")!, "pointermove", 300, 200);
    mousePointer(backend.closest("article")!, "pointermove", 300, 200);
    expect(frontend).toHaveAttribute("aria-expanded", "true");
    expect(backend).toHaveAttribute("aria-expanded", "false");
    mousePointer(backend.closest("article")!, "pointermove", 301, 200);
    expect(backend).toHaveAttribute("aria-expanded", "true");
  });
  it("returns to rest when the mouse leaves the gallery", () => {
    const { container } = render(<LanguageProvider><Tools /></LanguageProvider>);
    const gallery = container.querySelector(".tools-grid")!;
    const card = screen.getByRole("button", { name: "Frontend" }).closest("article")!;
    mousePointer(card, "pointermove");
    expect(screen.getByRole("button", { name: "Frontend" })).toHaveAttribute("aria-expanded", "true");
    mousePointer(gallery, "pointerout");
    expect(screen.getByRole("button", { name: "Frontend" })).toHaveAttribute("aria-expanded", "false");
  });
});
