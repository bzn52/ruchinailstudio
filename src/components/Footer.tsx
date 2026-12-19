import { Instagram, Phone, Mail, MessageCircle } from "lucide-react";
import { Sparkle } from "./ui";
import { EMAIL, INSTAGRAM_URL, PHONE, waLink } from "../config";

const QUICK_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Book", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

/** Footer — oversized outlined wordmark, logo, quick links, socials. */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream-ghost bg-wine-deep pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top row: logo + links + socials */}
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <a
            href="#top"
            className="flex items-center gap-4"
            aria-label="Back to top — R Nail Studio"
          >
            {/* Logo — placeholder /logo.png */}
            <img
              src="/logo.png"
              alt="R Nail Studio logo"
              className="h-14 w-14 object-contain"
            />
            <Sparkle className="h-4 w-4 text-cream-faint" />
          </a>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="eyebrow text-cream-dim transition-colors duration-300 hover:text-cream"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {/* Social icons */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="R Nail Studio on Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-faint text-cream-dim transition-colors duration-300 hover:bg-cream hover:text-wine"
            >
              <Instagram className="h-[18px] w-[18px]" />
            </a>
            <a
              href={waLink("Hello R Nail Studio!")}
              target="_blank"
              rel="noreferrer"
              aria-label="Message R Nail Studio on WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-faint text-cream-dim transition-colors duration-300 hover:bg-cream hover:text-wine"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`tel:${PHONE.replace(/[^+\d]/g, "")}`}
              aria-label="Call R Nail Studio"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-faint text-cream-dim transition-colors duration-300 hover:bg-cream hover:text-wine"
            >
              <Phone className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email R Nail Studio"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-faint text-cream-dim transition-colors duration-300 hover:bg-cream hover:text-wine"
            >
              <Mail className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>

        {/* Oversized outlined wordmark */}
        <div className="mt-14 select-none text-center" aria-hidden="true">
          <p className="outline-word whitespace-nowrap font-serif text-[clamp(3rem,11.5vw,10rem)] font-medium leading-none tracking-wide">
            R NAIL STUDIO
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream-ghost pt-8 sm:flex-row">
          <p className="text-xs font-light text-cream-dim">
            © 2026 R Nail Studio. All rights reserved.
          </p>
          <p className="eyebrow text-cream-dim">Nayabazar, Kathmandu</p>
        </div>
      </div>
    </footer>
  );
}
