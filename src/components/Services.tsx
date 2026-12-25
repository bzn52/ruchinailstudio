import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { FadeUp, SectionHeading } from "./ui";
import { ADDRESS_PARTS, BUSINESS_NAME, SERVICE_CATEGORIES } from "../config";
import { imgProps } from "../images";
import { SERVICE_PAGES } from "../service-pages";

/** Services - categorised editorial rows on cream; hovering fills the row burgundy
 *  with an image preview. "Book" preselects the service in the booking form. */
export default function Services({
  onBook,
}: {
  onBook: (service: string) => void;
}) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  // Tap-to-enlarge photo (mobile / tablet, where there is no hover preview)
  const [photo, setPhoto] = useState<{ src: string; name: string } | null>(
    null,
  );

  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPhoto(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [photo]);

  return (
    <section
      id="services"
      className="on-cream relative bg-cream py-16 text-wine sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading number="01" label="Our Services" onCream />

        <FadeUp delay={0.1}>
          <h2 className="mt-6 font-serif text-5xl font-medium leading-[1.02] sm:text-7xl">
            Services <em className="font-light italic">& Prices.</em>
          </h2>
        </FadeUp>

        <FadeUp delay={0.15}>
          <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-wine/70 sm:text-lg">
            Gel nails, nail extensions, gel overlay, refills, removal and nail
            art at Ruchi Nail Studio, a nail salon in Nayabazar, Kathmandu.
          </p>
        </FadeUp>
        <FadeUp delay={0.2}>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-light">
            <span className="text-wine/70">Learn more:</span>
            {SERVICE_PAGES.map((p) => (
              <a
                key={p.slug}
                href={`/${p.slug}/`}
                className="underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                {p.label}
              </a>
            ))}
          </p>
        </FadeUp>

        <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16">
          {SERVICE_CATEGORIES.map((cat, ci) => (
            <div key={cat.title}>
              {/* Category header */}
              <FadeUp>
                <div className="flex items-baseline gap-4 pb-4 sm:gap-6">
                  <span
                    className="font-serif text-2xl text-wine/30 sm:text-3xl"
                    aria-hidden="true"
                  >
                    {String(ci + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-3xl font-medium leading-tight sm:text-5xl">
                    {cat.title}
                  </h3>
                </div>
              </FadeUp>

              <div className="border-t border-wine/15">
                {cat.items.map((s, i) => {
                  const active = hovered === s.name;
                  return (
                    <FadeUp key={s.name} delay={i * 0.05}>
                      <div
                        className="group relative border-b border-wine/15"
                        // Hover state for real mouse pointers only - on touch screens a tap
                        // would otherwise leave the row stuck in its hovered look.
                        onPointerEnter={(e) =>
                          e.pointerType === "mouse" && setHovered(s.name)
                        }
                        onPointerLeave={(e) =>
                          e.pointerType === "mouse" && setHovered(null)
                        }
                      >
                        {/* Burgundy fill that sweeps in on hover */}
                        <div
                          className={`absolute inset-0 origin-bottom bg-wine transition-transform duration-500 ease-out ${
                            reduce
                              ? "opacity-0"
                              : active
                                ? "scale-y-100"
                                : "scale-y-0"
                          }`}
                          aria-hidden="true"
                        />

                        <div className="relative z-10 grid grid-cols-[auto_1fr_auto] items-center gap-4 px-0 py-4 transition-colors duration-500 sm:grid-cols-[auto_1fr_auto_auto] sm:gap-6 sm:px-4 sm:py-6 lg:grid-cols-[1fr_auto_auto] lg:gap-8 lg:py-7">
                          {/* Thumbnail - tap to enlarge (hidden on desktop, which has the hover preview) */}
                          <button
                            type="button"
                            onClick={() =>
                              setPhoto({
                                src: s.image ?? cat.image,
                                name: s.name,
                              })
                            }
                            aria-label={`View photo: ${s.name}`}
                            className="arch hairline relative z-20 block h-20 w-16 shrink-0 border-wine/20 p-0.5 sm:h-24 sm:w-20 lg:hidden"
                          >
                            <img
                              {...imgProps(s.image ?? cat.image, "80px")}
                              width={80}
                              height={96}
                              alt={`${s.name} at ${BUSINESS_NAME}, nail salon in ${ADDRESS_PARTS.city}`}
                              loading="lazy"
                              className="arch h-full w-full object-cover"
                            />
                          </button>

                          {/* Name + note (+ price on mobile) */}
                          <div className="min-w-0">
                            <h4
                              className={`font-serif text-xl font-medium leading-tight transition-colors duration-500 sm:text-3xl ${
                                active ? "text-cream" : "text-wine"
                              }`}
                            >
                              {s.name}
                            </h4>
                            {s.note && (
                              <p
                                className={`mt-1 text-xs font-light leading-relaxed transition-colors duration-500 sm:text-sm ${
                                  active ? "text-cream-dim" : "text-wine/70"
                                }`}
                              >
                                {s.note}
                              </p>
                            )}
                            <p className="mt-1.5 text-sm tracking-wide text-wine/80 sm:hidden">
                              {s.price}
                              {s.unit && (
                                <span className="text-wine/70">
                                  {" "}
                                  · {s.unit}
                                </span>
                              )}
                            </p>
                          </div>

                          {/* Image preview - floats beside the row on hover (desktop) */}
                          <AnimatePresence>
                            {active && !reduce && (
                              <motion.div
                                initial={{
                                  opacity: 0,
                                  scale: 0.85,
                                  rotate: -4,
                                }}
                                animate={{ opacity: 1, scale: 1, rotate: 3 }}
                                exit={{ opacity: 0, scale: 0.85, rotate: 4 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="pointer-events-none absolute right-52 top-1/2 hidden w-36 -translate-y-1/2 lg:block"
                                aria-hidden="true"
                              >
                                <div className="arch hairline border-cream-faint p-1.5 shadow-2xl shadow-wine-deep/50">
                                  {/* Per-service image - edit in src/config.js (SERVICE_CATEGORIES); falls back to the category image */}
                                  <img
                                    {...imgProps(s.image ?? cat.image, "144px")}
                                    alt={`${s.name} at ${BUSINESS_NAME}, nail salon in ${ADDRESS_PARTS.city}`}
                                    loading="lazy"
                                    className="arch aspect-[3/4] w-full object-cover"
                                  />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* Price (desktop) */}
                          <div
                            className={`hidden text-right transition-colors duration-500 sm:block ${
                              active ? "text-cream" : "text-wine/80"
                            }`}
                          >
                            <p className="font-sans text-base tracking-wide">
                              {s.price}
                            </p>
                            {s.unit && (
                              <p
                                className={`text-xs font-light ${active ? "text-cream-dim" : "text-wine/70"}`}
                              >
                                {s.unit}
                              </p>
                            )}
                          </div>

                          {/* Book arrow */}
                          <a
                            href="#booking"
                            data-track-service={s.name}
                            onClick={() => onBook(s.name)}
                            aria-label={`Book ${s.name}, ${s.price}${s.unit ? " " + s.unit : ""}`}
                            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 after:absolute after:inset-0 after:z-10 after:cursor-pointer ${
                              active
                                ? "border-cream text-cream"
                                : "border-wine/30 text-wine [@media(hover:hover)]:hover:bg-wine [@media(hover:hover)]:hover:text-cream"
                            }`}
                          >
                            <ArrowUpRight
                              className="h-[18px] w-[18px]"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </FadeUp>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <FadeUp delay={0.15}>
          <p className="mt-10 text-sm font-light text-wine/70">
            Prices are in Nepali rupees. Nail art and stone prices depend on the
            design and the stone type.
          </p>
        </FadeUp>
      </div>

      {/* Photo viewer (mobile / tablet) */}
      <AnimatePresence>
        {photo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.3 }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-wine-deep/95 p-5 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={photo.name}
            onClick={() => setPhoto(null)}
          >
            <button
              type="button"
              onClick={() => setPhoto(null)}
              aria-label="Close photo"
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-cream-faint text-cream transition-colors hover:bg-cream hover:text-wine"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              key={photo.src}
              {...imgProps(photo.src, "90vw")}
              alt={photo.name}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0.15 : 0.4, ease: "easeOut" }}
              className="max-h-[75vh] max-w-full rounded-2xl border border-cream-faint object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="mt-5 font-serif text-2xl text-cream">{photo.name}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
