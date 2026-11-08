import { expect, test } from "@playwright/test";

test("the project mosaic keeps its order and fills incomplete rows", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto("/projects");
  const grid = page.locator(".archive-list");
  const cards = grid.locator(".archive-row");
  await expect(cards).toHaveCount(5);
  for (const count of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    const layout = await grid.evaluate((element, total) => {
      const originals = Array.from(element.children).slice(0, 5).map(card => card.cloneNode(true));
      element.replaceChildren(...Array.from({ length: total }, (_, i) => originals[i % originals.length].cloneNode(true)));
      const boxes = Array.from(element.children, child => child.getBoundingClientRect());
      const gridBox = element.getBoundingClientRect();
      return { boxes: boxes.map(({ x, y, width, height }) => ({ x, y, width, height })), right: gridBox.right };
    }, count);
    const last = layout.boxes.at(-1)!;
    expect(last.x + last.width).toBeCloseTo(layout.right, 0);
    for (let i = 1; i < layout.boxes.length; i++) expect(layout.boxes[i].y).toBeGreaterThanOrEqual(layout.boxes[i - 1].y);
  }
});
