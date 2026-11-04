import { expect, test } from "@playwright/test";
import { caseStudies } from "../src/data/case-studies";
import { getRouteMetadata } from "../src/lib/route-metadata";

test("each public route returns its own metadata without JavaScript", async ({ request }) => {
  for (const path of ["/", "/projects", ...caseStudies.map(({ id }) => `/projects/${id}`)]) {
    const response = await request.get(path);
    expect(response.ok()).toBeTruthy();
    const html = await response.text();
    const { title, description, canonical } = getRouteMetadata(path, "en");
    expect(html).toContain(`<title>${title}</title>`);
    expect(html).toContain(`href="${canonical}"`);
    expect(html).toContain(`property="og:url" content="${canonical}"`);
    expect(html).toContain(`property="og:title" content="${title}"`);
    expect(html).toContain(`name="twitter:title" content="${title}"`);
    expect(html).toContain(`name="description" content="${description}"`);
    expect(html).toContain(`property="og:description" content="${description}"`);
    expect(html).toContain(`name="twitter:description" content="${description}"`);
  }
});

test("mobile menu closes after navigating to a home section", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await page.locator(".mobile-nav summary").click();
  await page.locator(".mobile-nav").getByRole("link", { name: "Contact" }).click();
  await expect(page.locator(".mobile-nav")).not.toHaveAttribute("open", "");
  await expect(page).toHaveURL(/#contact$/);
});

test("trailing slashes keep the metadata of known routes", async ({ page }) => {
  for (const [path, title] of [["/projects/", "Projects"], ["/projects/gamevision/", "GameVision"]]) {
    await page.goto(path);
    await expect(page).toHaveTitle(`${title} — Alejandro Olivares Escapa`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://aoe-dev.vercel.app${path.slice(0, -1)}`);
  }
});

test("the hero alias preserves the desktop composition", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#hero");
  const copy = await page.locator(".hero-copy").boundingBox();
  const art = await page.locator(".hero-art").boundingBox();
  expect(copy!.x).toBeLessThan(art!.x);
  expect(Math.abs(copy!.y - art!.y)).toBeLessThan(art!.height);
});

test("public pages reflow in both languages at supported widths", async ({ page }) => {
  test.setTimeout(120_000);
  const paths = ["/", "/projects", ...caseStudies.map(({ id }) => `/projects/${id}`), "/missing"];
  for (const lang of ["en", "es"]) {
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of paths) {
        await page.goto(path);
        await page.evaluate((value) => localStorage.setItem("portfolio-lang", value), lang);
        await page.reload();
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
        await expect(page.locator("h1")).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${lang} ${width}px ${path}`).toBe(true);
      }
    }
  }
});

test("home exposes the approved identity, content and contact path", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Software, made useful.");
  await expect(page.getByText("Alejandro Olivares Escapa").first()).toBeVisible();
  await expect(page.getByText(/three years working in hospitality/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Email Alejandro" })).toHaveAttribute("href", /^mailto:/);
  await expect(page.getByText(/opens your email app/)).toBeVisible();
  await expect(page.locator("body")).not.toContainText(/warehouse management|Creators Co|Leasba|NixNexo|210 issues/i);
});

test("project routes survive direct navigation, reload and browser history", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("heading", { name: "Projects" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("link", { name: /GameVision/ })).toHaveAttribute("href", "/projects/gamevision");
  await page.goto("/projects/gamevision");
  await expect(page.getByRole("heading", { name: "GameVision" })).toBeVisible();
  await expect(page).toHaveTitle("GameVision — Alejandro Olivares Escapa");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://aoe-dev.vercel.app/projects/gamevision");
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", "https://aoe-dev.vercel.app/projects/gamevision");
  await page.reload();
  await expect(page.getByRole("link", { name: "View repository" })).toHaveAttribute("href", "https://github.com/AlejandroEscapa/GameVisionTFM");
  await page.goBack();
  await expect(page).toHaveURL(/\/projects$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/projects\/gamevision$/);
});

test("JavaScript-off visitors still get a bilingual contact path", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /JavaScript is disabled/ })).toBeVisible();
  await expect(page.getByText(/Este portfolio necesita JavaScript/)).toBeVisible();
  await expect(page.getByRole("link", { name: "alejandro.oliesc97@gmail.com" }).first()).toHaveAttribute("href", "mailto:alejandro.oliesc97@gmail.com");
  await context.close();
});

test("unknown project IDs render the localized NotFound page", async ({ page }) => {
  await page.goto("/projects/not-a-project");
  await expect(page.getByRole("heading", { name: "404" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
});

test("language switch keeps project URLs stable", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Switch language" }).click();
  await expect(page.getByRole("heading", { name: "Proyectos" })).toBeVisible();
  await page.getByRole("link", { name: /GameVision/ }).click();
  await expect(page).toHaveURL(/\/projects\/gamevision$/);
  await expect(page.getByRole("heading", { name: "GameVision" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Tecnologías" })).toBeVisible();
});

test("mobile reflows at 320px and reduced motion disables smooth scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const primaryAction = page.getByRole("link", { name: "Explore projects" });
  const primaryBox = await primaryAction.boundingBox();
  expect(primaryBox?.height).toBeLessThan(60);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  for (const locator of [page.getByRole("button", { name: "Switch language" }), page.locator(".mobile-nav summary")]) {
    const box = await locator.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);
  }
});

test("keyboard users can skip navigation and focus the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});
