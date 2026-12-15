import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { translations } from "@/i18n/translations";
import { SiteFooter } from "./SiteFooter";

const renderFooter = () => render(<MemoryRouter><LanguageProvider><SiteFooter /></LanguageProvider></MemoryRouter>);

describe("SiteFooter", () => {
  it("shows name, role and location", () => {
    renderFooter();
    expect(screen.getByText("Alejandro Olivares Escapa", { selector: ".footer-name", exact: false })).toBeInTheDocument();
    const en = translations.en;
    expect(screen.getByText(`· ${en["home.role"]} · ${en["footer.location"]}`)).toBeInTheDocument();
  });
  it("links GitHub, LinkedIn and Email", () => {
    renderFooter();
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Email" }).getAttribute("href")).toMatch(/^mailto:/);
  });
  it("opens with the paper cinta and renders no signature", () => {
    const { container } = renderFooter();
    expect(container.querySelector(".footer-signature")).toBeNull();
    expect(container.querySelector(".site-footer > .cinta")).not.toBeNull();
  });
});
