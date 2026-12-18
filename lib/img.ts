import { photos, type PhotoKey } from './content';

// Capped at 1920: past that the files get much heavier for little visible gain.
const WIDTHS = [480, 768, 1080, 1440, 1920];

/** Unsplash's CDN serves AVIF or WebP when the browser supports it (auto=format) and strips extra data (compress). */
export function photoUrl(key: PhotoKey, w = 1440, q = 60) {
  return `https://images.unsplash.com/${photos[key].id}?auto=format,compress&fit=crop&w=${w}&q=${q}`;
}

export function photoSrcSet(key: PhotoKey, max = 1920) {
  return WIDTHS.filter((w) => w <= max)
    .map((w) => `${photoUrl(key, w)} ${w}w`)
    .join(', ');
}

export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
