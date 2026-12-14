import { expect, test } from "@playwright/test";

test("the next gallery image is prepared without fetching later slides", async ({ page }) => {
  await page.goto("/projects/gamevision");
  await expect.poll(() => page.evaluate(() => performance.getEntriesByType("resource").map(entry => new URL(entry.name).pathname)))
    .toContain("/images/projects/gamevision-detail.webp");
  const requested = await page.evaluate(() => performance.getEntriesByType("resource").map(entry => new URL(entry.name).pathname));
  expect(requested).not.toContain("/images/projects/gamevision-news.webp");
  await page.getByRole("button", { name: "Next image or video" }).click();
  await expect.poll(() => page.evaluate(() => performance.getEntriesByType("resource").map(entry => new URL(entry.name).pathname)))
    .toContain("/images/projects/gamevision-news.webp");
});

test("the next video poster is prepared without fetching the video", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/casahumedo");
  await page.getByRole("button", { name: "Go to slide 2" }).click();
  await expect.poll(() => page.evaluate(() => performance.getEntriesByType("resource").map(entry => new URL(entry.name).pathname)))
    .toContain("/images/projects/casa-filosofia-video.webp");
  const requested = await page.evaluate(() => performance.getEntriesByType("resource").map(entry => new URL(entry.name).pathname));
  expect(requested).not.toContain("/videos/casa-filosofia-sin-audio.mp4");
});

test("a preloaded image is reused with revalidation cache headers", async ({ page }) => {
  let requests = 0;
  await page.route("**/images/projects/gamevision-detail.webp", async route => {
    requests++;
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), "cache-control": "public, max-age=0, must-revalidate" } });
  });
  const loaded = page.waitForResponse(response => response.url().endsWith("/gamevision-detail.webp"));
  await page.goto("/projects/gamevision");
  await loaded;
  // Esperar a que la precarga termine de descargar (no solo a las cabeceras) para que la prueba no dependa del ritmo.
  await page.waitForFunction(() => performance.getEntriesByType("resource").some(entry => entry.name.endsWith("/gamevision-detail.webp") && (entry as PerformanceResourceTiming).responseEnd > 0));
  await page.getByRole("button", { name: "Next image or video" }).click();
  await page.locator(".gallery-slide img").evaluate(image => (image as HTMLImageElement).decode());
  expect(requests).toBe(1);
});

test("a failed image still prepares the next slide", async ({ page }) => {
  await page.route("**/images/projects/gamevision-search.webp", route => route.abort());
  await page.goto("/projects/gamevision");
  await expect.poll(() => page.evaluate(() => performance.getEntriesByType("resource").map(entry => new URL(entry.name).pathname)))
    .toContain("/images/projects/gamevision-detail.webp");
});

test("project gallery shows only available slides and supports keyboard navigation", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/projects/gamevision");
  const gallery = page.getByRole("region", { name: "Project gallery" });
  await expect(gallery.getByRole("button", { name: /Go to slide/ })).toHaveCount(4);
  await page.goto("/projects/bd-peliculas");
  await expect(gallery.getByRole("img")).toHaveAttribute("src", "/images/projects/bd-peliculas-catalogo.webp");
  await expect(gallery.getByRole("img")).toHaveCSS("object-fit", "contain");
  await expect(gallery.getByRole("button", { name: /Go to slide/ })).toHaveCount(5);
  await gallery.getByRole("button", { name: "Next image or video" }).click();
  await expect(gallery.getByRole("button", { name: "Go to slide 2" })).toHaveAttribute("aria-current", "true");
  await gallery.getByRole("button", { name: "Go to slide 2" }).press("ArrowRight");
  await expect(gallery.getByRole("button", { name: "Go to slide 3" })).toHaveAttribute("aria-current", "true");
  await page.goto("/projects/gamevision");
  await gallery.getByRole("button", { name: "Go to slide 4" }).click();
  await expect(gallery.getByRole("img")).toHaveCSS("clip-path", "none");
  await expect(gallery.getByRole("img")).toHaveCSS("filter", "none");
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
    await expect(video).toHaveAttribute("controls");
    await expect(video).not.toHaveAttribute("autoplay");
    expect(await video.evaluate(element => (element as HTMLVideoElement).paused)).toBe(true);
    await video.evaluate(element => (element as HTMLVideoElement).load());
    await expect.poll(() => video.evaluate(element => (element as HTMLVideoElement).readyState)).toBeGreaterThan(0);
    await video.evaluate(element => (element as HTMLVideoElement).play());
    await expect.poll(() => video.evaluate(element => (element as HTMLVideoElement).paused)).toBe(false);
    await video.evaluate(element => (element as HTMLVideoElement).pause());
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
  await expect(gallery.locator("img")).toHaveAttribute("src", "/images/projects/sync-logo.png");
  await expect(gallery.getByRole("button", { name: "Next image or video" })).toBeDisabled();
});
