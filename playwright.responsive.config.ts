import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

export default defineConfig({
  ...base,
  use: { ...base.use, baseURL: "http://127.0.0.1:4174", screenshot: "only-on-failure" },
  webServer: {
    ...base.webServer,
    command: "npm run preview -- --host 127.0.0.1 --port 4174 --strictPort",
    url: "http://127.0.0.1:4174",
  },
  outputDir: "test-results/responsive-cross-browser",
  testMatch: ["responsive.spec.ts", "project-showcase.spec.ts"],
  projects: [
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
});
