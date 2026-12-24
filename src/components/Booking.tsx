import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, MessageCircle, Sparkles as SparklesIcon } from "lucide-react";
import { FadeUp, RevealLines, SectionHeading, MagneticButton } from "./ui";
import {
  SERVICE_CATEGORIES,
  OPENING_HOURS,
  BOOKING_LAST_SLOT_BUFFER_MIN,
  PHONE,
  waLink,
} from "../config";
import { track } from "../Analytics";
import {
  fmtDate,
  fmtTime,
  hoursFor,
  hoursHint,
  lastSlot,
  nepalToday,
  slotError,
} from "../booking";

// Only service, date and time are required - WhatsApp already tells us who is writing.
type Form = {
  name: string;
  service: string;
  date: string;
  time: string;
  notes: string;
};
const EMPTY: Form = { name: "", service: "", date: "", time: "", notes: "" };

/** Booking - validates (in Nepal time, against opening hours), then opens WhatsApp with a
 *  prefilled message. The next screen is honest: the request is only sent once the visitor
 *  presses send inside WhatsApp. */
export default function Booking({
  preselected,
}: {
  preselected: { service: string; key: number } | null;
}) {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [step, setStep] = useState<"form" | "handoff">("form");
  const [waUrl, setWaUrl] = useState("");

  // A "Book" click in Services preselects the service here
  useEffect(() => {
    if (preselected) {
      setForm((f) => ({ ...f, service: preselected.service }));
      setErrors((er) => ({ ...er, service: undefined }));
      setStep("form");
    }
  }, [preselected]);

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    // changing the date can fix a time error (and vice-versa), so clear both
    setErrors((er) => ({
      ...er,
      [k]: undefined,
      ...(k === "date" ? { time: undefined } : {}),
    }));
  };

  const validate = (): boolean => {
    const er: Partial<Record<keyof Form, string>> = {};
    if (!form.service) er.service = "Please choose a service.";
    if (!form.date) er.date = "Please pick a date.";
    if (!form.time) er.time = "Please pick a time.";

    if (form.date) {
      const bad = slotError(form.date, form.time, OPENING_HOURS, {
        lastSlotBufferMin: BOOKING_LAST_SLOT_BUFFER_MIN,
      });
      if (bad && !er[bad.field]) er[bad.field] = bad.message;
    }
    setErrors(er);
    // Move keyboard / screen-reader focus to the first field that needs fixing
    const first = (["service", "date", "time"] as const).find((k) => er[k]);
    if (first) document.getElementById(`bk-${first}`)?.focus();
    return !first;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Prefilled WhatsApp message with the booking details
    const msg = [
      `Hello Ruchi Nail Studio! I'd like to book an appointment.`,
      ``,
      form.name.trim() ? `Name: ${form.name.trim()}` : "",
      `Service: ${form.service}`,
      `Date: ${fmtDate(form.date)}`,
      `Time: ${fmtTime(form.time)}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : "",
    ]
      .filter((l, i) => l !== "" || i === 1) // keep the blank spacer line, drop empty optional lines
      .join("\n");

    const url = waLink(msg);
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    setWaUrl(url);
    setStep("handoff");
    track("booking_submit", { service: form.service });
  };

  const today = nepalToday();
  const dayHours = form.date ? hoursFor(form.date, OPENING_HOURS) : null;
  const timeHint = hoursHint(
    form.date,
    OPENING_HOURS,
    BOOKING_LAST_SLOT_BUFFER_MIN,
  );

  const inputCls =
    "w-full rounded-lg border border-cream/50 bg-wine-rich/60 px-4 py-3 text-cream placeholder:text-cream-dim transition-colors duration-300 focus:border-cream focus:outline-none";
  const labelCls = "mb-2 block eyebrow text-cream-dim";
  const optional = (
    <span className="normal-case tracking-normal opacity-60">(optional)</span>
  );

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
                <>Book an</>,
                <>
                  <em className="font-light italic">appointment.</em>
                </>,
              ]}
            />
            <FadeUp delay={0.15}>
              <p className="mt-6 max-w-md text-base font-light leading-relaxed text-cream-dim">
                Choose your service and a time, then send it to us on WhatsApp.
                We'll reply there to confirm your appointment. No apps, no
                accounts.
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
                {step === "handoff" ? (
                  /* Hand-off state: honest about what has (not) happened */
                  <motion.div
                    key="handoff"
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
                      className="flex h-20 w-20 items-center justify-center rounded-full border border-cream-faint text-cream"
                    >
                      <MessageCircle className="h-9 w-9" aria-hidden="true" />
                    </motion.span>
                    <h3 className="mt-8 font-serif text-4xl text-cream">
                      One last <em className="font-light italic">step.</em>
                    </h3>
                    <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-cream-dim">
                      WhatsApp should have opened with your details filled in.{" "}
                      <strong className="font-medium text-cream">
                        Your request is only sent once you press send there.
                      </strong>{" "}
                      We'll reply to confirm your time.
                    </p>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-8 rounded-full bg-cream px-7 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-wine transition-opacity hover:opacity-90"
                    >
                      Open WhatsApp
                    </a>
                    <p className="mt-3 text-xs font-light text-cream-dim">
                      Nothing opened? Tap the button above.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStep("form")}
                        className="rounded-full border border-cream-faint px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-cream transition-colors hover:bg-cream hover:text-wine"
                      >
                        Edit details
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setStep("form");
                          setForm(EMPTY);
                          setErrors({});
                        }}
                        className="rounded-full border border-cream-faint px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-cream transition-colors hover:bg-cream hover:text-wine"
                      >
                        New booking
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* The form */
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
                    <p className="text-xs font-light text-cream-dim sm:col-span-2">
                      Service, date and time are required.
                    </p>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-service" className={labelCls}>
                        Service
                      </label>
                      <select
                        id="bk-service"
                        value={form.service}
                        onChange={set("service")}
                        className={`${inputCls} appearance-none`}
                        aria-required="true"
                        aria-invalid={!!errors.service}
                        aria-describedby={
                          errors.service ? "bk-service-error" : undefined
                        }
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
                                {s.name}: {s.price}
                                {s.unit ? ` ${s.unit}` : ""}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="bk-service-error"
                          className="mt-1.5 text-xs text-cream"
                          role="alert"
                        >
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
                        min={today}
                        className={`${inputCls} [color-scheme:dark]`}
                        aria-required="true"
                        aria-invalid={!!errors.date}
                        aria-describedby={
                          errors.date ? "bk-date-error" : undefined
                        }
                      />
                      {errors.date && (
                        <p
                          id="bk-date-error"
                          className="mt-1.5 text-xs text-cream"
                          role="alert"
                        >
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
                        min={dayHours?.open}
                        max={
                          dayHours
                            ? lastSlot(dayHours, BOOKING_LAST_SLOT_BUFFER_MIN)
                            : undefined
                        }
                        className={`${inputCls} [color-scheme:dark]`}
                        aria-required="true"
                        aria-invalid={!!errors.time}
                        aria-describedby={
                          errors.time
                            ? "bk-time-error"
                            : timeHint
                              ? "bk-time-hint"
                              : undefined
                        }
                      />
                      {errors.time ? (
                        <p
                          id="bk-time-error"
                          className="mt-1.5 text-xs text-cream"
                          role="alert"
                        >
                          {errors.time}
                        </p>
                      ) : (
                        timeHint && (
                          <p
                            id="bk-time-hint"
                            className="mt-1.5 text-xs text-cream-dim"
                          >
                            {timeHint}
                          </p>
                        )
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-name" className={labelCls}>
                        Name {optional}
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Your name"
                        autoComplete="name"
                        className={inputCls}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-notes" className={labelCls}>
                        Notes {optional}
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
                        ariaLabel="Send booking request via WhatsApp"
                      >
                        Send on WhatsApp
                      </MagneticButton>
                      <p className="mt-4 text-center text-xs font-light text-cream-dim">
                        This opens WhatsApp with your details filled in. Nothing
                        is sent until you press send there. We use your details
                        only to handle your booking (
                        <a
                          href="/privacy/"
                          className="underline underline-offset-4 hover:text-cream"
                        >
                          how we use your details
                        </a>
                        ).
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
