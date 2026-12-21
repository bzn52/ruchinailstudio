import { GA_MEASUREMENT_ID } from "./config";

/* Simple analytics (Google Analytics 4) with cookie consent.
   - Nothing loads until GA_MEASUREMENT_ID is set in src/config.js
   - Google Analytics only loads AFTER the visitor presses Accept on the cookie notice
   - Page views and clicks on WhatsApp / call / Instagram / directions / "Book" links are
     tracked automatically; the booking form calls track() itself */

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    [disableKey: `ga-disable-${string}`]: boolean | undefined;
  }
}

type Params = Record<string, string | number | boolean | undefined>;
export type Consent = "granted" | "denied";

const CONSENT_KEY = "rns-consent";
const VALID_ID = /^G-[A-Z0-9]+$/i;

/** True when an analytics ID is configured (so a cookie notice is needed at all). */
export const analyticsEnabled = VALID_ID.test(GA_MEASUREMENT_ID);

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

/** Send a custom event. Safe to call whenever; does nothing without consent. */
export function track(event: string, params: Params = {}): void {
  if (!analyticsEnabled || typeof window === "undefined" || !window.gtag)
    return;
  if (getConsent() !== "granted") return;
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

let clicksBound = false;

function loadAnalytics(): void {
  if (!analyticsEnabled || typeof window === "undefined") return;
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  if (window.gtag) return; // already loaded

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

  if (!clicksBound) {
    clicksBound = true;
    // One listener catches every important link on the site
    document.addEventListener("click", (e) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const event = classify(a.getAttribute("href") ?? "");
      if (!event) return;
      const service = (a as HTMLElement).dataset.trackService;
      track(event, {
        location: locationOf(a),
        ...(service ? { service } : {}),
      });
    });
  }
}

/** Stop sending data and remove Google's cookies (used when someone declines or changes their mind). */
function disableAnalytics(): void {
  if (!analyticsEnabled || typeof window === "undefined") return;
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  const host = window.location.hostname;
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
      }
    }
  }
}

/** Remember the visitor's choice and apply it straight away. */
export function setConsent(choice: Consent): void {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* storage blocked: the choice just won't be remembered */
  }
  if (choice === "granted") loadAnalytics();
  else disableAnalytics();
}

/** Call once at startup. Loads analytics only if the visitor already accepted earlier. */
export function initAnalytics(): void {
  if (typeof window === "undefined") return;
  if (GA_MEASUREMENT_ID && !analyticsEnabled) {
    console.warn(
      `Analytics is off: "${GA_MEASUREMENT_ID}" is not a GA4 Measurement ID. ` +
        "It should look like G-XXXXXXXXXX (Google Analytics > Admin > Data streams).",
    );
    return;
  }
  if (getConsent() === "granted") loadAnalytics();
}
