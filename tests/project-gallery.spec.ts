import { expect, test } from "@playwright/test";

test("project gallery shows only available slides and supports keyboard navigation", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/projects/gamevision");
  const gallery = page.getByRole("region", { name: "Project gallery" });
  await expect(gallery.getByRole("button", { name: /Go to slide/ })).toHaveCount(5);
  await page.goto("/projects/bd-peliculas");
  await expect(gallery.getByRole("img")).toHaveAttribute("src", "/images/projects/bd-peliculas-catalogo.webp");
  await expect(gallery.getByRole("img")).toHaveCSS("object-fit", "contain");
  await expect(gallery.getByRole("button", { name: /Go to slide/ })).toHaveCount(5);
  await gallery.getByRole("button", { name: "Next image or video" }).click();
  await expect(gallery.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true");
  await gallery.getByRole("button", { name: "Go to slide 2" }).press("ArrowRight");
  await expect(gallery.getByRole("button", { name: "Go to slide 3" })).toHaveAttribute("aria-current", "true");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});

test("Casa Húmedo gallery presents images and two playable videos", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/projects/casahumedo");
  const gallery = page.getByRole("region", { name: "Project gallery" });
  await expect(gallery.getByRole("button", { name: /Go to slide/ })).toHaveCount(7);
  await expect(gallery.locator("img")).toHaveAttribute("src", "/images/projects/casa-portada.webp");
  for (const slide of [3, 4]) {
    await gallery.getByRole("button", { name: `Go to slide ${slide}` }).click();
    const video = gallery.locator("video");
    await expect(video).not.toHaveAttribute("controls");
    await video.evaluate(element => (element as HTMLVideoElement).load());
    await expect.poll(() => video.evaluate(element => (element as HTMLVideoElement).readyState)).toBeGreaterThan(0);
    await expect(gallery.getByRole("button", { name: "Pause video" })).toBeVisible();
    await gallery.getByRole("button", { name: "Pause video" }).click();
    await expect(gallery.getByRole("button", { name: "Play video" })).toBeVisible();
  }
  await gallery.getByRole("button", { name: "Go to slide 7" }).click();
  await expect(gallery.locator("img")).toHaveAttribute("src", "/images/projects/casa-reserva.webp");
  expect(await gallery.locator(".gallery-controls button").evaluateAll(items => items.every(item => { const rect = item.getBoundingClientRect(); return rect.left >= 0 && rect.right <= window.innerWidth; }))).toBeTruthy();
});

test("Sync gallery controls fit a narrow screen and reach every capture", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/projects/sync-app");
  const gallery = page.getByRole("region", { name: "Project gallery" });
  await expect(gallery.getByRole("button", { name: /Go to slide/ })).toHaveCount(7);
  const controls = gallery.locator(".gallery-controls button");
  const withinViewport = await controls.evaluateAll(items => items.every(item => {
    const rect = item.getBoundingClientRect();
    return rect.left >= 0 && rect.right <= window.innerWidth;
  }));
  expect(withinViewport).toBeTruthy();
  await gallery.getByRole("button", { name: "Go to slide 7" }).click();
  await expect(gallery.locator("img")).toHaveAttribute("src", "/images/projects/sync-patrones.webp");
  await expect(gallery.getByRole("button", { name: "Next image or video" })).toBeDisabled();
});
