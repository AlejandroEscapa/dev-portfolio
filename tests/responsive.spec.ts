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
          if (item.closest('[aria-hidden="true"]')) continue;
          // Horizontal scrollers keep cards past the edge on purpose: they are reached by scrolling.
          let scroller = item.parentElement;
          while (scroller && scroller !== main && !(["auto", "scroll"].includes(getComputedStyle(scroller).overflowX) && scroller.scrollWidth > scroller.clientWidth)) scroller = scroller.parentElement;
          if (scroller && scroller !== main) continue;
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
  test(`touch contact fits at ${width}px`, async ({ browser, browserName }) => {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, hasTouch: true, isMobile: browserName !== "firefox" });
    const page = await context.newPage();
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


for (const width of [1440, 390]) {
  test(`hero signature clears the name at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/es");
    await page.evaluate(() => document.fonts.ready);
    const { sigBottom, capTop } = await page.evaluate(() => {
      // Baseline from a zero-size inline marker; glyph extents from canvas metrics of the computed font.
      const baseline = (el: Element) => {
        const marker = document.createElement("span");
        marker.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
        el.prepend(marker);
        const y = marker.getBoundingClientRect().bottom;
        marker.remove();
        return y;
      };
      const metrics = (el: Element, text: string) => {
        const cs = getComputedStyle(el);
        const ctx = document.createElement("canvas").getContext("2d")!;
        ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        return ctx.measureText(text);
      };
      const first = document.querySelector(".hero-sign")!;
      const last = document.querySelector(".hero h1")!;
      return {
        sigBottom: baseline(first) + metrics(first, "Alejandro").actualBoundingBoxDescent,
        capTop: baseline(last) - metrics(last, "O").actualBoundingBoxAscent,
      };
    });
    expect(sigBottom).toBeLessThanOrEqual(capTop + 2);
  });
}

test("header signature waits until the hero signature scrolls away", async ({ page }) => {
  await page.goto("/es");
  const brand = page.locator(".site-header .wordmark");
  await expect(brand).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, document.getElementById("hero-brand")!.getBoundingClientRect().bottom + window.scrollY));
  await expect(brand).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(brand).toBeHidden();
  await page.goto("/es/projects");
  await expect(brand).toBeVisible();
});
