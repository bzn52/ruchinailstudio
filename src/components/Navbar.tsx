import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, Instagram, Sparkles } from "lucide-react";
import { INSTAGRAM_URL } from "../config";
import { REVEAL_DELAY } from "./ui";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/** Fixed navbar: transparent over the hero, blurred burgundy once scrolled. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          delay: REVEAL_DELAY,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-wine/80 backdrop-blur-md border-b border-cream-ghost py-3"
            : "bg-transparent border-b border-transparent py-5"
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
          aria-label="Main"
        >
          {/* Logo — placeholder /logo.png */}
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label="Ruchi Nail Studio — home"
          >
            <img
              src="/logo.png"
              alt="Ruchi Nail Studio logo"
              width={640}
              height={560}
              className={`w-auto object-contain transition-all duration-500 ${scrolled ? "h-11 sm:h-12" : "h-14 sm:h-16"}`}
            />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-9 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative eyebrow text-cream/80 transition-colors duration-300 hover:text-cream"
                >
                  {l.label}
                  <span
                    className="absolute -bottom-1.5 left-1/2 h-px w-0 -translate-x-1/2 bg-cream transition-all duration-300 group-hover:w-full"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Ruchi Nail Studio on Instagram"
              className="text-cream/70 transition-colors hover:text-cream"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="#booking"
              className="rounded-full border border-cream bg-cream px-6 py-2.5 text-xs uppercase tracking-[0.18em] font-medium text-wine transition-all duration-300 hover:bg-transparent hover:text-cream"
            >
              Book Now
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-ghost text-cream md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </motion.header>

      {/* Full-screen animated mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            animate={{ opacity: 1, clipPath: "circle(140% at 92% 6%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
            transition={{
              duration: reduce ? 0.2 : 0.7,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="fixed inset-0 z-[70] flex flex-col bg-wine-deep md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between px-5 py-5">
              <img
                src="/logo.png"
                alt="Ruchi Nail Studio logo"
                className="h-14 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-ghost text-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              className="flex flex-1 flex-col justify-center gap-2 px-8"
              aria-label="Mobile"
            >
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.15 + i * 0.08,
                    duration: 0.5,
                  }}
                  className="flex items-baseline gap-4 border-b border-cream-ghost py-5"
                >
                  <span className="eyebrow text-cream-dim">0{i + 1}</span>
                  <span className="font-serif text-4xl text-cream">
                    {l.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.5, duration: 0.5 }}
              className="flex flex-col gap-4 px-8 pb-12"
            >
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="rounded-full bg-cream py-4 text-center text-sm uppercase tracking-[0.18em] font-medium text-wine"
              >
                Book Now
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-2 text-cream-dim"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span className="eyebrow">Instagram</span>
              </a>
              <Sparkles
                className="mx-auto h-4 w-4 text-cream-faint"
                aria-hidden="true"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
