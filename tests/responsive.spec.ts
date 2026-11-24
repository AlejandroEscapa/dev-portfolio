import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { caseStudies } from "../src/data/case-studies";

const sizes = [[320, 740], [390, 844], [600, 960], [768, 1024], [820, 1180], [1024, 768], [844, 390], [1440, 900]];
const routes = ["/", "/projects", ...caseStudies.map(project => `/projects/${project.id}`), "/missing", "/projects/missing"];

for (const [width, height] of sizes) for (const lang of ["en", "es"]) {
  test(`${lang} routes reflow at ${width}x${height}`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(locale => localStorage.setItem("portfolio-lang", locale), lang);
    for (const route of routes) {
      await page.goto(route);
      await page.locator("main h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${route} ${lang}`).toBeLessThanOrEqual(width);
      const clipped = await page.locator("main").evaluate(main => {
        const issues: string[] = [];
        for (const item of main.querySelectorAll<HTMLElement>("h1,h2,h3,h4,p,li,a.button,button")) {
          if (item.closest('.tools-grid, [aria-hidden="true"]')) continue;
          const style = getComputedStyle(item);
          if (!item.getClientRects().length || style.visibility === "hidden" || style.display === "none") continue;
          const rect = item.getBoundingClientRect();
          if (rect.left < -1 || rect.right > innerWidth + 1) issues.push(item.textContent!.trim().slice(0, 70));
          if (item.scrollWidth > item.clientWidth + 2 && style.overflowX === "hidden") issues.push(`clipped: ${item.textContent!.trim().slice(0, 60)}`);
        }
        return issues;
      });
      expect(clipped, `${route} ${lang} ${width}`).toEqual([]);
      if (process.env.RESPONSIVE_CAPTURE && ["/", "/projects", "/projects/sync-app", "/projects/casahumedo"].includes(route)) {
        const folder = `.taste-skill/responsive/${process.env.RESPONSIVE_CAPTURE}`;
        mkdirSync(folder, { recursive: true });
        await page.screenshot({ path: `${folder}/${lang}-${width}x${height}-${route.replaceAll("/", "_") || "home"}.png`, fullPage: true });
      }
    }
  });
}

for (const width of [320, 390, 768, 820, 1024]) {
  test(`touch stack and contact fit at ${width}px`, async ({ browser, browserName }) => {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, hasTouch: true, isMobile: browserName !== "firefox" });
    const page = await context.newPage();
    await page.goto("/#stack");
    if (width <= 760) {
      expect(await page.locator(".tools-card").first().evaluate(element => element.getBoundingClientRect().height)).toBeLessThanOrEqual(400);
    }
    for (const name of ["Mobile", "Frontend", "Backend & data", "Applied AI"]) {
      const button = page.getByRole("button", { name, exact: true });
      await button.tap();
      const panel = page.getByRole("region", { name, exact: true });
      await expect(panel).toBeVisible();
      const clipped = await panel.evaluate(element => {
        const card = element.closest("article")!.getBoundingClientRect();
        const strip = element.closest(".tools-grid")!.getBoundingClientRect();
        return [...element.querySelectorAll("p, h4, li")].filter(item => {
          const r = item.getBoundingClientRect();
          return r.left < Math.max(card.left, strip.left) - 1 || r.right > Math.min(card.right, strip.right) + 1 || r.bottom > card.bottom + 1;
        }).map(item => item.textContent);
      });
      expect(clipped, name).toEqual([]);
    }
    await page.goto("/#contact");
    const message = page.getByLabel("Message", { exact: true });
    await message.fill("A longer message\n".repeat(15));
    expect(await message.evaluate(element => {
      const style = getComputedStyle(element);
      return style.overflowY !== "hidden" || element.scrollHeight <= element.clientHeight;
    })).toBe(true);
    await context.close();
  });
}

test("200 percent text remains readable on mobile and tablet", async ({ page }) => {
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/projects", "/projects/sync-app"]) {
      await page.goto(route);
      await page.locator("main h1").waitFor();
      await page.addStyleTag({ content: "html { font-size: 200%; }" });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(width);
    }
  }
});

test("mobile menu can be dismissed with Escape without losing keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator(".mobile-nav summary");
  await toggle.click();
  await expect(page.locator(".mobile-nav")).toHaveAttribute("open", "");
  await page.locator(".mobile-nav a").first().focus();
  await page.keyboard.press("Escape");
  await expect(page.locator(".mobile-nav")).not.toHaveAttribute("open");
  await expect(toggle).toBeFocused();
});

test("touch swipes scroll the stack horizontally and the page vertically", async ({ browser, browserName }) => {
  test.skip(browserName !== "chromium", "Touch gesture synthesis uses the Chromium DevTools protocol.");
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto("/#stack");
  const gallery = page.locator(".tools-grid");
  await gallery.scrollIntoViewIfNeeded();
  const box = (await gallery.boundingBox())!;
  const session = await context.newCDPSession(page);
  const swipe = async (x: number, y: number, dx: number, dy: number) => {
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 8; i++) await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + dx * i / 8, y: y + dy * i / 8 }] });
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  };
  await swipe(box.x + box.width - 30, box.y + 100, -160, 0);
  await expect.poll(() => gallery.evaluate(element => element.scrollLeft)).toBeGreaterThan(20);
  expect(await page.locator('.tools-card.is-open').count()).toBe(0);
  const before = await page.evaluate(() => scrollY);
  await swipe(box.x + 120, box.y + 220, 0, -120);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before + 20);
  await context.close();
});
