import { test, expect } from "@playwright/test";

test("certifications form a two by two grid on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 800 });
  await page.goto("/#education");
  const grid = page.locator(".credential-grid");
  const cards = grid.locator("article");
  await expect(cards).toHaveCount(4);
  const boxes = await cards.evaluateAll(items => items.map(item => { const { x, y } = item.getBoundingClientRect(); return { x, y }; }));
  expect(boxes[0].y).toBe(boxes[1].y);
  expect(boxes[2].y).toBe(boxes[3].y);
  expect(boxes[2].y).toBeGreaterThan(boxes[0].y);
  expect(boxes[1].x).toBeGreaterThan(boxes[0].x);
  await expect(grid.getByRole("link")).toHaveCount(3);
  await expect(grid.getByRole("link", { name: "View credential: Bootcamp IA & Agentes Autónomos", exact: true })).toHaveAttribute("href", "https://aula.elev8.school/cert/1940306502CF");
  await expect(grid.getByRole("note", { name: "Credential unavailable" })).toBeVisible();
});

test("certifications stack without horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/#education");
  const cards = page.locator(".credential-grid article");
  const boxes = await cards.evaluateAll(items => items.map(item => { const { x, y } = item.getBoundingClientRect(); return { x, y }; }));
  expect(boxes).toHaveLength(4);
  expect(boxes.every(box => box.x === boxes[0].x)).toBeTruthy();
  expect(boxes[3].y).toBeGreaterThan(boxes[0].y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});

test("credential logos and backgrounds load", async ({ page }) => {
  await page.goto("/#education");
  const images = page.locator(".credential-card img");
  await expect(images).toHaveCount(8);
  await expect.poll(() => images.evaluateAll(items => items.every(item => (item as HTMLImageElement).complete && (item as HTMLImageElement).naturalWidth > 0))).toBeTruthy();
});
