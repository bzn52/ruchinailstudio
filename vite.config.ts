import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import * as config from "./src/config.js";
import { buildRobots, buildSeoHead, buildSitemap } from "./scripts/seo.mjs";

/** Fills the <!--SEO_HEAD--> marker in index.html and writes robots.txt + sitemap.xml,
 *  all generated from src/config.js so business data lives in one place. */
function seo(): Plugin {
  return {
    name: "rns-seo",
    transformIndexHtml(html) {
      return html.replace("<!--SEO_HEAD-->", buildSeoHead(config));
    },
    generateBundle() {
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
