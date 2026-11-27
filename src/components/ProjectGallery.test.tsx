import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStudies } from "@/data/case-studies";
import { ProjectGallery } from "./ProjectGallery";

describe("showcase gallery states", () => {
  it("does not invent slides when no public media exists", () => {
    render(<LanguageProvider><ProjectGallery project={{ ...caseStudies[0], media: undefined, gallery: [] }} /></LanguageProvider>);
    expect(screen.getByText("Internal tool: no public screenshots. Here is how it works:")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /sources.*copilot.*person reviews/i })).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("presents a single logo without carousel controls", () => {
    render(<LanguageProvider><ProjectGallery project={{ ...caseStudies[0], gallery: [caseStudies[0].media!] }} /></LanguageProvider>);
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("keeps source order and makes video playback user initiated", () => {
    const project = caseStudies.find(item => item.id === "casahumedo")!;
    const { container } = render(<LanguageProvider><ProjectGallery project={project} /></LanguageProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Go to slide 3" }));
    const video = container.querySelector("video")!;
    expect(video).toHaveAttribute("src", project.gallery![2].src);
    expect(video).toHaveAttribute("controls");
    expect(video).not.toHaveAttribute("autoplay");
  });
});
