import { renderToString } from "react-dom/server";
import App from "./App";

/** Used only by scripts/prerender.mjs at build time — renders the page to HTML. */
export function render(): string {
  return renderToString(<App />);
}
