import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FadeUp, MagneticButton, Sparkle } from "./ui";
import { BUSINESS_NAME, ADDRESS_PARTS, waLink } from "../config";
import { imgProps, imgSrc } from "../images";

type CategoryId = "bridal" | "creative" | "natural" | "halloween" | "other";

/* Categories: the title, line, description and background mood that fade in when a photo
   of that category is showing. Edit the wording here.
   A category only appears in the list once at least one slide below uses it. */
const CATEGORIES: Record<
  CategoryId,
  {
    label: string;
    title: string;
    line: string;
    text: string;
    enquiry: string;
    /** Background tint for this category (palette colours only). */
    tint: string;
  }
> = {
  bridal: {
    label: "Bridal",
    title: "Bridal Makeup",
    line: "Your wedding day, done your way.",
    text: "A polished, camera-ready look shaped around your features, your outfit and your wedding style. Soft and glowing or bold and dramatic, it is designed to feel like you.",
    enquiry: "bridal makeup",
    tint: "radial-gradient(ellipse at 15% 10%, rgba(74,10,16,0.95) 0%, rgba(48,2,6,0.75) 55%, rgba(28,1,3,0.9) 100%)",
  },
  creative: {
    label: "Creative",
    title: "Creative Makeup",
    line: "Bold, artistic looks and creative expression.",
    text: "Colour, shimmer, graphic liner and statement details. Creative makeup for shoots, performances, festivals, or anyone who wants to stand out.",
    enquiry: "creative makeup",
    tint: "radial-gradient(ellipse at 85% 90%, rgba(48,2,6,0.7) 0%, rgba(28,1,3,0.9) 60%, rgba(28,1,3,1) 100%)",
  },
  natural: {
    label: "Natural",
    title: "Natural Makeup",
    line: "Fresh, soft and effortlessly you.",
    text: "A light, skin-like finish that enhances your features without hiding them. Ideal for graduations, parties, family occasions and everyday polish.",
    enquiry: "natural makeup",
    tint: "radial-gradient(ellipse at 20% 85%, rgba(74,10,16,0.75) 0%, rgba(48,2,6,0.8) 55%, rgba(28,1,3,0.9) 100%)",
  },
  halloween: {
    label: "Halloween",
    title: "Halloween Makeup",
    line: "Spooky, striking and unforgettable.",
    text: "Costume-ready looks, from dark glam and gothic to full character transformations. Book ahead for Halloween parties, shoots and themed events.",
    enquiry: "Halloween makeup",
    tint: "radial-gradient(ellipse at 50% 100%, rgba(28,1,3,1) 0%, rgba(28,1,3,0.95) 50%, rgba(48,2,6,0.9) 100%)",
  },
  other: {
    label: "Other",
    title: "Other Makeup Services",
    line: "Parties, events and special occasions.",
    text: "Parties, receptions, graduations, photoshoots and more. Tell us about your occasion and we will create a look that fits it.",
    enquiry: "makeup services",
    tint: "radial-gradient(ellipse at 50% 0%, rgba(74,10,16,0.8) 0%, rgba(48,2,6,0.85) 60%, rgba(28,1,3,0.95) 100%)",
  },
};

/* Slides: one photo each, tagged with its category. The slider plays them in this order,
   so keep each category's photos together. */
const SLIDES: { category: CategoryId; image?: string; alt: string }[] = [
  {
    category: "bridal",
    image: "/images/makeup/bridal-makeup-kathmandu-1",
    alt: "Bridal makeup by Ruchi",
  },
  {
    category: "creative",
    image: "/images/makeup/creative-makeup-kathmandu-1",
    alt: "Creative makeup by Ruchi",
  },
  {
    category: "creative",
    image: "/images/makeup/creative-makeup-kathmandu-2",
    alt: "Creative makeup look by Ruchi",
  },
  {
    category: "natural",
    image: "/images/makeup/natural-makeup-kathmandu-1",
    alt: "Natural makeup by Ruchi",
  },
  {
    category: "natural",
    image: "/images/makeup/natural-makeup-kathmandu-2",
    alt: "Natural makeup look by Ruchi",
  },
  {
    category: "halloween",
    image: "/images/makeup/halloween-makeup-kathmandu-1",
    alt: "Halloween makeup by Ruchi",
  },
  {
    category: "halloween",
    image: "/images/makeup/halloween-makeup-kathmandu-2",
    alt: "Halloween makeup look by Ruchi",
  },
  // "Other" has no photo: it shows a text card. Add `image: "/images/makeup/..."` to use a photo.
  {
    category: "other",
    alt: "Other makeup services by Ruchi",
  },
];

