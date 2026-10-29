import { test, expect } from "@playwright/test";

test("section headings and labels align to the shared page gutter", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  const alignment = await page.locator("main section[id]").evaluateAll((sections) =>
    sections.flatMap((section) => {
      const heading = section.querySelector("h2");
      const label = section.querySelector(".tracking-label");
      if (!heading || !label) return [];
      return [{
        id: section.id,
        headingLeft: heading.getBoundingClientRect().left,
        labelLeft: label.getBoundingClientRect().left,
      }];
    }),
  );

  expect(alignment.length).toBeGreaterThan(0);
  for (const section of alignment) {
    expect(
      Math.abs(section.headingLeft - section.labelLeft),
      `${section.id} heading and label should share a left edge`,
    ).toBeLessThan(1);
  }
});

test("keyboard users can skip to the main content", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");

  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("#hero")).toBeFocused();
});

test("defers the 3D chunk on desktop and does not request it on mobile", async ({ browser }) => {
  const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const desktopRequests: string[] = [];
  desktop.on("request", (request) => {
    if (/\/assets\/HeroScene-[^/]+\.js/.test(new URL(request.url()).pathname)) {
      desktopRequests.push(request.url());
    }
  });

  await desktop.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  expect(desktopRequests).toHaveLength(0);
  await desktop.waitForTimeout(1_000);
  expect(desktopRequests).toHaveLength(1);
  await desktop.close();

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const mobileRequests: string[] = [];
  mobile.on("request", (request) => {
    if (/\/assets\/HeroScene-[^/]+\.js/.test(new URL(request.url()).pathname)) {
      mobileRequests.push(request.url());
    }
  });

  await mobile.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  await mobile.waitForTimeout(1_000);
  expect(mobileRequests).toHaveLength(0);
  await mobile.close();
});
