import { expect, test } from "@playwright/test";

test("the mobile scrollbar follows scrolling, supports keyboard control and updates after resizing", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#stack");
  const scrollbar = page.getByRole("slider", { name: "Scroll technologies" });
  const gallery = page.locator(".tools-grid");
  await expect(scrollbar).toBeVisible();
  if (process.env.RESPONSIVE_CAPTURE) await page.locator(".tools-gallery").screenshot({ path: ".taste-skill/stack-scrollbar.png" });
  await scrollbar.focus();
  await scrollbar.press("End");
  await expect.poll(() => gallery.evaluate(element => element.scrollLeft / (element.scrollWidth - element.clientWidth))).toBeGreaterThan(.99);
  await scrollbar.press("Home");
  await expect.poll(() => gallery.evaluate(element => element.scrollLeft)).toBeLessThan(1);
  await gallery.evaluate(element => { element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2; });
  await expect.poll(async () => Number(await scrollbar.inputValue())).toBeGreaterThan(45);
  await expect.poll(async () => Number(await scrollbar.inputValue())).toBeLessThan(55);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(scrollbar).not.toBeVisible();
});

test("opening cards keeps the gallery at its resting height throughout the transition", async ({ page }) => {
  for (const width of [768, 1081, 1440]) {
    await page.setViewportSize({ width, height: 939 });
    await page.goto("/#stack");
    await page.evaluate(() => document.fonts.ready);
    for (const name of ["Mobile", "Frontend", "Backend & data", "Applied AI"]) {
      const button = page.getByRole("button", { name, exact: true });
      await button.scrollIntoViewIfNeeded();
      const heights = await button.evaluate(async element => {
        const gallery = element.closest(".tools-grid")!;
        const values: number[] = [gallery.getBoundingClientRect().height];
        (element as HTMLButtonElement).focus();
        const start = performance.now();
        while (performance.now() - start < 800) {
          await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
          values.push(gallery.getBoundingClientRect().height);
        }
        return values;
      });
      expect(Math.max(...heights) - Math.min(...heights), `${name} at ${width}px`).toBeLessThanOrEqual(2);
    }
  }
});

test("a stationary pointer does not select another moving card", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#stack");
  const frontend = page.getByRole("button", { name: "Frontend" });
  await frontend.scrollIntoViewIfNeeded();
  const box = await frontend.boundingBox();
  if (!box) throw new Error("Frontend card is not visible");
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await expect(frontend).toHaveAttribute("aria-expanded", "true");
  await page.waitForTimeout(750);
  await expect(frontend).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("region", { name: "Frontend" })).toBeVisible();
});

test("mobile interaction opens the chosen card without clipping its contents", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto("/#stack");
  const frontend = page.getByRole("button", { name: "Frontend" });
  await frontend.tap();
  await expect(frontend).toHaveAttribute("aria-expanded", "true");
  await page.locator(".tools-grid").dispatchEvent("mouseout", { relatedTarget: null });
  await expect(frontend).toHaveAttribute("aria-expanded", "true");
  const panel = page.getByRole("region", { name: "Frontend" });
  await expect(panel.getByText("Tailwind CSS")).toBeVisible();
  const visible = await panel.getByText("Tailwind CSS").evaluate(element => {
    const item = element.getBoundingClientRect();
    const gallery = element.closest(".tools-grid")!.getBoundingClientRect();
    return item.left >= gallery.left && item.right <= gallery.right;
  });
  expect(visible).toBe(true);
  await context.close();
});

test("reduced motion removes the gallery animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#stack");
  await page.getByRole("button", { name: "Backend & data" }).focus();
  const card = page.getByRole("button", { name: "Backend & data" }).locator("..", {}).locator("..", {});
  await expect(page.getByRole("region", { name: "Backend & data" })).toBeVisible();
  expect(await card.evaluate(element => getComputedStyle(element).transitionDuration)).toBe("0s");
});

test("each open category centres its content vertically in the card", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#stack");
  for (const name of ["Mobile", "Frontend", "Backend & data", "Applied AI"]) {
    await page.getByRole("button", { name, exact: true }).focus();
    const [top, bottom] = await page.getByRole("region", { name, exact: true }).evaluate(panel => {
      const card = panel.closest(".tools-card")!.getBoundingClientRect();
      const blocks = [...panel.children].map(child => child.getBoundingClientRect());
      return [blocks[0].top - card.top, card.bottom - blocks[blocks.length - 1].bottom];
    });
    expect(Math.abs(top - bottom), name).toBeLessThanOrEqual(4);
  }
});

