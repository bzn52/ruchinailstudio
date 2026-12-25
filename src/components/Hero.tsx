import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { MapPin } from "lucide-react";
import { MagneticButton, RevealLines, Sparkle, REVEAL_DELAY } from "./ui";
import { imgProps } from "../images";
import {
  ADDRESS_PARTS,
  BUSINESS_NAME,
  HERO_IMAGE,
  INSTAGRAM_URL,
} from "../config";

// Rendered width of the hero image at each breakpoint (matches the CSS max-widths below)
const HERO_SIZES = "(min-width: 1024px) 448px, (min-width: 640px) 384px, 224px";

const SPARKLES = [
  { top: "18%", left: "8%", size: "h-4 w-4", delay: "0s" },
  { top: "64%", left: "12%", size: "h-3 w-3", delay: "1.4s" },
  { top: "30%", left: "55%", size: "h-5 w-5", delay: "2.2s" },
  { top: "76%", left: "48%", size: "h-3 w-3", delay: "0.8s" },
];

/** Full-screen hero: giant editorial headline, arch-framed image, floating sparkles. */
export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "12%"],
  );
  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduce ? "0%" : "30%"],
  );
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const baseDelay = REVEAL_DELAY;

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-wine"
    >
      {/* Radial glows */}
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[36rem] w-[36rem] bg-glow-radial"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-[30rem] w-[30rem] bg-glow-radial opacity-70"
        aria-hidden="true"
      />

      {/* Floating sparkles */}
      {!reduce && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {SPARKLES.map((s, i) => (
            <span
              key={i}
              className="absolute text-cream-faint"
              style={{
                top: s.top,
                left: s.left,
                animation: `float-y 6s ease-in-out ${s.delay} infinite`,
              }}
            >
              <Sparkle className="h-4 w-4" />
            </span>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-20 pt-28 sm:gap-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pb-16 lg:pt-24">
        {/* Headline block */}
        <motion.div style={reduce ? undefined : { y: textY, opacity: fade }}>
          {/* Location badge */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: baseDelay, duration: 0.7 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-cream-faint px-4 py-2"
          >
            <MapPin className="h-3.5 w-3.5 text-cream-dim" aria-hidden="true" />
            <span className="eyebrow text-cream-dim">
              Nail Salon · {ADDRESS_PARTS.area}, {ADDRESS_PARTS.city}
            </span>
          </motion.p>

          <RevealLines
            as="h1"
            delay={baseDelay + 0.15}
            className="font-serif font-medium leading-[0.95] text-cream text-[clamp(3.2rem,10vw,8rem)]"
            lines={[
              <>Nail Salon, </>,
              <>
                <em className="font-light italic text-cream">Done right.</em>
                {/* Reads as part of the H1 for search engines and screen readers */}
                <span className="sr-only">
                  {" "}
                  Ruchi in {ADDRESS_PARTS.area}, {ADDRESS_PARTS.city},{" "}
                  {ADDRESS_PARTS.country}
                </span>
              </>,
            ]}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: baseDelay + 0.7, duration: 0.8 }}
            className="mt-8 max-w-md text-base font-light leading-relaxed text-cream-dim sm:text-lg"
          >
            Nail salon in Nayabazar, Kathmandu, Nepal. Gel nails, nail
            extensions, refills and nail art, done right. Book your appointment
            on WhatsApp.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: baseDelay + 0.9, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#booking"
              variant="cream"
              ariaLabel="Book an appointment"
            >
              Book Your Visit
            </MagneticButton>
            <MagneticButton
              href="#services"
              variant="outline-cream"
              ariaLabel="View our services"
            >
              View Services
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Arch-framed hero image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: baseDelay + 0.5,
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto w-full max-w-[14rem] sm:max-w-sm lg:max-w-md"
          style={reduce ? undefined : { y: imgY }}
        >
          <div className="arch hairline relative p-2.5">
            <div className="arch relative aspect-[3/4.4] overflow-hidden bg-wine-rich">
              {/* Placeholder hero image - swap in src/config.js (HERO_IMAGE) */}
              <img
                {...imgProps(HERO_IMAGE, HERO_SIZES)}
                width={900}
                height={1320}
                alt={`Gel nails at ${BUSINESS_NAME}, nail salon in ${ADDRESS_PARTS.city}`}
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-wine-deep/40 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
          {/* Rotating sparkle accent on the frame */}
          <Sparkle className="absolute -right-5 top-16 h-8 w-8 text-cream-dim animate-spin-slow" />
          <Sparkle className="absolute -left-6 bottom-24 h-5 w-5 text-cream-faint" />

          {/* Caption strip */}
          <div className="mt-4 flex items-center justify-between hairline-t pt-3">
            <span className="eyebrow text-cream-dim">
              {ADDRESS_PARTS.city}, {ADDRESS_PARTS.country}
            </span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="eyebrow text-cream-dim transition-colors hover:text-cream"
            >
              Our Instagram ↗
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#services"
        aria-label="Scroll down to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: baseDelay + 1.3, duration: 0.8 }}
        style={reduce ? undefined : { opacity: fade }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
      >
        <span className="eyebrow text-cream-dim">Scroll</span>
        <span className="block h-10 w-px overflow-hidden bg-cream-ghost">
          <span className="block h-full w-full bg-cream animate-scroll-hint" />
        </span>
      </motion.a>
    </section>
  );
}
