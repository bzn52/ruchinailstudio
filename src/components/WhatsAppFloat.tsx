import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { waLink } from "../config";

/** Floating WhatsApp button — bottom-right cream circle with a soft pulse. */
export default function WhatsAppFloat() {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={waLink(
        "Hello Ruchi Nail Studio! I'd like to ask about booking an appointment.",
      )}
      data-track-location="whatsapp-float"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Ruchi Nail Studio on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: reduce ? 0.5 : 3.2, duration: 0.5, ease: "easeOut" }}
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center"
    >
      {/* Soft pulse ring */}
      <span
        className="absolute inset-0 rounded-full bg-cream animate-soft-pulse"
        aria-hidden="true"
      />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-cream text-wine shadow-lg shadow-wine-deep/50 transition-transform duration-300 group-hover:scale-110">
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </span>
    </motion.a>
  );
}
