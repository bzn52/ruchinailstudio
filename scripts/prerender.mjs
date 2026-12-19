// Runs after `vite build`. Renders the React app to HTML once and writes it into
// dist/index.html, so Google, Bing, WhatsApp/Facebook and AI crawlers see the full page
// (headings, services, hours, address) without having to run JavaScript.
// In the browser, React then takes over as usual.
import path from "node:path";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "dist", "index.html");
const MARKER = '<div id="root"></div>';

const template = await fs.readFile(file, "utf8").catch(() => {
  throw new Error(
    'dist/index.html not found — run "vite build" first (npm run build does both).',
  );
});
if (!template.includes(MARKER)) {
  throw new Error(
    `Could not find ${MARKER} in dist/index.html — was it already prerendered?`,
  );
}

const vite = await createServer({
  root,
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const html = render();
  if (!html || html.length < 500)
    throw new Error("Prerender produced almost no HTML.");
  await fs.writeFile(
    file,
    template.replace(MARKER, `<div id="root">${html}</div>`),
  );
  console.log(
    `prerendered dist/index.html (${Math.round(html.length / 1024)} KB of HTML)`,
  );
} finally {
  await vite.close();
}
