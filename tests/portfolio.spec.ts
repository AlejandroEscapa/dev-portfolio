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
  await page.locator(".mobile-nav").getByRole("link", { name: "Let's talk" }).click();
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
  await expect(page.getByRole("heading", { level: 1, name: "Alejandro Olivares Escapa" })).toBeVisible();
  await expect(page.getByRole("link", { name: "View projects", exact: true })).toHaveAttribute("href", "/#projects");
  await expect(page.getByRole("button", { name: "Contact me" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Contact me" })).toHaveAttribute("aria-describedby", "contact-email-behavior");
  await expect(page.locator("body")).not.toContainText(/NixNexo|210 issues|9[/]10/i);
  await expect(page.getByRole("heading", { name: /Creators Co./ })).toBeVisible();
  await expect(page.locator("#education").getByRole("heading", { level: 2 })).toHaveText(["Education"]);
  await expect(page.locator("#education").getByRole("heading", { level: 3, name: "Certifications" })).toBeVisible();
});

test("project routes survive direct navigation, reload and browser history", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("heading", { name: "Project archive", exact: true })).toBeVisible();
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
  await expect(page.getByRole("link", { name: /^Alejandro Olivares Escapa/ })).toHaveAttribute("href", "/");
});

test("language switch keeps project URLs stable", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Switch to Spanish" }).click();
  await expect(page.getByRole("heading", { name: "Archivo de proyectos", exact: true })).toBeVisible();
  await page.getByRole("link", { name: /GameVision/ }).click();
  await expect(page).toHaveURL(/\/projects\/gamevision$/);
  await expect(page.getByRole("heading", { name: "GameVision" })).toBeVisible();
  await page.reload();
  await expect(page.locator(".project-metadata").getByText("Mi papel", { exact: true })).toBeVisible();
});

test("mobile reflows at 320px and reduced motion disables smooth scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const primaryAction = page.getByRole("link", { name: "View projects", exact: true });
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
  // Esperar a que React pinte la página: un Tab antes de la hidratación no llega al enlace (fallaba 1 de cada 5).
  await page.locator("main h1").waitFor();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});

