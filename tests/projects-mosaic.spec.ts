import { expect, test } from "@playwright/test";

test("the project archive keeps the catalogue order across its sheets and reflows at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto("/projects");
  await expect(page.locator(".archive-page .wall")).toHaveCount(3);
  const pieces = page.locator(".archive-page .piece");
  await expect(pieces).toHaveCount(7);
  for (const [index, name] of ["GameVision", "MatchVision", "Sync", "BD Películas", "Casa Húmedo", "Copilot", "Agent Harness"].entries()) await expect(pieces.nth(index)).toContainText(name);
  for (const wall of await page.locator(".archive-page .wall").all()) {
    const plates = await wall.locator(".piece-plate").evaluateAll(list => list.map(plate => plate.getBoundingClientRect()).map(({ width, height }) => ({ width, height })));
    expect(plates.length).toBeGreaterThan(0);
    for (const { width, height } of plates) {
      expect(Math.abs(width * 3 / 4 - height)).toBeLessThanOrEqual(1);
      expect(Math.abs(width - plates[0].width)).toBeLessThanOrEqual(1);
      expect(Math.abs(height - plates[0].height)).toBeLessThanOrEqual(1);
    }
  }
  // El recuento se apoya en la línea base del título y los grupos se separan más que el título del primero.
  const heads = await page.locator(".archive-page .wall-head").evaluateAll(list => list.map(head => {
    const title = head.querySelector(".wall-title")!.getBoundingClientRect(), count = head.querySelector(".label")!.getBoundingClientRect();
    return { titleBottom: title.bottom, countBottom: count.bottom, top: head.getBoundingClientRect().top };
  }));
  for (const { titleBottom, countBottom } of heads) expect(titleBottom - countBottom).toBeLessThanOrEqual(12);
  const walls = await page.locator(".archive-page .wall").evaluateAll(list => list.map(wall => wall.getBoundingClientRect()));
  expect(walls[1].top - walls[0].bottom).toBeGreaterThanOrEqual(56);
  // Tecnologías en una sola línea; el estado «en desarrollo» nunca se recorta.
  const metas = await pieces.locator(".piece-meta").evaluateAll(list => list.map(meta => ({ height: meta.getBoundingClientRect().height, line: parseFloat(getComputedStyle(meta).lineHeight) })));
  for (const { height, line } of metas) expect(height).toBeLessThanOrEqual(line + 1);
  const status = pieces.nth(2).locator(".piece-status");
  await expect(status).toContainText("In development");
  expect(await status.evaluate(node => node.scrollWidth <= node.clientWidth + 1)).toBe(true);
  await page.setViewportSize({ width: 320, height: 740 });
  let bottom = 0;
  for (const piece of await pieces.all()) {
    const box = await piece.boundingBox();
    expect(box!.y).toBeGreaterThanOrEqual(bottom - 2);
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    bottom = box!.y + box!.height - 2;
  }
});

test("the home sheet filters by platform through the URL and ends with the archive cell", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const wall = page.locator("#projects");
  // La portada enseña cinco piezas (dos viven solo en el archivo); la celda cuenta las siete del catálogo.
  await expect(wall.locator(".piece")).toHaveCount(5);
  await expect(wall.locator(".piece").first()).toContainText("Incident Copilot");
  await expect(wall.getByRole("button", { name: "Web" })).toHaveCount(0);
  const archive = wall.getByRole("link", { name: /See all 7 by group/ });
  await expect(archive).toHaveAttribute("href", "/projects");
  // Cinco piezas en tres columnas: la celda de archivo cierra la última fila ocupando la que queda.
  const [piece, last, cell] = await Promise.all([wall.locator(".piece").first().boundingBox(), wall.locator(".piece").last().boundingBox(), archive.boundingBox()]);
  expect(Math.abs(cell!.width - piece!.width)).toBeLessThanOrEqual(2);
  expect(Math.abs(cell!.y - last!.y)).toBeLessThanOrEqual(1);
  expect(Math.abs(cell!.height - last!.height)).toBeLessThanOrEqual(1);
  // Cada resumen reserva tres líneas y ninguno las supera a 1440 px: todas las fichas comparten el mismo ritmo.
  const summaries = await wall.locator(".piece-summary").evaluateAll(list => list.map(item => item.getBoundingClientRect().height));
  for (const height of summaries) expect(Math.abs(height - summaries[0])).toBeLessThanOrEqual(1);
  await wall.getByRole("button", { name: "AI systems" }).click();
  await expect(page).toHaveURL(/\?platform=AI/);
  await expect(wall.getByRole("button", { name: "AI systems" })).toHaveAttribute("aria-pressed", "true");
  await expect(wall.locator(".piece")).toHaveCount(2);
  await expect(wall.locator(".piece-archive")).toHaveCount(0);
  await expect(wall.locator(".pieces > *")).toHaveCount(2);
  const [first, second] = await wall.locator(".piece").evaluateAll(list => list.map(piece => piece.getBoundingClientRect().y));
  expect(Math.abs(first - second)).toBeLessThanOrEqual(1);
  await page.reload();
  await expect(wall.locator(".piece")).toHaveCount(2);
});
