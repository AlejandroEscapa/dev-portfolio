import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Tools } from "./Tools";

const expected = [
  { title: "Mobile", numeral: "I", work: ["Kotlin", "Android", "Jetpack Compose"], projects: ["Swift", "SwiftUI", "Firebase"] },
  { title: "Frontend", numeral: "II", work: ["Angular", "TypeScript", "RxJS"], projects: ["React", "Next.js", "Tailwind CSS"] },
  { title: "Backend & data", numeral: "III", work: ["PHP", "Laravel", "SQL Server"], projects: ["Python", "SQLite", "Supabase"] },
  { title: "Applied AI", numeral: "IV", work: ["Cursor", "Gemini", "MCP"], projects: ["Claude Code", "Ollama", "CodeGraph"] },
];

describe("tools cells", () => {
  it("renders four static cells in order with numerals I-IV", () => {
    render(<LanguageProvider><Tools /></LanguageProvider>);
    const cells = screen.getAllByRole("article");
    expect(cells).toHaveLength(4);
    cells.forEach((cell, index) => {
      const heading = within(cell).getByRole("heading", { level: 3 });
      expect(heading).toHaveTextContent(expected[index].title);
      expect(heading).toHaveTextContent(expected[index].numeral);
    });
  });

  it("lists exactly three work and three project tools", () => {
    render(<LanguageProvider><Tools /></LanguageProvider>);
    screen.getAllByRole("article").forEach((cell, index) => {
      const lists = within(cell).getAllByRole("list");
      expect(lists).toHaveLength(2);
      const [work, projects] = lists;
      expect(work).toHaveAccessibleName("at work");
      expect(projects).toHaveAccessibleName("in projects");
      const names = (list: HTMLElement) => within(list).getAllByRole("listitem").map(item => item.textContent);
      expect(names(work)).toEqual(expected[index].work);
      expect(names(projects)).toEqual(expected[index].projects);
      expect(names(work)).toHaveLength(3);
      expect(names(projects)).toHaveLength(3);
    });
  });

  it("has no buttons and no expandable state", () => {
    const { container } = render(<LanguageProvider><Tools /></LanguageProvider>);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(container.querySelector("[aria-expanded]")).toBeNull();
  });
});
