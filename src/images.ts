import type { SyntheticEvent } from "react";

export const WIDTHS = [480, 960] as const;

export const imgSrc = (base: string, w: number = 960): string =>
  `${base}-${w}.webp`;

export const imgSrcSet = (base: string): string =>
  WIDTHS.map((w) => `${imgSrc(base, w)} ${w}w`).join(", ");

const hideBroken = (e: SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.visibility = "hidden";
};

export const imgProps = (base: string, sizes: string) => ({
  src: imgSrc(base, 960),
  srcSet: imgSrcSet(base),
  sizes,
  decoding: "async" as const,
  onError: hideBroken,
});

const LOGO_WIDTHS = [160, 320, 640] as const;

export const logoProps = (sizes: string) => ({
  src: "/logo.png",
  sizes,
  width: 640,
  height: 560,
  decoding: "async" as const,
});

export const thumbProps = (base: string, sizes: string) => ({
  src: imgSrc(base, 480),
  srcSet: `${imgSrc(base, 160)} 160w, ${imgSrc(base, 480)} 480w`,
  sizes,
  decoding: "async" as const,
  onError: (e: SyntheticEvent<HTMLImageElement>) => {
    const el = e.currentTarget;
    if (el.getAttribute("srcset")) {
      el.removeAttribute("srcset");
      el.src = imgSrc(base, 480);
    } else {
      el.style.visibility = "hidden";
    }
  },
});
