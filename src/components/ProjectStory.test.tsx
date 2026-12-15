import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStoryTranslations } from "@/i18n/case-story-translations";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { ProjectStory } from "./ProjectStory";

const en = caseStoryTranslations.en;
const find = (id: string) => caseStudies.find(project => project.id === id)!;
const headings = (container: HTMLElement) => Array.from(container.querySelectorAll(".case-section-head")).map(head => head.textContent);

describe("project story (Ficha 2.0)", () => {
  it("renders the sections in a fixed order for a full case, closing with the complete stack", () => {
    const { container } = render(<LanguageProvider><ProjectStory project={find("gamevision")} /></LanguageProvider>);
    expect(headings(container)).toEqual(["01The challenge", "02What I built", "03Decisions", "04How I worked", "05Status and next step", "06Complete stack"]);
    expect(within(container.querySelector(".case-stack") as HTMLElement).getAllByRole("listitem").map(li => li.textContent)).toEqual(find("gamevision").technologies);
    const decisions = within(container.querySelector(".case-decisions") as HTMLElement).getAllByRole("listitem");
    expect(decisions).toHaveLength(3);
    expect(decisions[0]).toHaveTextContent(en["case.study.gamevision.decision.catalog.why"]);
    expect(decisions[0]).toHaveTextContent(`Ruled out${en["case.study.gamevision.decision.catalog.dropped"]}`);
    expect(decisions[0].querySelector(".case-decision-dropped s")).toHaveTextContent(en["case.study.gamevision.decision.catalog.dropped"]);
    // El estado vive en la franja: la sección de cierre no repite la etiqueta.
    expect(container.querySelector(".case-status-label")).toBeNull();
    expect(container.querySelector(".case-status")).toHaveTextContent(en["case.study.gamevision.status"]);
  });

  it("omits empty sections and keeps the numbering continuous", () => {
    const { container } = render(<LanguageProvider><ProjectStory project={find("matchvision")} /></LanguageProvider>);
    expect(headings(container)).toEqual(["01What I built", "02Status and next step", "03Complete stack"]);
    expect(container.querySelector(".case-decisions")).toBeNull();
  });

  it("renders nothing when a project has no story yet", () => {
    const empty: CaseStudy = { ...find("gamevision"), story: { capabilities: [] } };
    const { container } = render(<LanguageProvider><ProjectStory project={empty} /></LanguageProvider>);
    expect(container).toBeEmptyDOMElement();
  });

  it("turns a capability title into a gallery link only when the gallery has its capture", () => {
    const show = vi.fn();
    render(<LanguageProvider><ProjectStory project={find("gamevision")} onShowCapability={show} /></LanguageProvider>);
    const links = screen.getAllByRole("button", { name: /: See it in the gallery$/ });
    expect(links.map(link => link.getAttribute("aria-label"))).toEqual([
      `${en["case.study.gamevision.cap.discover.title"]}: See it in the gallery`,
      `${en["case.study.gamevision.cap.social.title"]}: See it in the gallery`,
    ]);
    expect(screen.getByRole("heading", { level: 3, name: en["case.study.gamevision.cap.library.title"] })).not.toContainHTML("button");
    fireEvent.click(links[1]);
    expect(show).toHaveBeenLastCalledWith("social");
    fireEvent.click(screen.getByRole("button", { name: "See it in the gallery" }));
    expect(show).toHaveBeenLastCalledWith("discover");
  });

  it("does not offer gallery links without a handler", () => {
    render(<LanguageProvider><ProjectStory project={find("gamevision")} /></LanguageProvider>);
    expect(screen.queryByRole("button", { name: /gallery/ })).toBeNull();
  });

  it("keeps the technologies out of the story: the stack only lives in the strip", () => {
    for (const project of caseStudies) {
      const { container, unmount } = render(<LanguageProvider><ProjectStory project={project} /></LanguageProvider>);
      expect(container.querySelector(".project-metadata")).toBeNull();
      expect(screen.queryByRole("heading", { name: "Stack" })).toBeNull();
      unmount();
    }
  });
});
