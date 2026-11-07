import { test, expect } from "@playwright/test";

test("certification arrows navigate and reflect the ends", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 800 });
  await page.goto("/#education");
  const previous = page.getByRole("button", { name: "Previous certifications" });
  const next = page.getByRole("button", { name: "Next certifications" });
  const rail = page.locator("#credential-rail");
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();
  await next.click();
  await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await expect(previous).toBeEnabled();
  await rail.evaluate(el => { el.scrollLeft = el.scrollWidth; });
  await expect(next).toBeDisabled();
  await previous.click();
  await expect(next).toBeEnabled();
});

test("mobile rail keeps all credentials reachable with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#education");
  const rail = page.locator("#credential-rail");
  await expect(rail.locator("article")).toHaveCount(4);
  await page.getByRole("button", { name: "Next certifications" }).click();
  await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await rail.evaluate(el => { el.scrollLeft = el.scrollWidth; });
  await expect(page.getByRole("note", { name: "Credential unavailable" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});


test("credential logos and backgrounds load", async ({ page }) => {
  await page.goto("/#education");
  const images = page.locator(".credential-card img");
  await expect(images).toHaveCount(8);
  await expect.poll(() => images.evaluateAll(items => items.every(item => (item as HTMLImageElement).complete && (item as HTMLImageElement).naturalWidth > 0))).toBeTruthy();
});


test("mouse dragging scrolls cards without activating a credential, while clicks still open it", async ({ page, context }) => {
  await page.setViewportSize({ width: 900, height: 800 });
  await page.goto("/#education");
  const rail = page.locator("#credential-rail");
  const link = rail.getByRole("link").first();
  await link.scrollIntoViewIfNeeded();
  const box = await link.boundingBox();
  if (!box) throw new Error("Credential link is not visible");
  let popups = 0;
  context.on("page", () => { popups++; });
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x - 150, box.y + box.height / 2, { steps: 12 });
  await page.mouse.up();
  await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  expect(popups).toBe(0);
  await rail.evaluate(el => { el.scrollLeft = 0; });
  const popupPromise = page.waitForEvent("popup");
  await link.click();
  const popup = await popupPromise;
  await popup.close();
});
