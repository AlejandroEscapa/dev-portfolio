import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { ProjectCard } from "./ProjectCard";

const project = {
  id: "sample",
  nameKey: "projects.gamevision_name",
  descKey: "projects.gamevision_desc",
  longDescKey: "projects.gamevision_long",
  badgeKey: "projects.gamevision_badge",
  media: { type: "image" as const, src: "/sample.svg", alt: "Sample" },
  githubUrl: "https://github.com/example/sample",
  techTags: ["Kotlin"],
  categories: ["mobile" as const],
  highlights: [],
};

describe("ProjectCard keyboard behavior", () => {
  it("does not open the card when Enter targets the repository link", () => {
    const onSelect = vi.fn();
    render(
      <LanguageProvider>
        <ProjectCard project={project} position={0} isActive onSelect={onSelect} />
      </LanguageProvider>,
    );

    fireEvent.keyDown(screen.getByRole("link"), { key: "Enter" });
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("marks inactive cards inert so hidden controls leave keyboard navigation", () => {
    const { container } = render(
      <LanguageProvider>
        <ProjectCard project={project} position={1} isActive={false} onSelect={vi.fn()} />
      </LanguageProvider>,
    );

    expect(container.querySelector("article")).toHaveAttribute("inert");
  });
});
