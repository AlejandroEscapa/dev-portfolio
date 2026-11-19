import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { spawnSync } from "node:child_process";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { caseStudies } from "./src/data/case-studies.ts";
import { getRouteMetadata } from "./src/lib/route-metadata.ts";

function routeHtmlPlugin(): Plugin {
  const routes = ["/projects", ...caseStudies.map(({ id }) => `/projects/${id}`)];
  return {
    name: "route-html",
    apply: "build",
    enforce: "post",
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url || "/", "http://localhost");
        const route = url.pathname.replace(/\/+$/, "");
        if (routes.includes(route)) req.url = `${route}.html${url.search}`;
        next();
      });
    },
    generateBundle(_, bundle) {
      const index = bundle["index.html"];
      if (!index || index.type !== "asset") throw new Error("Missing index.html in build");
      const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      for (const route of ["/", ...routes]) {
        const { title, description, canonical } = getRouteMetadata(route, "en");
        let html = String(index.source).replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`);
        for (const [attribute, value] of [["name=\"description\"", description], ["property=\"og:title\"", title], ["property=\"og:description\"", description], ["property=\"og:url\"", canonical], ["name=\"twitter:title\"", title], ["name=\"twitter:description\"", description]]) {
          html = html.replace(new RegExp(`(${attribute} content=")[^"]*`), (_, prefix) => `${prefix}${escape(value)}`);
        }
        html = html.replace(/(rel="canonical" href=")[^"]*/, (_, prefix) => `${prefix}${escape(canonical)}`);
        if (route === "/") index.source = html;
        else this.emitFile({ type: "asset", fileName: `${route.slice(1)}.html`, source: html });
      }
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
        cwd: path.resolve(__dirname),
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
    alias: { "@": path.resolve(__dirname, "./src") },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
}));
