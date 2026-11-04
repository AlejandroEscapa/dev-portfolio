import { describe, expect, it } from "vitest";
import { getRouteMetadata } from "./route-metadata";

describe("route metadata", () => {
  it("normalizes trailing slashes and localizes known routes", () => {
    expect(getRouteMetadata("/projects/", "en").title).toBe("Projects — Alejandro Olivares Escapa");
    expect(getRouteMetadata("/projects/gamevision/", "es")).toMatchObject({
      title: "GameVision — Alejandro Olivares Escapa",
      canonical: "https://aoe-dev.vercel.app/projects/gamevision",
    });
    expect(getRouteMetadata("/projects/missing", "en").title).toMatch(/^404/);
  });
});
