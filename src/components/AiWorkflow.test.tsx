import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { translations } from "@/i18n/translations";
import { AiWorkflow } from "./AiWorkflow";

const renderWorkflow = () => render(<MemoryRouter><LanguageProvider><AiWorkflow /></LanguageProvider></MemoryRouter>);

describe("AI workflow", () => {
  it("is a rules section headed by the h2 and nothing else", () => {
    const { container } = renderWorkflow();
    expect(container.querySelector("section.rules")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 2, name: "How I use AI" })).toBeInTheDocument();
    expect(screen.queryByText(/An agent explores and drafts/)).toBeNull();
  });

  it("lists three numbered steps with their headings", () => {
    const { container } = renderWorkflow();
    const steps = within(container.querySelector("ol")!).getAllByRole("listitem");
    expect(steps).toHaveLength(3);
    expect(steps.map(s => s.querySelector(".numeral")!.textContent)).toEqual(["01", "02", "03"]);
    expect(steps.map(s => s.querySelector(".numeral")!.getAttribute("aria-hidden"))).toEqual(["true", "true", "true"]);
    expect(within(container.querySelector("ol")!).getAllByRole("heading").map(h => h.textContent))
      .toEqual(["Think and specify", "Implement in phases", "Manual review"]);
  });

  it("shows three method items with their layer labels", () => {
    const { container } = renderWorkflow();
    const items = [...container.querySelectorAll(".rules-method > div")];
    expect(items).toHaveLength(3);
    expect(items.map(i => i.querySelector(".lab")!.textContent)).toEqual(["Knowledge", "Connection", "Method"]);
  });

  it("ends with the signature and links to no project", () => {
    const { container } = renderWorkflow();
    const last = container.querySelector(".rules .wrap")!.lastElementChild!;
    expect(last.tagName).toBe("P");
    expect(last.textContent).toBe(translations.en["ai_workflow.signature"]);
    expect(container.querySelectorAll('a[href*="/projects/"]')).toHaveLength(0);
  });

  it("keeps the MCP description within two lines in each locale", () => {
    for (const locale of ["en", "es"] as const) {
      expect(translations[locale]["ai_method.mcp.desc"].length).toBeLessThanOrEqual(100);
    }
  });
});
