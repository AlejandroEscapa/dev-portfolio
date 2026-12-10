import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import Index from "./Index";

describe("home page navigation", () => {
  it("provides a keyboard skip link to the focusable main region", () => {
    const { container } = render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Skip to main content" })).toHaveAttribute("href", "#main");
    expect(container.querySelector("main#main")).toHaveAttribute("tabindex", "-1");
  });

  it("links each navigation item to a visible section or stable project route", () => {
    const { container } = render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    expect(container.querySelector("#projects")).toBeInTheDocument();
    expect(container.querySelector("#stack")).toBeInTheDocument();
    expect(container.querySelector("#experience")).toBeInTheDocument();
    expect(container.querySelector("#contact")).toBeInTheDocument();
    expect(container.querySelector('a[href="/projects"]')).toBeInTheDocument();
    expect(container.querySelector("#home")).toBeInTheDocument();
  });

  it("filters homepage projects by platform", () => {
    render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Android" }));
    expect(screen.getByRole("button", { name: "Android" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: /GameVision/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Sync/i })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /MatchVision/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByRole("link", { name: /MatchVision/i })).toBeInTheDocument();
  });

  it("renders the Hoja 001 hero", () => {
    const { container } = render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    const hero = container.querySelector("section#home")!;
    expect(hero).toHaveTextContent("I build systems, integrations and applied AI.");
    expect(hero).toHaveTextContent("Creators Co.");
    expect(hero).not.toHaveTextContent("Hoja 001");
    expect(screen.getByRole("heading", { level: 1, name: "Alejandro Olivares Escapa" })).toBeInTheDocument();
    expect(hero.querySelector(".hero-who")).toHaveTextContent("Alejandro Olivares Escapa Full-Stack Developer in León");
    const tech = within(hero as HTMLElement).getByRole("list", { name: "Main technologies" });
    expect(within(tech).getAllByRole("listitem").map(item => item.textContent)).toEqual(["Java", "Kotlin", "PHP", "SQL Server", "Claude"]);
    expect(within(hero as HTMLElement).getByRole("link", { name: "View projects" })).toHaveAttribute("href", "/#projects");
    expect(within(hero as HTMLElement).getByRole("link", { name: "Write to me" })).toHaveAttribute("href", "/#contact");
    expect(hero.querySelector("img")).toBeNull();
  });

  it("includes the public name and previous experience", () => {
    render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    expect(screen.getAllByText(/Alejandro Olivares Escapa/).length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { level: 3, name: "Before software" })).toBeInTheDocument();
  });

  it("renders the contact form as a draft-only mailto form", () => {
    const { container } = render(<MemoryRouter><LanguageProvider><Index /></LanguageProvider></MemoryRouter>);
    const contact = container.querySelector("section#contact") as HTMLElement;
    expect(within(contact).getByRole("button", { name: "Contact me" })).toHaveTextContent("Contact me");
    expect(contact.querySelector("textarea")).toHaveAttribute("rows", "2");
    expect(within(contact).getByLabelText("Email")).toBeRequired();
    expect(within(contact).getByLabelText("Message")).toBeRequired();
    expect(within(contact).getByText("The email link opens your email app. It does not send a message automatically.")).toBeVisible();
    expect(within(contact).getByRole("link", { name: "GitHub (opens in a new tab)" })).toHaveAttribute("rel", "noreferrer");
    expect(within(contact).getByRole("link", { name: "LinkedIn (opens in a new tab)" })).toHaveAttribute("target", "_blank");
    expect(within(contact).getByRole("link", { name: "Write an email" }).getAttribute("href")).toMatch(/^mailto:/);
  });
});
