export const LEGAL_NAME = "Ruchika Tandukar";
export const PAN_NUMBER = "";
export const LEGAL_UPDATED = "22 December 2026";
export const CANCELLATION_NOTICE_HOURS = 24;

export const BUSINESS_NAME = "Ruchi Nail Studio";
export const SITE_URL = "https://ruchinailstudio.com";

export const OG_TITLE = "Ruchi Nail Studio | Nail Salon in Kathmandu";
export const OG_DESCRIPTION =
  "Gel nails, nail extensions and nail art in Nayabazar, Kathmandu. Book on WhatsApp.";

export const SEO_TITLE =
  "Nail Salon & Nail Studio in Kathmandu | Ruchi Nail Studio";
export const SEO_DESCRIPTION =
  "Ruchi Nail Studio is a nail salon in Nayabazar, Kathmandu, Nepal. Gel nails, nail extensions, refills, removal and nail art. Book on WhatsApp.";

export const WHATSAPP_NUMBER = "9779767981464";

export const GA_MEASUREMENT_ID = "G-FS3ZNLQ6WM";

export const INSTAGRAM_URL = "https://www.instagram.com/ruchi_nail_studio/";

export const INSTAGRAM_HANDLE = "@ruchi_nail_studio";

export const PHONE = "+977-9767981464";

export const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220.7554810027564!2d85.30344287440963!3d27.714578491118267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fa9b9f5d37%3A0x46948fca1d4d8eea!2sP873%2BRFM%2C%20Kathmandu%2C%20Bagmati%20Province%2044600!5e0!3m2!1sen!2snp!4v1797616859698!5m2!1sen!2snp";

export const LOCATION = { lat: 27.714578491118267, lng: 85.30344287440963 };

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

export const ADDRESS = `${ADDRESS_PARTS.area}, ${ADDRESS_PARTS.city}, ${ADDRESS_PARTS.landmark}`;

export const OPENING_HOURS = [
  {
    days: "Sunday to Friday",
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
export const BOOKING_LAST_SLOT_BUFFER_MIN = 60;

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
        price: "Rs. 30 to 200",
        unit: "per finger",
        note: "Price depends on the art design",
        image: "/images/design",
      },
      {
        name: "Stones",
        price: "Rs. 10 to 250",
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

export const SERVICES = SERVICE_CATEGORIES.flatMap((c) =>
  c.items.map((i) => ({ ...i, category: c.title, image: i.image ?? c.image })),
);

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

export const GALLERY_ALTS = [];

export const HERO_IMAGE = "/images/hero";

export const ABOUT_IMAGE = "/images/about";

export const TESTIMONIALS = [];

export const MARQUEE_ITEMS = ["Gel", "Nail Art", "Cat Eye"];

export const waLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
