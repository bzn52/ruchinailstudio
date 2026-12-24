import { Instagram, Phone, MessageCircle } from "lucide-react";
import { Sparkle } from "./ui";
import { GA_MEASUREMENT_ID, INSTAGRAM_URL, PHONE, waLink } from "../config";

const QUICK_LINKS = [
  { label: "Nail services", href: "#services" },
  { label: "Nail art gallery", href: "#gallery" },
  { label: "About the studio", href: "#about" },
  { label: "Book an appointment", href: "#booking" },
  { label: "Contact and map", href: "#contact" },
];

/** Footer - oversized outlined wordmark, logo, quick links, socials. */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream-ghost bg-wine-deep pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top row: logo + links + socials */}
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <a
            href="#top"
            className="flex items-center gap-4"
            aria-label="Back to top, Ruchi Nail Studio"
          >
            {/* Logo - placeholder /logo.png */}
            <img
              src="/logo.png"
              alt="Ruchi Nail Studio logo"
              width={640}
              height={560}
              className="h-24 w-auto object-contain sm:h-28"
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
              aria-label="Ruchi Nail Studio on Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-faint text-cream-dim transition-colors duration-300 hover:bg-cream hover:text-wine"
            >
              <Instagram className="h-[18px] w-[18px]" />
            </a>
            <a
              href={waLink("Hello Ruchi Nail Studio!")}
              target="_blank"
              rel="noreferrer"
              aria-label="Message Ruchi Nail Studio on WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-faint text-cream-dim transition-colors duration-300 hover:bg-cream hover:text-wine"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`tel:${PHONE.replace(/[^+\d]/g, "")}`}
              aria-label="Call Ruchi Nail Studio"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-faint text-cream-dim transition-colors duration-300 hover:bg-cream hover:text-wine"
            >
              <Phone className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>

        {/* Oversized outlined wordmark */}
        <div className="mt-14 select-none text-center" aria-hidden="true">
          <p className="outline-word whitespace-nowrap font-serif text-[clamp(1.6rem,7vw,6rem)] font-medium leading-none tracking-wide">
            RUCHI NAIL STUDIO
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream-ghost pt-8 sm:flex-row">
          <p className="text-xs font-light text-cream-dim">
            © 2026 Ruchi Nail Studio, nail studio in Kathmandu, Nepal. All
            rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-light text-cream-dim">
              {[
                { label: "Privacy Policy", href: "/privacy/" },
                { label: "Terms", href: "/terms/" },
                { label: "Cancellations & Refunds", href: "/refunds/" },
                ...(GA_MEASUREMENT_ID
                  ? [{ label: "Cookie settings", href: "/#cookie-settings" }]
                  : []),
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="underline underline-offset-4 transition-colors hover:text-cream"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
