import type { SyntheticEvent } from "react";

/* ────────────────────────────────────────────────────────────
   Self-hosted images
   Every photo lives in /public/images as two WebP sizes:
     <name>-480.webp  and  <name>-960.webp
   In src/config.js an image is just its base path, e.g. "/images/hero".
   Generate the files with:  node scripts/optimize-images.mjs
   ──────────────────────────────────────────────────────────── */

export const WIDTHS = [480, 960] as const;

/** One specific size, e.g. imgSrc("/images/hero", 480) → "/images/hero-480.webp" */
export const imgSrc = (base: string, w: number = 960): string =>
  `${base}-${w}.webp`;

/** srcset string so the browser downloads only the size it needs */
export const imgSrcSet = (base: string): string =>
  WIDTHS.map((w) => `${imgSrc(base, w)} ${w}w`).join(", ");

/** If a file is ever missing, hide the broken-image icon so the frame behind it shows. */
const hideBroken = (e: SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.visibility = "hidden";
};

/** Spread onto an <img>: {...imgProps("/images/hero", "(min-width:1024px) 448px, 90vw")} */
export const imgProps = (base: string, sizes: string) => ({
  src: imgSrc(base, 960),
  srcSet: imgSrcSet(base),
  sizes,
  decoding: "async" as const,
  onError: hideBroken,
});