const CATEGORY_ORDER = (Object.keys(CATEGORIES) as CategoryId[]).filter((id) =>
  SLIDES.some((s) => s.category === id),
);

// Seconds each photo stays before the slider moves on by itself.
const AUTOPLAY_SECONDS = 4;

const count = SLIDES.length;

/** Makeup by Ruchi: swipeable photos; background, title and text follow the photo's category. */
export default function Makeup() {
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const active = SLIDES[Math.min(index, count - 1)];
  const cat = CATEGORIES[active.category];

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Distance between the start of one slide and the next (slide width + gap)
  const stepOf = () => {
    const [a, b] = slideRefs.current;
    return a && b ? b.offsetLeft - a.offsetLeft : 0;
  };
  const onScroll = () => {
    const el = scroller.current;
    const step = stepOf();
    if (!el || !step) return;
    setIndex(
      Math.max(0, Math.min(count - 1, Math.round(el.scrollLeft / step))),
    );
  };
  const goTo = useCallback(
    (i: number) => {
      const el = scroller.current;
      const step = stepOf();
      if (!el || !step) return;
      const next = (i + count) % count;
      el.scrollTo({
        left: next * step,
        behavior: reduce ? "auto" : "smooth",
      });
    },
    [reduce],
  );
  const goToCategory = (id: CategoryId) =>
    goTo(SLIDES.findIndex((s) => s.category === id));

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
    if (reduce || paused || !inView) return;
    const t = setTimeout(() => goTo(index + 1), AUTOPLAY_SECONDS * 1000);
    return () => clearTimeout(t);
  }, [index, paused, inView, reduce, goTo]);

  const fade = reduce ? 0.15 : 0.6;

  return (
    <section
      id="makeup"
      aria-labelledby="makeup-heading"
      className="relative overflow-clip bg-wine-deep py-16 sm:py-32"
    >
      {/* Background 1: one colour mood per category, cross-fading */}
      {CATEGORY_ORDER.map((id) => (
        <div
          key={id}
          className="pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{
            background: CATEGORIES[id].tint,
            opacity: active.category === id ? 1 : 0,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Background 2: the current photo, blurred and dimmed, cross-fading */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {SLIDES.map((s, i) =>
          s.image ? (
            <img
              key={s.image}
              src={imgSrc(s.image, 480)}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full scale-125 object-cover blur-2xl transition-opacity duration-1000 ease-in-out ${
                i === index ? "opacity-60" : "opacity-0"
              }`}
            />
          ) : null,
        )}
        <div className="absolute inset-0 bg-wine-deep/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Photos: first on mobile, right on desktop. Neighbours peek in from both sides. */}
          <FadeUp className="relative mx-auto w-full max-w-md order-1 sm:max-w-lg lg:order-2 lg:max-w-xl">
            <div
              ref={frame}
              className="relative"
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
                className="no-scrollbar relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[16%] py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cream"
              >
                {SLIDES.map((s, i) => {
                  const on = i === index;
                  return (
                    <div
                      key={s.image ?? s.category}
                      ref={(el) => {
                        slideRefs.current[i] = el;
                      }}
                      className="w-[68%] shrink-0 snap-center"
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${CATEGORIES[s.category].title}, photo ${i + 1} of ${count}`}
                      aria-current={on}
                    >
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => goTo(i)}
                        aria-label={`Show photo ${i + 1}`}
                        className={`relative block aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border bg-wine-rich transition-all duration-700 ease-out ${
                          on
                            ? "scale-100 border-cream-faint opacity-100 shadow-2xl shadow-wine-deep/60"
                            : "scale-90 border-cream-ghost opacity-50"
                        }`}
                      >
                        {s.image ? (
                          <img
                            {...imgProps(
                              s.image,
                              "(min-width: 1024px) 400px, (min-width: 640px) 340px, 270px",
                            )}
                            width={800}
                            height={1000}
                            alt={`${s.alt} at ${BUSINESS_NAME}, ${ADDRESS_PARTS.city}`}
                            loading="lazy"
                            draggable={false}
                            className="h-full w-full select-none object-cover"
                          />
                        ) : (
                          <span className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-wine-rich to-wine px-6 text-center">
                            <Sparkle className="h-6 w-6 text-cream/60" />
                            <span className="font-serif text-3xl font-medium leading-tight text-cream">
                              {CATEGORIES[s.category].title}
                            </span>
                            <span className="font-serif text-lg font-light italic text-cream/80">
                              Tell us your occasion.
                            </span>
                            <Sparkle className="h-3 w-3 text-cream/40" />
                          </span>
                        )}
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/50 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              {(
                [
                  ["Previous photo", -1, ChevronLeft, "left-0"],
                  ["Next photo", 1, ChevronRight, "right-0"],
                ] as const
              ).map(([label, dir, Icon, side]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => goTo(index + dir)}
                  aria-label={label}
                  className={`absolute ${side} top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-cream-faint bg-wine-deep/50 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-wine`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </button>
              ))}

              {/* Category label + dots under the photos */}
              <div className="mt-2 flex items-center justify-between px-[16%]">
                <div className="eyebrow flex items-center gap-3 text-cream">
                  <Sparkle className="h-3 w-3 shrink-0" />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={active.category}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: fade / 2 }}
                    >
                      {cat.label}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="flex items-center">
                  {SLIDES.map((s, i) => (
                    <button
                      key={s.image ?? s.category}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to photo ${i + 1}`}
                      aria-current={i === index}
                      className="flex h-5 w-3.5 items-center justify-center"
                    >
                      <span
                        className={`block h-1.5 rounded-full bg-cream transition-all duration-300 ${
                          i === index ? "w-4 opacity-100" : "w-1.5 opacity-40"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <Sparkle className="absolute -left-2 top-6 h-6 w-6 text-cream/40 animate-spin-slow" />
            <Sparkle className="absolute -right-1 -top-2 h-4 w-4 text-cream/30" />
          </FadeUp>

          {/* Text */}
          <div className="order-2 lg:order-1">
            <FadeUp>
              <p className="eyebrow text-cream opacity-70">
                Makeup by Ruchi · Beyond Nails, Beautifully.
              </p>
            </FadeUp>

            {/* Title + line: fade to the active category */}
            <div className="mt-5 min-h-[20rem] sm:min-h-[17rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.category}
                  initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -14 }}
                  transition={{ duration: fade / 2, ease: "easeOut" }}
                >
                  <h2
                    id="makeup-heading"
                    className="font-serif text-5xl font-medium leading-[1.02] text-cream sm:text-7xl"
                  >
                    {cat.title}
                  </h2>
                  <p className="mt-5 font-serif text-2xl font-light italic text-cream/90 sm:text-3xl">
                    {cat.line}
                  </p>
                  <p className="mt-5 max-w-md text-base font-light leading-relaxed text-cream-dim sm:text-lg">
                    {cat.text}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Category selector: tap to jump to that category's photos */}
            <ul
              className="mt-6 max-w-xl border-t border-cream-ghost"
              aria-label={`Makeup services at ${BUSINESS_NAME}`}
            >
              {CATEGORY_ORDER.map((id, i) => {
                const c = CATEGORIES[id];
                const on = active.category === id;
                return (
                  <li key={id}>
                    <FadeUp delay={i * 0.08} y={0}>
                      <button
                        type="button"
                        onClick={() => goToCategory(id)}
                        aria-pressed={on}
                        className={`group flex w-full items-center gap-5 border-b border-cream-ghost py-3 text-left transition-opacity duration-500 ${
                          on ? "opacity-100" : "opacity-50 hover:opacity-80"
                        }`}
                      >
                        <span
                          className="outline-number select-none font-serif text-4xl leading-none sm:text-5xl"
                          aria-hidden="true"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-2xl font-medium text-cream">
                          {c.title}
                        </span>
                        <span
                          className={`ml-auto h-px bg-cream transition-all duration-500 ${
                            on ? "w-10" : "w-0"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </FadeUp>
                  </li>
                );
              })}
            </ul>

            <FadeUp
              delay={0.15}
              className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <MagneticButton
                href={waLink(
                  `Hello Ruchi Nail Studio! I'd like to enquire about ${cat.enquiry}.`,
                )}
                variant="outline-cream"
                ariaLabel={`Makeup Enquiries on WhatsApp, ${cat.label}`}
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
