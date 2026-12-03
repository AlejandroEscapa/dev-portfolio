import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { AiWorkflow } from "./AiWorkflow";

const renderWorkflow = () => render(<MemoryRouter><LanguageProvider><AiWorkflow /></LanguageProvider></MemoryRouter>);

describe("AI workflow", () => {
  it("shows the workflow in order before the method layers", () => {
    const { container } = renderWorkflow();
    expect(within(screen.getByRole("list", { name: "My workflow" })).getAllByRole("heading").map(h => h.textContent))
      .toEqual(["Think and specify", "Implement in phases", "Manual review"]);
    expect(within(screen.getByRole("list", { name: "My method" })).getAllByRole("heading").map(h => h.textContent))
      .toEqual(["Own skills", "MCP and RAG", "Frameworks"]);
    expect([...container.querySelectorAll(".ai-layer-name")].map(n => n.textContent)).toEqual(["Knowledge", "Connection", "Method"]);
    expect(container.querySelector(".ai-flow")!.compareDocumentPosition(container.querySelector(".ai-layers")!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it("links the adaptation to the published cases and marks the unfinished one", () => {
    renderWorkflow();
    const list = screen.getByRole("list", { name: "Examples of adaptation and execution" });
    expect(within(list).getAllByRole("link").map(a => a.getAttribute("href"))).toEqual(["/projects/copiloto-cerebro", "/projects/agent-harness"]);
    const [copilot, harness] = within(list).getAllByRole("listitem");
    expect(within(copilot).queryByText("(In development)")).toBeNull();
    expect(within(harness).getByText("(In development)")).toBeInTheDocument();
    expect(within(copilot).getByText(/An internal prototype I designed on Cursor/)).toBeInTheDocument();
    expect(within(harness).getByText(/definitions versioned in Git/)).toBeInTheDocument();
  });
});
