import { GA_MEASUREMENT_ID } from "./config";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type Params = Record<string, string | number | boolean | undefined>;

/** Send a custom event. Safe to call even when analytics is off. */
export function track(event: string, params: Params = {}): void {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || !window.gtag)
    return;
  window.gtag("event", event, params);
}

/** Where on the page was a link clicked? */
function locationOf(el: Element): string {
  const explicit = (el as HTMLElement).dataset?.trackLocation;
  if (explicit) return explicit;
  if (el.closest('[role="dialog"]')) return "mobile-menu";
  if (el.closest("header")) return "navbar";
  if (el.closest("footer")) return "footer";
  return el.closest("section[id]")?.id ?? "page";
}

/** Turn a link click into a named event (or null if it isn't one we care about). */
function classify(href: string): string | null {
  if (href.includes("wa.me")) return "whatsapp_click";
  if (href.startsWith("tel:")) return "call_click";
  if (href.includes("instagram.com")) return "instagram_click";
  if (href.includes("google.com/maps")) return "directions_click";
  if (href === "#booking") return "book_now_click";
  return null;
}

export function initAnalytics(): void {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined" || window.gtag)
    return;
  if (!/^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID)) {
    console.warn(
      `Analytics is off: "${GA_MEASUREMENT_ID}" is not a GA4 Measurement ID. ` +
        "It should look like G-XXXXXXXXXX (Google Analytics → Admin → Data streams).",
    );
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // gtag.js expects the `arguments` object, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);

  // One listener catches every important link on the site
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a");
    if (!a) return;
    const event = classify(a.getAttribute("href") ?? "");
    if (!event) return;
    const service = (a as HTMLElement).dataset.trackService;
    track(event, { location: locationOf(a), ...(service ? { service } : {}) });
  });
}
