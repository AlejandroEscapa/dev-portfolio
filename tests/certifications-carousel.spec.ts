import { test, expect } from "@playwright/test";

test("certifications sit in one row on wide screens and in two by two on tablets", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#education");
  const grid = page.locator(".stubs");
  const cards = grid.locator("article");
  await expect(cards).toHaveCount(4);
  const wide = await cards.evaluateAll(items => items.map(item => { const { x, y } = item.getBoundingClientRect(); return { x, y }; }));
  expect(wide.every(box => box.y === wide[0].y)).toBeTruthy();
  expect(wide[3].x).toBeGreaterThan(wide[0].x);
  // Todos los títulos reservan dos líneas: emisor, descripción y enlace arrancan a la misma altura en la fila.
  const labs = await grid.locator(".lab").evaluateAll(items => items.map(item => item.getBoundingClientRect().top));
  for (const top of labs) expect(Math.abs(top - labs[0])).toBeLessThanOrEqual(1);
  // En Formación la institución va pegada al título que describe, no separada por el alto del logo.
  const gaps = await page.locator(".education-card").evaluateAll(items => items.map(item => item.querySelector("h3")!.getBoundingClientRect().top - item.querySelector(".lab")!.getBoundingClientRect().bottom));
  for (const gap of gaps) expect(gap).toBeLessThanOrEqual(16);
  // Los títulos ocupan sus dos líneas por contenido, no solo por la reserva de alto (formación y certificaciones).
  const lines = (selector: string) => page.locator(selector).evaluateAll(items => items.map(item => { const h = item as HTMLElement; h.style.minHeight = "0"; const count = Math.round(h.getBoundingClientRect().height / parseFloat(getComputedStyle(h).lineHeight)); h.style.minHeight = ""; return count; }));
  expect(await lines(".education-card h3")).toEqual([2, 2]);
  expect(await lines(".stubs h4")).toEqual([2, 2, 2, 2]);
  await page.setViewportSize({ width: 900, height: 800 });
  const boxes = await cards.evaluateAll(items => items.map(item => { const { x, y } = item.getBoundingClientRect(); return { x, y }; }));
  expect(boxes[0].y).toBe(boxes[1].y);
  expect(boxes[2].y).toBe(boxes[3].y);
  expect(boxes[2].y).toBeGreaterThan(boxes[0].y);
  expect(boxes[1].x).toBeGreaterThan(boxes[0].x);
  await expect(grid.getByRole("link")).toHaveCount(3);
  await expect(grid.getByRole("link", { name: "View credential: AI-Assisted Development: AI & Autonomous Agents Bootcamp", exact: true })).toHaveAttribute("href", "https://aula.elev8.school/cert/1940306502CF");
  // BIG School no tiene URL verificada: su ficha no lleva botón.
  await expect(grid.getByRole("note")).toHaveCount(0);
  await expect(grid.locator(".credential-card--big .cred")).toHaveCount(0);
});

test("certifications are a block inside the education section", async ({ page }) => {
  await page.goto("/#education");
  await expect(page.locator("#education").getByRole("heading", { level: 2 })).toHaveText(["Education"]);
  await expect(page.locator("#education").getByRole("heading", { level: 3, name: "Certifications" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Certifications" })).toBeVisible();
});

test("certifications stack without horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/#education");
  const cards = page.locator(".stubs article");
  const boxes = await cards.evaluateAll(items => items.map(item => { const { x, y } = item.getBoundingClientRect(); return { x, y }; }));
  expect(boxes).toHaveLength(4);
  expect(boxes.every(box => box.x === boxes[0].x)).toBeTruthy();
  expect(boxes[3].y).toBeGreaterThan(boxes[0].y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});

test("credential logos load", async ({ page }) => {
  await page.goto("/#education");
  const images = page.locator(".stub img");
  await expect(images).toHaveCount(4);
  await expect.poll(() => images.evaluateAll(items => items.every(item => (item as HTMLImageElement).complete && (item as HTMLImageElement).naturalWidth > 0))).toBeTruthy();
});
