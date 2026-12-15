import { expect, test, type Page } from "@playwright/test";

// Placa ⇄ escenario (lib/case-transition) y nombre vivo (CutoutName). Cuenta las View Transitions que se abren.
const countTransitions = (page: Page) => page.addInitScript(() => {
  const w = window as unknown as { __vt: string[] };
  w.__vt = [];
  const start = document.startViewTransition?.bind(document);
  if (start) document.startViewTransition = ((update: ViewTransitionUpdateCallback) => { w.__vt.push(document.documentElement.dataset.vt ?? "open"); return start(update); }) as typeof document.startViewTransition;
});
// Durante una View Transition su capa recibe los clics: se espera a que termine (sin nombres compartidos ni modo vuelta).
const settled = (page: Page) => expect.poll(() => page.evaluate(() => !document.documentElement.dataset.vt && !document.querySelector("[data-vt-shared]"))).toBe(true);
const transitions = (page: Page) => page.evaluate(() => (window as unknown as { __vt: string[] }).__vt);

test("a piece opened from the home sheet returns to its exact place and filter, with and without the Back link", async ({ page }) => {
  await page.setViewportSize({ width: 1728, height: 860 });
  await countTransitions(page);
  await page.goto("/?platform=Android#projects");
  const piece = page.locator("#projects .piece").nth(1);
  await piece.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 40));
  const before = await page.evaluate(() => Math.round(window.scrollY));
  await piece.click();
  await expect(page).toHaveURL(/\/projects\/[\w-]+$/);
  await expect(page.locator(".case-gallery")).toBeVisible();
  await settled(page);
  await page.locator(".case-page .back-link").click();
  await expect(page).toHaveURL(/\/\?platform=Android#projects$/);
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(before);
  await expect(page.locator(".wall-head button[aria-pressed=true]")).toHaveText("Android");
  await settled(page);
  await piece.click();
  await expect(page.locator(".case-gallery")).toBeVisible();
  await settled(page);
  await page.goBack();
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(before);
  await settled(page);
  expect(await transitions(page)).toEqual(["open", "back", "open", "back"]);
  await expect(page.locator("[data-vt-shared]")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.dataset.vt ?? null)).toBeNull();
});

test("reduced motion keeps the name still and navigates without transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await countTransitions(page);
  await page.goto("/");
  await expect(page.locator(".hero-name")).not.toHaveAttribute("data-intro", /.*/);
  await page.waitForTimeout(3000);
  expect(await page.locator(".cutout-piece[style*='--lift']").count()).toBe(0);
  await page.locator("#projects .piece").first().click();
  await expect(page.locator(".case-gallery")).toBeVisible();
  await page.locator(".case-page .back-link").click();
  await expect(page.locator("#projects")).toBeVisible();
  expect(await transitions(page)).toEqual([]);
});

test("the name keeps drifting one or two non-adjacent cut-outs at a time while the cursor rests on the page", async ({ page }) => {
  await page.setViewportSize({ width: 1728, height: 860 });
  await page.goto("/");
  // El cursor quieto dentro del hero (lejos del nombre) no debe callar el aire.
  await page.mouse.move(1300, 700);
  const seen = new Set<number>();
  for (let i = 0; i < 60; i++) {
    const up = await page.locator(".cutout-piece").evaluateAll(els => els.flatMap((el, index) => parseFloat(el.style.getPropertyValue("--lift") || "0") > .05 ? [index] : []));
    expect(up.length).toBeLessThanOrEqual(2);
    if (up.length === 2) expect(Math.abs(up[0] - up[1])).toBeGreaterThan(1);
    up.forEach(index => seen.add(index));
    await page.waitForTimeout(100);
  }
  expect(seen.size).toBeGreaterThan(0);
});
