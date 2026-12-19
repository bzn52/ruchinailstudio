// TODO replace: WhatsApp number in international format, digits only (no +, spaces or dashes)
export const WHATSAPP_NUMBER = "9779810154664";

// Analytics (Google Analytics 4). Paste your Measurement ID, e.g. "G-XXXXXXXXXX".
// Leave it "" to switch analytics off completely.
export const GA_MEASUREMENT_ID = "";

export const INSTAGRAM_URL = "https://www.instagram.com/ruchi_nail_studio/";

export const INSTAGRAM_HANDLE = "@ruchi_nail_studio"; // shown next to Instagram buttons

// Display phone number
export const PHONE = "+977-9810154664";

// TODO replace: Google Maps embed URL.
// How: open Google Maps, search your location, click "Share" → "Embed a map",
// copy ONLY the src="..." URL from the iframe code and paste it here.
export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220.7554810027564!2d85.30344287440963!3d27.714578491118267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fa9b9f5d37%3A0x46948fca1d4d8eea!2sP873%2BRFM%2C%20Kathmandu%2C%20Bagmati%20Province%2044600!5e0!3m2!1sen!2snp!4v1797616859698!5m2!1sen!2snp";

// "Visit" link — opens the exact same spot as the map above (coordinates taken from the embed).
export const MAPS_LINK =
  "https://www.google.com/maps?q=27.714578491118267,85.30344287440963";

export const ADDRESS = "Nayabazar, Kathmandu — opposite Paradise Banquet";

// Open day/hours rows shown in Booking + Contact sections
export const OPENING_HOURS = [
  { days: "Sunday — Friday", time: "10:00 AM - 7:00 PM" },
  { days: "Saturday", time: "11:00 AM - 6:00 PM" },
];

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
