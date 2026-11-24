import { expect, test } from "@playwright/test";
import { caseStudies } from "../src/data/case-studies";
import { getRouteMetadata } from "../src/lib/route-metadata";

const escapeHtmlAttribute = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

test("each public route returns its own metadata without JavaScript", async ({ request }) => {
  for (const path of ["/", "/projects", ...caseStudies.map(({ id }) => `/projects/${id}`)]) {
    const response = await request.get(path);
    expect(response.ok()).toBeTruthy();
    const html = await response.text();
    const { title, description, canonical } = getRouteMetadata(path, "en");
    const escapedTitle = escapeHtmlAttribute(title);
    const escapedDescription = escapeHtmlAttribute(description);
    expect(html).toContain(`<title>${escapedTitle}</title>`);
    expect(html).toContain(`href="${canonical}"`);
    expect(html).toContain(`property="og:url" content="${canonical}"`);
    expect(html).toContain(`property="og:title" content="${escapedTitle}"`);
    expect(html).toContain(`name="twitter:title" content="${escapedTitle}"`);
    expect(html).toContain(`name="description" content="${escapedDescription}"`);
    expect(html).toContain(`property="og:description" content="${escapedDescription}"`);
    expect(html).toContain(`name="twitter:description" content="${escapedDescription}"`);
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
    await expect(page).toHaveTitle(`${title} - Alejandro Olivares`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://aoe-dev.vercel.app${path.slice(0, -1)}`);
  }
});

test("the hero alias preserves the desktop composition", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#hero");
  const copy = await page.locator(".hero-copy").boundingBox();
  const art = await page.locator(".hero-portrait").boundingBox();
  expect(copy!.x).toBeLessThan(art!.x);
  expect(Math.abs(copy!.y - art!.y)).toBeLessThan(art!.height);
});

test("public pages reflow in both languages at supported widths", async ({ page }, testInfo) => {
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
        if (path === "/") {
          await page.screenshot({ path: testInfo.outputPath(`${lang}-${width}.png`), fullPage: true });
          if (lang === "es" && width === 1440) await page.screenshot({ path: testInfo.outputPath("es-hero.png") });
        }
      }
    }
  }
});

test("home exposes the approved identity, content and contact path", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Alejandro Olivares Escapa");
  await expect(page.getByText("Alejandro Olivares Escapa").first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Before software" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Prepare email" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Prepare email" })).toHaveAttribute("aria-describedby", "contact-email-behavior");
  await expect(page.locator("body")).not.toContainText(/NixNexo|210 issues|9\/10/i);
  await expect(page.getByText("Creators Co.", { exact: true })).toBeVisible();
});

