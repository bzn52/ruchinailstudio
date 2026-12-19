// TODO replace: WhatsApp number in international format, digits only (no +, spaces or dashes)
export const WHATSAPP_NUMBER = "9779810154664";

// TODO replace: full Instagram profile URL
export const INSTAGRAM_URL = "https://instagram.com/the_nails_biter";

export const INSTAGRAM_HANDLE = "@the_nails_biter"; // shown next to Instagram buttons

// TODO replace: display phone number
export const PHONE = "+977-XXXXXXXXXX";

// TODO replace: studio email
export const EMAIL = "hello@example.com";

// TODO replace: Google Maps embed URL.
// How: open Google Maps, search your location, click "Share" → "Embed a map",
// copy ONLY the src="..." URL from the iframe code and paste it here.
export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220.7554810027564!2d85.30344287440963!3d27.714578491118267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fa9b9f5d37%3A0x46948fca1d4d8eea!2sP873%2BRFM%2C%20Kathmandu%2C%20Bagmati%20Province%2044600!5e0!3m2!1sen!2snp!4v1797616859698!5m2!1sen!2snp";

export const ADDRESS = "Nayabazar, Kathmandu — opposite Paradise Banquet";

// Open day/hours rows shown in Booking + Contact sections
export const OPENING_HOURS = [
  { days: "Sunday — Friday", time: "10:00 AM – 7:00 PM" },
  { days: "Saturday", time: "11:00 AM – 6:00 PM" },
];

// ── SERVICES ─────────────────────────────────────────────────
// Grouped by category. Edit names, prices, notes and images here — they appear in
// the Services section AND in the booking form dropdown automatically.
//   price: shown big      unit: small text under the price (optional)
//   note:  small line under the service name (optional)
//   image: hover preview photo for THIS service. Optional — if you remove it,
//          the category's image is used instead.
export const SERVICE_CATEGORIES = [
  {
    title: "Nail Extension",
    image: "https://i.imgur.com/6wkaxm9.jpeg",
    items: [
      {
        name: "Gel Extension",
        price: "Rs. 1,800",
        image: "https://i.imgur.com/6wkaxm9.jpeg",
      },
      {
        name: "Gel Overlay on Natural Nail",
        price: "Rs. 1,200",
        image: "https://i.imgur.com/Q5PiWxk.jpeg",
      },
    ],
  },
  {
    title: "Refills & Removal",
    image:
      "https://images.pexels.com/photos/16041439/pexels-photo-16041439.jpeg?auto=compress&cs=tinysrgb&w=800",
    items: [
      {
        name: "Gel Refill",
        price: "Rs. 1,400",
        image:
          "https://images.pexels.com/photos/4677845/pexels-photo-4677845.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
      {
        name: "Removing",
        price: "Rs. 500",
        image:
          "https://images.pexels.com/photos/16041439/pexels-photo-16041439.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
  {
    title: "Nail Art & Design",
    image:
      "https://images.pexels.com/photos/34835305/pexels-photo-34835305.jpeg?auto=compress&cs=tinysrgb&w=800",
    items: [
      {
        name: "Design",
        price: "Rs. 30–200",
        unit: "per finger",
        note: "Price depends on the art design",
        image:
          "https://images.pexels.com/photos/34835305/pexels-photo-34835305.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
      {
        name: "Stones",
        price: "Rs. 10–250",
        unit: "per piece",
        note: "Price depends on the stone type",
        image:
          "https://images.pexels.com/photos/9697759/pexels-photo-9697759.png?auto=compress&cs=tinysrgb&w=800",
      },
      {
        name: "Cat Eye",
        price: "Rs. 80",
        unit: "per nail",
        note: "Choose from our catalog",
        image:
          "https://images.pexels.com/photos/3997384/pexels-photo-3997384.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
  {
    title: "Foot Care",
    image:
      "https://images.pexels.com/photos/6954960/pexels-photo-6954960.jpeg?auto=compress&cs=tinysrgb&w=800",
    items: [
      {
        name: "Gel Polish (Feet)",
        price: "Rs. XXX", // TODO replace: set your real price
        image:
          "https://images.pexels.com/photos/6954960/pexels-photo-6954960.jpeg?auto=compress&cs=tinysrgb&w=800",
      },
    ],
  },
];

// Flat list (used where a simple list is handy)
export const SERVICES = SERVICE_CATEGORIES.flatMap((c) =>
  c.items.map((i) => ({ ...i, category: c.title, image: i.image ?? c.image })),
);

// ── GALLERY ──────────────────────────────────────────────────
// Placeholder nail photography — swap the URLs with your own work.
export const GALLERY = [
  "https://i.imgur.com/WKHKzTF.jpeg",
  "https://i.imgur.com/txU9Vtv.jpeg",
  "https://i.imgur.com/nRXOcnx.jpeg",
  "https://i.imgur.com/u8EGlSE.jpeg",
  "https://i.imgur.com/5oi2ewP.jpeg",
  "https://i.imgur.com/DChhk7c.jpeg",
  "https://i.imgur.com/LHJRTQN.jpeg",
  "https://i.imgur.com/4QHgWoA.jpeg",
];

// ── HERO IMAGE ───────────────────────────────────────────────
export const HERO_IMAGE = "https://i.imgur.com/RtEyciV.jpeg";

// ── ABOUT SECTION ────────────────────────────────────────────
export const ABOUT_IMAGE =
  "https://images.pexels.com/photos/10401643/pexels-photo-10401643.jpeg?auto=compress&cs=tinysrgb&w=900";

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
