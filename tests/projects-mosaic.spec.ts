import { expect, test } from "@playwright/test";

test("grouped project archive keeps its order and reflows at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto("/projects?area=projects");
  const cards = page.locator(".archive-row");
  await expect(cards).toHaveCount(7);
  for (const [index, name] of ["GameVision", "MatchVision", "Sync App", "BD Películas", "Casa Húmedo", "Copilot", "AE Agent Harness"].entries()) await expect(cards.nth(index)).toContainText(name);
  await page.setViewportSize({ width: 320, height: 740 });
  let bottom = 0;
  for (const card of await cards.all()) {
    const box = await card.boundingBox();
    expect(box!.y).toBeGreaterThanOrEqual(bottom);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    bottom = box!.y + box!.height;
  }
});
