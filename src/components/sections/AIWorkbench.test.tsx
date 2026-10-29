import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { AIWorkbench } from "./AIWorkbench";

describe("AIWorkbench", () => {
  beforeEach(() => localStorage.clear());

  it("renders the English workbench content (anchor owned by the Index chrome)", () => {
    render(
      <LanguageProvider>
        <AIWorkbench />
      </LanguageProvider>,
    );

    // The #ai-workbench anchor lives on the sheet section in
    // Index.tsx (hoja continua); the section itself carries no id.
    expect(screen.getByRole("heading", { level: 2, name: "Applied agentic AI, grounded in software engineering." })).toBeInTheDocument();
    expect(screen.getByText(/Cursor with MCP integrations/)).toBeInTheDocument();
    expect(screen.getByText(/inspect the diff/)).toBeInTheDocument();
  });

  it("renders the Spanish workbench when that locale is stored", () => {
    localStorage.setItem("portfolio-lang", "es");

    render(
      <LanguageProvider>
        <AIWorkbench />
      </LanguageProvider>,
    );

    expect(screen.getByRole("heading", { level: 2, name: "IA agéntica aplicada, con base de ingeniería de software." })).toBeInTheDocument();
    expect(screen.getByText("Uso Cursor con integraciones MCP, frameworks externos como GSD y skills propias para tareas recurrentes. Busco un proceso repetible, no una lista de herramientas.")).toBeInTheDocument();
    expect(screen.getByText(/inspecciono el diff/)).toBeInTheDocument();
  });
});
