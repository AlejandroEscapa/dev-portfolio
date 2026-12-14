import { describe, expect, it } from "vitest";
import { caseStudies, storyTextKeys } from "@/data/case-studies";
import { caseStoryTranslations } from "./case-story-translations";
import { translations } from "./translations";

const langs = ["en", "es"] as const;

describe("Ficha 2.0 copy", () => {
  it("has every story text in both languages and nothing orphaned", () => {
    const expected = new Set(caseStudies.flatMap(project => storyTextKeys(project).map(({ key }) => key)));
    for (const lang of langs) {
      for (const key of expected) expect(caseStoryTranslations[lang][key], `${lang} ${key}`).toBeTruthy();
      expect(Object.keys(caseStoryTranslations[lang]).filter(key => !expected.has(key))).toEqual([]);
    }
  });

  it("keeps every text within its layout budget", () => {
    for (const lang of langs) {
      for (const project of caseStudies) {
        for (const { key, min = 1, max } of storyTextKeys(project)) {
          const length = [...caseStoryTranslations[lang][key]].length;
          expect(length, `${lang} ${key} (${length})`).toBeGreaterThanOrEqual(min);
          expect(length, `${lang} ${key} (${length})`).toBeLessThanOrEqual(max);
        }
      }
    }
  });

  it("gives every project its strip texts and a capability list of three or four", () => {
    for (const project of caseStudies) {
      for (const lang of langs) {
        for (const key of [project.contextKey, project.roleKey, `case.state.${project.state}`]) expect(translations[lang][key], `${lang} ${key}`).toBeTruthy();
      }
      expect(project.story.capabilities.length).toBeGreaterThanOrEqual(3);
      expect(project.story.capabilities.length).toBeLessThanOrEqual(4);
      expect((project.story.decisions ?? []).length).toBeLessThanOrEqual(3);
      expect((project.story.process ?? []).length).toBeLessThanOrEqual(3);
    }
  });

  it("only links gallery media to capabilities that exist", () => {
    for (const project of caseStudies) {
      for (const media of project.gallery ?? []) {
        if (media.capability) expect(project.story.capabilities).toContain(media.capability);
      }
    }
  });
});
