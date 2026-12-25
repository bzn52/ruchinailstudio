import { buildFaq } from "../src/faq.js";
import { LEGAL_PAGES, LEGAL_PATHS } from "./legal.mjs";
import { SERVICE_PAGES } from "../src/service-pages.js";

// Builds everything search engines read - <head> tags, structured data (JSON-LD),
// robots.txt and sitemap.xml - straight from src/config.js, so prices, hours, phone and
// address are written down in exactly ONE place.
//
// Used by vite.config.ts at build time. Nothing here runs in the browser.

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/** "Rs. 1,800" → [1800, 1800]   "Rs. 30–200" → [30, 200] */
function parsePrice(text) {
  const nums =
    String(text)
      .replace(/,/g, "")
      .match(/\d+(\.\d+)?/g)
      ?.map(Number) ?? [];
  if (!nums.length) return null;
  return [Math.min(...nums), Math.max(...nums)];
}

const rs = (n) => `Rs. ${n.toLocaleString("en-US")}`;

export function buildJsonLd(c) {
  const offers = [];
  const all = [];
  for (const cat of c.SERVICE_CATEGORIES) {
    for (const item of cat.items) {
      const range = parsePrice(item.price);
      const offer = {
        "@type": "Offer",
        priceCurrency: "NPR",
        itemOffered: {
          "@type": "Service",
          name: item.name,
          category: cat.title,
        },
      };
      if (range) {
        all.push(...range);
        if (range[0] === range[1]) offer.price = String(range[0]);
        else
          offer.priceSpecification = {
            "@type": "PriceSpecification",
            priceCurrency: "NPR",
            minPrice: range[0],
            maxPrice: range[1],
          };
      }
      if (item.unit) offer.description = item.unit;
      if (item.note)
        offer.description = [item.unit, item.note].filter(Boolean).join(", ");
      offers.push(offer);
    }
  }

  const a = c.ADDRESS_PARTS;
  return {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": `${c.SITE_URL}/#business`,
    name: c.BUSINESS_NAME,
    description: c.SEO_DESCRIPTION,
    url: `${c.SITE_URL}/`,
    image: `${c.SITE_URL}/og-image.jpg`,
    logo: `${c.SITE_URL}/logo.png`,
    telephone: c.PHONE,
    ...(all.length
      ? { priceRange: `${rs(Math.min(...all))} - ${rs(Math.max(...all))}` }
      : {}),
    currenciesAccepted: "NPR",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${a.area}, ${a.landmark}`,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: c.LOCATION.lat,
      longitude: c.LOCATION.lng,
    },
    hasMap: c.MAPS_LINK,
    areaServed: [
      { "@type": "City", name: a.city },
      { "@type": "Country", name: a.country },
    ],
    openingHoursSpecification: c.OPENING_HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayIndexes.map((i) => DAYS[i]),
      opens: h.open,
      closes: h.close,
    })),
    // Optional extras: add FACEBOOK_URL, TIKTOK_URL or GOOGLE_BUSINESS_URL to config.js and they appear here.
    sameAs: [
      c.INSTAGRAM_URL,
      c.FACEBOOK_URL,
      c.TIKTOK_URL,
      c.GOOGLE_BUSINESS_URL,
    ].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nail services",
      itemListElement: offers,
    },
    // NOTE: deliberately no aggregateRating / review. Google ignores (and can penalise) star
    // markup a business writes about itself - real reviews belong on the Google Business Profile.
  };
}

export function buildSeoHead(c) {
  const url = `${c.SITE_URL}/`;
  const image = `${c.SITE_URL}/og-image.jpg`;
  // Link previews (WhatsApp, Facebook, Instagram, Messenger) can use shorter, friendlier text than Google.
  const ogTitle = esc(c.OG_TITLE ?? c.SEO_TITLE);
  const ogDesc = esc(c.OG_DESCRIPTION ?? c.SEO_DESCRIPTION);
  const t = esc(c.SEO_TITLE);
  const d = esc(c.SEO_DESCRIPTION);
  // "<" escaped so the JSON can never close the <script> tag early
  const json = JSON.stringify(buildJsonLd(c), null, 2).replace(/</g, "\\u003c");
  const faqJson = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: buildFaq(c).map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    null,
    2,
  ).replace(/</g, "\\u003c");

  return `<title>${t}</title>
    <meta name="description" content="${d}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en-NP" href="${url}" />
    <link rel="alternate" hreflang="x-default" href="${url}" />
    <meta name="theme-color" content="#300206" />

    <!-- Local / geo signals -->
    <meta name="geo.region" content="NP-BA" />
    <meta name="geo.placename" content="${esc(c.ADDRESS_PARTS.city)}" />
    <meta name="geo.position" content="${c.LOCATION.lat.toFixed(6)};${c.LOCATION.lng.toFixed(6)}" />
    <meta name="ICBM" content="${c.LOCATION.lat.toFixed(6)}, ${c.LOCATION.lng.toFixed(6)}" />

    <!-- Open Graph (WhatsApp, Facebook, Instagram link previews).
         Facebook has no en_NP locale (its English options are en_US and en_GB), so en_GB,
         the closest match for Nepal - is used; hreflang above carries the Nepal signal. -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(c.BUSINESS_NAME)}" />
    <meta property="og:title" content="${ogTitle}" />
    <meta property="og:description" content="${ogDesc}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:secure_url" content="${image}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(c.BUSINESS_NAME)}, nail salon in ${esc(c.ADDRESS_PARTS.city)}, ${esc(c.ADDRESS_PARTS.country)}" />
    <meta property="og:locale" content="en_GB" />

    <!-- Twitter / X card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${ogTitle}" />
    <meta name="twitter:description" content="${ogDesc}" />
    <meta name="twitter:image" content="${image}" />

    <!-- Structured data (generated from src/config.js) -->
    <script type="application/ld+json">
${json}
    </script>
    <script type="application/ld+json">
${faqJson}
    </script>`;
}

export const buildRobots = (c) =>
  `User-agent: *\nAllow: /\n\nSitemap: ${c.SITE_URL}/sitemap.xml\n`;

export const buildSitemap = (c) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${c.SITE_URL}/</loc>
  </url>
${[...SERVICE_PAGES.map((p) => p.slug), ...LEGAL_PATHS].map((slug) => `  <url>\n    <loc>${c.SITE_URL}/${slug}/</loc>\n  </url>\n`).join("")}</urlset>
`;

/** llms.txt: a short Markdown summary of the site for AI assistants (see llmstxt.org).
 *  Built from config.js, so the facts always match the website. */
export function buildLlmsTxt(c) {
  const a = c.ADDRESS_PARTS;
  const price = (i) => `${i.price}${i.unit ? ` ${i.unit}` : ""}`;
  const hours = c.OPENING_HOURS.map((h) => `${h.days}: ${h.time}`).join("; ");
  const services = c.SERVICE_CATEGORIES.map(
    (cat) =>
      `- ${cat.title}: ${cat.items.map((i) => `${i.name} (${price(i)})`).join(", ")}`,
  ).join("\n");
  const pages = [
    `- [Home](${c.SITE_URL}/): services, prices, gallery, booking form, FAQ and map`,
    ...SERVICE_PAGES.map((p) => `- [${p.label}](${c.SITE_URL}/${p.slug}/)`),
  ].join("\n");
  const legal = LEGAL_PAGES.map(
    (p) => `- [${p.nav}](${c.SITE_URL}/${p.slug}/)`,
  ).join("\n");

  return `# ${c.BUSINESS_NAME}

> ${c.BUSINESS_NAME} is a nail studio and nail salon in ${a.area}, ${a.city}, ${a.country}. It offers gel extensions, gel overlay, refills, gel removal and nail art. Appointments are booked through WhatsApp.

- Address: ${c.ADDRESS}, ${a.country}
- Phone and WhatsApp: ${c.PHONE}
- Opening hours: ${hours}
- Payment: at the studio after the service. Nothing is charged online.
- Cancellation: please give at least ${c.CANCELLATION_NOTICE_HOURS} hours' notice.

## Services and prices (Nepali rupees)

${services}

## Pages

${pages}

## Contact and policies

- [WhatsApp](https://wa.me/${c.WHATSAPP_NUMBER})
- [Instagram](${c.INSTAGRAM_URL})
- [Map](${c.MAPS_LINK})
${legal}
`;
}

/** site.webmanifest: lets phones show the right icon, name and colours (home screen, app switcher). */
export function buildManifest(c) {
  return JSON.stringify(
    {
      name: c.BUSINESS_NAME,
      short_name: c.BUSINESS_NAME.split(" ")[0],
      description: c.SEO_DESCRIPTION,
      lang: "en",
      start_url: "/",
      scope: "/",
      display: "standalone",
      background_color: "#300206",
      theme_color: "#300206",
      icons: [
        {
          src: "/favicon-192.png",
          sizes: "192x192",
          type: "image/png",
          purpose: "any",
        },
        {
          src: "/favicon-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "any",
        },
        {
          src: "/icon-maskable-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    },
    null,
    2,
  );
}