test("archive navigation starts at the top and Back restores the project section", async ({ page }) => {
  await page.goto("/");
  // Settle the layout first: the saved position is taken at navigation time.
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole("link", { name: "View projects", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
  const previousScroll = await page.evaluate(() => window.scrollY);
  // A real mouse click: Playwright's own click may scroll the page first, which would change the position being saved.
  const nav = await page.locator(".desktop-nav").getByRole("link", { name: "Projects", exact: true }).boundingBox();
  await page.mouse.click(nav!.x + nav!.width / 2, nav!.y + nav!.height / 2);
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
    await expect(page.locator(".case-first .project-metadata")).toContainText(project.category === "academic" ? /Master’s|Thesis/ : project.category === "professional" ? "Professional" : "Personal");
    if (project.state === "in-development") await expect(page.locator(".case-first .project-metadata")).toContainText("In development");
    await expect(page.locator(".project-metadata dd").last()).toBeVisible();
    await expect(page.getByRole("button", { name: "GitHub repository unavailable" })).toHaveCount(0);
    await expect(page.locator(".project-actions a.button").first()).toHaveAttribute("href", /^(https:\/\/|mailto:)/);
    await expect(page.locator(".project-media")).toBeVisible();
  }
});

test("project showcases place the header beside the gallery and the story below", async ({ page }) => {
  for (const width of [1024, 1440]) for (const lang of ["en", "es"]) {
    await page.setViewportSize({ width, height: 939 });
    await page.goto("/");
    await page.evaluate(locale => localStorage.setItem("portfolio-lang", locale), lang);
    for (const project of caseStudies) {
      await page.goto(`/projects/${project.id}`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.locator(".project-value")).toBeVisible();
      await expect(page.locator(".project-number")).toBeVisible();
      const [header, visual, story] = await Promise.all([".project-header", ".project-visual", ".case-story"].map(selector => page.locator(selector).boundingBox()));
      expect(Math.abs(header!.y - visual!.y), `${project.id} ${width} columns share their top`).toBeLessThan(1);
      expect(visual!.x, `${project.id} ${width} gallery sits to the right`).toBeGreaterThanOrEqual(header!.x + header!.width - 1);
      expect(story!.y).toBeGreaterThanOrEqual(Math.max(header!.y + header!.height, visual!.y + visual!.height) - 1);
      // Ficha 2.0: cada sección pone número y título a la izquierda y el contenido a la derecha desde 1025 px.
      const head = await page.locator(".case-section-head").first().boundingBox();
      const body = await page.locator(".case-section-body").first().boundingBox();
      if (width > 1024) expect(body!.x).toBeGreaterThanOrEqual(head!.x + head!.width - 1);
      else expect(body!.y).toBeGreaterThanOrEqual(head!.y + head!.height - 1);
      await expect(page.locator(".case-section-head h2").first()).toHaveText(project.story.challenge ? /^(The challenge|El reto)$/ : /^(What I built|Qué construí)$/);
      await expect(page.locator(".project-metadata")).toHaveCount(1);
      await expect(page.locator(".case-story .technology-list")).toHaveCount(0);
      await expect(page.locator(".project-actions a").first()).toHaveAttribute("href", /^(https:\/\/|mailto:)/);
      await expect(page.getByRole("link", { name: /^(Next project|Siguiente proyecto)/ })).toBeVisible();
      if (project.mediaNoteKey) {
        await expect(page.locator(".project-media-note")).toBeVisible();
      }
    }
  }
});

test("project stories fit at the desktop breakpoint and with enlarged text", async ({ page }) => {
  test.setTimeout(120_000);
  for (const [width, text] of [[1025, ""], [1025, "200%"], [1440, "200%"], [320, ""]] as const) for (const prefix of ["", "/es"]) {
    await page.setViewportSize({ width, height: 900 });
    for (const project of caseStudies) {
      const route = `${prefix}/projects/${project.id}`;
      await page.goto(route);
      await page.locator(".case-section").first().waitFor();
      if (text) await page.addStyleTag({ content: `html { font-size: ${text}; }` });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${route} ${width}`).toBeLessThanOrEqual(width);
      const outside = await page.locator(".case-story").evaluate(root => {
        const limit = root.getBoundingClientRect();
        return [...root.querySelectorAll("h2,h3,h4,p,dt,dd,button")].filter(e => e.getBoundingClientRect().right > limit.right + 1 || e.scrollWidth > e.clientWidth + 2).map(e => e.textContent!.slice(0, 40));
      });
      expect(outside, `${route} ${width}`).toEqual([]);
    }
  }
});

test("showcase headers accommodate longer copy without clipping or overlapping the gallery", async ({ page }) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/projects/gamevision");
    for (const text of ["A short project description.", "A project description with context, platform and implementation details. ".repeat(3)]) {
      await page.locator(".project-value").evaluate((element, copy) => { element.textContent = copy; }, text);
      const header = await page.locator(".project-header").boundingBox();
      const gallery = await page.locator(".project-visual").boundingBox();
      if (width > 860) expect(gallery!.x).toBeGreaterThanOrEqual(header!.x + header!.width - 1);
      else expect(gallery!.y).toBeGreaterThanOrEqual(header!.y + header!.height - 1);
      expect(await page.locator(".project-value").evaluate(element => element.scrollHeight <= element.clientHeight + 1)).toBe(true);
      await expect(page.locator(".project-actions a").first()).toBeVisible();
    }
  }
});

test("AI cases offer contact without an unavailable repository button", async ({ page }) => {
  for (const id of ["copiloto-cerebro", "agent-harness"]) {
    await page.goto(`/projects/${id}`);
    await expect(page.getByRole("button", { name: "GitHub repository unavailable" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Ask about this project" })).toHaveAttribute("href", /^mailto:/);
  }
  const note = page.getByText("Conceptual illustrations, not screenshots of an application.");
  await expect(page.locator(".project-header").getByText("Conceptual illustrations, not screenshots of an application.")).toBeVisible();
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

test("reduced motion stops the cintas and keeps the experience readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#experience");
  await expect(page.getByRole("heading", { name: /Creators Co./ })).toBeVisible();
  const runs = page.locator(".cinta .run");
  expect(await runs.count()).toBe(3);
  for (const run of await runs.all()) expect(await run.evaluate(element => getComputedStyle(element).animationName)).toBe("none");
  await expect(page.locator("#experience .rec-map .rec-block")).toHaveCount(9);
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
  // The restored position must hold: a shorter archive page clamps the scroll while it replaces the home.
  await page.waitForTimeout(300);
  expect(Math.round(await page.evaluate(() => window.scrollY))).toBe(Math.round(previous));
});

test("AI section reflows around the desktop breakpoint and on narrow screens", async ({ page }) => {
  for (const width of [1025, 1024, 320]) for (const route of ["/", "/es"]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route);
    const section = page.locator(".rules");
    await expect(section.locator(".rules-flow > li")).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `${route} ${width}`).toBeLessThanOrEqual(width);
    const outside = await section.evaluate(root => [...root.querySelectorAll("h2,h3,b,p,span,li")].filter(e => {
      const rect = e.getBoundingClientRect();
      return rect.left < -1 || rect.right > innerWidth + 1;
    }).length);
    expect(outside, `${route} ${width}`).toBe(0);
  }
});

test("AI section keeps its words inside every block with enlarged text", async ({ page }) => {
  for (const width of [320, 768, 1025]) for (const route of ["/", "/es"]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route);
    await page.locator(".rules-flow").waitFor();
    await page.addStyleTag({ content: "html { font-size: 200%; }" });
    const cut = await page.locator(".rules").evaluate(root => {
      const words: string[] = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const limit = node.parentElement!.closest("li, .rules-method > div, .rules")!.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(node);
        if ([...range.getClientRects()].some(r => r.right > limit.right + 1 || r.left < limit.left - 1)) words.push(node.textContent!.slice(0, 40));
      }
      return words;
    });
    expect(cut, `${route} ${width}`).toEqual([]);
    if (width === 320) expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(width);
  }
});

for (const [route, role] of [["/", "Warehouse worker"], ["/es", "Mozo de almacén"]]) {
  test(`experience remains readable on a narrow screen (${route})`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(`${route}#experience`);
    const blocks = page.locator("#experience .rec-map .rec-block");
    await expect(blocks).toHaveCount(9);
    const cut = await page.locator("#experience .rec-map").evaluate(root => {
      const words: string[] = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const button = node.parentElement!.closest("button");
        if (!button || !node.textContent!.trim() || !node.parentElement!.getClientRects().length) continue;
        const limit = button.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(node);
        if ([...range.getClientRects()].some(r => r.right > limit.right + 1 || r.left < limit.left - 1 || r.bottom > limit.bottom + 1 || r.top < limit.top - 1)) words.push(node.textContent!.slice(0, 40));
      }
      return words;
    });
    expect(cut).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await blocks.filter({ hasText: "Hilton Foods" }).click();
    await expect(page.locator("#experience-detail")).toContainText(role);
  });
}

test("selecting trayectoria blocks on mobile keeps the clicked block in place", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es#experience");
  const blocks = page.locator("#experience .rec-map .rec-block");
  await expect(blocks).toHaveCount(9);
  await blocks.nth(4).evaluate(element => element.scrollIntoView({ block: "center" }));
  for (const index of [4, 1, 6, 2, 8, 0, 5]) {
    const block = blocks.nth(index);
    // Lejos en el mapa hace falta llevarlo a la vista antes de medir; la medida es la del clic, no la del desplazamiento.
    await block.scrollIntoViewIfNeeded();
    // Un bloque que queda bajo la ficha fija se recoloca al enfocarlo (a propósito): se mide uno que se vea entero.
    await block.evaluate(element => {
      const card = document.querySelector("#experience-detail")!.getBoundingClientRect();
      const top = element.getBoundingClientRect().top;
      if (top < card.bottom) window.scrollBy({ top: top - card.bottom - 16, behavior: "instant" });
    });
    const before = await block.evaluate(element => element.getBoundingClientRect().top);
    await block.click();
    await expect(block).toHaveAttribute("aria-pressed", "true");
    const after = await block.evaluate(element => element.getBoundingClientRect().top);
    expect(Math.abs(after - before), `block ${index}`).toBeLessThanOrEqual(2);
  }
});

