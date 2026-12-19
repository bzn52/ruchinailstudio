import {
  useRef,
  useState,
  useEffect,
  type ReactNode,
  type MouseEvent,
} from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

/* ────────────────────────────────────────────────────────────
   Ruchi Nail Studio — shared UI primitives
   ──────────────────────────────────────────────────────────── */

/** Four-point sparkle motif (echoes the logo), as an inline SVG. */
export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0c.9 6.6 5.4 11.1 12 12-6.6.9-11.1 5.4-12 12-.9-6.6-5.4-11.1-12-12C6.6 11.1 11.1 6.6 12 0Z" />
    </svg>
  );
}

/** Fixed film-grain overlay across the whole page. */
export function GrainOverlay() {
  return <div className="grain-overlay" aria-hidden="true" />;
}

// Set to false (or delete the marked block inside <Intro>) when the studio opens.
const SHOW_OPENING_SOON = true;

/* ── Intro timing ───────────────────────────────────────────
   The curtain plays once per visit (first page load only), then page content
   animates in the moment the curtain starts lifting. On repeat loads in the
   same visit there is no intro at all and nothing is delayed. */
const INTRO_KEY = "rns-intro-seen";
// true  = the intro plays on the first page load of a visit, then is skipped on refresh/return
// false = the intro plays on EVERY page load
const INTRO_ONCE_PER_VISIT = true;
const hasSeenIntro = () => {
  if (!INTRO_ONCE_PER_VISIT) return false;
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
};
const REDUCED_MOTION =
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export const INTRO_ENABLED = !hasSeenIntro();
const CURTAIN_AT = REDUCED_MOTION ? 0.9 : 1.3; // seconds until the curtain starts lifting
const CURTAIN_DURATION = REDUCED_MOTION ? 0.2 : 0.6;
/** Hero, navbar and WhatsApp button use this as their start delay. */
export const REVEAL_DELAY = INTRO_ENABLED ? CURTAIN_AT : 0;

/** Full-page load intro: logo fades/scales in over deep burgundy, then curtain lifts. */
export function Intro({ done }: { done: () => void }) {
  useEffect(() => {
    if (!INTRO_ONCE_PER_VISIT) {
      // make sure an old "seen" marker from earlier can't hide the intro
      document.documentElement.classList.remove("intro-seen");
      try {
        sessionStorage.removeItem(INTRO_KEY);
      } catch {
        /* ignore */
      }
    }
    const t = setTimeout(
      () => {
        if (INTRO_ONCE_PER_VISIT) {
          try {
            sessionStorage.setItem(INTRO_KEY, "1");
          } catch {
            /* storage unavailable — intro just plays again next time */
          }
        }
        done();
      },
      (CURTAIN_AT + CURTAIN_DURATION) * 1000,
    );
    return () => clearTimeout(t);
  }, [done]);

  return (
    <motion.div
      data-intro
      className="fixed inset-0 z-[100] flex items-center justify-center bg-wine-deep"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{
        duration: CURTAIN_DURATION,
        delay: CURTAIN_AT,
        ease: [0.76, 0, 0.24, 1],
      }}
      aria-hidden="true"
    >
      <motion.div
        className="flex flex-col items-center gap-5"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <img
          src="/logo.png"
          alt=""
          width={640}
          height={560}
          className="h-36 w-auto object-contain sm:h-44"
        />
        {/* ── OPENING SOON (temporary — remove this block when you open) ── */}
        {SHOW_OPENING_SOON && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            className="font-serif text-2xl font-light italic tracking-wide text-cream sm:text-3xl"
          >
            Opening Soon
          </motion.p>
        )}
        {/* ── end OPENING SOON ── */}
        <Sparkle className="h-4 w-4 text-cream-dim animate-spin-slow" />
      </motion.div>
    </motion.div>
  );
}

/** Staggered line-by-line headline reveal — lines slide up from a mask. */
export function RevealLines({
  lines,
  className = "",
  as: Tag = "h2",
  delay = 0,
}: {
  lines: ReactNode[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: delay } },
  };
  const line: Variants = {
    hidden: { y: reduce ? 0 : "110%" },
    show: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  };
  return (
    <Tag className={className}>
      <motion.span
        className="block"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        {lines.map((l, i) => (
          <span
            key={i}
            className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
          >
            <motion.span
              className="block will-change-transform"
              variants={line}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Fade-up-on-scroll wrapper. */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 32,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Pill button with a hover fill that sweeps across. variant: cream | outline-cream | outline-burgundy */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "cream",
  className = "",
  ariaLabel,
  type,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "cream" | "outline-cream" | "outline-burgundy";
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
}) {
  const reduce = useReducedMotion();
  // One ref shared by the <a> and <button> variants
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [shift, setShift] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setShift({
      x: (e.clientX - r.left - r.width / 2) * 0.15,
      y: (e.clientY - r.top - r.height / 2) * 0.25,
    });
  };

  const styles: Record<string, string> = {
    cream: "bg-cream text-wine hover:text-cream border border-cream",
    "outline-cream":
      "text-cream hover:text-wine border border-cream-faint hover:border-cream",
    "outline-burgundy":
      "text-wine hover:text-cream border border-wine/40 hover:border-wine",
  };
  const fill =
    variant === "cream"
      ? "bg-wine-deep"
      : variant === "outline-cream"
        ? "bg-cream"
        : "bg-wine";

  const inner = (
    <>
      <span
        className={`absolute inset-0 ${fill} origin-bottom scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100`}
        aria-hidden="true"
      />
      <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">
        {children}
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </>
  );

  const cls = `group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm uppercase tracking-[0.18em] font-medium transition-[transform,color,border-color] duration-300 will-change-transform ${styles[variant]} ${className}`;

  if (type) {
    return (
      <motion.button
        ref={ref}
        type={type}
        onClick={onClick}
        aria-label={ariaLabel}
        className={cls}
        style={reduce ? undefined : { x: shift.x, y: shift.y }}
        onMouseMove={onMove}
        onMouseLeave={() => setShift({ x: 0, y: 0 })}
        whileTap={{ scale: 0.97 }}
      >
        {inner}
      </motion.button>
    );
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cls}
      style={reduce ? undefined : { x: shift.x, y: shift.y }}
      onMouseMove={onMove}
      onMouseLeave={() => setShift({ x: 0, y: 0 })}
      whileTap={{ scale: 0.97 }}
    >
      {inner}
    </motion.a>
  );
}

/** Section heading block: eyebrow label + outlined number. */
export function SectionHeading({
  number,
  label,
  onCream = false,
}: {
  number: string;
  label: string;
  onCream?: boolean;
}) {
  return (
    <FadeUp
      className={`flex items-end justify-between ${onCream ? "on-cream" : ""}`}
    >
      <p className="eyebrow opacity-70">{label}</p>
      <span
        className="outline-number font-serif text-5xl sm:text-7xl leading-none select-none"
        aria-hidden="true"
      >
        {number}
      </span>
    </FadeUp>
  );
}
