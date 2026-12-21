// Builds src/srcSet for the resized WebP copies of photos in /public.
// For /blog/ai.jpg the files are /blog/ai-480.webp, /blog/ai-960.webp, ...
// (generated from the original photos, which are kept but no longer loaded).
export const HERO_WIDTHS = [1024, 1920];
export const CARD_WIDTHS = [480, 960, 1600];
export const PHOTO_WIDTHS = [480, 960];

export function responsiveImage(src: string, widths: number[] = CARD_WIDTHS) {
  const base = src.replace(/\.(jpe?g|png)$/i, '');
  const fallback = widths[Math.min(1, widths.length - 1)];
  return {
    src: `${base}-${fallback}.webp`,
    srcSet: widths.map((w) => `${base}-${w}.webp ${w}w`).join(', '),
  };
}
