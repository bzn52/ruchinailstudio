// ── BUSINESS (single source of truth) ────────────────────────
// The page title, structured data (JSON-LD), sitemap and robots.txt are generated from
// this file at build time, so change things HERE and they stay in sync everywhere.
export const BUSINESS_NAME = "Ruchi Nail Studio";
export const SITE_URL = "https://ruchinailstudio.vercel.app"; // no trailing slash

// Text for Google results and link previews
export const SEO_TITLE = "Ruchi Nail Studio — Nail Studio in Kathmandu, Nepal";
export const SEO_DESCRIPTION =
  "Ruchi Nail Studio in Nayabazar, Kathmandu: gel extensions, gel overlay, refills, removal and custom nail art. Book your appointment on WhatsApp.";

// TODO replace: WhatsApp number in international format, digits only (no +, spaces or dashes)
export const WHATSAPP_NUMBER = "9779810154664";

// Analytics (Google Analytics 4). Paste your Measurement ID, e.g. "G-XXXXXXXXXX".
// Leave it "" to switch analytics off completely.
export const GA_MEASUREMENT_ID = "G-FS3ZNLQ6WM";

export const INSTAGRAM_URL = "https://www.instagram.com/ruchi_nail_studio/";

export const INSTAGRAM_HANDLE = "@ruchi_nail_studio"; // shown next to Instagram buttons

// Display phone number
export const PHONE = "+977-9810154664";

// TODO replace: Google Maps embed URL.
// How: open Google Maps, search your location, click "Share" → "Embed a map",
// copy ONLY the src="..." URL from the iframe code and paste it here.
export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220.7554810027564!2d85.30344287440963!3d27.714578491118267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fa9b9f5d37%3A0x46948fca1d4d8eea!2sP873%2BRFM%2C%20Kathmandu%2C%20Bagmati%20Province%2044600!5e0!3m2!1sen!2snp!4v1797616859698!5m2!1sen!2snp";

// Exact pin (same spot as the map embed above)
export const LOCATION = { lat: 27.714578491118267, lng: 85.30344287440963 };

// "Visit" link — opens the same spot as the map.
export const MAPS_LINK = `https://www.google.com/maps?q=${LOCATION.lat},${LOCATION.lng}`;

export const ADDRESS_PARTS = {
  area: "Nayabazar",
  landmark: "opposite Paradise Banquet",
  city: "Kathmandu",
  region: "Bagmati Province",
  postalCode: "44600",
  countryCode: "NP",
  country: "Nepal",
};

export const ADDRESS = `${ADDRESS_PARTS.area}, ${ADDRESS_PARTS.city} — ${ADDRESS_PARTS.landmark}`;

// Open day/hours rows shown in Booking + Contact sections.
//   days / time : the text shown on the site
//   dayIndexes  : which days this row covers (0 = Sunday ... 6 = Saturday)
//   open / close: 24-hour times the booking form checks against
// Keep "time" and open/close saying the same thing.
export const OPENING_HOURS = [
  {
    days: "Sunday — Friday",
    time: "10:00 AM - 7:00 PM",
    dayIndexes: [0, 1, 2, 3, 4, 5],
    open: "10:00",
    close: "19:00",
  },
  {
    days: "Saturday",
    time: "11:00 AM - 6:00 PM",
    dayIndexes: [6],
    open: "11:00",
    close: "18:00",
  },
];

// The booking form won't accept a start time later than this many minutes before closing.
// (Set to 0 to allow bookings right up to closing time.)
export const BOOKING_LAST_SLOT_BUFFER_MIN = 60;

// ── SERVICES ─────────────────────────────────────────────────
// Grouped by category. Edit names, prices, notes and images here — they appear in
// the Services section AND in the booking form dropdown automatically.
//   price: shown big      unit: small text under the price (optional)
//   note:  small line under the service name (optional)
//   image: photo for THIS service, as a base path like "/images/gel-extension"
//          (the site loads /images/gel-extension-480.webp and -960.webp).
//          Optional — if you remove it, the category's image is used instead.
export const SERVICE_CATEGORIES = [
  {
    title: "Nail Extension",
    image: "/images/gel-extension",
    items: [
      {
        name: "Gel Extension",
        price: "Rs. 1,800",
        image: "/images/gel-extension",
      },
      {
        name: "Gel Overlay on Natural Nail",
        price: "Rs. 1,200",
        image: "/images/gel-overlay",
      },
    ],
  },
  {
    title: "Refills & Removal",
    image: "/images/gel-refill",
    items: [
      {
        name: "Gel Refill",
        price: "Rs. 1,400",
        image: "/images/gel-refill",
      },
      {
        name: "Removing",
        price: "Rs. 500",
        image: "/images/removing",
      },
    ],
  },
  {
    title: "Nail Art & Design",
    image: "/images/design",
    items: [
      {
        name: "Design",
        price: "Rs. 30–200",
        unit: "per finger",
        note: "Price depends on the art design",
        image: "/images/design",
      },
      {
        name: "Stones",
        price: "Rs. 10–250",
        unit: "per piece",
        note: "Price depends on the stone type",
        image: "/images/stones",
      },
      {
        name: "Cat Eye",
        price: "Rs. 80",
        unit: "per nail",
        note: "Choose from our catalog",
        image: "/images/gallery-4",
      },
    ],
  },
];

// Flat list (used where a simple list is handy)
export const SERVICES = SERVICE_CATEGORIES.flatMap((c) =>
  c.items.map((i) => ({ ...i, category: c.title, image: i.image ?? c.image })),
);

// ── GALLERY ──────────────────────────────────────────────────
// Photos are self-hosted in public/images (see scripts/optimize-images.mjs).
// Each entry is a base path: "/images/gallery-1" → gallery-1-480.webp + gallery-1-960.webp.
export const GALLERY = [
  "/images/gallery-1",
  "/images/gallery-2",
  "/images/gallery-3",
  "/images/gallery-4",
  "/images/gallery-5",
  "/images/gallery-6",
  "/images/gallery-7",
  "/images/gallery-8",
];

// ── HERO IMAGE ───────────────────────────────────────────────
// (base path, like the gallery)
export const HERO_IMAGE = "/images/hero";

// ── ABOUT SECTION ────────────────────────────────────────────
export const ABOUT_IMAGE = "/images/about";

// ── TESTIMONIALS ─────────────────────────────────────────────
// Placeholder reviews — replace with real client quotes.
export const TESTIMONIALS = [
  {
    quote:
      "The most relaxing two hours of my month. My gel extensions lasted four weeks without a single chip — I have never had that anywhere in Kathmandu.",
    name: "Aarati Shrestha",
    service: "Gel Extension",
  },
  {
    quote:
      "They understood exactly the look I wanted. The nail art was delicate, unique and photographed beautifully. Truly an artist’s studio.",
    name: "Priya Maharjan",
    service: "Design",
  },
  {
    quote:
      "Spotless studio, premium products and so much attention to detail. My gel overlay feels natural and strong. Worth every rupee.",
    name: "Sujata Tamang",
    service: "Gel Overlay on Natural Nail",
  },
];

// ── MARQUEE WORDS ────────────────────────────────────────────
export const MARQUEE_ITEMS = ["Gel", "Nail Art", "Cat Eye"];

// Builds a wa.me link with a prefilled message
export const waLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
