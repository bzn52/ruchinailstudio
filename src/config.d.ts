export const LEGAL_NAME: string;
export const PAN_NUMBER: string;
export const LEGAL_UPDATED: string;
export const CANCELLATION_NOTICE_HOURS: string;

export const GALLERY_ALTS = [];

export type ServiceItem = {
  name: string;
  price: string;
  unit?: string;
  note?: string;
  image?: string;
};

export type ServiceCategory = {
  title: string;
  image: string;
  items: ServiceItem[];
};

export type Testimonial = {
  quote: string;
  name: string;
  service: string;
};

export const BUSINESS_NAME: string;
export const SITE_URL: string;
export const SEO_TITLE: string;
export const SEO_DESCRIPTION: string;
export const WHATSAPP_NUMBER: string;
export const GA_MEASUREMENT_ID: string;
export const INSTAGRAM_URL: string;
export const INSTAGRAM_HANDLE: string;
export const PHONE: string;
export const MAPS_EMBED_URL: string;
export const LOCATION: { lat: number; lng: number };
export const MAPS_LINK: string;
export const ADDRESS_PARTS: {
  area: string;
  landmark: string;
  city: string;
  region: string;
  postalCode: string;
  countryCode: string;
  country: string;
};
export const ADDRESS: string;
export const OPENING_HOURS: {
  days: string;
  time: string;
  dayIndexes: number[];
  open: string;
  close: string;
}[];
export const BOOKING_LAST_SLOT_BUFFER_MIN: number;
export const SERVICE_CATEGORIES: ServiceCategory[];
export const SERVICES: (ServiceItem & { category: string; image: string })[];
export const GALLERY: string[];
export const HERO_IMAGE: string;
export const ABOUT_IMAGE: string;
export const TESTIMONIALS: Testimonial[];
export const MARQUEE_ITEMS: string[];
export function waLink(message: string): string;
