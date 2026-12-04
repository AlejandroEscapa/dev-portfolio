import { expect, test, type Page } from "@playwright/test";

const rootSize = (page: Page) => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));

for (const [width, size] of [[1920, 16], [1440, 14.4], [1025, 14.4], [1024, 16], [390, 16]] as const) {
  test(`root size at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(await rootSize(page)).toBeCloseTo(size, 1);
  });
}

test("desktop text and buttons keep their minimum sizes", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of ["/", "/es", "/projects", "/es/projects", "/projects/agent-harness", "/es/projects/casahumedo"]) {
    await page.goto(route);
    await page.locator("main h1").waitFor();
    const small = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>("body *")]
      .filter(e => e.getClientRects().length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent!.trim()) && !e.closest("svg"))
      .filter(e => parseFloat(getComputedStyle(e).fontSize) < 12).map(e => `${e.tagName}.${e.className}`));
    expect(small, route).toEqual([]);
    const buttons = await page.locator("a.button:visible, button.button:visible").evaluateAll(b => b.map(x => x.getBoundingClientRect()).map(r => Math.min(r.width, r.height)));
    for (const side of buttons) expect(Math.round(side * 100) / 100, route).toBeGreaterThanOrEqual(44);
  }
});

test("visitor text size still applies", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of ["/", "/projects", "/projects/agent-harness"]) {
    await page.goto(route);
    await page.locator("main h1").waitFor();
    await page.addStyleTag({ content: "html { font-size: 200%; }" });
    expect(await rootSize(page)).toBe(32);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(1440);
  }
});

test("the scale is relative to the browser font size", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const declared = await page.evaluate(() => [...document.styleSheets].flatMap(s => [...s.cssRules])
    .filter((r): r is CSSMediaRule => r instanceof CSSMediaRule && /min-width: ?1025px|width >= ?1025px/.test(r.conditionText))
    .flatMap(r => [...r.cssRules] as CSSStyleRule[]).find(r => r.selectorText === "html")?.style.fontSize);
  // Fluid between 90 % and 100 % of the visitor's own size; both bounds stay relative.
  expect(declared).toMatch(/^clamp\(90%, .+, 100%\)$/);
});

test("section headings use the large editorial scale at 1440px", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es");
  const metrics = (selector: string) => page.locator(selector).first().evaluate(e => {
    const s = getComputedStyle(e);
    return { size: parseFloat(s.fontSize), weight: s.fontWeight };
  });
  for (const selector of ["#projects h2", "#stack h2", "#ai-workflow h2", "#experience h2"]) {
    const m = await metrics(selector);
    expect(m.size, selector).toBeGreaterThanOrEqual(48);
    expect(m.weight, selector).toBe("300");
  }
  expect((await metrics("#education h2")).size).toBeGreaterThanOrEqual(38);
  expect((await metrics("#certifications-heading")).size).toBeGreaterThanOrEqual(38);
  await page.goto("/es/projects");
  expect((await metrics("main h1")).size).toBeGreaterThanOrEqual(48);
});
