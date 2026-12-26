import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, URL } from "node:url";
import * as config from "./src/config.js";
import {
  buildLlmsTxt,
  buildManifest,
  buildRobots,
  buildSeoHead,
  buildSitemap,
} from "./scripts/seo.mjs";
import { build404Html, buildLegalHtml } from "./scripts/legal.mjs";
import { buildServicePages } from "./scripts/service-pages.mjs";

function seo(): Plugin {
  let publicDir = "";
  return {
    name: "rns-seo",
    configResolved(resolved) {
      publicDir = resolved.publicDir;
    },
    transformIndexHtml(html) {
      return html.replace("<!--SEO_HEAD-->", buildSeoHead(config));
    },
    configureServer(server) {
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
        fileName: "site.webmanifest",
        source: buildManifest(config),
      });
      this.emitFile({
        type: "asset",
        fileName: "llms.txt",
        source: buildLlmsTxt(config),
      });
      if (!publicDir || !existsSync(join(publicDir, "404.html"))) {
        this.emitFile({
          type: "asset",
          fileName: "404.html",
          source: build404Html(config),
        });
      }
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

function inlineCss(): Plugin {
  return {
    name: "rns-inline-css",
    apply: "build",
    enforce: "post",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const bundle = ctx.bundle;
        if (!bundle) return html;
        return html.replace(
          /<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/g,
          (tag, file) => {
            const asset = bundle[file];
            if (!asset || asset.type !== "asset") return tag;
            delete bundle[file];
            return `<style>${asset.source}</style>`;
          },
        );
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), seo(), inlineCss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
});
