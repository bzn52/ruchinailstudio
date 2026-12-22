import { Plus } from "lucide-react";
import { FadeUp, RevealLines, SectionHeading } from "./ui";
import * as config from "../config";
import { buildFaq } from "../faq";

/** Frequently asked questions. Built from config.js, so it always matches the rest of the site. */
export default function FAQ() {
  const items = buildFaq(config);

  return (
    <section
      id="faq"
      className="on-cream relative bg-cream py-16 text-wine sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading number="05" label="Questions" onCream />

        <RevealLines
          className="mt-6 font-serif text-5xl font-medium leading-[1.02] sm:text-7xl"
          lines={[
            <>Common</>,
            <>
              <em className="font-light italic">questions.</em>
            </>,
          ]}
        />
        <FadeUp delay={0.15}>
          <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-wine/70 sm:text-lg">
            Answers about our nail salon in Kathmandu: location, opening hours,
            services, prices and booking.
          </p>
        </FadeUp>

        <div className="mt-12 border-t border-wine/15">
          {items.map((item) => (
            <FadeUp key={item.q}>
              <details className="group border-b border-wine/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-serif text-xl font-medium leading-snug sm:text-2xl">
                    {item.q}
                  </h3>
                  <Plus
                    className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-3xl pb-6 text-base font-light leading-relaxed text-wine/70">
                  {item.a}
                </p>
              </details>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
