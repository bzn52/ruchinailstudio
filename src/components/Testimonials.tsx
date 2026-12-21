import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SectionHeading, Sparkle } from "./ui";
import { TESTIMONIALS } from "../config";

/** Testimonials - cream slider with large italic serif quotes. */
export default function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: 1 | -1) =>
      setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length),
    [],
  );

  // Gentle autoplay, paused on hover/focus
  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [paused, reduce, go]);

  if (TESTIMONIALS.length === 0) return null;
  const t = TESTIMONIALS[index];

  return (
    <section
      className="on-cream relative bg-cream py-16 text-wine sm:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading number="05" label="Kind Words" onCream />

        <div className="relative mt-14 text-center">
          <Sparkle className="mx-auto mb-10 h-5 w-5 text-wine/40" />

          <div className="relative min-h-[16rem] sm:min-h-[13rem]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -24 }}
                transition={{ duration: reduce ? 0.2 : 0.55, ease: "easeOut" }}
              >
                {/* Star row */}
                <div
                  className="mb-6 flex justify-center gap-1.5"
                  aria-label="Rated 5 out of 5"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-wine text-wine"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mx-auto max-w-3xl font-serif text-2xl font-light italic leading-snug sm:text-4xl sm:leading-snug">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8">
                  <p className="text-sm font-medium uppercase tracking-[0.18em]">
                    {t.name}
                  </p>
                  <p className="eyebrow mt-1 text-wine/70">{t.service}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-wine/30 text-wine transition-colors hover:bg-wine hover:text-cream"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            {/* Dots */}
            <div
              className="flex gap-2.5"
              role="tablist"
              aria-label="Choose testimonial"
            >
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-400 ${
                    i === index
                      ? "w-8 bg-wine"
                      : "w-1.5 bg-wine/30 hover:bg-wine/60"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-wine/30 text-wine transition-colors hover:bg-wine hover:text-cream"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
