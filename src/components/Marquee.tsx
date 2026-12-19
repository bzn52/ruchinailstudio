import { Sparkle } from './ui';
import { MARQUEE_ITEMS } from '../config';

/** Cream band with slow-scrolling burgundy service words, separated by sparkles. */
export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-track relative overflow-hidden border-y border-wine/10 bg-cream py-5" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {items.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span className="whitespace-nowrap px-8 font-serif text-2xl italic text-wine sm:text-3xl">
                  {item}
                </span>
                <Sparkle className="h-3.5 w-3.5 text-wine/50" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
