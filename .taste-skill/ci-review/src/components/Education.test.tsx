import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { Education } from "./Education";

describe("education and certifications", () => {
  it("shows studies and four credentials, without linking the broken BIG School certificate", () => {
    const { container } = render(<LanguageProvider><Education /></LanguageProvider>);
    expect(screen.getByText(/Tokio School/)).toBeVisible();
    expect(screen.getByText(/IES San Andrés/)).toBeVisible();
    expect(screen.queryByText(/IES Juan de la Enzina/)).not.toBeInTheDocument();
    const cards = container.querySelectorAll(".credential-card");
    expect(cards).toHaveLength(4);
    const bigSchool = screen.getByText("BIG School").closest("article")!;
    expect(within(bigSchool).queryByRole("link")).not.toBeInTheDocument();
    expect(within(bigSchool).getByRole("note", { name: "Credential unavailable" })).toBeVisible();
    expect(container.querySelectorAll('.credential-card a[href^="https://"]')).toHaveLength(3);
  });
});