test("the first opening does not show both title orientations together", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#stack");
  const button = page.getByRole("button", { name: "Frontend", exact: true });
  await button.scrollIntoViewIfNeeded();
  const box = await button.boundingBox();
  if (!box) throw new Error("Frontend card is not visible");
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.waitForTimeout(80);
  const visibility = await button.evaluate(element => ({
    horizontal: Number(getComputedStyle(element.querySelector(".tools-label-idle")!).opacity),
    vertical: Number(getComputedStyle(element.querySelector(".tools-label-active")!).opacity),
  }));
  expect(visibility.horizontal < .05 || visibility.vertical < .05).toBe(true);
});

test("first opening keeps visible titles and content clear throughout the transition", async ({ page }) => {
  for (const width of [768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#stack");
    const button = page.getByRole("button", { name: "Frontend", exact: true });
    await button.scrollIntoViewIfNeeded();
    const box = await button.boundingBox();
    if (!box) throw new Error("Frontend card is not visible");
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const issues = await button.evaluate(async element => {
      const card = element.closest(".tools-card")!;
      const horizontal = element.querySelector(".tools-label-idle")!;
      const vertical = element.querySelector(".tools-label-active")!;
      const panel = card.querySelector(".tools-panel")!;
      const found: string[] = [];
      const start = performance.now();
      while (performance.now() - start < 720) {
        await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
        const a = Number(getComputedStyle(horizontal).opacity);
        const b = Number(getComputedStyle(vertical).opacity);
        if (a > .08 && b > .08) found.push("both titles visible");
        if (Number(getComputedStyle(panel).opacity) > .2) {
          const boundary = card.getBoundingClientRect();
          for (const item of panel.querySelectorAll("p, li span")) {
            const rect = item.getBoundingClientRect();
            if (rect.left < boundary.left - 1 || rect.right > boundary.right + 1) found.push("content clipped");
          }
        }
      }
      return [...new Set(found)];
    });
    expect(issues, `viewport ${width}px`).toEqual([]);
    await page.mouse.move(0, 0);
  }
});

test("titles remain anchored while they are visible during the first opening", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#stack");
  const button = page.getByRole("button", { name: "Frontend", exact: true });
  await button.scrollIntoViewIfNeeded();
  const box = await button.boundingBox();
  if (!box) throw new Error("Frontend card is not visible");
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await expect(button).toHaveAttribute("aria-expanded", "true");
  const movement = await button.evaluate(async element => {
    const card = element.closest(".tools-card")!;
    const horizontal = element.querySelector(".tools-label-idle")!;
    const vertical = element.querySelector(".tools-label-active")!;
    const positions: Record<string, number[]> = { horizontal: [], vertical: [] };
    const start = performance.now();
    while (performance.now() - start < 900) {
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      const cardRect = card.getBoundingClientRect();
      for (const [name, label] of [["horizontal", horizontal], ["vertical", vertical]] as const) {
        if (Number(getComputedStyle(label).opacity) > .15) {
          const rect = label.getBoundingClientRect();
          positions[name].push(rect.left + rect.width / 2 - cardRect.left);
        }
      }
    }
    return Object.fromEntries(Object.entries(positions).map(([key, values]) => [key, values.length ? Math.max(...values) - Math.min(...values) : 0]));
  });
  expect(movement.horizontal).toBeLessThan(2);
  expect(movement.vertical).toBeLessThan(2);
});

test("on phones the idle cards show only the category and opening one never moves the page", async ({ page }) => {
  for (const [width, lang] of [[320, "es"], [375, "es"], [375, "en"], [390, "en"]] as const) {
    await page.setViewportSize({ width, height: 812 });
    await page.goto(lang === "es" ? "/es" : "/");
    const gallery = page.locator(".tools-grid");
    await gallery.scrollIntoViewIfNeeded();
    for (const preview of await page.locator(".tools-preview").all()) await expect(preview, `${width} ${lang}`).toBeHidden();
    const before = { height: (await gallery.boundingBox())!.height, y: await page.evaluate(() => scrollY) };
    for (const id of ["mobile", "web", "data", "ai"]) {
      await page.locator(`#tools-button-${id}`).dispatchEvent("click");
      await page.waitForTimeout(700);
      expect((await gallery.boundingBox())!.height, `${width} ${lang} ${id} height`).toBeCloseTo(before.height, 0);
      expect(await page.evaluate(() => scrollY), `${width} ${lang} ${id} scroll`).toBe(before.y);
      await expect(page.locator(`#tools-panel-${id} li`).last(), `${width} ${lang} ${id}`).toBeInViewport();
    }
  }
});