test("project routes survive direct navigation, reload and browser history", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("heading", { name: "My projects in detail", exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("link", { name: /GameVision/ })).toHaveAttribute("href", "/projects/gamevision");
  await page.goto("/projects/gamevision");
  await expect(page.getByRole("heading", { name: "GameVision" })).toBeVisible();
  await expect(page).toHaveTitle("GameVision - Alejandro Olivares");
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
  await page.getByRole("button", { name: "Switch to Spanish" }).click();
  await expect(page.getByRole("heading", { name: "Mis proyectos en detalle", exact: true })).toBeVisible();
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
  const primaryAction = page.getByRole("link", { name: "Explore projects", exact: true });
  const primaryBox = await primaryAction.boundingBox();
  expect(primaryBox?.height).toBeLessThan(60);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  for (const locator of [page.getByRole("button", { name: "Switch to Spanish" }), page.locator(".mobile-nav summary")]) {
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

test("archive navigation starts at the top and Back restores the project section", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore projects", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
  const previousScroll = await page.evaluate(() => window.scrollY);
  await page.getByRole("link", { name: "Explore projects in detail" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator("main")).toBeFocused();
  await page.goBack();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(previousScroll - 20);
  const beforeLanguage = await page.evaluate(() => window.scrollY);
  const toggle = await page.getByRole("button", { name: "Switch to Spanish" }).boundingBox();
  await page.mouse.click(toggle!.x + toggle!.width / 2, toggle!.y + toggle!.height / 2);
  await expect.poll(async () => Math.abs(await page.evaluate(() => window.scrollY) - beforeLanguage)).toBeLessThan(5);
});

test("all cases identify their category and offer available actions", async ({ page }) => {
  for (const project of caseStudies) {
    await page.goto(`/projects/${project.id}`);
    await expect(page.getByText(`Type: ${project.category === "academic" ? "Academic project" : project.category === "professional" ? "Professional context" : "Personal project"}`, { exact: true })).toBeVisible();
    await expect(page.locator(".technology-list li").first()).toBeVisible();
    if (project.privateRepository) await expect(page.getByRole("button", { name: "GitHub repository unavailable" })).toBeDisabled();
    await expect(page.locator(".case-story .case-actions a.button")).toHaveAttribute("href", /^(https:\/\/|mailto:)/);
    await expect(page.locator(".project-media")).toBeVisible();
  }
});

test("desktop cases keep a fixed frame, visible summary and actions in their details", async ({ page }) => {
  for (const width of [1024, 1440]) for (const lang of ["en", "es"]) {
    await page.setViewportSize({ width, height: 939 });
    await page.goto("/");
    await page.evaluate(locale => localStorage.setItem("portfolio-lang", locale), lang);
    let fieldOffsets: number[] | undefined;
    for (const project of caseStudies) {
      await page.goto(`/projects/${project.id}`);
      const info = page.locator(".case-info");
      await expect(info).toContainText(lang === "es" ? "Tipo:" : "Type:");
      await expect(info.getByRole("heading", { name: lang === "es" ? "Descripción" : "Description", exact: true })).toBeVisible();
      await expect(page.locator(".case-summary")).toBeVisible();
      expect(Number(await info.locator(".case-type strong").evaluate(element => getComputedStyle(element).fontWeight))).toBeGreaterThanOrEqual(600);
      const image = await page.locator(".case-gallery .project-media").boundingBox();
      expect(image!.height).toBe(416);
      expect((await info.boundingBox())!.height, `${project.id} ${lang}`).toBe(416);
      const top = (await info.boundingBox())!.y;
      const offsets = [(await info.locator(".case-type").boundingBox())!.y - top, (await info.locator(".case-technologies").boundingBox())!.y - top];
      if (fieldOffsets) offsets.forEach((offset, index) => expect(Math.abs(offset - fieldOffsets![index])).toBeLessThan(1));
      fieldOffsets = offsets;
      await expect(info.locator(".case-actions")).toHaveCount(0);
      await expect(page.locator(".case-story .case-actions a")).toHaveAttribute("href", /^(https:\/\/|mailto:)/);
      if (project.id === "sync-app" || project.id === "casahumedo") {
        await expect(page.locator(".case-media-note:visible, .case-mobile-note:visible")).toHaveCount(1);
      }
    }
  }
});

test("the case template keeps its frame with short and standard descriptions", async ({ page }) => {
  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/projects/gamevision");
    for (const text of ["A short project description.", "A project description with context, platform and implementation details. ".repeat(3)]) {
      await page.locator(".case-overview").evaluate((element, copy) => { element.textContent = copy; }, text);
      const overview = await page.locator(".case-overview").boundingBox();
      const type = await page.locator(".case-type").boundingBox();
      const actions = await page.locator(".case-actions").boundingBox();
      const story = await page.locator(".case-story").boundingBox();
      expect(type!.y).toBeGreaterThanOrEqual(overview!.y + overview!.height);
      expect((await page.locator(".case-info").boundingBox())!.height).toBe(416);
      expect(actions!.y).toBeGreaterThan(story!.y);
      expect(await page.locator(".case-overview").evaluate(element => element.scrollHeight <= element.clientHeight + 1)).toBe(true);
      await page.locator(".case-actions").scrollIntoViewIfNeeded();
      await expect(page.locator(".case-actions a")).toBeVisible();
    }
  }
});

test("AI cases offer contact without an unavailable repository button", async ({ page }) => {
  for (const id of ["copiloto-cerebro", "ae-agent-harness"]) {
    await page.goto(`/projects/${id}`);
    await expect(page.getByRole("button", { name: "GitHub repository unavailable" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Ask about this project" })).toHaveAttribute("href", /^mailto:/);
  }
  const note = page.getByText("Conceptual illustrations, not screenshots of an application.");
  await expect(page.locator(".case-story").getByText("Conceptual illustrations, not screenshots of an application.")).toBeVisible();
  await expect(note).toHaveCount(1);
});

test("Back restores an archive entry that was never scrolled", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1400 });
  await page.goto("/projects");
  await page.getByRole("link", { name: /GameVision/ }).click();
  await expect(page.locator("main")).toBeFocused();
  await page.setViewportSize({ width: 1280, height: 700 });
  await page.evaluate(() => window.scrollTo(0, 120));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(120);
  await page.goBack();
  await expect(page).toHaveURL(/\/projects$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("reduced motion keeps the portrait static and the experience readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#experience");
  await expect(page.getByText("Creators Co.", { exact: true })).toBeVisible();
  expect(await page.locator(".hero-portrait").evaluate(element => getComputedStyle(element).animationName)).toBe("none");
  await expect(page.getByRole("list", { name: "Based in software development" }).locator(":scope > li")).toHaveCount(3);
});

test("Back preserves manual scrolling after arriving at a home anchor", async ({ page }) => {
  await page.goto("/#projects");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
  await page.evaluate(() => window.scrollBy(0, 300));
  const previous = await page.evaluate(() => window.scrollY);
  const nav = await page.locator(".desktop-nav").getByRole("link", { name: "Projects", exact: true }).boundingBox();
  await page.mouse.click(nav!.x + nav!.width / 2, nav!.y + nav!.height / 2);
  await expect(page).toHaveURL(/\/projects$/);
  await page.goBack();
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBe(Math.round(previous));
});

test("experience remains readable on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/#experience");
  await expect(page.getByRole("list", { name: "Software development" }).locator(":scope > li")).toHaveCount(3);
  const previous = page.getByRole("button", { name: "Before software" });
  await expect(previous).toHaveAttribute("aria-expanded", "true");
  await previous.focus();
  await page.keyboard.press("Enter");
  await expect(previous).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("list", { name: "Before software" }).locator(":scope > li")).toHaveCount(4);
  await expect(page.getByText("Hilton Foods", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("detail return follows its origin and direct links fall back to the archive", async ({ page }) => {
  await page.goto("/#projects");
  await page.locator(".project-grid").getByRole("link", { name: /GameVision/ }).click();
  await expect(page.locator(".case-page .project-meta")).toHaveCount(0);
  await page.locator(".case-page .back-link").click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator("#projects")).toBeInViewport();
  await page.goto("/projects");
  await page.locator(".archive-list").getByRole("link", { name: /GameVision/ }).click();
  await page.locator(".case-page .back-link").click();
  await expect(page).toHaveURL(/\/projects$/);
  await page.goto("/projects/gamevision");
  await expect(page.locator(".case-page .back-link")).toHaveAttribute("href", "/projects");
});
