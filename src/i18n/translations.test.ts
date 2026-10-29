import { describe, expect, it } from "vitest";
import { translations } from "./translations";

describe("translations", () => {
  it("keeps en and es key sets symmetric", () => {
    const en = Object.keys(translations.en).sort();
    const es = Object.keys(translations.es).sort();

    expect(es).toEqual(en);
  });

  it("has the contextual cursor labels in both locales", () => {
    for (const lang of ["en", "es"] as const) {
      expect(translations[lang]["cursor.view"]).toBeTruthy();
      expect(translations[lang]["cursor.open"]).toBeTruthy();
    }
  });

  it("positions agentic AI as an applied specialty grounded in professional systems work", () => {
    expect(translations.en["hero.description"]).toMatch(/agentic AI/i);
    expect(translations.en["hero.description"]).toMatch(/systems and integrations/i);
    expect(translations.es["hero.description"]).toMatch(/IA agéntica/i);
    expect(translations.es["hero.description"]).toMatch(/sistemas e integraciones/i);
    expect(translations.en["trayectoria.item_mas_title"]).toMatch(/intern/i);
    expect(translations.en["trayectoria.item_mas_title"]).not.toMatch(/lead/i);
    expect(translations.es["trayectoria.item_mas_title"]).toMatch(/prácticas/i);
    expect(translations.es["trayectoria.item_mas_title"]).not.toMatch(/lead/i);
  });

  it("uses the confirmed Tokio School dates in both locales", () => {
    expect(translations.en["education.tokio_period"]).toBe("Jan 2024 – Mar 2026");
    expect(translations.es["education.tokio_period"]).toBe("Ene 2024 – Mar 2026");
  });

  it("keeps health platform attribution on Sync instead of the master's thesis", () => {
    for (const lang of ["en", "es"] as const) {
      expect(translations[lang]["trayectoria.item_master_bullet_3"]).not.toMatch(/HealthKit|Google Fit/i);
      expect(translations[lang]["projects.sync_long"]).toMatch(/Health Connect/);
    }
  });

  it("keeps the Workbench workflow bilingual and explicit about verification", () => {
    for (const lang of ["en", "es"] as const) {
      expect(translations[lang]["workbench.heading"]).toBeTruthy();
      expect(translations[lang]["workbench.tools_body"]).toMatch(/Cursor/);
      expect(translations[lang]["workbench.tools_body"]).toMatch(/MCP/);
      expect(translations[lang]["workbench.tools_body"]).toMatch(/GSD/);
      expect(translations[lang]["workbench.tools_body"]).toMatch(/skills/i);
      expect(translations[lang]["workbench.review_body"]).toMatch(/test/i);
      expect(translations[lang]["workbench.review_body"]).toMatch(/diff/i);
    }
  });

  it("keeps the project case descriptions specific without implying production launches", () => {
    expect(translations.en["projects.gamevision_long"]).toMatch(/RAWG.*Twitch|Twitch.*RAWG/);
    expect(translations.es["projects.gamevision_long"]).toMatch(/RAWG.*Twitch|Twitch.*RAWG/);
    expect(translations.en["projects.matchvision_long"]).toMatch(/API-Football/);
    expect(translations.es["projects.matchvision_long"]).toMatch(/API-Football/);
    expect(translations.en["projects.casahumedo_long"]).toMatch(/demo/i);
    expect(translations.es["projects.casahumedo_long"]).toMatch(/demo/i);
    expect(translations.en["projects.casahumedo_long"]).not.toMatch(/launched in production/i);
    expect(translations.es["projects.casahumedo_long"]).not.toMatch(/lanzada en producción/i);
  });

  it("labels MAS as internship work rather than a leadership role", () => {
    for (const lang of ["en", "es"] as const) {
      expect(translations[lang]["contributions.mas_title"]).toMatch(/intern|prácticas/i);
      expect(translations[lang]["contributions.mas_resolucion"]).toMatch(/intern|prácticas/i);
      expect(translations[lang]["contributions.mas_title"]).not.toMatch(/tech lead/i);
    }
  });

  it("does not describe the profile as mobile-first in hero copy", () => {
    expect(translations.en["hero.description"]).not.toMatch(/focused on mobile/i);
    expect(translations.es["hero.description"]).not.toMatch(/foco en móvil/i);
    expect(translations.en["about.bio_p1"]).not.toMatch(/internship/i);
    expect(translations.es["about.bio_p1"]).not.toMatch(/prácticas/i);
    expect(translations.en["about.bio_p2_tech"]).not.toMatch(/Spring Boot|FastAPI/i);
    expect(translations.es["about.bio_p2_tech"]).not.toMatch(/FastAPI|Retrofit/i);
  });


});
