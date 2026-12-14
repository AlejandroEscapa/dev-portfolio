import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { caseStudies } from "../src/data/case-studies";

for (const width of [1920, 1440, 1024, 768, 390, 320]) for (const lang of ["en", "es"]) {
  test(`showcase content and media fit at ${width}px in ${lang}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(locale => localStorage.setItem("portfolio-lang", locale), lang);
    for (const project of caseStudies) {
      await page.goto(`/projects/${project.id}`);
      const main = page.locator(".project-showcase");
      const gallery = main.locator(".case-gallery");
      await expect(main.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(main.locator(".project-value")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const frame = await main.boundingBox();
      const media = await gallery.boundingBox();
      // Two columns above 860px (text 5/12, gallery 7/12); a single full-width column below.
      expect(media!.x).toBeGreaterThanOrEqual(frame!.x - 1);
      expect(media!.x + media!.width).toBeLessThanOrEqual(frame!.x + frame!.width + 1);
      if (width <= 860) expect(frame!.width - media!.width).toBeLessThan(100); // full-width column minus the paper padding
      else expect(media!.width).toBeLessThan(frame!.width * 7 / 12 + 1);
      const total = project.gallery?.length ?? (project.media ? 1 : 0);
      await expect(gallery.getByRole("button", { name: /Go to slide|Ir a la diapositiva/ })).toHaveCount(total > 1 ? total : 0);
      await expect(main.locator(".project-actions button:disabled")).toHaveCount(0);
      if (total) {
        const image = gallery.locator("img");
        await expect(image).toHaveCSS("object-fit", "contain");
        const first = project.gallery?.[0] ?? project.media;
        // Los logos de GameVision y MatchVision llevan filtro/mezcla a propósito (src/index.css).
        if (!(first?.type === "image" && first.role === "logo")) {
          await expect(image).toHaveCSS("filter", "none");
          await expect(image).toHaveCSS("mix-blend-mode", "normal");
        }
        await expect(image).toHaveCSS("clip-path", "none");
        const bounds = await image.evaluate(async element => {
          await element.decode();
          const rect = element.getBoundingClientRect();
          return { width: rect.width, height: rect.height, naturalWidth: element.naturalWidth, naturalHeight: element.naturalHeight };
        });
        expect(bounds.width).toBeLessThanOrEqual(bounds.naturalWidth + 1);
        expect(bounds.height).toBeLessThanOrEqual(bounds.naturalHeight + 1);
      } else {
        await expect(gallery.locator("img, video, button")).toHaveCount(0);
        await expect(gallery.locator(".project-media-empty")).toBeVisible();
      }
      // 44 px de CSS: en escritorio el zoom del 90 % (src/index.css) los pinta a 39,6 px, como el zoom del navegador.
      for (const button of await gallery.getByRole("button").all()) {
        const rect = await button.boundingBox();
        const [w, h] = await button.evaluate(e => [(e as HTMLElement).offsetWidth, (e as HTMLElement).offsetHeight]);
        expect(w).toBeGreaterThanOrEqual(44);
        expect(h).toBeGreaterThanOrEqual(44);
        expect(rect!.x).toBeGreaterThanOrEqual(0);
        expect(rect!.x + rect!.width).toBeLessThanOrEqual(width);
      }
      if (process.env.SHOWCASE_CAPTURE && project.id === "matchvision") {
        mkdirSync(".taste-skill/showcase", { recursive: true });
        await page.screenshot({ path: `.taste-skill/showcase/after-${lang}-matchvision-${width}.png`, fullPage: true });
      }
    }
  });
}

test("a gallery swipe changes slides without changing the stage height", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "The gesture uses Chromium CDP");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/gamevision");
  const gallery = page.locator(".case-gallery");
  await gallery.scrollIntoViewIfNeeded();
  const stage = await gallery.locator(".project-media").boundingBox();
  const session = await page.context().newCDPSession(page);
  const y = stage!.y + stage!.height / 2;
  await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 300, y }] });
  await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 100, y }] });
  await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await expect(gallery.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true");
  expect((await gallery.locator(".project-media").boundingBox())!.height).toBe(stage!.height);
});
