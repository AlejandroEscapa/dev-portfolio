import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Tools } from "./Tools";

const expected = [
  { title: "Backend", work: ["PHP", "Laravel"], projects: ["Python"] },
  { title: "Databases", work: ["SQL Server", "MySQL"], projects: [] },
  { title: "Frontend", work: ["Angular", "TypeScript"], projects: ["Tailwind CSS"] },
  { title: "Native mobile", work: ["Android", "Kotlin", "Java"], projects: ["Jetpack Compose", "Swift · SwiftUI"] },
  { title: "Tools", work: ["Claude Code", "Cursor", "MCP", "Git"], projects: ["GitHub"] },
];

describe("my stack", () => {
  it("renders one row per area, in order, with no numerals", () => {
    render(<LanguageProvider><Tools /></LanguageProvider>);
    expect(screen.getAllByRole("heading", { level: 3 }).map(h => h.textContent)).toEqual(expected.map(row => row.title));
  });

  it("lists work tools first and project tools after, with icons hidden from assistive tech", () => {
    const { container } = render(<LanguageProvider><Tools /></LanguageProvider>);
    expected.forEach(row => {
      const list = screen.getByRole("list", { name: row.title });
      const items = within(list).getAllByRole("listitem");
      expect(items.map(item => item.querySelector("b")!.textContent)).toEqual([...row.work, ...row.projects]);
      expect(items.map(item => item.getAttribute("data-context") === "projects")).toEqual([...row.work.map(() => false), ...row.projects.map(() => true)]);
      expect(items.length).toBeLessThanOrEqual(5);
    });
    expect([...container.querySelectorAll(".stack-icon")].every(icon => icon.getAttribute("aria-hidden") === "true")).toBe(true);
  });

  it("explains the ink and grey key", () => {
    render(<LanguageProvider><Tools /></LanguageProvider>);
    expect(screen.getByText("at work (production and internships)")).toBeInTheDocument();
    expect(screen.getByText("in projects")).toBeInTheDocument();
  });
});
