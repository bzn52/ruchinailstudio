export type ServiceItem = {
  name: string;
  price: string;
  unit?: string;
  note?: string;
  image?: string; // hover preview photo; falls back to the category image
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

export const WHATSAPP_NUMBER: string;
export const GA_MEASUREMENT_ID: string;
export const INSTAGRAM_URL: string;
export const INSTAGRAM_HANDLE: string;
export const PHONE: string;
export const MAPS_EMBED_URL: string;
export const MAPS_LINK: string;
export const ADDRESS: string;
export const OPENING_HOURS: { days: string; time: string }[];
export const SERVICE_CATEGORIES: ServiceCategory[];
export const SERVICES: (ServiceItem & { category: string; image: string })[];
export const GALLERY: string[];
export const HERO_IMAGE: string;
export const ABOUT_IMAGE: string;
export const TESTIMONIALS: Testimonial[];
export const MARQUEE_ITEMS: string[];
export function waLink(message: string): string;
