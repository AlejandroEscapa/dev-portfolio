import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStudies } from "@/data/case-studies";
import { ProjectMedia } from "./ProjectMedia";

describe("project media", () => {
  it("uses a video poster in linked cards without nested video controls", () => {
    const { container } = render(<LanguageProvider><ProjectMedia preview project={{ ...caseStudies[0], media: { type: "video", src: "/demo.mp4", poster: "/poster.webp", altKey: "case.gamevision.name", width: 1600, height: 1000 } }} /></LanguageProvider>);
    expect(screen.getByRole("img")).toHaveAttribute("src", "/poster.webp");
    expect(container.querySelector("video")).toBeNull();
  });
  it("recovers from a broken image without leaving a broken image visible", () => {
    render(<LanguageProvider><ProjectMedia project={{ ...caseStudies[0], media: { type: "image", src: "/missing.webp", altKey: "case.gamevision.name", width: 1600, height: 1000 } }} /></LanguageProvider>);
    fireEvent.error(screen.getByRole("img"));
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByTestId("project-illustration")).toBeInTheDocument();
  });
  it("shows a controllable video with a poster and no autoplay", () => {
    const { container } = render(<LanguageProvider><ProjectMedia project={{ ...caseStudies[0], media: { type: "video", src: "/demo.mp4", poster: "/poster.webp", altKey: "case.gamevision.name", width: 1600, height: 1000 } }} /></LanguageProvider>);
    const video = container.querySelector("video")!;
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("poster", "/poster.webp");
    expect(video).not.toHaveAttribute("autoplay");
  });
});
