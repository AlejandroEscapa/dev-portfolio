import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeroSceneBoundary } from "./HeroSceneBoundary";

const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

afterEach(() => consoleError.mockClear());

describe("HeroSceneBoundary", () => {
  it("shows the static fallback when the scene throws", () => {
    function BrokenScene(): never {
      throw new Error("WebGL unavailable");
    }

    render(
      <HeroSceneBoundary fallback={<div>Static hero</div>}>
        <BrokenScene />
      </HeroSceneBoundary>,
    );

    expect(screen.getByText("Static hero")).toBeInTheDocument();
    expect(screen.queryByText("WebGL unavailable")).not.toBeInTheDocument();
    expect(consoleError).toHaveBeenCalled();
  });
});
