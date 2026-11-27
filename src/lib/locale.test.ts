import { afterEach, describe, expect, it, vi } from "vitest";
import { detectLang, langFromPath, localizePath, readStoredLang, resolveEntryPath, storeLang, stripLangPrefix } from "./locale";

afterEach(() => vi.restoreAllMocks());

describe("language detection", () => {
  it("picks the first supported browser language", () => {
    expect(detectLang(["es-ES", "en"])).toBe("es");
    expect(detectLang(["es"])).toBe("es");
    expect(detectLang(["en-GB", "es"])).toBe("en");
    expect(detectLang(["fr-FR", "es-MX"])).toBe("es");
    expect(detectLang(["fr-FR", "de"])).toBe("en");
    expect(detectLang([])).toBe("en");
    expect(detectLang(undefined)).toBe("en");
  });
});

describe("language paths", () => {
  it("reads the language from the URL and keeps the rest of the path", () => {
    expect(langFromPath("/es")).toBe("es");
    expect(langFromPath("/es/projects/gamevision")).toBe("es");
    expect(langFromPath("/estimate")).toBe("en");
    expect(langFromPath("/projects")).toBe("en");
    expect(stripLangPrefix("/es")).toBe("/");
    expect(stripLangPrefix("/es/projects")).toBe("/projects");
    expect(localizePath("/", "es")).toBe("/es");
    expect(localizePath("/projects?area=ai#top", "es")).toBe("/es/projects?area=ai#top");
    expect(localizePath("/#contact", "es")).toBe("/es#contact");
    expect(localizePath("/es/projects/sync-app", "en")).toBe("/projects/sync-app");
    expect(localizePath("/es", "en")).toBe("/");
    expect(localizePath("/es/projects", "es")).toBe("/es/projects");
  });
});

describe("entry redirect", () => {
  const at = (pathname: string) => ({ pathname, search: "?platform=AI", hash: "#x" });
  it("sends Spanish-preferring visitors from English URLs to /es", () => {
    expect(resolveEntryPath(at("/projects"), null, ["es-ES"])).toBe("/es/projects?platform=AI#x");
    expect(resolveEntryPath(at("/"), null, ["es"])).toBe("/es?platform=AI#x");
  });
  it("respects a saved choice over the browser language", () => {
    expect(resolveEntryPath(at("/projects"), "en", ["es-ES"])).toBeNull();
    expect(resolveEntryPath(at("/projects"), "es", ["en-US"])).toBe("/es/projects?platform=AI#x");
  });
  it("leaves Spanish URLs and English browsers alone", () => {
    expect(resolveEntryPath(at("/es/projects"), "en", ["en"])).toBeNull();
    expect(resolveEntryPath(at("/projects"), null, ["en-US"])).toBeNull();
  });
});

describe("localStorage failures", () => {
  it("returns null instead of throwing when storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new DOMException("denied", "SecurityError"); });
    expect(readStoredLang()).toBeNull();
  });
  it("ignores write failures", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("full", "QuotaExceededError"); });
    expect(() => storeLang("es")).not.toThrow();
  });
  it("round-trips a valid value and rejects junk", () => {
    storeLang("es");
    expect(readStoredLang()).toBe("es");
    localStorage.setItem("portfolio-lang", "fr");
    expect(readStoredLang()).toBeNull();
    localStorage.clear();
  });
});
