import { expect, test } from "@playwright/test";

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
  await page.reload();
  await expect(page.getByRole("link", { name: "View repository" })).toHaveAttribute("href", "https://github.com/AlejandroEscapa/GameVisionTFM");
  await page.goBack();
  await expect(page).toHaveURL(/\/projects$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/projects\/gamevision$/);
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
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
});

test("keyboard users can skip navigation and focus the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});
