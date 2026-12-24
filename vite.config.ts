import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import * as config from "./src/config.js";
import {
  buildLlmsTxt,
  buildRobots,
  buildSeoHead,
  buildSitemap,
} from "./scripts/seo.mjs";
import { build404Html, buildLegalHtml } from "./scripts/legal.mjs";
import { buildServicePages } from "./scripts/service-pages.mjs";

/** Fills the <!--SEO_HEAD--> marker in index.html, writes robots.txt + sitemap.xml and the
 *  legal pages (/privacy/, /terms/, /refunds/), all generated from src/config.js. */
function seo(): Plugin {
  return {
    name: "rns-seo",
    transformIndexHtml(html) {
      return html.replace("<!--SEO_HEAD-->", buildSeoHead(config));
    },
    configureServer(server) {
      // npm run dev: serve the legal pages too
      const pages = new Map(
        [...buildLegalHtml(config), ...buildServicePages(config)].map((p) => [
          `/${p.slug}`,
          p.html,
        ]),
      );
      server.middlewares.use((req, res, next) => {
        const html = pages.get(
          (req.url ?? "").split("?")[0].replace(/\/$/, ""),
        );
        if (!html) return next();
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(html);
      });
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "llms.txt",
        source: buildLlmsTxt(config),
      });
      // A real "not found" page: unknown addresses return a 404 status instead of the home page
      this.emitFile({
        type: "asset",
        fileName: "404.html",
        source: build404Html(config),
      });
      // Cloudflare Pages headers: say that HTML is UTF-8, and cache the hashed build files for a year
      const htmlPaths = [
        "/",
        ...[...buildLegalHtml(config), ...buildServicePages(config)].map(
          (p) => `/${p.slug}/`,
        ),
      ];
      this.emitFile({
        type: "asset",
        fileName: "_headers",
        source:
          htmlPaths
            .map((p) => `${p}\n  Content-Type: text/html; charset=utf-8\n`)
            .join("") +
          `/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`,
      });
      for (const p of [
        ...buildLegalHtml(config),
        ...buildServicePages(config),
      ]) {
        this.emitFile({
          type: "asset",
          fileName: `${p.slug}/index.html`,
          source: p.html,
        });
      }
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: buildRobots(config),
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: buildSitemap(config),
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), seo()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
});
