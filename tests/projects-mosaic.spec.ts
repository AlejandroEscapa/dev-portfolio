import { expect, test } from "@playwright/test";

test("projects are grouped in the agreed order and reflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto("/projects");
  const groups = page.locator(".archive-group");
  await expect(groups).toHaveCount(4);
  await expect(groups.nth(0).locator(".archive-row")).toHaveCount(2);
  await expect(groups.nth(1).locator(".archive-row")).toHaveCount(2);
  await expect(groups.nth(2).locator(".archive-row")).toHaveCount(1);
  await expect(groups.nth(2)).toContainText("Sync App");
  await expect(groups.nth(3)).toContainText("AE Agent Harness");
  const masters = await groups.nth(0).locator(".archive-row").all();
  const first = await masters[0].boundingBox();
  const second = await masters[1].boundingBox();
  expect(first!.y).toBe(second!.y);
  expect(first!.width).toBeCloseTo(second!.width, 0);
  await page.setViewportSize({ width: 320, height: 740 });
  const cards = await page.locator(".archive-row").all();
  let bottom = 0;
  for (const card of cards) {
    const box = await card.boundingBox();
    expect(box!.y).toBeGreaterThanOrEqual(bottom);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    bottom = box!.y + box!.height;
  }
});
