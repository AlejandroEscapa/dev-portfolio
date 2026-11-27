import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { spawnSync } from "node:child_process";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { existsSync, readFileSync } from "node:fs";
import { localizePath } from "./src/lib/locale.ts";
import { allRouteFiles, buildSitemap, renderNotFoundHtml, renderRouteHtml } from "./src/lib/route-html.ts";

function routeHtmlPlugin(): Plugin {
  const files = allRouteFiles();
  return {
    name: "route-html",
    enforce: "post",
    configurePreviewServer(server) {
      // Mirrors Vercel: cleanUrls serves <route>.html, anything else is a real 404.
      const pages = new Map(files.map(({ route, lang, file }) => [localizePath(route, lang), file]));
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url || "/", "http://localhost");
        const route = url.pathname.replace(/\/+$/, "") || "/";
        const file = pages.get(route);
        if (file) { req.url = `/${file}${url.search}`; return next(); }
        if (/\.[a-z0-9]+$/i.test(route)) return next();
        const page = path.resolve(server.config.build.outDir, "404.html");
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(existsSync(page) ? readFileSync(page) : "Not found");
      });
    },
    generateBundle(_, bundle) {
      const index = bundle["index.html"];
      if (!index || index.type !== "asset") throw new Error("Missing index.html in build");
      const shell = String(index.source);
      for (const { route, lang, file } of files) {
        const html = renderRouteHtml(shell, route, lang);
        if (file === "index.html") index.source = html;
        else this.emitFile({ type: "asset", fileName: file, source: html });
      }
      const notFoundHtml = renderNotFoundHtml(shell);
      this.emitFile({ type: "asset", fileName: "404.html", source: notFoundHtml });
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: buildSitemap() });
    },
  };
}

/**
 * watch-tokens Vite plugin: rebuilds src/styles/generated/* whenever a
 * JSON token source under src/styles/tokens/** changes during `vite dev`.
 * `build` and `build:dev` rely on the `prebuild` npm script (see
 * package.json) which runs build-tokens.mjs synchronously.
 */
function watchTokensPlugin(): Plugin {
  return {
    name: "watch-tokens",
    apply: "serve",
    buildStart() {
      const out = spawnSync("node", ["scripts/build-tokens.mjs"], {
        stdio: "inherit",
        cwd: path.resolve(import.meta.dirname),
      });
      if (out.status !== 0) this.error("build-tokens.mjs failed at dev startup");
    },
    configureServer(server) {
      server.watcher.add("src/styles/tokens/**/*.json");
      const run = (file: string) => {
        if (!file.includes("tokens")) return;
        if (file.includes("generated")) return;
        server.config.logger.info(
          `[tokens] ${path.relative(process.cwd(), file)} changed -> regenerating`,
        );
        const out = spawnSync("node", ["scripts/build-tokens.mjs"], { stdio: "inherit" });
        if (out.status !== 0) {
          server.config.logger.error("[tokens] regeneration failed");
        } else {
          server.moduleGraph.invalidateAll(); // force HMR pick-up of generated CSS
        }
      };
      server.watcher.on("change", run);
      server.watcher.on("add", run);
      server.watcher.on("unlink", run);
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: {
    host: "localhost",
    port: 8080,
    hmr: { overlay: false },
  },
  plugins: [
    react(),
    tailwindcss(),
    watchTokensPlugin(),
    routeHtmlPlugin(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
  },
}));
