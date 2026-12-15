import { expect, test, type Page } from "@playwright/test";

const rootSize = (page: Page) => page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));

// Con el zoom del 90 % el clamp ve el ancho como lo vería el navegador con zoom (1440 px → 1600 px): 14,944 px.
for (const [width, size] of [[1920, 16], [1440, 14.944], [1025, 14.4], [1024, 16], [390, 16]] as const) {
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
    // Tamaño en px de CSS: el zoom del 90 % de escritorio (src/index.css) los pinta un 10 % más pequeños.
    const buttons = await page.locator("a.button:visible, button.button:visible").evaluateAll(b => b.map(x => Math.min(x.offsetWidth, x.offsetHeight)));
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

test("desktop is zoomed to 90 % and the hero fills the first screen", async ({ page }) => {
  for (const [width, height] of [[1440, 900], [1920, 1080], [1728, 860], [1280, 720]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).zoom)).toBe("0.9");
    const bottom = await page.locator(".hero").evaluate(e => e.getBoundingClientRect().bottom);
    expect(bottom, `${width}×${height}`).toBeGreaterThanOrEqual(height - 1);
  }
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).zoom)).toBe("1");
});

test("project pages fill the first screen and every project gets the same gallery stage", async ({ page }) => {
  test.setTimeout(90_000);
  const ids = ["gamevision", "matchvision", "sync-app", "bd-peliculas", "casahumedo", "copiloto-cerebro", "agent-harness"];
  for (const [width, height] of [[1440, 900], [1920, 1080], [1728, 860]] as const) {
    await page.setViewportSize({ width, height });
    const stages = new Set<string>();
    for (const id of ids) {
      await page.goto(`/es/projects/${id}`);
      await page.locator("main h1").waitFor();
      // La franja de datos cierra exactamente en el borde inferior de la pantalla.
      const strip = await page.locator(".case-first > .project-metadata").evaluate(e => e.getBoundingClientRect().bottom);
      expect(Math.abs(strip - height), `${id} ${width}×${height}`).toBeLessThanOrEqual(1);
      const stage = await page.locator(".case-gallery").evaluate(e => { const r = e.getBoundingClientRect(); return `${Math.round(r.width)}×${Math.round(r.height)}`; });
      stages.add(stage);
      // El texto de la cabecera arranca en el mismo borde que la navegación.
      const [text, nav] = await Promise.all([page.locator(".project-header .back-link").evaluate(e => e.getBoundingClientRect().left), page.locator(".desktop-nav a").first().evaluate(e => e.getBoundingClientRect().left)]);
      expect(Math.abs(text - nav), `${id} ${width}`).toBeLessThanOrEqual(1);
    }
    expect([...stages], `${width}×${height}`).toHaveLength(1);
  }
});

test("the project data strip continues the header rule and keeps every fact on one line", async ({ page }) => {
  test.setTimeout(120_000);
  const ids = ["gamevision", "matchvision", "sync-app", "bd-peliculas", "casahumedo", "copiloto-cerebro", "agent-harness"];
  for (const width of [1025, 1100, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const lang of ["", "/es"]) for (const id of ids) {
      await page.goto(`${lang}/projects/${id}`);
      await page.locator("main h1").waitFor();
      const { offset, wrapped } = await page.evaluate(() => {
        const strip = document.querySelector(".project-metadata")!;
        const rule = document.querySelector(".project-header")!.getBoundingClientRect().right;
        const cells = [...strip.children];
        const lineHeight = parseFloat(getComputedStyle(strip.querySelector("dd")!).lineHeight);
        return {
          offset: Math.min(...cells.map(cell => Math.abs(cell.getBoundingClientRect().right - rule))),
          wrapped: cells.filter(cell => cell.querySelector("dd")!.getBoundingClientRect().height > lineHeight * 1.5).map(cell => cell.querySelector("dt")!.textContent),
        };
      });
      expect(offset, `${lang}/${id} ${width}`).toBeLessThanOrEqual(1);
      expect(wrapped, `${lang}/${id} ${width}`).toEqual([]);
    }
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
  expect((await metrics("#certifications-heading")).size).toBeGreaterThanOrEqual(28);
  await page.goto("/es/projects");
  expect((await metrics("main h1")).size).toBeGreaterThanOrEqual(48);
});

// Nombre en letras recortadas: siempre dos líneas, sin salirse del ancho, y el puesto con los logos en la misma fila.
for (const width of [1920, 1440, 1025, 1024, 768, 390, 320]) {
  test(`hero name keeps two lines and fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/es");
    await page.evaluate(() => document.fonts.ready);
    const m = await page.evaluate(() => {
      const top = document.querySelector(".hero-top")!.getBoundingClientRect();
      const lines = [...document.querySelectorAll(".cutout-line")].map(l => [...l.querySelectorAll(".cutout-letter")].map(c => c.getBoundingClientRect()));
      const role = document.querySelector(".hero-role")!.getBoundingClientRect(), tech = document.querySelector(".hero-tech")!.getBoundingClientRect();
      return { lines: lines.length, rows: lines.map(l => new Set(l.map(r => Math.round(r.top / 20))).size <= 2), right: Math.max(...lines.flat().map(r => r.right)), limit: top.right, sameRow: Math.abs(role.top - tech.top) < 60, overflow: document.documentElement.scrollWidth > innerWidth };
    });
    expect(m.lines).toBe(2);
    expect(m.right).toBeLessThanOrEqual(m.limit);
    expect(m.overflow).toBe(false);
    if (width > 760) expect(m.sameRow).toBe(true);
  });
}

test("header links land each section right under the header, from home and from a project", async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const start of ["/", "/projects/gamevision"]) {
    for (const hash of ["experience", "stack", "ai-workflow"]) {
      await page.goto(start);
      await page.locator(`.desktop-nav a[href$="#${hash}"]`).click();
      await expect(page).toHaveURL(new RegExp(`#${hash}$`));
      await expect.poll(() => page.evaluate(id => {
        // La URL cambia un instante antes de que se monte la portada: sin la sección, se vuelve a intentar.
        const section = document.getElementById(id);
        const header = document.querySelector(".site-header");
        if (!section || !header) return false;
        // Mi stack baja 16 px para que la cinta cruzada no asome; el resto queda pegado a la cabecera (1 px bajo su filete).
        const expected = id === "stack" ? -15 : 0;
        return Math.abs(section.getBoundingClientRect().top - header.getBoundingClientRect().bottom - expected) <= 2;
      }, hash)).toBe(true);
    }
  }
});
