import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Tag, MessageCircle, MapPin } from "lucide-react";
import { FadeUp, RevealLines, SectionHeading, Sparkle } from "./ui";
import { ABOUT_IMAGE, ADDRESS, ADDRESS_PARTS, BUSINESS_NAME } from "../config";
import { imgProps } from "../images";

// The quote shown at the bottom of this section. Change the wording here.
const QUOTE = "Life is not perfect but your life can be";

const HIGHLIGHTS = [
  {
    icon: Tag,
    title: "Clear prices",
    text: "Every service and its price is listed on this page.",
  },
  {
    icon: MessageCircle,
    title: "Book on WhatsApp",
    text: "Send your service, date and time. We reply on WhatsApp to confirm.",
  },
  {
    icon: MapPin,
    title: "Easy to find",
    text: ADDRESS,
  },
];

/** About: arch image, a short intro and three highlights. */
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
                {/* About image - swap in src/config.js (ABOUT_IMAGE) */}
                <motion.img
                  {...imgProps(ABOUT_IMAGE, "(min-width: 640px) 448px, 240px")}
                  width={900}
                  height={1200}
                  alt={`Nail work at ${BUSINESS_NAME}, a nail salon in ${ADDRESS_PARTS.city}`}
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
                <>About our</>,
                <>
                  <em className="font-light italic">salon.</em>
                </>,
              ]}
            />
            <FadeUp delay={0.15}>
              {/* TODO: replace with the owner's own words about the studio */}
              <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-wine/70 sm:text-lg">
                Ruchi Nail Studio is a nail salon in Nayabazar, Kathmandu,
                opposite Paradise Banquet. We do gel nails and nail extensions,
                gel overlay on natural nails, refills, gel removal and nail art.
              </p>
              <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-wine/70 sm:text-lg">
                To book, choose your service and a time and send it to us on
                WhatsApp. We will reply to confirm your appointment.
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
          className="mx-auto mt-16 max-w-4xl text-center sm:mt-24"
        >
          <Sparkle className="mx-auto mb-8 h-5 w-5 text-wine/40" />
          <blockquote className="font-serif text-3xl font-light italic leading-snug text-wine sm:text-5xl sm:leading-tight">
            “{QUOTE}”
          </blockquote>
        </FadeUp>
      </div>
    </section>
  );
}
