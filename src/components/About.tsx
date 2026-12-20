import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ShieldCheck, Gem, Scissors } from "lucide-react";
import { FadeUp, RevealLines, SectionHeading, Sparkle } from "./ui";
import { ABOUT_IMAGE } from "../config";
import { imgProps } from "../images";

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Hygienic Tools",
    text: "Hospital-grade sterilisation and single-use files for every guest, every time.",
  },
  {
    icon: Gem,
    title: "Premium Products",
    text: "We stock only trusted, salon-professional brands — kind to nails, kind to skin.",
  },
  {
    icon: Scissors,
    title: "Skilled Artists",
    text: "Trained technicians who treat every nail as a small canvas, never an assembly line.",
  },
];

/** About — cream section with arch image, story, outlined-number highlights, pull-quote. */
export default function About() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(
    scrollYProgress,
    [0, 1],
    [reduce ? 0 : -30, reduce ? 0 : 30],
  );

  return (
    <section
      id="about"
      className="on-cream relative bg-cream py-16 text-wine sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading number="03" label="The Studio" onCream />

        <div
          ref={ref}
          className="mt-10 grid grid-cols-1 items-center gap-10 sm:mt-14 sm:gap-14 lg:grid-cols-2 lg:gap-20"
        >
          {/* Arch image with parallax */}
          <FadeUp className="relative mx-auto w-full max-w-[15rem] sm:max-w-md">
            <div className="arch hairline border-wine/20 p-2.5">
              <div className="arch aspect-[3/4] overflow-hidden">
                {/* About image — swap in src/config.js (ABOUT_IMAGE) */}
                <motion.img
                  {...imgProps(ABOUT_IMAGE, "(min-width: 640px) 448px, 240px")}
                  width={900}
                  height={1200}
                  alt="Inside Ruchi Nail Studio — a nail technician shaping a client's nails"
                  loading="lazy"
                  style={reduce ? undefined : { y: imgY }}
                  className="h-[110%] w-full scale-105 object-cover"
                />
              </div>
            </div>
            <Sparkle className="absolute -left-6 top-12 h-6 w-6 text-wine/30 animate-spin-slow" />
            <Sparkle className="absolute -right-4 bottom-20 h-4 w-4 text-wine/20" />
          </FadeUp>

          {/* Story */}
          <div>
            <RevealLines
              className="font-serif text-4xl font-medium leading-[1.05] sm:text-6xl"
              lines={[
                <>More than a salon —</>,
                <>
                  a <em className="font-light italic">studio.</em>
                </>,
              ]}
            />
            <FadeUp delay={0.15}>
              <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-wine/70 sm:text-lg">
                Ruchi Nail Studio began with a simple belief: nail care in
                Kathmandu deserves the same polish, precision and poetry as any
                atelier in Paris or Seoul. Tucked into Nayabazar, opposite
                Paradise Banquet, our studio is a quiet, light-filled space
                built around you.
              </p>
              <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-wine/70 sm:text-lg">
                Every appointment is unhurried. Every tool is sterilised. Every
                colour, shape and stroke is chosen with you — never for you.
              </p>
            </FadeUp>

            {/* Highlights with outlined numbers */}
            <div className="mt-12 space-y-0 border-t border-wine/15">
              {HIGHLIGHTS.map((h, i) => (
                <FadeUp key={h.title} delay={i * 0.1}>
                  <div className="group flex items-start gap-6 border-b border-wine/15 py-6">
                    <span
                      className="outline-number on-cream select-none font-serif text-6xl leading-none transition-all duration-500 group-hover:-translate-y-1 sm:text-7xl"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-2">
                      <h3 className="flex items-center gap-3 font-serif text-2xl font-medium">
                        <h.icon
                          className="h-5 w-5 text-wine/70"
                          aria-hidden="true"
                        />
                        {h.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-sm font-light leading-relaxed text-wine/70">
                        {h.text}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>

        {/* Pull-quote */}
        <FadeUp
          delay={0.1}
          className="mx-auto mt-16 max-w-4xl sm:mt-24 text-center"
        >
          <Sparkle className="mx-auto mb-8 h-5 w-5 text-wine/40" />
          <blockquote className="font-serif text-3xl font-light italic leading-snug text-wine sm:text-5xl sm:leading-tight">
            “A woman’s hands tell her story before she says a word. We make sure
            it’s a beautiful one.”
          </blockquote>
          <p className="eyebrow mt-8 text-wine/70">
            — Ruchi Nail Studio Philosophy
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
