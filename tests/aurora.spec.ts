import { test, expect } from '@playwright/test';

test('la aurora responde al scroll y se detiene con movimiento reducido', async ({ page }) => {
  await page.goto('/');
  const background = page.getByTestId('aurora-background');
  await expect(background).toHaveAttribute('aria-hidden', 'true');
  await expect(background).toHaveCSS('pointer-events', 'none');
  const layer = background.locator('div').first();
  const start = await layer.evaluate(el => getComputedStyle(el).transform);
  await page.evaluate(() => window.scrollTo(0, 900));
  await expect.poll(() => layer.evaluate(el => getComputedStyle(el).transform)).not.toBe(start);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(layer).toHaveCSS('transform', 'none');
  await page.evaluate(() => window.scrollTo(0, 1800));
  await expect(layer).toHaveCSS('transform', 'none');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
