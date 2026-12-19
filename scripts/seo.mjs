// Build-time SEO generators. Pure functions: nothing runs on import.
const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const DEFAULT_SITE = "https://ruchinailstudio.vercel.app";
const NAME = "Ruchi Nail Studio";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const site = (c) => (c.SITE_URL ?? DEFAULT_SITE).replace(/\/+$/, "");

function to24(t) {
  const m = /(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(t);
  if (!m) return null;
  const h = (Number(m[1]) % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0);
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

function hoursSpec(rows = []) {
  return rows.flatMap((r) => {
    const [a, b] = r.days
      .split(/\s*[—–-]\s*/)
      .map((d) => DAYS.indexOf(d.trim()));
    const [open, close] = r.time.split(/\s+[-–—]\s+/).map(to24);
    if (a < 0 || !open || !close) return [];
    const days = [];
    if (b === undefined || b < 0) days.push(DAYS[a]);
    else
      for (let i = a; ; i = (i + 1) % 7) {
        days.push(DAYS[i]);
        if (i === b) break;
      }
    return [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days.length === 1 ? days[0] : days,
        opens: open,
        closes: close,
      },
    ];
  });
}

function offers(c) {
  const all = [];
  for (const cat of c.SERVICE_CATEGORIES ?? []) {
    for (const s of cat.items) {
      const nums = (s.price.match(/\d[\d,]*/g) ?? []).map((n) =>
        Number(n.replace(/,/g, "")),
      );
      const offer = {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, category: cat.title },
        priceCurrency: "NPR",
      };
      if (nums.length === 1) offer.price = String(nums[0]);
      else if (nums.length > 1)
        offer.priceSpecification = {
          "@type": "PriceSpecification",
          priceCurrency: "NPR",
          minPrice: Math.min(...nums),
          maxPrice: Math.max(...nums),
        };
      if (s.unit) offer.description = s.unit;
      all.push({ offer, nums });
    }
  }
  return all;
}

function geo(c) {
  if (c.LAT && c.LNG) return { lat: c.LAT, lng: c.LNG };
  const m = /q=(-?\d+\.\d+),(-?\d+\.\d+)/.exec(c.MAPS_LINK ?? "");
  return m
    ? {
        lat: Number(Number(m[1]).toFixed(6)),
        lng: Number(Number(m[2]).toFixed(6)),
      }
    : null;
}

export function buildSeoHead(c) {
  const url = site(c) + "/";
  const og = `${site(c)}/og-image.png`;
  const title = c.SEO_TITLE ?? `${NAME} — Nail Studio in Kathmandu, Nepal`;
  const desc =
    c.SEO_DESCRIPTION ??
    `${NAME} in Nayabazar, Kathmandu: gel extensions, gel overlay, refills, removal and custom nail art. Book your appointment on WhatsApp.`;
  const g = geo(c);
  const all = offers(c);
  const prices = all.flatMap((o) => o.nums);

  const ld = {
    "@context": "https://schema.org",
    "@type": ["NailSalon", "BeautySalon", "LocalBusiness"],
    "@id": `${url}#business`,
    name: NAME,
    description: desc,
    url,
    image: og,
    logo: `${site(c)}/logo.png`,
    telephone: (c.PHONE ?? "").replace(/[^+\d]/g, ""),
    ...(prices.length && {
      priceRange: `Rs. ${Math.min(...prices)} - Rs. ${Math.max(...prices).toLocaleString("en-US")}`,
    }),
    currenciesAccepted: "NPR",
    address: {
      "@type": "PostalAddress",
      streetAddress: c.STREET_ADDRESS ?? "Nayabazar, opposite Paradise Banquet",
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati Province",
      postalCode: "44600",
      addressCountry: "NP",
    },
    ...(g && {
      geo: { "@type": "GeoCoordinates", latitude: g.lat, longitude: g.lng },
    }),
    hasMap: c.MAPS_LINK,
    areaServed: [
      { "@type": "City", name: "Kathmandu" },
      { "@type": "Country", name: "Nepal" },
    ],
    openingHoursSpecification: hoursSpec(c.OPENING_HOURS),
    sameAs: [
      c.INSTAGRAM_URL,
      c.FACEBOOK_URL,
      c.TIKTOK_URL,
      c.GOOGLE_BUSINESS_URL,
    ].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nail services",
      itemListElement: all.map((o) => o.offer),
    },
  };

  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="theme-color" content="#300206" />`,
    `<meta name="geo.region" content="NP-BA" />`,
    `<meta name="geo.placename" content="Kathmandu" />`,
    g && `<meta name="geo.position" content="${g.lat};${g.lng}" />`,
    g && `<meta name="ICBM" content="${g.lat}, ${g.lng}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${NAME}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(title)}" />`,
    `<meta property="og:locale" content="${c.LOCALE ?? "en_US"}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(desc)}" />`,
    `<meta name="twitter:image" content="${og}" />`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

export const buildRobots = (c) =>
  `User-agent: *\nAllow: /\n\nSitemap: ${site(c)}/sitemap.xml\n`;

export const buildSitemap = (c) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${site(c)}/</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;