test("trayectoria detail stays on screen while choosing blocks far down the map on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es#experience");
  const hilton = page.locator("#experience .rec-map .rec-block", { hasText: "Hilton Foods" });
  await hilton.click();
  const detail = page.locator("#experience-detail");
  await expect(detail).toContainText("Mozo de almacén");
  const box = (await detail.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(844);
});

test("keyboard focus on trayectoria blocks is not hidden under the sticky detail on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es#experience");
  const blocks = page.locator("#experience .rec-map .rec-block");
  await blocks.first().focus();
  for (let index = 0; index < 9; index++) {
    if (index) await page.keyboard.press("Tab");
    const [block, card] = await page.evaluate(() => [document.activeElement!, document.getElementById("experience-detail")!].map(element => {
      const { top, bottom } = element.getBoundingClientRect();
      return { top, bottom };
    }));
    expect(block.top >= card.bottom - 1 || block.bottom <= card.top + 1, `block ${index}`).toBe(true);
  }
});

test("detail return follows its origin and direct links fall back to the archive", async ({ page }) => {
  await page.goto("/#projects");
  await page.locator("#projects .piece").filter({ hasText: "GameVision" }).click();
  await page.locator(".case-page .back-link").click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator("#projects")).toBeInViewport();
  await page.goto("/projects");
  await page.locator(".archive-page .piece").filter({ hasText: "GameVision" }).click();
  await page.locator(".case-page .back-link").click();
  await expect(page).toHaveURL(/\/projects$/);
  await page.goto("/projects/gamevision");
  await expect(page.locator(".case-page .back-link")).toHaveAttribute("href", "/projects");
});

