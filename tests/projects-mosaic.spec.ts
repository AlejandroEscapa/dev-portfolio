import { expect, test } from "@playwright/test";

test("separate project lists keep their order and reflow at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto("/projects?area=projects");
  const cards = page.locator(".archive-row");
  await expect(cards).toHaveCount(5);
  for (const [index, name] of ["GameVision", "MatchVision", "Casa Húmedo", "BD Películas", "Sync App"].entries()) await expect(cards.nth(index)).toContainText(name);
  await page.setViewportSize({ width: 320, height: 740 });
  let bottom = 0;
  for (const card of await cards.all()) {
    const box = await card.boundingBox();
    expect(box!.y).toBeGreaterThanOrEqual(bottom);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    bottom = box!.y + box!.height;
  }
  await page.goto("/projects?area=ai");
  await expect(cards).toHaveCount(2);
  await expect(cards.nth(0)).toContainText("Incident Copilot");
  await expect(cards.nth(1)).toContainText("AE Agent Harness");
});
