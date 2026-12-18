import { photos, type PhotoKey } from './content';

const WIDTHS = [640, 960, 1440, 2048, 2600];

export function photoUrl(key: PhotoKey, w = 1600, q = 72) {
  return `https://images.unsplash.com/${photos[key].id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export function photoSrcSet(key: PhotoKey, max = 2600) {
  return WIDTHS.filter((w) => w <= max)
    .map((w) => `${photoUrl(key, w)} ${w}w`)
    .join(', ');
}

export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