test.describe("spanish routes", () => {
  test("spanish browsers land on /es and a manual choice survives reload", async ({ browser }) => {
    const context = await browser.newContext({ locale: "es-ES" });
    const page = await context.newPage();
    await page.goto("/projects");
    await expect(page).toHaveURL(/\/es\/projects$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", "https://aoe-dev.vercel.app/projects");
    await page.getByRole("button", { name: "Cambiar a inglés" }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await page.reload();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await context.close();
  });

  test("direct links, reload and history work in both languages", async ({ page }) => {
    await page.goto("/es/projects/gamevision");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator(".project-metadata").getByText("Mi papel", { exact: true })).toBeVisible();
    await page.reload();
    await expect(page.locator(".project-metadata").getByText("Mi papel", { exact: true })).toBeVisible();
    await page.goto("/es/projects");
    await page.getByRole("link", { name: /GameVision/ }).click();
    await expect(page).toHaveURL(/\/es\/projects\/gamevision$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/es\/projects$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/es\/projects\/gamevision$/);
  });

  test("unknown routes return a real 404 with navigation and a single 404", async ({ page }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("navigation").first()).toBeVisible();
    await expect(page.getByText("404")).toHaveCount(1);
    expect((await page.goto("/projects/missing"))?.status()).toBe(404);
    expect((await page.goto("/es/projects"))?.status()).toBe(200);
  });

  test("sitemap and robots respond", async ({ request }) => {
    expect((await request.get("/sitemap.xml")).status()).toBe(200);
    expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  });
});

test("Hoja 001 grids stay even at 1440px: equal stack cells and trayectoria blocks follow the axis without overlapping or overflowing", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es");
  const cells = await page.locator("#stack .stack-row li").evaluateAll(items => items.map(item => item.getBoundingClientRect().height));
  expect(cells).toHaveLength(18);
  for (const height of cells) expect(Math.abs(height - cells[0])).toBeLessThanOrEqual(1);
  const blocks = await page.locator("#experience .rec-map .rec-block").evaluateAll(items => items.map(item => {
    const rect = item.getBoundingClientRect();
    const lane = document.querySelector(`#experience .rec-lane[data-lane="${item.getAttribute("data-lane")}"]`)!.getBoundingClientRect();
    return { lane: item.getAttribute("data-lane"), name: item.textContent, top: rect.top, bottom: rect.bottom, fits: [...item.children].every(child => child.getBoundingClientRect().bottom <= rect.bottom - 1), inLane: Math.abs(rect.left - lane.left) <= 1 && Math.abs(rect.right - lane.right) <= 1 };
  }));
  expect(blocks).toHaveLength(9);
  for (const block of blocks) expect(block.fits, block.name).toBe(true);
  for (const block of blocks) expect(block.inLane, `${block.lane} ${block.top}`).toBe(true);
  for (const a of blocks) for (const b of blocks) {
    if (a === b || a.lane !== b.lane) continue;
    expect(a.bottom <= b.top || b.bottom <= a.top, `${a.lane} ${a.top} ${b.top}`).toBe(true);
  }
  // MAS (03–06/2026) cae dentro de 2026: por encima de la línea que marca su comienzo.
  const mas = (await page.locator("#experience .rec-block", { hasText: "MAS" }).boundingBox())!;
  const line2026 = (await page.locator("#experience .rec-years span", { hasText: "2026" }).boundingBox())!;
  expect(mas.y + mas.height).toBeLessThan(line2026.y + line2026.height / 2);
});
