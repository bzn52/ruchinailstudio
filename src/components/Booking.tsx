import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Clock,
  MessageCircle,
  Sparkles as SparklesIcon,
} from "lucide-react";
import { FadeUp, RevealLines, SectionHeading, MagneticButton } from "./ui";
import { SERVICE_CATEGORIES, OPENING_HOURS, PHONE, waLink } from "../config";
import { track } from "../Analytics";

type Form = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
};
const EMPTY: Form = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  notes: "",
};

/** Booking — the visual centerpiece. Validates, then opens WhatsApp with a
 *  prefilled message and shows an animated success state. */
export default function Booking({
  preselected,
}: {
  preselected: { service: string; key: number } | null;
}) {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [sent, setSent] = useState(false);

  // A "Book" click in Services preselects the service here
  useEffect(() => {
    if (preselected) {
      setForm((f) => ({ ...f, service: preselected.service }));
      setSent(false);
    }
  }, [preselected]);

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = (): boolean => {
    const er: Partial<Record<keyof Form, string>> = {};
    if (form.name.trim().length < 2) er.name = "Please tell us your name.";
    if (!/^[\d+\-\s()]{7,16}$/.test(form.phone.trim()))
      er.phone = "Please enter a valid phone number.";
    if (!form.service) er.service = "Please choose a service.";
    if (!form.date) er.date = "Please pick a date.";
    if (!form.time) er.time = "Please pick a time.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    track("booking_submit", { service: form.service });
    // Prefilled WhatsApp message with the booking details
    const msg = [
      `Hello Ruchi Nail Studio! I'd like to book an appointment.`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Date: ${form.date}`,
      `Time: ${form.time}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener");
    setSent(true);
  };

  const inputCls =
    "w-full rounded-lg border border-cream-faint bg-wine-rich/60 px-4 py-3 text-cream placeholder:text-cream-dim/60 transition-colors duration-300 focus:border-cream focus:outline-none";
  const labelCls = "mb-2 block eyebrow text-cream-dim";

  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-wine py-16 sm:py-32"
    >
      <div
        className="pointer-events-none absolute -left-32 top-20 h-[32rem] w-[32rem] bg-glow-radial"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-[26rem] w-[26rem] bg-glow-radial opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading number="04" label="Appointments" />

        <div className="mt-6 grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left: heading + side panel */}
          <div>
            <RevealLines
              className="font-serif text-5xl font-medium leading-[1.02] text-cream sm:text-7xl"
              lines={[
                <>Reserve</>,
                <>
                  Your <em className="font-light italic">Seat.</em>
                </>,
              ]}
            />
            <FadeUp delay={0.15}>
              <p className="mt-6 max-w-md text-base font-light leading-relaxed text-cream-dim">
                Choose your service, pick a time, and we'll confirm instantly on
                WhatsApp. No apps, no accounts — just a message.
              </p>
            </FadeUp>

            <FadeUp
              delay={0.25}
              className="mt-10 rounded-2xl border border-cream-ghost bg-wine-rich/40 p-7"
            >
              <h3 className="flex items-center gap-3 font-serif text-2xl text-cream">
                <Clock className="h-5 w-5 text-cream-dim" aria-hidden="true" />
                Opening Hours
              </h3>
              <dl className="mt-5 space-y-3">
                {OPENING_HOURS.map((h) => (
                  <div
                    key={h.days}
                    className="flex items-baseline justify-between gap-4 border-b border-cream-ghost pb-3"
                  >
                    <dt className="text-sm font-light text-cream-dim">
                      {h.days}
                    </dt>
                    <dd className="text-sm tracking-wide text-cream">
                      {h.time}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href={waLink(
                  "Hello Ruchi Nail Studio! I have a question about appointments.",
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex items-center gap-3 text-cream transition-colors hover:text-cream-dim"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm font-light underline underline-offset-4">
                  Prefer to chat? Message us on WhatsApp
                </span>
              </a>
              <p className="mt-4 text-xs font-light text-cream-dim">
                Or call us directly: {PHONE}
              </p>
            </FadeUp>
          </div>

          {/* Right: framed form card */}
          <FadeUp delay={0.2}>
            <div className="relative rounded-3xl border border-cream-faint bg-wine-deep/60 p-7 shadow-2xl shadow-wine-deep/60 sm:p-10">
              <span
                className="absolute -top-3 left-10 flex h-6 items-center gap-2 bg-wine px-3"
                aria-hidden="true"
              >
                <SparklesIcon className="h-3.5 w-3.5 text-cream-dim" />
              </span>

              <AnimatePresence mode="wait">
                {sent ? (
                  /* ── Animated success state ── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: 0.2,
                        type: "spring",
                        stiffness: 200,
                        damping: 14,
                      }}
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-cream text-wine"
                    >
                      <Check className="h-9 w-9" aria-hidden="true" />
                    </motion.span>
                    <h3 className="mt-8 font-serif text-4xl text-cream">
                      Almost <em className="font-light italic">there.</em>
                    </h3>
                    <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-cream-dim">
                      We've opened WhatsApp with your booking details — just hit
                      send and we'll confirm your appointment right away.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setForm(EMPTY);
                      }}
                      className="mt-8 rounded-full border border-cream-faint px-7 py-3 text-xs uppercase tracking-[0.18em] text-cream transition-colors hover:bg-cream hover:text-wine"
                    >
                      Make another booking
                    </button>
                  </motion.div>
                ) : (
                  /* ── The form ── */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                    onSubmit={onSubmit}
                    noValidate
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                  >
                    <div>
                      <label htmlFor="bk-name" className={labelCls}>
                        Name
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Your full name"
                        className={inputCls}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-cream-dim">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className={labelCls}>
                        Phone
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="98XXXXXXXX"
                        className={inputCls}
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-cream-dim">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-service" className={labelCls}>
                        Service
                      </label>
                      <select
                        id="bk-service"
                        value={form.service}
                        onChange={set("service")}
                        className={`${inputCls} appearance-none`}
                        aria-invalid={!!errors.service}
                      >
                        <option value="" disabled className="bg-wine">
                          Select a service…
                        </option>
                        {SERVICE_CATEGORIES.map((c) => (
                          <optgroup
                            key={c.title}
                            label={c.title}
                            className="bg-wine"
                          >
                            {c.items.map((s) => (
                              <option
                                key={s.name}
                                value={s.name}
                                className="bg-wine"
                              >
                                {s.name} — {s.price}
                                {s.unit ? ` ${s.unit}` : ""}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-cream-dim">
                          {errors.service}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="bk-date" className={labelCls}>
                        Date
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        value={form.date}
                        onChange={set("date")}
                        min={new Date().toISOString().split("T")[0]}
                        className={`${inputCls} [color-scheme:dark]`}
                        aria-invalid={!!errors.date}
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-cream-dim">
                          {errors.date}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="bk-time" className={labelCls}>
                        Time
                      </label>
                      <input
                        id="bk-time"
                        type="time"
                        value={form.time}
                        onChange={set("time")}
                        className={`${inputCls} [color-scheme:dark]`}
                        aria-invalid={!!errors.time}
                      />
                      {errors.time && (
                        <p className="mt-1.5 text-xs text-cream-dim">
                          {errors.time}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-notes" className={labelCls}>
                        Notes{" "}
                        <span className="normal-case tracking-normal opacity-60">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        id="bk-notes"
                        value={form.notes}
                        onChange={set("notes")}
                        rows={3}
                        placeholder="Design ideas, length, occasion…"
                        className={`${inputCls} resize-none`}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <MagneticButton
                        type="submit"
                        variant="cream"
                        className="w-full"
                        ariaLabel="Send booking via WhatsApp"
                      >
                        Confirm on WhatsApp
                      </MagneticButton>
                      <p className="mt-4 text-center text-xs font-light text-cream-dim">
                        Submitting opens WhatsApp with your details prefilled —
                        nothing is sent until you press send.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
