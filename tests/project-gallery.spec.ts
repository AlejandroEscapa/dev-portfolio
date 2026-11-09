import { expect, test } from "@playwright/test";

test("project gallery shows only available slides and supports keyboard navigation", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/projects/gamevision");
  const gallery = page.getByRole("region", { name: "Project gallery" });
  await expect(gallery.getByRole("button", { name: /Go to slide/ })).toHaveCount(0);
  await page.goto("/projects/bd-peliculas");
  await expect(gallery.getByRole("button", { name: /Go to slide/ })).toHaveCount(5);
  await gallery.getByRole("button", { name: "Next image or video" }).click();
  await expect(gallery.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true");
  await gallery.getByRole("button", { name: "Go to slide 2" }).press("ArrowRight");
  await expect(gallery.getByRole("button", { name: "Go to slide 3" })).toHaveAttribute("aria-current", "true");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});

test("Casa Húmedo starts with a playable video and keeps its image", async ({ page }) => {
  await page.goto("/projects/casahumedo");
  const gallery = page.getByRole("region", { name: "Project gallery" });
  const video = gallery.locator("video");
  await expect(video).toHaveAttribute("controls", "");
  await video.evaluate(element => (element as HTMLVideoElement).load());
  await expect.poll(() => video.evaluate(element => (element as HTMLVideoElement).readyState)).toBeGreaterThan(0);
  await gallery.getByRole("button", { name: "Next image or video" }).click();
  await expect(gallery.getByRole("img", { name: /Casa Húmedo demo homepage/ })).toBeVisible();
});
