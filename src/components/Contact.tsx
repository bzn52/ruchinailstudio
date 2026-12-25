import { useState } from "react";
import { Clock, MapPin, Phone, Instagram } from "lucide-react";
import { FadeUp, RevealLines, SectionHeading } from "./ui";
import {
  ADDRESS,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  MAPS_EMBED_URL,
  MAPS_LINK,
  OPENING_HOURS,
  PHONE,
  waLink,
} from "../config";

/** Contact & Location - dark section with palette-filtered map, hours, contact rows. */
export default function Contact() {
  // The Google map (and Google's cookies) only load after the visitor presses "Show map"
  const [mapOn, setMapOn] = useState(false);
  const contactRows = [
    {
      icon: MapPin,
      label: "Visit",
      value: ADDRESS,
      href: MAPS_LINK,
      external: true,
    },
    {
      icon: Phone,
      label: "Call",
      value: PHONE,
      href: `tel:${PHONE.replace(/[^+\d]/g, "")}`,
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: INSTAGRAM_HANDLE,
      href: INSTAGRAM_URL,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-wine-deep py-16 sm:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[24rem] w-[40rem] -translate-x-1/2 bg-glow-radial opacity-50"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading number="06" label="Find Us" />

        <div className="mt-6 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left: heading + contact rows */}
          <div>
            <RevealLines
              className="font-serif text-5xl font-medium leading-[1.02] text-cream sm:text-7xl"
              lines={[
                <>Visit our</>,
                <>
                  <em className="font-light italic">salon.</em>
                </>,
              ]}
            />
            <FadeUp delay={0.15}>
              <p className="mt-6 max-w-md text-base font-light leading-relaxed text-cream-dim">
                Our nail studio is in Nayabazar, Kathmandu, directly opposite
                Paradise Banquet.
              </p>
            </FadeUp>

            <div className="mt-10 divide-y divide-cream-ghost border-y border-cream-ghost">
              {contactRows.map((row, i) => (
                <FadeUp key={row.label} delay={i * 0.08}>
                  <a
                    href={row.href}
                    {...(row.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="group flex items-center gap-5 py-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream-faint text-cream-dim transition-colors duration-300 group-hover:bg-cream group-hover:text-wine">
                      <row.icon
                        className="h-[18px] w-[18px]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="eyebrow block text-cream-dim">
                        {row.label}
                      </span>
                      <span className="mt-1 block truncate text-base text-cream transition-colors group-hover:text-cream-dim sm:text-lg">
                        {row.value}
                      </span>
                    </span>
                  </a>
                </FadeUp>
              ))}
            </div>

            {/* Hours */}
            <FadeUp delay={0.2} className="mt-10">
              <h3 className="flex items-center gap-3 font-serif text-2xl text-cream">
                <Clock className="h-5 w-5 text-cream-dim" aria-hidden="true" />
                Hours
              </h3>
              <dl className="mt-4 space-y-2.5">
                {OPENING_HOURS.map((h) => (
                  <div
                    key={h.days}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-sm font-light text-cream-dim">
                      {h.days}
                    </dt>
                    <dd className="text-sm tracking-wide text-cream">
                      {h.time}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href={waLink("Hello Ruchi Nail Studio! I have a question.")}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block text-sm font-light text-cream underline underline-offset-4 transition-colors hover:text-cream-dim"
              >
                Questions? Message us on WhatsApp
              </a>
            </FadeUp>
          </div>

          {/* Right: palette-filtered map */}
          <FadeUp delay={0.2} className="flex flex-col">
            <div className="hairline relative flex-1 overflow-hidden rounded-3xl p-2.5">
              {mapOn ? (
                /* Google Maps embed - set your exact location in src/config.js (MAPS_EMBED_URL).
                   Sepia/grayscale CSS filter keeps the map on-palette. */
                <iframe
                  src={MAPS_EMBED_URL}
                  title="Map: Ruchi Nail Studio, Nayabazar, Kathmandu"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[26rem] w-full rounded-2xl border-0 lg:h-full lg:min-h-[32rem]"
                  style={{
                    filter:
                      "grayscale(0.85) sepia(0.35) brightness(0.82) contrast(1.05)",
                  }}
                />
              ) : (
                <div className="flex h-[26rem] w-full flex-col items-center justify-center gap-5 rounded-2xl bg-wine-rich/40 p-6 text-center lg:h-full lg:min-h-[32rem]">
                  <MapPin
                    className="h-8 w-8 text-cream-dim"
                    aria-hidden="true"
                  />
                  <p className="max-w-xs text-sm font-light leading-relaxed text-cream-dim">
                    The map is provided by Google. It only loads when you choose
                    to show it.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapOn(true)}
                    className="rounded-full bg-cream px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-wine transition-opacity hover:opacity-90"
                  >
                    Show map
                  </button>
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-light text-cream underline underline-offset-4 transition-colors hover:text-cream-dim"
                  >
                    Open in Google Maps
                  </a>
                </div>
              )}
            </div>
            <p className="eyebrow mt-4 text-center text-cream-dim">
              Nayabazar · Kathmandu · Nepal
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
