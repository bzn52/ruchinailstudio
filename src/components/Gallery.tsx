import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { FadeUp, SectionHeading, Sparkle, MagneticButton } from "./ui";
import {
  GALLERY,
  GALLERY_ALTS,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  ADDRESS_PARTS,
  BUSINESS_NAME,
} from "../config";
import { imgProps } from "../images";

/** Gallery - dark even grid (4 x 2) with lightbox. */
export default function Gallery() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);

  // Keyboard navigation inside the lightbox
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight")
        setActive((a) => (a === null ? a : (a + 1) % GALLERY.length));
      if (e.key === "ArrowLeft")
        setActive((a) =>
          a === null ? a : (a - 1 + GALLERY.length) % GALLERY.length,
        );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-wine-deep py-16 sm:py-32"
    >
      <div
        className="pointer-events-none absolute right-0 top-0 h-[28rem] w-[28rem] bg-glow-radial opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading number="02" label="Our Work" />
        <FadeUp delay={0.1}>
          <h2 className="mt-6 font-serif text-5xl font-medium leading-[1.02] text-cream sm:text-7xl">
            Our <em className="font-light italic">work.</em>
          </h2>
        </FadeUp>

        {/* Even grid: 4 columns x 2 rows on desktop */}
        <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:mt-16 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {GALLERY.map((src, i) => (
            <FadeUp
              key={src}
              delay={(i % 4) * 0.08}
              y={0}
              className="aspect-[3/4] w-[42vw] max-w-[200px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Open gallery image ${i + 1}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl border border-cream-ghost"
              >
                {/* Gallery placeholder - swap URLs in src/config.js (GALLERY) */}
                <img
                  {...imgProps(src, "(min-width: 768px) 25vw, 42vw")}
                  width={600}
                  height={800}
                  alt={
                    GALLERY_ALTS[i] ||
                    `Nail art and gel nails by ${BUSINESS_NAME} in ${ADDRESS_PARTS.city}, photo ${i + 1} of ${GALLERY.length}`
                  }
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                    reduce ? "" : "group-hover:scale-110"
                  }`}
                />
                {/* Hover overlay: dark veil + sparkle */}
                <div
                  className="absolute inset-0 flex items-center justify-center bg-wine-deep/0 transition-colors duration-500 group-hover:bg-wine-deep/50"
                  aria-hidden="true"
                >
                  <Sparkle className="h-8 w-8 scale-0 text-cream opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100" />
                </div>
                <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/15 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4 text-cream" aria-hidden="true" />
                </span>
              </button>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.15} className="mt-14 flex justify-center">
          <MagneticButton
            href={INSTAGRAM_URL}
            variant="outline-cream"
            ariaLabel={`Follow ${INSTAGRAM_HANDLE} on Instagram`}
          >
            Follow {INSTAGRAM_HANDLE}
          </MagneticButton>
        </FadeUp>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.3 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-wine-deep/95 p-5 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close image viewer"
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-cream-faint text-cream transition-colors hover:bg-cream hover:text-wine"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setActive((a) =>
                  a === null ? a : (a - 1 + GALLERY.length) % GALLERY.length,
                );
              }}
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream-faint text-cream transition-colors hover:bg-cream hover:text-wine sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setActive((a) => (a === null ? a : (a + 1) % GALLERY.length));
              }}
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream-faint text-cream transition-colors hover:bg-cream hover:text-wine sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.img
              key={active}
              {...imgProps(GALLERY[active], "90vw")}
              alt={
                GALLERY_ALTS[active] ||
                `Nail art and gel nails by ${BUSINESS_NAME} in ${ADDRESS_PARTS.city}, photo ${active + 1} of ${GALLERY.length}`
              }
              initial={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduce ? 0.15 : 0.4, ease: "easeOut" }}
              className="max-h-[80vh] max-w-full rounded-2xl border border-cream-faint object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 eyebrow text-cream-dim">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(GALLERY.length).padStart(2, "0")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}