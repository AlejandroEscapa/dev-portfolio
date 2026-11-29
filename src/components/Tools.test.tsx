import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Tools } from "./Tools";

describe("tools", () => {
  it("shows every category and its technologies without interaction", () => {
    render(<LanguageProvider><Tools /></LanguageProvider>);
    for (const name of ["Mobile", "Frontend", "Backend & data", "Applied AI"]) expect(screen.getByRole("heading", { name })).toBeVisible();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("React")).toBeVisible();
    expect(within(screen.getByRole("article", { name: "Applied AI" })).getByText("Claude Code")).toBeVisible();
  });
});
