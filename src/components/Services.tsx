import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeUp, SectionHeading } from "./ui";
import { SERVICE_CATEGORIES } from "../config";

/** Services — categorised editorial rows on cream; hovering fills the row burgundy
 *  with an image preview. "Book" preselects the service in the booking form. */
export default function Services({
  onBook,
}: {
  onBook: (service: string) => void;
}) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="on-cream relative bg-cream py-16 text-wine sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading number="01" label="Our Services" onCream />

        <FadeUp delay={0.1}>
          <h2 className="mt-6 font-serif text-5xl font-medium leading-[1.02] sm:text-7xl">
            The Menu, <em className="font-light italic">Curated.</em>
          </h2>
        </FadeUp>

        <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16">
          {SERVICE_CATEGORIES.map((cat, ci) => (
            <div key={cat.title}>
              {/* Category header */}
              <FadeUp>
                <div className="flex items-baseline gap-4 pb-4 sm:gap-6">
                  <span className="font-serif text-2xl text-wine/30 sm:text-3xl">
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
                        onMouseEnter={() => setHovered(s.name)}
                        onMouseLeave={() => setHovered(null)}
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

                        <div className="relative z-10 grid grid-cols-[1fr_auto] items-center gap-4 px-0 py-5 transition-colors duration-500 sm:grid-cols-[1fr_auto_auto] sm:gap-8 sm:px-4 sm:py-7">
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
                                  active ? "text-cream-dim" : "text-wine/60"
                                }`}
                              >
                                {s.note}
                              </p>
                            )}
                            <p className="mt-1.5 text-sm tracking-wide text-wine/80 sm:hidden">
                              {s.price}
                              {s.unit && (
                                <span className="text-wine/50">
                                  {" "}
                                  · {s.unit}
                                </span>
                              )}
                            </p>
                          </div>

                          {/* Image preview — floats beside the row on hover (desktop) */}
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
                                  {/* Per-service image — edit in src/config.js (SERVICE_CATEGORIES); falls back to the category image */}
                                  <img
                                    src={s.image ?? cat.image}
                                    alt=""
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
                                className={`text-xs font-light ${active ? "text-cream-dim" : "text-wine/50"}`}
                              >
                                {s.unit}
                              </p>
                            )}
                          </div>

                          {/* Book arrow */}
                          <a
                            href="#booking"
                            onClick={() => onBook(s.name)}
                            aria-label={`Book ${s.name} — ${s.price}${s.unit ? " " + s.unit : ""}`}
                            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 ${
                              active
                                ? "border-cream text-cream"
                                : "border-wine/30 text-wine hover:bg-wine hover:text-cream"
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
          <p className="mt-10 text-sm font-light text-wine/60">
            All prices include premium products and sterile, single-use tools.
            Walk-ins welcome, appointments preferred.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
