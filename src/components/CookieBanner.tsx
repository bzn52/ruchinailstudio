import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  analyticsEnabled,
  getConsent,
  setConsent,
  type Consent,
} from "../Analytics";
import { REVEAL_DELAY } from "./ui";

/** Cookie notice. Only appears when analytics is configured and the visitor has not chosen yet,
 *  or when they open it again from "Cookie settings" (link to /#cookie-settings). */
export default function CookieBanner() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Consent | null>(null);

  useEffect(() => {
    if (!analyticsEnabled) return;
    const sync = () => {
      setCurrent(getConsent());
      if (getConsent() === null || window.location.hash === "#cookie-settings")
        setOpen(true);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  if (!open) return null;

  const choose = (choice: Consent) => {
    setConsent(choice);
    setOpen(false);
    if (window.location.hash === "#cookie-settings") {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
  };

  const btn =
    "flex-1 rounded-full px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors";

  return (
    <motion.section
      aria-label="Cookie notice"
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: current === null ? REVEAL_DELAY + 0.8 : 0,
        duration: 0.5,
        ease: "easeOut",
      }}
      className="fixed inset-x-4 bottom-4 z-[65] mx-auto max-w-md rounded-2xl border border-cream/40 bg-wine-deep p-5 shadow-2xl shadow-black/50 sm:left-auto sm:right-6 sm:mx-0"
    >
      <p className="text-sm font-light leading-relaxed text-cream">
        We use Google Analytics cookies to see how visitors use this site. They
        are only set if you accept. See our{" "}
        <a href="/privacy/#cookies" className="underline underline-offset-4">
          Privacy Policy
        </a>
        .
      </p>
      {current && (
        <p className="mt-2 text-xs text-cream-dim">
          Your current choice: {current === "granted" ? "accepted" : "declined"}
          .
        </p>
      )}
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => choose("denied")}
          className={`${btn} border border-cream/60 text-cream hover:bg-cream hover:text-wine`}
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className={`${btn} border border-cream bg-cream text-wine hover:bg-transparent hover:text-cream`}
        >
          Accept
        </button>
      </div>
    </motion.section>
  );
}
