import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/context/LanguageContext";
import { caseStudies, type CaseStudy } from "@/data/case-studies";
import { ProjectMedia } from "./ProjectMedia";

describe("project media", () => {
  const framed: CaseStudy = { ...caseStudies[0], media: {
    type: "image", src: "/framed.webp", altKey: "case.gamevision.name", width: 1080, height: 2400,
    framing: {
      card: { fit: "cover", position: "50% 20%", zoom: 1.25 },
      detail: { fit: "contain", position: "50% 0%", zoom: 1.05 },
    },
  } };
  it("selects card and detail framing without changing the image source", () => {
    const { rerender } = render(<LanguageProvider><ProjectMedia project={framed} preview /></LanguageProvider>);
    expect(screen.getByRole("img")).toHaveAttribute("src", "/framed.webp");
    expect(screen.getByRole("img")).toHaveStyle({ objectFit: "cover", objectPosition: "50% 20%", transform: "scale(1.25)", transformOrigin: "50% 20%" });
    rerender(<LanguageProvider><ProjectMedia project={framed} /></LanguageProvider>);
    expect(screen.getByRole("img")).toHaveStyle({ objectFit: "contain", objectPosition: "50% 0%", transform: "scale(1.05)", transformOrigin: "50% 0%" });
  });
  it("replaces and clears framing when the selected image changes", () => {
    const { rerender } = render(<LanguageProvider><ProjectMedia project={framed} /></LanguageProvider>);
    const next: CaseStudy = { ...framed, media: { type: "image", src: "/next.webp", altKey: "case.gamevision.name", width: 1080, height: 2400, framing: { detail: { fit: "cover", position: "30% 40%", zoom: 1.2 } } } };
    rerender(<LanguageProvider><ProjectMedia project={next} /></LanguageProvider>);
    expect(screen.getByRole("img")).toHaveAttribute("src", "/next.webp");
    expect(screen.getByRole("img")).toHaveStyle({ objectPosition: "30% 40%", transform: "scale(1.2)" });
    rerender(<LanguageProvider><ProjectMedia project={next} preview /></LanguageProvider>);
    expect(screen.getByRole("img").style.cssText).toBe("");
    rerender(<LanguageProvider><ProjectMedia project={caseStudies[0]} /></LanguageProvider>);
    expect(screen.getByRole("img").style.cssText).toBe("");
  });
  it("keeps the existing fallback for framed images and absent media", () => {
    const { rerender } = render(<LanguageProvider><ProjectMedia project={framed} /></LanguageProvider>);
    fireEvent.error(screen.getByRole("img"));
    expect(screen.getByTestId("project-illustration")).toBeInTheDocument();
    rerender(<LanguageProvider><ProjectMedia project={{ ...framed, media: undefined }} /></LanguageProvider>);
    expect(screen.getByTestId("project-diagram")).toBeInTheDocument();
    expect(screen.queryByTestId("project-illustration")).not.toBeInTheDocument();
  });

  it("uses a video poster in linked cards without nested video controls", () => {
    const { container } = render(<LanguageProvider><ProjectMedia preview project={{ ...caseStudies[0], media: { type: "video", src: "/demo.mp4", poster: "/poster.webp", altKey: "case.gamevision.name", width: 1600, height: 1000 } }} /></LanguageProvider>);
    expect(screen.getByRole("img")).toHaveAttribute("src", "/poster.webp");
    expect(screen.getByRole("img").style.cssText).toBe("");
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
    expect(video.style.cssText).toBe("");
  });
  it("autoplays both Casa videos silently in a loop", () => {
    const casa = caseStudies.find(project => project.id === "casahumedo")!;
    const videos = casa.gallery!.filter(media => media.type === "video");
    expect(videos).toHaveLength(2);
    for (const media of videos) {
      const { container, unmount } = render(<LanguageProvider><ProjectMedia project={{ ...casa, media }} /></LanguageProvider>);
      const video = container.querySelector("video")!;
      expect(video).toHaveAttribute("autoplay");
      expect(video).toHaveAttribute("loop");
      expect(video.muted).toBe(true);
      expect(video).not.toHaveAttribute("controls");
      expect(screen.getByRole("button", { name: "Play video" })).toBeInTheDocument();
      fireEvent.play(video);
      expect(screen.getByRole("button", { name: "Pause video" })).toBeInTheDocument();
      unmount();
    }
  });
  it("does not autoplay the Casa menu video when reduced motion is requested", () => {
    const matchMedia = vi.spyOn(window, "matchMedia").mockImplementation(query => ({
      matches: true, media: query, onchange: null, addListener() {}, removeListener() {},
      addEventListener() {}, removeEventListener() {}, dispatchEvent: () => true,
    }));
    const casa = caseStudies.find(project => project.id === "casahumedo")!;
    const menu = casa.gallery!.find(media => media.type === "video" && media.src.includes("carta"))!;
    const { container, unmount } = render(<LanguageProvider><ProjectMedia project={{ ...casa, media: menu }} /></LanguageProvider>);
    expect(container.querySelector("video")).not.toHaveAttribute("autoplay");
    unmount();
    matchMedia.mockRestore();
  });
});
