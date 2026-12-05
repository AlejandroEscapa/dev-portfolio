import { expect, test } from "@playwright/test";

test("the project archive keeps the catalogue order across its sheets and reflows at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto("/projects");
  await expect(page.locator(".archive-page .wall")).toHaveCount(3);
  const pieces = page.locator(".archive-page .piece");
  await expect(pieces).toHaveCount(7);
  for (const [index, name] of ["GameVision", "MatchVision", "Sync", "BD Películas", "Casa Húmedo", "Copilot", "Agent Harness"].entries()) await expect(pieces.nth(index)).toContainText(name);
  for (const wall of await page.locator(".archive-page .wall").all()) {
    const plates = await wall.locator(".piece-plate").evaluateAll(list => list.map(plate => plate.getBoundingClientRect()).map(({ width, height }) => ({ width, height })));
    expect(plates.length).toBeGreaterThan(0);
    for (const { width, height } of plates) {
      expect(Math.abs(width - height)).toBeLessThanOrEqual(1);
      expect(Math.abs(width - plates[0].width)).toBeLessThanOrEqual(1);
      expect(Math.abs(height - plates[0].height)).toBeLessThanOrEqual(1);
    }
  }
  await page.setViewportSize({ width: 320, height: 740 });
  let bottom = 0;
  for (const piece of await pieces.all()) {
    const box = await piece.boundingBox();
    expect(box!.y).toBeGreaterThanOrEqual(bottom - 2);
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    bottom = box!.y + box!.height - 2;
  }
});

test("the home sheet filters by platform through the URL and ends with the signed cell", async ({ page }) => {
  await page.goto("/");
  const wall = page.locator("#projects");
  await expect(wall.locator(".piece")).toHaveCount(7);
  await expect(wall.locator(".piece-signed")).toBeVisible();
  await wall.getByRole("button", { name: "AI systems" }).click();
  await expect(page).toHaveURL(/\?platform=AI/);
  await expect(wall.getByRole("button", { name: "AI systems" })).toHaveAttribute("aria-pressed", "true");
  await expect(wall.locator(".piece")).toHaveCount(2);
  await expect(wall.locator(".piece-signed")).toHaveCount(0);
  await expect(wall.locator(".pieces > *")).toHaveCount(2);
  const [first, second] = await wall.locator(".piece").evaluateAll(list => list.map(piece => piece.getBoundingClientRect().y));
  expect(Math.abs(first - second)).toBeLessThanOrEqual(1);
  await page.reload();
  await expect(wall.locator(".piece")).toHaveCount(2);
});
