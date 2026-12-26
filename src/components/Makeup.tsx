import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FadeUp, MagneticButton, RevealLines, Sparkle } from "./ui";
import { BUSINESS_NAME, ADDRESS_PARTS, waLink } from "../config";
import { imgProps } from "../images";

const MAKEUP_IMAGES = [
  "images/makeup/bridal-makeup-kathmandu-1",
  "images/makeup/creative-makeup-kathmandu-1",
  "images/makeup/creative-makeup-kathmandu-4",
  "/images/makeup/simple-makeup-kathmandu-1",
  "images/makeup/creative-makeup-kathmandu-3",
  "images/makeup/creative-makeup-kathmandu-5",
  "images/makeup/creative-makeup-kathmandu-2",
];

// Seconds each photo stays before the slider moves on by itself.
const AUTOPLAY_SECONDS = 4;

const SERVICES = [
  { title: "Bridal Makeup", text: "Your wedding day, done your way." },
  {
    title: "Creative Makeup",
    text: "Bold, artistic looks and creative expression.",
  },
  {
    title: "Other Makeup Services",
    text: "Parties, events and special occasions.",
  },
];

/** Makeup by Ruchi: dark two-column band (text left, photo right) between Gallery and About. */
export default function Makeup() {
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = MAKEUP_IMAGES.length;

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };
  const goTo = useCallback(
    (i: number) => {
      const el = scroller.current;
      if (!el) return;
      const next = (i + count) % count;
      el.scrollTo({
        left: next * el.clientWidth,
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [count, reduce],
  );

  // Auto-advance. Paused while hovering, touching or focused, when the section is
  // off screen, and never runs with reduced motion.
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || paused || !inView || count < 2) return;
    const t = setTimeout(() => goTo(index + 1), AUTOPLAY_SECONDS * 1000);
    return () => clearTimeout(t);
  }, [index, paused, inView, reduce, count, goTo]);

  return (
    <section
      id="makeup"
      aria-labelledby="makeup-heading"
      className="relative overflow-hidden bg-wine py-16 sm:py-32"
    >
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-[30rem] w-[30rem] bg-glow-radial opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Photo: first on mobile, right on desktop */}
          <FadeUp className="relative mx-auto w-full max-w-sm sm:max-w-md order-1 lg:order-2 lg:max-w-lg">
            <div
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-cream-faint sm:translate-x-5 sm:translate-y-5"
              aria-hidden="true"
            />
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-cream-ghost bg-wine-rich"
              ref={frame}
              role="group"
              aria-roledescription="carousel"
              aria-label="Makeup photos, swipe to see more"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
              onTouchEnd={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              <div
                ref={scroller}
                onScroll={onScroll}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") goTo(index + 1);
                  if (e.key === "ArrowLeft") goTo(index - 1);
                }}
                className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cream"
              >
                {MAKEUP_IMAGES.map((src, i) => (
                  <div
                    key={src}
                    className="h-full w-full shrink-0 snap-center"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`Photo ${i + 1} of ${count}`}
                  >
                    <img
                      {...imgProps(
                        src,
                        "(min-width: 1024px) 512px, (min-width: 640px) 448px, 384px",
                      )}
                      width={800}
                      height={1000}
                      alt={`Makeup by Ruchi at ${BUSINESS_NAME}, ${ADDRESS_PARTS.city}, photo ${i + 1} of ${count}`}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full select-none object-cover"
                    />
                  </div>
                ))}
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <p className="eyebrow pointer-events-none absolute bottom-5 left-5 flex items-center gap-3 text-cream">
                <Sparkle className="h-3 w-3 shrink-0" />
                By Appointment Only
              </p>

              {count > 1 && (
                <>
                  {(
                    [
                      ["Previous photo", -1, ChevronLeft, "left-3"],
                      ["Next photo", 1, ChevronRight, "right-3"],
                    ] as const
                  ).map(([label, dir, Icon, side]) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => goTo(index + dir)}
                      aria-label={label}
                      className={`absolute ${side} top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-cream-faint bg-wine-deep/40 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-wine`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ))}
                  <div className="absolute bottom-5 right-5 flex items-center gap-2">
                    {MAKEUP_IMAGES.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => goTo(i)}
                        aria-label={`Go to photo ${i + 1}`}
                        aria-current={i === index}
                        className="flex h-5 w-5 items-center justify-center"
                      >
                        <span
                          className={`block h-1.5 rounded-full bg-cream transition-all duration-300 ${
                            i === index ? "w-5 opacity-100" : "w-1.5 opacity-40"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
            <Sparkle className="absolute -left-5 top-10 h-6 w-6 text-cream/40 animate-spin-slow" />
            <Sparkle className="absolute -right-3 -top-4 h-4 w-4 text-cream/30" />
          </FadeUp>

          {/* Text */}
          <div className="order-2 lg:order-1">
            <FadeUp>
              <p className="eyebrow text-cream opacity-70">Beyond Nails</p>
            </FadeUp>

            <RevealLines
              className="mt-5 font-serif text-5xl font-medium leading-[1.02] text-cream sm:text-7xl"
              lines={[
                <span key="a" id="makeup-heading">
                  Makeup by
                </span>,
                <em key="b" className="font-light italic">
                  Ruchi.
                </em>,
              ]}
            />

            <FadeUp delay={0.1}>
              <p className="mt-6 font-serif text-2xl font-light italic text-cream/90 sm:text-3xl">
                Beyond Nails, Beautifully.
              </p>
              <p className="mt-4 max-w-md text-base font-light leading-relaxed text-cream-dim sm:text-lg">
                Personalized makeup for your special occasions and creative
                expressions.
              </p>
            </FadeUp>

            <ul
              className="mt-10 max-w-xl border-t border-cream-ghost"
              aria-label={`Makeup services at ${BUSINESS_NAME}`}
            >
              {SERVICES.map((s, i) => (
                <li key={s.title}>
                  <FadeUp delay={i * 0.08} y={20}>
                    <div className="group flex items-start gap-5 border-b border-cream-ghost py-5">
                      <span
                        className="outline-number select-none font-serif text-4xl leading-none transition-transform duration-500 group-hover:-translate-y-1 sm:text-5xl"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="pt-0.5">
                        <h3 className="font-serif text-2xl font-medium text-cream">
                          {s.title}
                        </h3>
                        <p className="mt-1 text-sm font-light leading-relaxed text-cream-dim">
                          {s.text}
                        </p>
                      </div>
                    </div>
                  </FadeUp>
                </li>
              ))}
            </ul>

            <FadeUp
              delay={0.15}
              className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <MagneticButton
                href={waLink(
                  "Hello Ruchi Nail Studio! I'd like to enquire about makeup services.",
                )}
                variant="outline-cream"
                ariaLabel="Makeup Enquiries on WhatsApp"
              >
                Makeup Enquiries
              </MagneticButton>
              <p className="eyebrow text-cream opacity-60">
                By Appointment Only
              </p>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
